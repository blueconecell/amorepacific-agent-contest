"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Download, FileSpreadsheet, Filter } from "lucide-react";

export default function Reports() {
    const [isExporting, setIsExporting] = useState(false);

    const handleExport = () => {
        setIsExporting(true);
        // Simulate API call
        setTimeout(() => setIsExporting(false), 2000);
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-1">
                <h1 className="text-3xl font-bold tracking-tight">Reports & Export</h1>
                <p className="text-muted-foreground">Download standardized performance reports.</p>
            </div>

            {/* Filter Section */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-base">
                        <Filter className="w-4 h-4" /> Report Configuration
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Date Range</label>
                            <Select defaultValue="7d">
                                <SelectTrigger>
                                    <SelectValue placeholder="Select range" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="7d">Last 7 Days</SelectItem>
                                    <SelectItem value="30d">Last 30 Days</SelectItem>
                                    <SelectItem value="mtd">Month to Date</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Category</label>
                            <Select defaultValue="all">
                                <SelectTrigger>
                                    <SelectValue placeholder="Select category" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">All Categories</SelectItem>
                                    <SelectItem value="lip">Lip Care</SelectItem>
                                    <SelectItem value="skin">Skincare</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Report Type</label>
                            <Select defaultValue="performance">
                                <SelectTrigger>
                                    <SelectValue placeholder="Select type" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="performance">Daily Performance</SelectItem>
                                    <SelectItem value="competitor">Competitor Analysis</SelectItem>
                                    <SelectItem value="keyword">Keyword Ranking</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="flex items-end">
                            <Button
                                className="w-full gap-2 bg-green-600 hover:bg-green-700 text-white"
                                onClick={handleExport}
                                disabled={isExporting}
                            >
                                {isExporting ? (
                                    "Generating..."
                                ) : (
                                    <>
                                        <FileSpreadsheet className="w-4 h-4" /> Export Excel
                                    </>
                                )}
                            </Button>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Preview Section */}
            <Card>
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <div>
                            <CardTitle>Data Preview</CardTitle>
                            <CardDescription>Showing top 5 rows of selected data</CardDescription>
                        </div>
                        <Button variant="outline" size="sm" className="gap-2">
                            <Download className="w-4 h-4" /> Download raw CSV
                        </Button>
                    </div>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Date</TableHead>
                                <TableHead>Product Name</TableHead>
                                <TableHead>Category</TableHead>
                                <TableHead className="text-right">Rank</TableHead>
                                <TableHead className="text-right">Price</TableHead>
                                <TableHead className="text-right">Est. Sales</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            <TableRow>
                                <TableCell>2026-01-03</TableCell>
                                <TableCell className="font-medium">Laneige Lip Sleeping Mask</TableCell>
                                <TableCell>Lip Care</TableCell>
                                <TableCell className="text-right">4</TableCell>
                                <TableCell className="text-right">$24.00</TableCell>
                                <TableCell className="text-right">1,240</TableCell>
                            </TableRow>
                            <TableRow>
                                <TableCell>2026-01-03</TableCell>
                                <TableCell className="font-medium">Laneige Water Bank Blue</TableCell>
                                <TableCell>Skincare</TableCell>
                                <TableCell className="text-right">12</TableCell>
                                <TableCell className="text-right">$40.00</TableCell>
                                <TableCell className="text-right">850</TableCell>
                            </TableRow>
                            <TableRow>
                                <TableCell>2026-01-03</TableCell>
                                <TableCell className="font-medium">Competitor B Lip Balm</TableCell>
                                <TableCell>Lip Care</TableCell>
                                <TableCell className="text-right">1</TableCell>
                                <TableCell className="text-right">$18.99</TableCell>
                                <TableCell className="text-right">2,100</TableCell>
                            </TableRow>
                            <TableRow>
                                <TableCell>2026-01-03</TableCell>
                                <TableCell className="font-medium">Competitor C Serum</TableCell>
                                <TableCell>Skincare</TableCell>
                                <TableCell className="text-right">7</TableCell>
                                <TableCell className="text-right">$35.00</TableCell>
                                <TableCell className="text-right">980</TableCell>
                            </TableRow>
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
