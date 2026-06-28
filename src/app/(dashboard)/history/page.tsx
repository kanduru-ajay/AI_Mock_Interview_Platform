"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Clock, ArrowRight, Filter } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/page-header";
import { GradientText } from "@/components/shared/gradient-text";
import { EmptyState } from "@/components/shared/empty-state";

const interviews = [
  {
    id: "1",
    title: "Technical Interview - Data Structures",
    type: "Technical",
    difficulty: "Medium",
    score: 85,
    date: "2 hours ago",
    duration: "30 min",
  },
  {
    id: "2",
    title: "HR Interview - Behavioral",
    type: "HR",
    difficulty: "Easy",
    score: 92,
    date: "1 day ago",
    duration: "15 min",
  },
  {
    id: "3",
    title: "Coding Interview - Algorithms",
    type: "Coding",
    difficulty: "Hard",
    score: 78,
    date: "2 days ago",
    duration: "45 min",
  },
  {
    id: "4",
    title: "System Design Interview",
    type: "System Design",
    difficulty: "Hard",
    score: 70,
    date: "5 days ago",
    duration: "60 min",
  },
];

export default function HistoryPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Interview History"
        description="Review your past interview sessions and track your progress"
      >
        <Button variant="outline">
          <Filter className="mr-2 h-4 w-4" />
          Filter
        </Button>
      </PageHeader>

      {interviews.length === 0 ? (
        <EmptyState
          icon={Clock}
          title="No interviews yet"
          description="Start your first interview to see your history here"
          action={{
            label: "Start Interview",
            onClick: () => {},
          }}
        />
      ) : (
        <div className="grid gap-4">
          {interviews.map((interview, index) => (
            <motion.div
              key={interview.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="rounded-full bg-primary/10 p-3">
                        <Clock className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">{interview.title}</h3>
                        <div className="flex items-center gap-3 mt-1">
                          <Badge variant="secondary">{interview.type}</Badge>
                          <Badge variant="outline">{interview.difficulty}</Badge>
                          <span className="text-sm text-muted-foreground">{interview.duration}</span>
                          <span className="text-sm text-muted-foreground">{interview.date}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-3xl font-bold">
                          <GradientText>{interview.score}%</GradientText>
                        </p>
                        <p className="text-xs text-muted-foreground">Score</p>
                      </div>
                      <Button variant="ghost" size="icon" asChild>
                        <Link href={`/history/${interview.id}`}>
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
