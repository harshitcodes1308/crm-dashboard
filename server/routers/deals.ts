import { router, publicProcedure } from '../trpc';
import { z } from 'zod';
import { calculateAIScore } from '../ai-scoring';
import { TRPCError } from '@trpc/server';

export const dealsRouter = router({
    // Get all deals (for company)
    getAll: publicProcedure.query(async ({ ctx }) => {
        if (!ctx.user) throw new TRPCError({ code: 'UNAUTHORIZED' });

        return await ctx.prisma.deal.findMany({
            where: { companyId: ctx.user.companyId },
            include: { contact: true, activities: true },
            orderBy: { createdAt: 'desc' },
        });
    }),

    // Get deals closing this week
    getClosingThisWeek: publicProcedure.query(async ({ ctx }) => {
        if (!ctx.user) throw new TRPCError({ code: 'UNAUTHORIZED' });

        const now = new Date();
        const startOfWeek = new Date(now);
        startOfWeek.setDate(now.getDate() - now.getDay());
        startOfWeek.setHours(0, 0, 0, 0);

        const endOfWeek = new Date(startOfWeek);
        endOfWeek.setDate(startOfWeek.getDate() + 7);

        return await ctx.prisma.deal.findMany({
            where: {
                companyId: ctx.user.companyId,
                expectedCloseDate: { gte: startOfWeek, lte: endOfWeek },
                stage: { notIn: ['Closed Won', 'Closed Lost'] },
            },
            include: { contact: true, activities: { take: 3, orderBy: { date: 'desc' } } },
            orderBy: { aiConfidence: 'desc' },
        });
    }),

    // Get pipeline summary
    getPipelineSummary: publicProcedure.query(async ({ ctx }) => {
        if (!ctx.user) throw new TRPCError({ code: 'UNAUTHORIZED' });

        const deals = await ctx.prisma.deal.findMany({
            where: {
                companyId: ctx.user.companyId,
                stage: { notIn: ['Closed Won', 'Closed Lost'] },
            },
        });

        const summary = deals.reduce((acc, deal) => {
            const stage = deal.stage;
            if (!acc[stage]) acc[stage] = { count: 0, value: 0 };
            acc[stage].count += 1;
            acc[stage].value += deal.value;
            return acc;
        }, {} as Record<string, { count: number; value: number }>);

        return summary;
    }),

    // Create new deal
    create: publicProcedure
        .input(z.object({
            name: z.string().min(1, 'Deal name is required'),
            value: z.number().positive('Value must be positive'),
            stage: z.enum(['Discovery', 'Proposal', 'Negotiation', 'Closing']),
            contactId: z.string().min(1, 'Contact is required'),
            expectedCloseDate: z.string().transform(s => new Date(s)),
        }))
        .mutation(async ({ ctx, input }) => {
            if (!ctx.user) throw new TRPCError({ code: 'UNAUTHORIZED' });

            // Create deal
            const deal = await ctx.prisma.deal.create({
                data: {
                    name: input.name,
                    value: input.value,
                    stage: input.stage,
                    contactId: input.contactId,
                    companyId: ctx.user.companyId,
                    expectedCloseDate: input.expectedCloseDate,
                },
                include: { contact: true },
            });

            // Calculate AI score
            const aiScore = await calculateAIScore(ctx.prisma, deal.id);

            // Update deal with AI score
            const updatedDeal = await ctx.prisma.deal.update({
                where: { id: deal.id },
                data: {
                    aiConfidence: aiScore.confidence,
                    aiReasoning: aiScore.reasoning,
                },
                include: { contact: true },
            });

            // Log event
            await ctx.prisma.eventLog.create({
                data: {
                    type: 'DealCreated',
                    dealId: deal.id,
                    newValue: input.stage,
                    userId: ctx.user.id,
                },
            });

            return updatedDeal;
        }),

    // Update deal stage
    updateStage: publicProcedure
        .input(z.object({
            dealId: z.string(),
            newStage: z.enum(['Discovery', 'Proposal', 'Negotiation', 'Closing', 'Closed Won', 'Closed Lost']),
        }))
        .mutation(async ({ ctx, input }) => {
            if (!ctx.user) throw new TRPCError({ code: 'UNAUTHORIZED' });

            const deal = await ctx.prisma.deal.findUnique({
                where: { id: input.dealId },
            });

            if (!deal || deal.companyId !== ctx.user.companyId) {
                throw new TRPCError({ code: 'NOT_FOUND', message: 'Deal not found' });
            }

            const oldStage = deal.stage;

            // Update deal
            const updatedDeal = await ctx.prisma.deal.update({
                where: { id: input.dealId },
                data: { stage: input.newStage },
                include: { contact: true },
            });

            // Recalculate AI score
            const aiScore = await calculateAIScore(ctx.prisma, deal.id);
            await ctx.prisma.deal.update({
                where: { id: deal.id },
                data: {
                    aiConfidence: aiScore.confidence,
                    aiReasoning: aiScore.reasoning,
                },
            });

            // Log event
            await ctx.prisma.eventLog.create({
                data: {
                    type: 'StageChange',
                    dealId: deal.id,
                    oldValue: oldStage,
                    newValue: input.newStage,
                    userId: ctx.user.id,
                },
            });

            return updatedDeal;
        }),

    // Update deal details
    update: publicProcedure
        .input(z.object({
            dealId: z.string(),
            name: z.string().min(1).optional(),
            value: z.number().positive().optional(),
            expectedCloseDate: z.string().transform(s => new Date(s)).optional(),
        }))
        .mutation(async ({ ctx, input }) => {
            if (!ctx.user) throw new TRPCError({ code: 'UNAUTHORIZED' });

            const deal = await ctx.prisma.deal.findUnique({
                where: { id: input.dealId },
            });

            if (!deal || deal.companyId !== ctx.user.companyId) {
                throw new TRPCError({ code: 'NOT_FOUND', message: 'Deal not found' });
            }

            const { dealId, ...updateData } = input;

            const updatedDeal = await ctx.prisma.deal.update({
                where: { id: dealId },
                data: updateData,
                include: { contact: true },
            });

            // Log value change if applicable
            if (input.value && input.value !== deal.value) {
                await ctx.prisma.eventLog.create({
                    data: {
                        type: 'ValueUpdate',
                        dealId: deal.id,
                        oldValue: deal.value.toString(),
                        newValue: input.value.toString(),
                        userId: ctx.user.id,
                    },
                });
            }

            return updatedDeal;
        }),
});
