'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface BarChartProps {
    title: string;
    data: { label: string; value: number; }[];
    className?: string;
}

export function BarChart({ title, data, className }: BarChartProps) {
    const maxValue = Math.max(...data.map(d => d.value));

    return (
        <Card className={cn("", className)}>
            <CardHeader className="pb-2">
                <CardTitle className="text-xs font-medium text-muted-foreground uppercase tracking-widest">
                    {title}
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex items-end justify-between gap-2 h-40">
                    {data.map((item, index) => {
                        const height = (item.value / maxValue) * 100;
                        return (
                            <div key={index} className="flex flex-col items-center flex-1 gap-2">
                                <div className="w-full flex flex-col items-center justify-end h-32">
                                    <span className="text-xs text-gold font-semibold mb-1">
                                        {item.value}
                                    </span>
                                    <div
                                        className="w-full max-w-[40px] bg-gradient-to-t from-gold-600 to-gold-400 rounded-t-lg transition-all duration-500"
                                        style={{
                                            height: `${height}%`,
                                            boxShadow: '0 0 15px rgba(212, 168, 83, 0.3)',
                                        }}
                                    />
                                </div>
                                <span className="text-xs text-muted-foreground truncate w-full text-center">
                                    {item.label}
                                </span>
                            </div>
                        );
                    })}
                </div>
            </CardContent>
        </Card>
    );
}
