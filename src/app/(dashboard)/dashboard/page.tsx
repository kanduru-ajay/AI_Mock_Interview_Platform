"use client";

import { motion } from "framer-motion";
import {
  TrendingUp,
  Target,
  Award,
  Flame,
  ArrowRight,
  Clock,
  BarChart3,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { PageHeader } from "@/components/shared/page-header";
import { GradientText } from "@/components/shared/gradient-text";

const stats = [
  {
    title: "Total Interviews",
    value: "24",
    change: "+3 this week",
    icon: Target,
    color: "text-blue-500",
  },
  {
    title: "Average Score",
    value: "78%",
    change: "+5% from last month",
    icon: TrendingUp,
    color: "text-green-500",
  },
  {
    title: "Current Streak",
    value: "7 days",
    change: "Keep it up!",
    icon: Flame,
    color: "text-orange-500",
  },
  {
    title: "XP Earned",
    value: "2,450",
    change: "Level 25",
    icon: Award,
    color: "text-purple-500",
  },
];

const recentInterviews = [
  {
    id: "1",
    title: "Technical Interview - Data Structures",
    type: "Technical",
    score: 85,
    date: "2 hours ago",
  },
  {
    id: "2",
    title: "HR Interview - Behavioral",
    type: "HR",
    score: 92,
    date: "1 day ago",
  },
  {
    id: "3",
    title: "Coding Interview - Algorithms",
    type: "Coding",
    score: 78,
    date: "2 days ago",
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Dashboard"
        description="Welcome back! Here's your interview preparation overview."
      >
        <Button asChild>
          <Link href="/interviews/new">
            Start New Interview
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </PageHeader>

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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Performance Overview</CardTitle>
            <CardDescription>Your interview scores over time</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] flex items-center justify-center bg-muted/50 rounded-lg">
              <div className="text-center">
                <BarChart3 className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">Performance chart will be displayed here</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Skill Progress</CardTitle>
            <CardDescription>Track your improvement</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { skill: "Data Structures", progress: 85 },
              { skill: "Algorithms", progress: 72 },
              { skill: "System Design", progress: 65 },
              { skill: "Behavioral", progress: 90 },
              { skill: "Communication", progress: 78 },
            ].map((item) => (
              <div key={item.skill} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>{item.skill}</span>
                  <span className="font-medium">{item.progress}%</span>
                </div>
                <Progress value={item.progress} className="h-2" />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Recent Interviews</CardTitle>
              <CardDescription>Your latest interview sessions</CardDescription>
            </div>
            <Button variant="outline" asChild>
              <Link href="/history">View All</Link>
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentInterviews.map((interview) => (
              <div
                key={interview.id}
                className="flex items-center justify-between p-4 rounded-lg border hover:bg-accent transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="rounded-full bg-primary/10 p-2">
                    <Clock className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">{interview.title}</p>
                    <p className="text-sm text-muted-foreground">{interview.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-2xl font-bold">
                      <GradientText>{interview.score}%</GradientText>
                    </p>
                    <p className="text-xs text-muted-foreground">{interview.type}</p>
                  </div>
                  <Button variant="ghost" size="icon" asChild>
                    <Link href={`/history/${interview.id}`}>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
