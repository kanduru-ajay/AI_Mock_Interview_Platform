"use client";

import { motion } from "framer-motion";
import { Bell, Check, Trash2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/shared/page-header";
import { EmptyState } from "@/components/shared/empty-state";

const notifications = [
  {
    id: "1",
    title: "Interview Completed",
    message: "You scored 85% in your Technical Interview",
    type: "success",
    read: false,
    date: "2 hours ago",
  },
  {
    id: "2",
    title: "New Achievement",
    message: "You unlocked the 'Week Warrior' achievement!",
    type: "achievement",
    read: false,
    date: "1 day ago",
  },
  {
    id: "3",
    title: "Resume Analysis Ready",
    message: "Your resume analysis is complete. View your ATS score.",
    type: "info",
    read: true,
    date: "2 days ago",
  },
];

export default function NotificationsPage() {
  return (
    <div className="space-y-8">
      <PageHeader title="Notifications" description="Stay updated with your latest activity">
        <Button variant="outline" size="sm">
          <Check className="mr-2 h-4 w-4" />
          Mark all as read
        </Button>
      </PageHeader>

      {notifications.length === 0 ? (
        <EmptyState
          icon={Bell}
          title="No notifications"
          description="You're all caught up!"
        />
      ) : (
        <Card>
          <CardContent className="divide-y">
            {notifications.map((notification, index) => (
              <motion.div
                key={notification.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`flex items-start gap-4 p-4 ${!notification.read ? "bg-primary/5" : ""}`}
              >
                <div className={`rounded-full p-2 ${
                  notification.type === "success" ? "bg-green-100 dark:bg-green-900/20" :
                  notification.type === "achievement" ? "bg-purple-100 dark:bg-purple-900/20" :
                  "bg-blue-100 dark:bg-blue-900/20"
                }`}>
                  <Bell className={`h-4 w-4 ${
                    notification.type === "success" ? "text-green-600" :
                    notification.type === "achievement" ? "text-purple-600" :
                    "text-blue-600"
                  }`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-medium">{notification.title}</p>
                      <p className="text-sm text-muted-foreground mt-1">{notification.message}</p>
                    </div>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">{notification.date}</p>
                </div>
                {!notification.read && (
                  <div className="h-2 w-2 rounded-full bg-primary mt-2" />
                )}
              </motion.div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
