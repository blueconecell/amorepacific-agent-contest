"use client";

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AlertTriangle, TrendingDown, ArrowRight, DollarSign, MessageCircle } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export default function StrategyFeed() {
    return (
        <div className="space-y-6 max-w-5xl mx-auto">
            <div className="flex flex-col gap-1">
                <h1 className="text-3xl font-bold tracking-tight">AI Strategy Feed</h1>
                <p className="text-muted-foreground">Deep dive into agent analysis and strategic recommendations.</p>
            </div>

            <div className="grid gap-6">
                {/* Strategy Card 1: Critical */}
                <Card className="border-l-4 border-l-red-500 bg-card/50">
                    <CardHeader className="pb-3">
                        <div className="flex justify-between items-start">
                            <div className="flex items-center gap-2">
                                <Badge variant="destructive" className="bg-red-500 hover:bg-red-600">CRITICAL</Badge>
                                <span className="text-sm text-muted-foreground">2026-01-03 14:30</span>
                            </div>
                            <Badge variant="outline">Sentinel-01</Badge>
                        </div>
                        <CardTitle className="text-xl mt-2 flex items-center gap-2">
                            <AlertTriangle className="text-red-500 w-5 h-5" />
                            Wait! Ranking Drop Detected (Laneige Lip Mask)
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="p-4 bg-muted/50 rounded-md">
                            <p className="font-semibold text-sm mb-2">Analysis Result:</p>
                            <p className="text-sm text-muted-foreground">
                                Competitor B (Brand X) started a "Flash Deal" at 2:00 PM, lowering price by 25%.
                                This caused their sales velocity to spike, pushing Laneige down by 3 ranks.
                            </p>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="border rounded-md p-3">
                                <p className="text-xs font-semibold mb-2 flex items-center gap-1">
                                    <DollarSign className="w-3 h-3" /> Price Correlation
                                </p>
                                {/* Placeholder for small chart */}
                                <div className="h-24 bg-gradient-to-t from-red-500/20 to-transparent flex items-end justify-between px-2 pb-1">
                                    <div className="w-2 bg-blue-400 h-[80%]" />
                                    <div className="w-2 bg-blue-400 h-[80%]" />
                                    <div className="w-2 bg-blue-400 h-[80%]" />
                                    <div className="w-2 bg-blue-400 h-[60%]" />
                                    <div className="w-2 bg-red-400 h-[40%]" />
                                </div>
                                <p className="text-[10px] text-center mt-1 text-muted-foreground">Price vs Rank</p>
                            </div>
                            <div className="border rounded-md p-3">
                                <p className="text-xs font-semibold mb-2 flex items-center gap-1">
                                    <MessageCircle className="w-3 h-3" /> Keyword Shift
                                </p>
                                <div className="h-24 flex flex-wrap gap-1 content-center">
                                    <span className="text-xs bg-muted px-1 rounded">expensive</span>
                                    <span className="text-xs bg-muted px-1 rounded">better_deal</span>
                                    <span className="text-xs bg-red-100 text-red-800 px-1 rounded font-bold">competitor_sale</span>
                                    <span className="text-xs bg-muted px-1 rounded">switch</span>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                    <Separator />
                    <CardFooter className="pt-4 bg-red-500/5">
                        <div className="w-full flex items-center justify-between">
                            <div className="space-y-1">
                                <p className="text-sm font-semibold text-foreground">Recommended Action Plan</p>
                                <p className="text-xs text-muted-foreground">Strategist Confidence: 94%</p>
                            </div>
                            <div className="flex gap-2">
                                <Button variant="outline" size="sm">Ignore</Button>
                                <Button size="sm" className="bg-red-600 hover:bg-red-700 text-white gap-2">
                                    <DollarSign className="w-4 h-4" /> Issue $5 Coupon
                                </Button>
                            </div>
                        </div>
                    </CardFooter>
                </Card>

                {/* Strategy Card 2: Warning */}
                <Card className="border-l-4 border-l-yellow-500 bg-card/50">
                    <CardHeader className="pb-3">
                        <div className="flex justify-between items-start">
                            <div className="flex items-center gap-2">
                                <Badge variant="secondary" className="bg-yellow-500/20 text-yellow-500 hover:bg-yellow-500/30">WARNING</Badge>
                                <span className="text-sm text-muted-foreground">2026-01-03 09:15</span>
                            </div>
                            <Badge variant="outline">Guardian-03</Badge>
                        </div>
                        <CardTitle className="text-xl mt-2 flex items-center gap-2">
                            <TrendingDown className="text-yellow-500 w-5 h-5" />
                            Sentiment Degradation (Water Sleeping Mask)
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <p className="text-sm text-muted-foreground">
                            Recent 20 reviews show a trend of complaints regarding "scent change". Expected impact on rating: -0.2 stars within 3 days.
                        </p>
                    </CardContent>
                    <Separator />
                    <CardFooter className="pt-4 bg-yellow-500/5">
                        <div className="w-full flex items-center justify-between">
                            <div className="space-y-1">
                                <p className="text-sm font-semibold text-foreground">Suggested Response</p>
                            </div>
                            <Button size="sm" className="bg-yellow-600 hover:bg-yellow-700 text-white gap-2">
                                Check Production Logs
                            </Button>
                        </div>
                    </CardFooter>
                </Card>
            </div>
        </div>
    );
}
