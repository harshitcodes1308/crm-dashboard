import { randomBytes, scryptSync, timingSafeEqual } from 'crypto';
import { PrismaClient } from '@prisma/client';

// Password hashing using scrypt (Node.js built-in)
export function hashPassword(password: string): string {
    const salt = randomBytes(16).toString('hex');
    const hash = scryptSync(password, salt, 64).toString('hex');
    return `${salt}:${hash}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
    const [salt, hash] = storedHash.split(':');
    const hashBuffer = Buffer.from(hash, 'hex');
    const suppliedHashBuffer = scryptSync(password, salt, 64);
    return timingSafeEqual(hashBuffer, suppliedHashBuffer);
}

// Session management
export function generateSessionToken(): string {
    return randomBytes(32).toString('hex');
}

export async function createSession(
    prisma: PrismaClient,
    userId: string
): Promise<{ token: string; expiresAt: Date }> {
    const token = generateSessionToken();
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days

    await prisma.session.create({
        data: {
            userId,
            token,
            expiresAt,
        },
    });

    return { token, expiresAt };
}

export async function validateSession(
    prisma: PrismaClient,
    token: string
): Promise<{ id: string; email: string; name: string; role: string; companyId: string } | null> {
    if (!token) return null;

    const session = await prisma.session.findUnique({
        where: { token },
        include: { user: true },
    });

    if (!session) return null;
    if (new Date() > session.expiresAt) {
        // Session expired, delete it
        await prisma.session.delete({ where: { id: session.id } });
        return null;
    }

    return {
        id: session.user.id,
        email: session.user.email,
        name: session.user.name,
        role: session.user.role,
        companyId: session.user.companyId,
    };
}

export async function deleteSession(prisma: PrismaClient, token: string): Promise<void> {
    await prisma.session.deleteMany({ where: { token } });
}
