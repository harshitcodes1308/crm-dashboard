import { FetchCreateContextFnOptions } from '@trpc/server/adapters/fetch';
import { PrismaClient } from '@prisma/client';
import { validateSession } from './auth';

const prisma = new PrismaClient();

export interface User {
    id: string;
    email: string;
    name: string;
    role: string;
    companyId: string;
}

export async function createContext(opts: FetchCreateContextFnOptions) {
    // Try to get session token from cookie header
    let user: User | null = null;

    const cookieHeader = opts.req.headers.get('cookie');
    if (cookieHeader) {
        const cookies = Object.fromEntries(
            cookieHeader.split('; ').map(c => c.split('='))
        );
        const token = cookies['auth_token'];
        if (token) {
            user = await validateSession(prisma, token);
        }
    }

    // No fallback demo user - users must authenticate
    return {
        prisma,
        db: prisma,
        user,
    };
}

export type Context = Awaited<ReturnType<typeof createContext>>;
