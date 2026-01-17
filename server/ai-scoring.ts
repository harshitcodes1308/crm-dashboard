import { PrismaClient, Deal, Activity } from '@prisma/client';

export interface AIScore {
    confidence: number; // 0.0 to 1.0
    level: 'High' | 'Medium' | 'Risk';
    reasoning: string;
}

interface DealWithActivities extends Deal {
    activities: Activity[];
}

export async function calculateAIScore(
    prisma: PrismaClient,
    dealId: string
): Promise<AIScore> {
    const deal = await prisma.deal.findUnique({
        where: { id: dealId },
        include: {
            activities: {
                orderBy: { date: 'desc' },
            },
        },
    });

    if (!deal) {
        return { confidence: 0, level: 'Risk', reasoning: 'Deal not found' };
    }

    let score = 0.5; // Base score
    const reasons: string[] = [];

    // Factor 1: Recent activity (last 7 days)
    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const recentActivities = deal.activities.filter(a => a.date >= sevenDaysAgo);

    if (recentActivities.length >= 3) {
        score += 0.15;
        reasons.push(`High engagement: ${recentActivities.length} activities in last week`);
    } else if (recentActivities.length >= 1) {
        score += 0.05;
        reasons.push(`Moderate activity: ${recentActivities.length} recent touchpoint(s)`);
    } else {
        score -= 0.1;
        reasons.push('No recent activity - follow-up needed');
    }

    // Factor 2: Stage progression
    const stageWeights: Record<string, number> = {
        'Discovery': 0,
        'Proposal': 0.1,
        'Negotiation': 0.2,
        'Closing': 0.25,
    };
    score += stageWeights[deal.stage] || 0;

    if (deal.stage === 'Closing') {
        reasons.push('In Closing stage - near completion');
    } else if (deal.stage === 'Negotiation') {
        reasons.push('Active negotiations underway');
    }

    // Factor 3: Days to expected close
    const daysToClose = Math.ceil(
        (deal.expectedCloseDate.getTime() - Date.now()) / (24 * 60 * 60 * 1000)
    );

    if (daysToClose <= 0) {
        score -= 0.1;
        reasons.push('Past expected close date');
    } else if (daysToClose <= 3) {
        score += 0.1;
        reasons.push(`Closing in ${daysToClose} day(s)`);
    } else if (daysToClose > 14) {
        score -= 0.05;
    }

    // Factor 4: Deal value (higher value = more scrutiny needed)
    if (deal.value >= 100000) {
        // High value deals need more evidence
        if (recentActivities.length < 2) {
            score -= 0.1;
            reasons.push('High-value deal with limited recent engagement');
        }
    }

    // Clamp score between 0 and 1
    score = Math.max(0, Math.min(1, score));

    // Determine level
    let level: 'High' | 'Medium' | 'Risk';
    if (score >= 0.7) {
        level = 'High';
    } else if (score >= 0.4) {
        level = 'Medium';
    } else {
        level = 'Risk';
    }

    return {
        confidence: Math.round(score * 100) / 100,
        level,
        reasoning: reasons.slice(0, 2).join('. ') + '.',
    };
}

export async function recalculateAllDealsForCompany(
    prisma: PrismaClient,
    companyId: string
): Promise<void> {
    const deals = await prisma.deal.findMany({
        where: {
            companyId,
            stage: { notIn: ['Closed Won', 'Closed Lost'] },
        },
    });

    for (const deal of deals) {
        const score = await calculateAIScore(prisma, deal.id);
        await prisma.deal.update({
            where: { id: deal.id },
            data: {
                aiConfidence: score.confidence,
                aiReasoning: score.reasoning,
            },
        });
    }
}
