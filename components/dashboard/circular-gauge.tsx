'use client';

import { cn } from "@/lib/utils";

interface CircularGaugeProps {
    value: number; // 0-100
    label: string;
    sublabel?: string;
    size?: number;
    strokeWidth?: number;
    className?: string;
}

export function CircularGauge({
    value,
    label,
    sublabel,
    size = 200,
    strokeWidth = 12,
    className,
}: CircularGaugeProps) {
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const offset = circumference - (value / 100) * circumference;

    // Color based on value
    const getColor = () => {
        if (value >= 70) return "#4ADE80"; // Green - High
        if (value >= 40) return "#D4A853"; // Gold - Medium
        return "#F87171"; // Red - Low
    };

    return (
        <div className={cn("flex flex-col items-center justify-center", className)}>
            <div className="relative" style={{ width: size, height: size }}>
                {/* Background circle */}
                <svg
                    className="transform -rotate-90"
                    width={size}
                    height={size}
                >
                    {/* Track */}
                    <circle
                        cx={size / 2}
                        cy={size / 2}
                        r={radius}
                        stroke="rgba(255, 255, 255, 0.1)"
                        strokeWidth={strokeWidth}
                        fill="none"
                    />
                    {/* Progress */}
                    <circle
                        cx={size / 2}
                        cy={size / 2}
                        r={radius}
                        stroke={getColor()}
                        strokeWidth={strokeWidth}
                        fill="none"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        strokeDashoffset={offset}
                        className="transition-all duration-1000 ease-out"
                        style={{
                            filter: `drop-shadow(0 0 8px ${getColor()})`,
                        }}
                    />
                </svg>

                {/* Center content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span
                        className="text-4xl font-bold text-white"
                        style={{ textShadow: `0 0 20px ${getColor()}` }}
                    >
                        {value}%
                    </span>
                    <span className="text-xs text-muted-foreground uppercase tracking-widest mt-1">
                        {label}
                    </span>
                </div>
            </div>

            {sublabel && (
                <p className="text-sm text-muted-foreground mt-4 text-center max-w-[180px]">
                    {sublabel}
                </p>
            )}
        </div>
    );
}
