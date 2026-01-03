"use client";

import { RankingChart } from "@/components/dashboard/RankingChart";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowDown, ArrowUp, Activity, Shield, Users, AlertTriangle, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">Real-time market intelligence & agent status.</p>
      </div>

      {/* API / Agent Status Overview */}
      <div className="grid gap-4 md:grid-cols-3">
        {/* KPI 1: Ranking */}
        <Card className="bg-gradient-to-br from-blue-900/20 to-transparent border-blue-500/20">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Laneige Avg. Rank</CardTitle>
            <Activity className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">#4.2</div>
            <p className="text-xs text-muted-foreground pt-1 flex items-center gap-1">
              <span className="text-green-500 flex items-center">
                <ArrowUp className="w-3 h-3" /> +2.1
              </span>
              from yesterday
            </p>
          </CardContent>
        </Card>

        {/* KPI 2: Share of Voice */}
        <Card className="bg-gradient-to-br from-purple-900/20 to-transparent border-purple-500/20">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Category SoV (Top 10)</CardTitle>
            <Users className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">18.5%</div>
            <p className="text-xs text-muted-foreground pt-1 flex items-center gap-1">
              <span className="text-red-500 flex items-center">
                <ArrowDown className="w-3 h-3" /> -1.2%
              </span>
              competitor B aggressive
            </p>
          </CardContent>
        </Card>

        {/* KPI 3: Agent Status */}
        <Card className="bg-gradient-to-br from-emerald-900/20 to-transparent border-emerald-500/20">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Agents</CardTitle>
            <Shield className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="flex gap-2 mt-1">
              <Badge variant="outline" className="border-emerald-500 text-emerald-500 bg-emerald-500/10">Sentinel</Badge>
              <Badge variant="outline" className="border-emerald-500 text-emerald-500 bg-emerald-500/10">Guardian</Badge>
              <Badge variant="outline" className="border-blue-500 text-blue-500 bg-blue-500/10">Strategist</Badge>
            </div>
            <p className="text-xs text-muted-foreground pt-2">
              All systems operational. Next cycle in 5m.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Area */}
      <div className="grid gap-6 md:grid-cols-7">

        {/* Left: Chart (4 columns) */}
        <Card className="col-span-4 bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Global Ranking Trend</CardTitle>
                <CardDescription>Laneige vs Competitors (7 Days)</CardDescription>
              </div>
              <Badge variant="secondary" className="bg-blue-500/10 text-blue-400">Live Updates</Badge>
            </div>
          </CardHeader>
          <CardContent className="pl-2">
            <RankingChart />
          </CardContent>
        </Card>

        {/* Right: AI Insights (3 columns) */}
        <Card className="col-span-3 bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-yellow-500" />
              Active AI Insights
            </CardTitle>
            <CardDescription>Latest anomalies and strategic recommendations</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* Insight Item 1 */}
              <div className="p-3 rounded-lg border border-red-500/30 bg-red-500/5 hover:bg-red-500/10 transition-colors cursor-pointer">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-red-500" />
                    <span className="text-sm font-semibold text-red-400">Critical Alert</span>
                  </div>
                  <span className="text-xs text-muted-foreground">10m ago</span>
                </div>
                <p className="text-sm font-medium text-foreground">Rank Drop Detected (-3)</p>
                <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                  Competitor B launched a 20% discount flash sale. Recommend matching coupon strategy immediately.
                </p>
              </div>

              {/* Insight Item 2 */}
              <div className="p-3 rounded-lg border border-yellow-500/30 bg-yellow-500/5 hover:bg-yellow-500/10 transition-colors cursor-pointer">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Activity className="w-4 h-4 text-yellow-500" />
                    <span className="text-sm font-semibold text-yellow-400">Warning</span>
                  </div>
                  <span className="text-xs text-muted-foreground">2h ago</span>
                </div>
                <p className="text-sm font-medium text-foreground">Review Sentiment Shift</p>
                <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                  Negative keywords about "fragrance" increasing in recent 50 reviews. Check production batch #221.
                </p>
              </div>

              {/* Insight Item 3 */}
              <div className="p-3 rounded-lg border border-blue-500/30 bg-blue-500/5 hover:bg-blue-500/10 transition-colors cursor-pointer">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-blue-500" />
                    <span className="text-sm font-semibold text-blue-400">Opportunity</span>
                  </div>
                  <span className="text-xs text-muted-foreground">5h ago</span>
                </div>
                <p className="text-sm font-medium text-foreground">Competitor C Stockout</p>
                <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                  Competitor C's serum is out of stock. Recommend increasing ad spend by 15% to capture traffic.
                </p>
              </div>

            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
