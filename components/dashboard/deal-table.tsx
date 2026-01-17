'use client';

import { trpc } from "@/lib/trpc";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { ExternalLink, Info, Loader2 } from "lucide-react";
import { format, formatDistanceToNow } from "date-fns";

interface Deal {
    id: string;
    name: string;
    value: number;
    stage: string;
    expectedCloseDate: Date;
    aiConfidence: number | null;
    aiReasoning: string | null;
    contact: {
        companyName: string;
    };
}

export function DealTable() {
    const { data: deals, isLoading, error } = trpc.deals.getClosingThisWeek.useQuery();

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-48">
                <Loader2 className="h-6 w-6 animate-spin text-gold" />
            </div>
        );
    }

    if (error || !deals) {
        return (
            <div className="text-center py-12 text-muted-foreground">
                Failed to load deals
            </div>
        );
    }

    return (
        <div className="rounded-2xl border border-white/5 bg-card overflow-hidden">
            <Table>
                <TableHeader>
                    <TableRow className="border-white/5 hover:bg-transparent">
                        <TableHead className="text-muted-foreground font-medium">Deal & Company</TableHead>
                        <TableHead className="text-muted-foreground font-medium">Value</TableHead>
                        <TableHead className="text-muted-foreground font-medium">Expected Close</TableHead>
                        <TableHead className="text-muted-foreground font-medium">Stage</TableHead>
                        <TableHead className="text-muted-foreground font-medium">AI Signal</TableHead>
                        <TableHead className="text-right text-muted-foreground font-medium">Action</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {deals.map((deal: Deal) => (
                        <TableRow key={deal.id} className="border-white/5 hover:bg-white/5 transition-colors group">
                            <TableCell className="py-4">
                                <div className="flex flex-col">
                                    <span className="font-medium text-white group-hover:text-gold transition-colors">{deal.name}</span>
                                    <span className="text-xs text-muted-foreground">{deal.contact.companyName}</span>
                                </div>
                            </TableCell>
                            <TableCell className="text-white font-mono py-4">
                                ${deal.value.toLocaleString()}
                            </TableCell>
                            <TableCell className="py-4">
                                <div className="flex flex-col">
                                    <span className="text-white">{format(new Date(deal.expectedCloseDate), 'MMM d')}</span>
                                    <span className="text-xs text-muted-foreground">
                                        {formatDistanceToNow(new Date(deal.expectedCloseDate), { addSuffix: true })}
                                    </span>
                                </div>
                            </TableCell>
                            <TableCell className="py-4">
                                <Badge variant="outline" className="border-gold/30 text-gold bg-gold/10">{deal.stage}</Badge>
                            </TableCell>
                            <TableCell className="py-4">
                                <div className="flex items-center gap-2 group/ai relative">
                                    {deal.aiConfidence && deal.aiConfidence > 0.7 ? (
                                        <Badge className="bg-signal-green-light border border-signal-green-DEFAULT/20 text-signal-green-DEFAULT">High</Badge>
                                    ) : deal.aiConfidence && deal.aiConfidence > 0.4 ? (
                                        <Badge className="bg-signal-blue-light border border-signal-blue-DEFAULT/20 text-signal-blue-DEFAULT">Medium</Badge>
                                    ) : (
                                        <Badge className="bg-signal-red-light border border-signal-red-DEFAULT/20 text-signal-red-DEFAULT">Risk</Badge>
                                    )}
                                    {deal.aiReasoning && (
                                        <div className="absolute left-full ml-2 w-64 p-3 bg-[#1a1a1a] text-white text-xs rounded-xl border border-white/10 opacity-0 group-hover/ai:opacity-100 transition-opacity z-50 pointer-events-none shadow-xl">
                                            <div className="font-semibold text-gold mb-1 flex items-center gap-1.5">
                                                <div className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse" />
                                                AI Reasoning
                                            </div>
                                            {deal.aiReasoning}
                                        </div>
                                    )}
                                    <Info className="h-3.5 w-3.5 text-muted-foreground hover:text-gold cursor-help transition-colors" />
                                </div>
                            </TableCell>
                            <TableCell className="text-right py-4">
                                <Button size="sm" variant="ghost" className="text-muted-foreground hover:text-gold hover:bg-gold/10 h-8 w-8 p-0 rounded-lg">
                                    <ExternalLink className="h-4 w-4" />
                                </Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}
