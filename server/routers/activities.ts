import { router, publicProcedure } from '../trpc';
import { TRPCError } from '@trpc/server';

export const activitiesRouter = router({
    // Get recent event logs
    getRecentLogs: publicProcedure.query(async ({ ctx }) => {
        if (!ctx.user) throw new TRPCError({ code: 'UNAUTHORIZED' });

        return await ctx.prisma.eventLog.findMany({
            where: {
                deal: { companyId: ctx.user.companyId },
            },
            take: 10,
            orderBy: { timestamp: 'desc' },
            include: {
                deal: true,
                user: {
                    select: { name: true },
                },
            },
        });
    }),

    // Get activities for a deal
    getForDeal: publicProcedure
        .input((v) => v as { dealId: string })
        .query(async ({ ctx, input }) => {
            if (!ctx.user) throw new TRPCError({ code: 'UNAUTHORIZED' });

            return await ctx.prisma.activity.findMany({
                where: { dealId: input.dealId },
                orderBy: { date: 'desc' },
            });
        }),
});
