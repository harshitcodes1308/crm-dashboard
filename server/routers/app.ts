import { router, publicProcedure } from '../trpc';
import { dealsRouter } from './deals';
import { activitiesRouter } from './activities';
import { contactsRouter } from './contacts';
import { authRouter } from './auth';

export const appRouter = router({
    health: publicProcedure.query(() => {
        return 'ok';
    }),
    auth: authRouter,
    deals: dealsRouter,
    contacts: contactsRouter,
    activities: activitiesRouter,
});

export type AppRouter = typeof appRouter;
