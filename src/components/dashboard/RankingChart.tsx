"use client";

import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid, Legend } from "recharts";

const data = [
    { date: "Jan 1", Laneige: 12, CompA: 15, CompB: 8, CompC: 20 },
    { date: "Jan 2", Laneige: 10, CompA: 14, CompB: 9, CompC: 19 },
    { date: "Jan 3", Laneige: 8, CompA: 16, CompB: 8, CompC: 21 },
    { date: "Jan 4", Laneige: 9, CompA: 15, CompB: 9, CompC: 20 },
    { date: "Jan 5", Laneige: 6, CompA: 13, CompB: 10, CompC: 22 },
    { date: "Jan 6", Laneige: 5, CompA: 12, CompB: 11, CompC: 21 },
    { date: "Jan 7", Laneige: 4, CompA: 11, CompB: 12, CompC: 23 },
];

export function RankingChart() {
    return (
        <ResponsiveContainer width="100%" height={350}>
            <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                <XAxis
                    dataKey="date"
                    stroke="#888888"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                />
                <YAxis
                    stroke="#888888"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    reversed
                    domain={[1, 25]}
                />
                <Tooltip
                    contentStyle={{ backgroundColor: "#1f2937", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px" }}
                    itemStyle={{ color: "#e5e7eb" }}
                />
                <Legend wrapperStyle={{ paddingTop: "20px" }} />
                <Line type="monotone" dataKey="Laneige" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 8 }} />
                <Line type="monotone" dataKey="CompA" stroke="#ef4444" strokeWidth={2} dot={false} strokeOpacity={0.7} />
                <Line type="monotone" dataKey="CompB" stroke="#10b981" strokeWidth={2} dot={false} strokeOpacity={0.7} />
                <Line type="monotone" dataKey="CompC" stroke="#f59e0b" strokeWidth={2} dot={false} strokeOpacity={0.7} />
            </LineChart>
        </ResponsiveContainer>
    );
}
