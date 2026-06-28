"use client";

import { motion } from "framer-motion";
import { Award, Lock, CheckCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { PageHeader } from "@/components/shared/page-header";
import { ACHIEVEMENTS } from "@/lib/constants";

const unlockedAchievements = ["first_interview", "five_interviews", "streak_7"];

export default function AchievementsPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Achievements"
        description="Track your milestones and earn rewards"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {ACHIEVEMENTS.map((achievement, index) => {
          const isUnlocked = unlockedAchievements.includes(achievement.id);
          return (
            <motion.div
              key={achievement.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className={`relative overflow-hidden ${isUnlocked ? "" : "opacity-60"}`}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className={`rounded-full p-3 ${isUnlocked ? "bg-primary/10" : "bg-muted"}`}>
                      {isUnlocked ? (
                        <Award className="h-6 w-6 text-primary" />
                      ) : (
                        <Lock className="h-6 w-6 text-muted-foreground" />
                      )}
                    </div>
                    {isUnlocked && (
                      <Badge variant="success">
                        <CheckCircle className="mr-1 h-3 w-3" />
                        Unlocked
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="mt-2">{achievement.title}</CardTitle>
                  <CardDescription>{achievement.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Reward</span>
                    <span className="font-bold text-primary">+{achievement.xp} XP</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
