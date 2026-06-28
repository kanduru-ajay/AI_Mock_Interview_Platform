"use client";

import { useState } from "react";
import { useDropzone } from "react-dropzone";
import { motion } from "framer-motion";
import { Upload, FileText, CheckCircle, AlertCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { PageHeader } from "@/components/shared/page-header";
import toast from "react-hot-toast";

export default function ResumePage() {
  const [uploading, setUploading] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);
  const [atsScore, setAtsScore] = useState<number | null>(null);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: {
      "application/pdf": [".pdf"],
      "application/msword": [".doc"],
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"],
    },
    maxFiles: 1,
    onDrop: async (acceptedFiles) => {
      const file = acceptedFiles[0];
      if (!file) return;

      setUploading(true);
      try {
        // Simulate upload and analysis
        await new Promise((resolve) => setTimeout(resolve, 2000));
        setUploadedFile(file.name);
        setAtsScore(82);
        toast.success("Resume uploaded and analyzed!");
      } catch {
        toast.error("Failed to upload resume");
      } finally {
        setUploading(false);
      }
    },
  });

  return (
    <div className="space-y-8">
      <PageHeader
        title="Resume Analyzer"
        description="Upload your resume and get ATS score with detailed feedback"
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Upload Resume</CardTitle>
              <CardDescription>
                Supported formats: PDF, DOC, DOCX (Max 10MB)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div
                {...getRootProps()}
                className={`border-2 border-dashed rounded-lg p-12 text-center cursor-pointer transition-colors ${
                  isDragActive ? "border-primary bg-primary/5" : "border-muted-foreground/25 hover:border-primary"
                }`}
              >
                <input {...getInputProps()} />
                <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                {isDragActive ? (
                  <p className="text-primary font-medium">Drop your resume here...</p>
                ) : (
                  <>
                    <p className="font-medium mb-2">Drag & drop your resume here</p>
                    <p className="text-sm text-muted-foreground mb-4">or click to browse files</p>
                    <Button variant="outline">Choose File</Button>
                  </>
                )}
              </div>

              {uploading && (
                <div className="mt-4 space-y-2">
                  <Progress value={60} className="h-2" />
                  <p className="text-sm text-muted-foreground text-center">Analyzing your resume...</p>
                </div>
              )}

              {uploadedFile && !uploading && (
                <div className="mt-4 p-4 rounded-lg bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-900">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <div>
                      <p className="font-medium text-green-900 dark:text-green-100">Upload successful</p>
                      <p className="text-sm text-green-700 dark:text-green-300">{uploadedFile}</p>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>ATS Score</CardTitle>
              <CardDescription>Your resume compatibility score</CardDescription>
            </CardHeader>
            <CardContent>
              {atsScore !== null ? (
                <div className="space-y-6">
                  <div className="text-center">
                    <div className="text-6xl font-bold">
                      <span className={atsScore >= 80 ? "text-green-500" : atsScore >= 60 ? "text-yellow-500" : "text-red-500"}>
                        {atsScore}
                      </span>
                      <span className="text-2xl text-muted-foreground">/100</span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">Overall ATS Score</p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Keywords Match</span>
                        <span className="font-medium">85%</span>
                      </div>
                      <Progress value={85} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Format & Structure</span>
                        <span className="font-medium">90%</span>
                      </div>
                      <Progress value={90} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Skills Section</span>
                        <span className="font-medium">75%</span>
                      </div>
                      <Progress value={75} className="h-2" />
                    </div>
                  </div>

                  <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900">
                    <div className="flex items-start gap-3">
                      <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5" />
                      <div>
                        <p className="font-medium text-blue-900 dark:text-blue-100 mb-1">Suggestions</p>
                        <ul className="text-sm text-blue-700 dark:text-blue-300 space-y-1">
                          <li>Add more technical keywords relevant to your target role</li>
                          <li>Quantify achievements with specific metrics</li>
                          <li>Include relevant certifications</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12">
                  <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">Upload your resume to see ATS analysis</p>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
