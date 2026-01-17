'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface DonutChartProps {
    title: string;
    value: number;
    total: number;
    label: string;
    className?: string;
}

export function DonutChart({ title, value, total, label, className }: DonutChartProps) {
    const percentage = (value / total) * 100;
    const size = 120;
    const strokeWidth = 10;
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const offset = circumference - (percentage / 100) * circumference;

    return (
        <Card className={cn("", className)}>
            <CardHeader className="pb-2">
                <CardTitle className="text-xs font-medium text-muted-foreground uppercase tracking-widest">
                    {title}
                </CardTitle>
            </CardHeader>
            <CardContent className="flex items-center gap-6">
                <div className="relative" style={{ width: size, height: size }}>
                    <svg className="transform -rotate-90" width={size} height={size}>
                        <circle
                            cx={size / 2}
                            cy={size / 2}
                            r={radius}
                            stroke="rgba(255, 255, 255, 0.1)"
                            strokeWidth={strokeWidth}
                            fill="none"
                        />
                        <circle
                            cx={size / 2}
                            cy={size / 2}
                            r={radius}
                            stroke="#D4A853"
                            strokeWidth={strokeWidth}
                            fill="none"
                            strokeLinecap="round"
                            strokeDasharray={circumference}
                            strokeDashoffset={offset}
                            className="transition-all duration-1000"
                            style={{ filter: 'drop-shadow(0 0 6px rgba(212, 168, 83, 0.5))' }}
                        />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-2xl font-bold text-white">{value.toLocaleString()}</span>
                    </div>
                </div>
                <div className="flex-1">
                    <p className="text-sm text-white font-medium">{label}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                        {percentage.toFixed(0)}% of {total.toLocaleString()}
                    </p>
                </div>
            </CardContent>
        </Card>
    );
}
