import { router, publicProcedure } from '../trpc';
import { z } from 'zod';
import { hashPassword, verifyPassword, createSession, deleteSession } from '../auth';
import { TRPCError } from '@trpc/server';

export const authRouter = router({
    // Sign up new user and company
    signup: publicProcedure
        .input(z.object({
            email: z.string().email(),
            password: z.string().min(8),
            name: z.string().min(1),
            companyName: z.string().min(1),
            role: z.enum(['FOUNDER', 'SALES_MANAGER', 'SALES_REP']).default('FOUNDER'),
        }))
        .mutation(async ({ ctx, input }) => {
            // Check if email already exists
            const existingUser = await ctx.prisma.user.findUnique({
                where: { email: input.email },
            });

            if (existingUser) {
                throw new TRPCError({
                    code: 'CONFLICT',
                    message: 'Email already registered',
                });
            }

            // Create company and user in a transaction
            const result = await ctx.prisma.$transaction(async (tx) => {
                const company = await tx.company.create({
                    data: { name: input.companyName },
                });

                const user = await tx.user.create({
                    data: {
                        email: input.email,
                        passwordHash: hashPassword(input.password),
                        name: input.name,
                        role: input.role,
                        companyId: company.id,
                    },
                });

                return { user, company };
            });

            // Create session
            const session = await createSession(ctx.prisma, result.user.id);

            return {
                user: {
                    id: result.user.id,
                    email: result.user.email,
                    name: result.user.name,
                    role: result.user.role,
                },
                token: session.token,
                expiresAt: session.expiresAt,
            };
        }),

    // Login existing user
    login: publicProcedure
        .input(z.object({
            email: z.string().email(),
            password: z.string(),
        }))
        .mutation(async ({ ctx, input }) => {
            const user = await ctx.prisma.user.findUnique({
                where: { email: input.email },
            });

            if (!user || !user.passwordHash) {
                throw new TRPCError({
                    code: 'UNAUTHORIZED',
                    message: 'Invalid email or password',
                });
            }

            const validPassword = verifyPassword(input.password, user.passwordHash);
            if (!validPassword) {
                throw new TRPCError({
                    code: 'UNAUTHORIZED',
                    message: 'Invalid email or password',
                });
            }

            // Create session
            const session = await createSession(ctx.prisma, user.id);

            return {
                user: {
                    id: user.id,
                    email: user.email,
                    name: user.name,
                    role: user.role,
                },
                token: session.token,
                expiresAt: session.expiresAt,
            };
        }),

    // Logout
    logout: publicProcedure
        .input(z.object({ token: z.string() }))
        .mutation(async ({ ctx, input }) => {
            await deleteSession(ctx.prisma, input.token);
            return { success: true };
        }),

    // Get current user
    me: publicProcedure.query(async ({ ctx }) => {
        if (!ctx.user) {
            return null;
        }
        return ctx.user;
    }),
});
