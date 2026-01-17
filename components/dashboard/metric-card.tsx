import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface MetricCardProps {
    title: string;
    value: string;
    description?: string;
    icon: LucideIcon;
    trend?: "up" | "down" | "neutral";
    trendValue?: string;
    className?: string;
    showChart?: boolean;
}

export function MetricCard({
    title,
    value,
    description,
    icon: Icon,
    trend = "neutral",
    trendValue,
    className,
    showChart = true,
}: MetricCardProps) {
    const isPositive = trend === "up";
    const strokeColor = isPositive ? "#4ADE80" : "#F87171";

    // SVG sparkline path
    const chartPath = isPositive
        ? "M0,30 Q15,28 30,25 T60,20 T90,10 T120,15 T150,8"
        : "M0,10 Q15,12 30,15 T60,20 T90,25 T120,22 T150,28";

    return (
        <Card className={cn("relative overflow-hidden group", className)}>
            {/* Chart Background */}
            {showChart && (
                <div className="absolute inset-x-0 bottom-0 h-20 opacity-30 pointer-events-none">
                    <svg viewBox="0 0 150 40" className="w-full h-full" preserveAspectRatio="none">
                        <defs>
                            <linearGradient id={`chartGrad-${title}`} x1="0%" y1="0%" x2="0%" y2="100%">
                                <stop offset="0%" stopColor={strokeColor} stopOpacity="0.3" />
                                <stop offset="100%" stopColor={strokeColor} stopOpacity="0" />
                            </linearGradient>
                        </defs>
                        <path
                            d={`${chartPath} V40 H0 Z`}
                            fill={`url(#chartGrad-${title})`}
                        />
                        <path
                            d={chartPath}
                            fill="none"
                            stroke={strokeColor}
                            strokeWidth="2"
                            strokeLinecap="round"
                        />
                    </svg>
                </div>
            )}

            <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2 relative z-10">
                <div className="space-y-1">
                    <CardTitle className="text-xs font-medium text-muted-foreground uppercase tracking-widest">
                        {title}
                    </CardTitle>
                </div>
                <div className="p-2.5 rounded-xl bg-gold/10 border border-gold/20 text-gold">
                    <Icon className="h-4 w-4" />
                </div>
            </CardHeader>

            <CardContent className="relative z-10">
                <div className="text-3xl font-bold text-white tracking-tight">{value}</div>
                {(description || trendValue) && (
                    <div className="mt-2 flex items-center gap-2">
                        {trendValue && (
                            <span className={cn(
                                "text-xs font-semibold px-2 py-0.5 rounded-full",
                                isPositive
                                    ? "bg-signal-green-light text-signal-green-DEFAULT"
                                    : "bg-signal-red-light text-signal-red-DEFAULT"
                            )}>
                                {trend === "up" ? "↑" : "↓"} {trendValue}
                            </span>
                        )}
                        <span className="text-xs text-muted-foreground">{description}</span>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
