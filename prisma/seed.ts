import { PrismaClient } from '@prisma/client';
import { randomBytes, scryptSync } from 'crypto';

const prisma = new PrismaClient();

// Simple password hash function (for demo - use bcrypt in production)
function hashPassword(password: string): string {
    const salt = randomBytes(16).toString('hex');
    const hash = scryptSync(password, salt, 64).toString('hex');
    return `${salt}:${hash}`;
}

async function main() {
    console.log('🌱 Seeding database...');

    // Clean existing data
    await prisma.eventLog.deleteMany();
    await prisma.activity.deleteMany();
    await prisma.deal.deleteMany();
    await prisma.contact.deleteMany();
    await prisma.session.deleteMany();
    await prisma.user.deleteMany();
    await prisma.company.deleteMany();

    // Create Company
    const company = await prisma.company.create({
        data: {
            id: 'company-1',
            name: 'SalesTech Inc.',
        },
    });
    console.log('✅ Company created');

    // Create Users
    const founder = await prisma.user.create({
        data: {
            id: 'user-1',
            email: 'rahul@salestech.com',
            passwordHash: hashPassword('password123'),
            name: 'Rahul Verma',
            role: 'FOUNDER',
            companyId: company.id,
        },
    });

    const salesManager = await prisma.user.create({
        data: {
            id: 'user-2',
            email: 'priya@salestech.com',
            passwordHash: hashPassword('password123'),
            name: 'Priya Sharma',
            role: 'SALES_MANAGER',
            companyId: company.id,
        },
    });
    console.log('✅ Users created');

    // Create Contacts
    const contacts = await Promise.all([
        prisma.contact.create({
            data: {
                id: 'contact-1',
                companyId: company.id,
                companyName: 'AlphaTech',
                contactName: 'John Smith',
                email: 'john@alphatech.com',
                phone: '+1 555-0123',
                lifecycleStage: 'Prospect',
                ownerId: founder.id,
            },
        }),
        prisma.contact.create({
            data: {
                id: 'contact-2',
                companyId: company.id,
                companyName: 'BetaCorp',
                contactName: 'Sarah Johnson',
                email: 'sarah@betacorp.com',
                phone: '+1 555-0124',
                lifecycleStage: 'Lead',
                ownerId: salesManager.id,
            },
        }),
        prisma.contact.create({
            data: {
                id: 'contact-3',
                companyId: company.id,
                companyName: 'GammaIO',
                contactName: 'Michael Chen',
                email: 'michael@gammaio.com',
                phone: '+1 555-0125',
                lifecycleStage: 'Customer',
                ownerId: founder.id,
            },
        }),
        prisma.contact.create({
            data: {
                id: 'contact-4',
                companyId: company.id,
                companyName: 'DeltaSoft',
                contactName: 'Emily Davis',
                email: 'emily@deltasoft.com',
                phone: '+1 555-0126',
                lifecycleStage: 'Prospect',
                ownerId: salesManager.id,
            },
        }),
    ]);
    console.log('✅ Contacts created');

    // Create Deals with expected close dates this week
    const now = new Date();
    const thisWeekEnd = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);

    const deals = await Promise.all([
        prisma.deal.create({
            data: {
                id: 'deal-1',
                companyId: company.id,
                contactId: contacts[0].id,
                name: 'AlphaTech Annual Plan',
                value: 120000,
                stage: 'Negotiation',
                expectedCloseDate: new Date(now.getTime() + 2 * 24 * 60 * 60 * 1000),
                aiConfidence: 0.85,
                aiReasoning: 'High engagement: 5 meetings in last week, positive email sentiment, decision maker involved.',
            },
        }),
        prisma.deal.create({
            data: {
                id: 'deal-2',
                companyId: company.id,
                contactId: contacts[1].id,
                name: 'BetaCorp Enterprise License',
                value: 75000,
                stage: 'Proposal',
                expectedCloseDate: new Date(now.getTime() + 4 * 24 * 60 * 60 * 1000),
                aiConfidence: 0.62,
                aiReasoning: 'Moderate activity, awaiting budget approval. Follow-up needed.',
            },
        }),
        prisma.deal.create({
            data: {
                id: 'deal-3',
                companyId: company.id,
                contactId: contacts[2].id,
                name: 'GammaIO Expansion',
                value: 95000,
                stage: 'Closing',
                expectedCloseDate: new Date(now.getTime() + 1 * 24 * 60 * 60 * 1000),
                aiConfidence: 0.92,
                aiReasoning: 'Verbal commitment received, contract under legal review.',
            },
        }),
        prisma.deal.create({
            data: {
                id: 'deal-4',
                companyId: company.id,
                contactId: contacts[3].id,
                name: 'DeltaSoft Pilot Program',
                value: 35000,
                stage: 'Discovery',
                expectedCloseDate: new Date(now.getTime() + 5 * 24 * 60 * 60 * 1000),
                aiConfidence: 0.35,
                aiReasoning: 'Early stage, limited engagement. Needs qualification call.',
            },
        }),
    ]);
    console.log('✅ Deals created');

    // Create Activities
    await Promise.all([
        prisma.activity.create({
            data: {
                dealId: deals[0].id,
                type: 'Meeting',
                date: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000),
                status: 'Completed',
                notes: 'Discussed pricing and timeline',
            },
        }),
        prisma.activity.create({
            data: {
                dealId: deals[0].id,
                type: 'Email',
                date: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000),
                status: 'Completed',
                notes: 'Sent proposal document',
            },
        }),
        prisma.activity.create({
            data: {
                dealId: deals[1].id,
                type: 'Call',
                date: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000),
                status: 'Completed',
                notes: 'Budget discussion',
            },
        }),
        prisma.activity.create({
            data: {
                dealId: deals[2].id,
                type: 'Meeting',
                date: new Date(),
                status: 'Scheduled',
                notes: 'Contract signing',
            },
        }),
    ]);
    console.log('✅ Activities created');

    // Create Event Logs
    await Promise.all([
        prisma.eventLog.create({
            data: {
                type: 'StageChange',
                dealId: deals[0].id,
                oldValue: 'Proposal',
                newValue: 'Negotiation',
                userId: founder.id,
            },
        }),
        prisma.eventLog.create({
            data: {
                type: 'DealCreated',
                dealId: deals[3].id,
                newValue: 'Discovery',
                userId: salesManager.id,
            },
        }),
    ]);
    console.log('✅ Event logs created');

    console.log('🎉 Seed completed successfully!');
}

main()
    .catch((e) => {
        console.error('❌ Seed failed:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
