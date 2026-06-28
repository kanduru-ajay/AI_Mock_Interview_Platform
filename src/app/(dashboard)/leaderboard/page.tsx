"use client";

import { motion } from "framer-motion";
import { Trophy, Medal, Award } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PageHeader } from "@/components/shared/page-header";
import { getInitials } from "@/lib/utils";

const leaderboardData = [
  { rank: 1, name: "Sarah Chen", score: 9850, interviews: 45, image: "/avatars/sarah.jpg" },
  { rank: 2, name: "Michael Rodriguez", score: 9420, interviews: 42, image: "/avatars/michael.jpg" },
  { rank: 3, name: "Emily Johnson", score: 9180, interviews: 38, image: "/avatars/emily.jpg" },
  { rank: 4, name: "David Kim", score: 8950, interviews: 36, image: "/avatars/david.jpg" },
  { rank: 5, name: "Jessica Lee", score: 8720, interviews: 34, image: "/avatars/jessica.jpg" },
  { rank: 6, name: "Alex Thompson", score: 8490, interviews: 32, image: "/avatars/alex.jpg" },
  { rank: 7, name: "Maria Garcia", score: 8260, interviews: 30, image: "/avatars/maria.jpg" },
  { rank: 8, name: "James Wilson", score: 8030, interviews: 28, image: "/avatars/james.jpg" },
  { rank: 9, name: "Sophie Brown", score: 7800, interviews: 26, image: "/avatars/sophie.jpg" },
  { rank: 10, name: "Daniel Martinez", score: 7570, interviews: 24, image: "/avatars/daniel.jpg" },
];

export default function LeaderboardPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Leaderboard"
        description="See how you rank against other interview candidates"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {leaderboardData.slice(0, 3).map((user, index) => {
          const icons = [Trophy, Medal, Award];
          const colors = ["text-yellow-500", "text-gray-400", "text-amber-600"];
          const Icon = icons[index];

          return (
            <motion.div
              key={user.rank}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />
                <CardHeader className="relative">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Icon className={`h-8 w-8 ${colors[index]}`} />
                      <div>
                        <CardTitle className="text-lg">#{user.rank}</CardTitle>
                        <p className="text-sm text-muted-foreground">{user.name}</p>
                      </div>
                    </div>
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={user.image} alt={user.name} />
                      <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                    </Avatar>
                  </div>
                </CardHeader>
                <CardContent className="relative">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-2xl font-bold">{user.score.toLocaleString()}</p>
                      <p className="text-xs text-muted-foreground">Total Score</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold">{user.interviews}</p>
                      <p className="text-xs text-muted-foreground">Interviews</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Full Rankings</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {leaderboardData.map((user, index) => (
              <motion.div
                key={user.rank}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="flex items-center justify-between p-4 rounded-lg hover:bg-accent transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-8 text-center">
                    {user.rank <= 3 ? (
                      <span className="text-2xl">
                        {user.rank === 1 ? "🥇" : user.rank === 2 ? "🥈" : "🥉"}
                      </span>
                    ) : (
                      <span className="text-lg font-bold text-muted-foreground">#{user.rank}</span>
                    )}
                  </div>
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={user.image} alt={user.name} />
                    <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">{user.name}</p>
                    <p className="text-sm text-muted-foreground">{user.interviews} interviews</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold">{user.score.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground">points</p>
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
