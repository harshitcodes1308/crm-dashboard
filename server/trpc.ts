import { initTRPC } from '@trpc/server';
import { Context } from './context';
import { ZodError } from 'zod';
import SuperJSON from 'superjson';

const t = initTRPC.context<Context>().create({
    transformer: SuperJSON,
    errorFormatter({ shape, error }) {
        return {
            ...shape,
            data: {
                ...shape.data,
                zodError:
                    error.cause instanceof ZodError ? error.cause.flatten() : null,
            },
        };
    },
});

export const router = t.router;
export const publicProcedure = t.procedure;
