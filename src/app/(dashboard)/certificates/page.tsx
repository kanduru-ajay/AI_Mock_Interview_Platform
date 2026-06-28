"use client";

import { motion } from "framer-motion";
import { Award, Download } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/shared/page-header";
import { EmptyState } from "@/components/shared/empty-state";

const certificates = [
  {
    id: "1",
    title: "Technical Interview Mastery",
    description: "Completed 10 technical interviews with 80%+ score",
    date: "Jan 15, 2024",
    credentialId: "CERT-2024-001",
  },
  {
    id: "2",
    title: "Communication Excellence",
    description: "Achieved 90%+ in communication assessments",
    date: "Jan 10, 2024",
    credentialId: "CERT-2024-002",
  },
];

export default function CertificatesPage() {
  return (
    <div className="space-y-8">
      <PageHeader title="Certificates" description="Your earned certifications and achievements" />

      {certificates.length === 0 ? (
        <EmptyState
          icon={Award}
          title="No certificates yet"
          description="Complete interviews to earn certificates"
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certificates.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />
                <CardHeader className="relative">
                  <div className="flex items-start justify-between">
                    <div className="rounded-full bg-primary/10 p-3">
                      <Award className="h-6 w-6 text-primary" />
                    </div>
                    <Badge variant="outline">{cert.credentialId}</Badge>
                  </div>
                  <CardTitle className="mt-4">{cert.title}</CardTitle>
                  <CardDescription>{cert.description}</CardDescription>
                </CardHeader>
                <CardContent className="relative">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground">Issued: {cert.date}</p>
                    <Button variant="outline" size="sm">
                      <Download className="mr-2 h-4 w-4" />
                      Download
                    </Button>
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
