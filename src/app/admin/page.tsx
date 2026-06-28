"use client";

import { motion } from "framer-motion";
import { Users, MessageSquare, TrendingUp, DollarSign } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/shared/page-header";

const stats = [
  { title: "Total Users", value: "12,458", change: "+12% this month", icon: Users, color: "text-blue-500" },
  { title: "Total Interviews", value: "48,291", change: "+8% this month", icon: MessageSquare, color: "text-green-500" },
  { title: "Completion Rate", value: "87%", change: "+3% this month", icon: TrendingUp, color: "text-purple-500" },
  { title: "Revenue", value: "$24,580", change: "+15% this month", icon: DollarSign, color: "text-orange-500" },
];

export default function AdminPage() {
  return (
    <div className="space-y-8">
      <PageHeader title="Admin Dashboard" description="Platform overview and analytics" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                  <Icon className={`h-5 w-5 ${stat.color}`} />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <p className="text-xs text-muted-foreground mt-1">{stat.change}</p>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
