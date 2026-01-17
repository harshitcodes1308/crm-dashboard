import { router, publicProcedure } from '../trpc';
import { z } from 'zod';
import { TRPCError } from '@trpc/server';

export const contactsRouter = router({
    // Get all contacts for company
    getAll: publicProcedure.query(async ({ ctx }) => {
        if (!ctx.user) throw new TRPCError({ code: 'UNAUTHORIZED' });

        return await ctx.prisma.contact.findMany({
            where: { companyId: ctx.user.companyId },
            include: {
                deals: {
                    select: { id: true, name: true, value: true, stage: true },
                },
            },
            orderBy: { createdAt: 'desc' },
        });
    }),

    // Get contacts for dropdown (minimal data)
    getForDropdown: publicProcedure.query(async ({ ctx }) => {
        if (!ctx.user) throw new TRPCError({ code: 'UNAUTHORIZED' });

        return await ctx.prisma.contact.findMany({
            where: { companyId: ctx.user.companyId },
            select: {
                id: true,
                contactName: true,
                companyName: true,
                email: true,
            },
            orderBy: { contactName: 'asc' },
        });
    }),

    // Create new contact
    create: publicProcedure
        .input(z.object({
            contactName: z.string().min(1, 'Contact name is required'),
            companyName: z.string().min(1, 'Company name is required'),
            email: z.string().email('Valid email is required'),
            phone: z.string().optional(),
            lifecycleStage: z.enum(['Lead', 'Prospect', 'Customer', 'Churned']).default('Lead'),
        }))
        .mutation(async ({ ctx, input }) => {
            if (!ctx.user) throw new TRPCError({ code: 'UNAUTHORIZED' });

            const contact = await ctx.prisma.contact.create({
                data: {
                    contactName: input.contactName,
                    companyName: input.companyName,
                    email: input.email,
                    phone: input.phone,
                    lifecycleStage: input.lifecycleStage,
                    companyId: ctx.user.companyId,
                    ownerId: ctx.user.id,
                },
            });

            return contact;
        }),

    // Update contact
    update: publicProcedure
        .input(z.object({
            contactId: z.string(),
            contactName: z.string().min(1).optional(),
            companyName: z.string().min(1).optional(),
            email: z.string().email().optional(),
            phone: z.string().optional(),
            lifecycleStage: z.enum(['Lead', 'Prospect', 'Customer', 'Churned']).optional(),
        }))
        .mutation(async ({ ctx, input }) => {
            if (!ctx.user) throw new TRPCError({ code: 'UNAUTHORIZED' });

            const contact = await ctx.prisma.contact.findUnique({
                where: { id: input.contactId },
            });

            if (!contact || contact.companyId !== ctx.user.companyId) {
                throw new TRPCError({ code: 'NOT_FOUND', message: 'Contact not found' });
            }

            const { contactId, ...updateData } = input;

            return await ctx.prisma.contact.update({
                where: { id: contactId },
                data: updateData,
            });
        }),

    // Delete contact
    delete: publicProcedure
        .input(z.object({ contactId: z.string() }))
        .mutation(async ({ ctx, input }) => {
            if (!ctx.user) throw new TRPCError({ code: 'UNAUTHORIZED' });

            const contact = await ctx.prisma.contact.findUnique({
                where: { id: input.contactId },
            });

            if (!contact || contact.companyId !== ctx.user.companyId) {
                throw new TRPCError({ code: 'NOT_FOUND', message: 'Contact not found' });
            }

            await ctx.prisma.contact.delete({
                where: { id: input.contactId },
            });

            return { success: true };
        }),
});
