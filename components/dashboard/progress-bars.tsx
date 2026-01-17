'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface ProgressBarItem {
    label: string;
    value: number;
    total: number;
    color?: string;
}

interface ProgressBarsProps {
    title: string;
    items: ProgressBarItem[];
    className?: string;
}

export function ProgressBars({ title, items, className }: ProgressBarsProps) {
    return (
        <Card className={cn("", className)}>
            <CardHeader className="pb-2">
                <CardTitle className="text-xs font-medium text-muted-foreground uppercase tracking-widest">
                    {title}
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                {items.map((item, index) => {
                    const percentage = (item.value / item.total) * 100;
                    const color = item.color || "#D4A853";

                    return (
                        <div key={index} className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-white font-medium">{item.label}</span>
                                <span className="text-muted-foreground">
                                    {item.value}/{item.total}
                                </span>
                            </div>
                            <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                                <div
                                    className="h-full rounded-full transition-all duration-700"
                                    style={{
                                        width: `${percentage}%`,
                                        backgroundColor: color,
                                        boxShadow: `0 0 10px ${color}40`,
                                    }}
                                />
                            </div>
                        </div>
                    );
                })}
            </CardContent>
        </Card>
    );
}
