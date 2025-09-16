import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Cow, MilkProduction, Invoice } from "@/entities/all";
import { Users, Droplets, FileText, DollarSign, TrendingUp, BarChart2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { format } from "date-fns";

const StatCard = ({ title, value, icon: Icon, color }) => (
  <Card>
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-sm font-medium text-gray-500">{title}</CardTitle>
      <Icon className={`w-5 h-5 ${color}`} />
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-bold">{value}</div>
    </CardContent>
  </Card>
);

const ProductionChart = ({ data }) => (
  <Card className="col-span-1 lg:col-span-2">
    <CardHeader>
      <CardTitle>Milk Production Overview (Last 7 Days)</CardTitle>
    </CardHeader>
    <CardContent className="h-80">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
          <defs>
            <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <XAxis dataKey="name" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip 
            contentStyle={{ 
              borderRadius: '0.5rem', 
              border: '1px solid #e2e8f0',
              boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)' 
            }}
          />
          <Area type="monotone" dataKey="yield" stroke="#10b981" fillOpacity={1} fill="url(#colorUv)" />
        </AreaChart>
      </ResponsiveContainer>
    </CardContent>
  </Card>
);

export default function Dashboard() {
    const [stats, setStats] = useState({ herdCount: 0, avgYield: 0, totalRevenue: 0 });
    const [recentInvoices, setRecentInvoices] = useState([]);
    const [productionData, setProductionData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            const [cows, productions, invoices] = await Promise.all([
                Cow.list(),
                MilkProduction.list('-date', 100),
                Invoice.list('-issue_date', 5)
            ]);

            const herdCount = cows.length;
            const totalYield = productions.reduce((acc, p) => acc + p.total_yield, 0);
            const avgYield = productions.length > 0 ? (totalYield / productions.length).toFixed(1) : 0;
            const totalRevenue = invoices.filter(i => i.status === 'Paid').reduce((acc, i) => acc + i.total_amount, 0);

            setStats({ herdCount, avgYield, totalRevenue: totalRevenue.toFixed(2) });
            setRecentInvoices(invoices);
            
            // Prepare production data for chart (last 7 days)
            const last7Days = Array(7).fill(0).map((_, i) => {
                const d = new Date();
                d.setDate(d.getDate() - i);
                return d.toISOString().split('T')[0];
            }).reverse();

            const chartData = last7Days.map(dateStr => {
                const dayProductions = productions.filter(p => p.date === dateStr);
                const dayYield = dayProductions.reduce((sum, p) => sum + p.total_yield, 0);
                return {
                    name: format(new Date(dateStr), 'MMM d'),
                    yield: dayYield
                };
            });
            setProductionData(chartData);

            setLoading(false);
        };
        fetchData();
    }, []);

    if (loading) {
        return <div>Loading dashboard...</div>;
    }

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-6">
                <StatCard title="Total Herd" value={stats.herdCount} icon={Users} color="text-blue-500" />
                <StatCard title="Avg. Daily Yield" value={`${stats.avgYield} L`} icon={Droplets} color="text-green-500" />
                <StatCard title="Total Revenue (Paid)" value={`$${stats.totalRevenue}`} icon={DollarSign} color="text-emerald-500" />
                <StatCard title="Health Alerts" value="3" icon={TrendingUp} color="text-red-500" />
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
                <ProductionChart data={productionData} />
                <Card className="col-span-1">
                    <CardHeader>
                        <CardTitle>Recent Invoices</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Customer</TableHead>
                                    <TableHead>Amount</TableHead>
                                    <TableHead>Status</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {recentInvoices.map(invoice => (
                                    <TableRow key={invoice.id}>
                                        <TableCell>
                                            <div className="font-medium">{invoice.customer_name}</div>
                                            <div className="text-xs text-gray-500">#{invoice.invoice_number}</div>
                                        </TableCell>
                                        <TableCell>${invoice.total_amount.toFixed(2)}</TableCell>
                                        <TableCell>
                                            <Badge variant={invoice.status === 'Paid' ? 'default' : 'secondary'}
                                                className={`${
                                                    invoice.status === 'Paid' ? 'bg-green-100 text-green-700' :
                                                    invoice.status === 'Sent' ? 'bg-blue-100 text-blue-700' :
                                                    'bg-gray-100 text-gray-700'
                                                }`}
                                            >{invoice.status}</Badge>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
        </motion.div>
    );
}