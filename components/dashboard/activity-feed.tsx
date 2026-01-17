'use client';

import { trpc } from "@/lib/trpc";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, AlertCircle, RefreshCw, Loader2 } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface EventLog {
    id: string;
    type: string;
    oldValue: string | null;
    newValue: string | null;
    timestamp: Date;
    userId: string;
    deal: {
        name: string;
    } | null;
}

export function ActivityFeed() {
    const { data: logs, isLoading, error } = trpc.activities.getRecentLogs.useQuery();

    if (isLoading) {
        return (
            <Card>
                <CardHeader>
                    <CardTitle className="text-sm font-medium flex items-center gap-2 text-muted-foreground">
                        <Activity className="h-4 w-4 text-gold" />
                        Recent Activity
                    </CardTitle>
                </CardHeader>
                <CardContent className="flex items-center justify-center h-32">
                    <Loader2 className="h-5 w-5 animate-spin text-gold" />
                </CardContent>
            </Card>
        );
    }

    if (error || !logs) {
        return (
            <Card>
                <CardHeader>
                    <CardTitle className="text-sm font-medium text-muted-foreground">Recent Activity</CardTitle>
                </CardHeader>
                <CardContent className="text-center py-8 text-muted-foreground">
                    Failed to load activity
                </CardContent>
            </Card>
        );
    }

    return (
        <Card>
            <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2 text-muted-foreground uppercase tracking-widest">
                    <Activity className="h-4 w-4 text-gold" />
                    Recent Activity
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
                {logs.slice(0, 5).map((log: EventLog) => {
                    let Icon = Activity;
                    let iconColor = "text-gold";

                    if (log.type === 'StageChange') {
                        Icon = RefreshCw;
                        iconColor = "text-signal-blue-DEFAULT";
                    } else if (log.type === 'ValueUpdate') {
                        Icon = AlertCircle;
                        iconColor = "text-signal-green-DEFAULT";
                    }

                    return (
                        <div key={log.id} className="flex gap-3 items-start p-3 rounded-xl hover:bg-white/5 transition-colors group">
                            <div className="h-8 w-8 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center shrink-0 group-hover:border-gold/20 transition-colors">
                                <Icon className={`h-4 w-4 ${iconColor}`} />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm text-white leading-relaxed">
                                    {log.type === 'StageChange' && log.deal ? (
                                        <>Moved <span className="font-medium text-gold">{log.deal.name}</span> to {log.newValue}</>
                                    ) : log.type === 'ValueUpdate' && log.deal ? (
                                        <>Updated <span className="font-medium">{log.deal.name}</span> value</>
                                    ) : (
                                        <>Event on {log.deal?.name || 'Unknown'}</>
                                    )}
                                </p>
                                <p className="text-xs text-muted-foreground mt-1">
                                    {formatDistanceToNow(new Date(log.timestamp), { addSuffix: true })}
                                </p>
                            </div>
                        </div>
                    );
                })}
            </CardContent>
        </Card>
    );
}
