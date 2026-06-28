import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { interviewId, answers } = body;

    // Generate comprehensive feedback
    const feedback = generateFeedback(answers);

    return NextResponse.json(feedback);
  } catch (error) {
    console.error("Error generating feedback:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}

function generateFeedback(answers: { question: string; answer: string; score: number }[]) {
  const avgScore = answers.reduce((sum, a) => sum + a.score, 0) / answers.length;

  return {
    overallScore: Math.round(avgScore),
    technicalScore: Math.round(avgScore * 0.9),
    communication: Math.round(avgScore * 1.1 > 100 ? 100 : avgScore * 1.1),
    confidence: Math.round(avgScore * 0.95),
    problemSolving: Math.round(avgScore * 0.85),
    grammar: Math.round(avgScore * 1.05 > 100 ? 100 : avgScore * 1.05),
    strengths: [
      avgScore > 70 ? "Strong technical knowledge" : null,
      avgScore > 60 ? "Good communication skills" : null,
      "Clear and concise responses",
      "Structured approach to problems",
    ].filter(Boolean),
    weaknesses: [
      avgScore < 80 ? "Could improve on system design questions" : null,
      avgScore < 70 ? "Need more practice with algorithms" : null,
      "Consider adding more real-world examples",
    ].filter(Boolean),
    suggestions: [
      "Practice more coding problems on LeetCode or HackerRank",
      "Study system design fundamentals",
      "Work on behavioral interview responses using the STAR method",
      "Review data structures and algorithms regularly",
      "Practice explaining technical concepts to non-technical people",
    ],
    detailedReview: `Overall performance: ${avgScore >= 80 ? "Excellent" : avgScore >= 60 ? "Good" : "Needs Improvement"}. 
    ${avgScore >= 80 ? "You demonstrated strong understanding of the concepts and provided well-structured answers." : 
      avgScore >= 60 ? "You showed good understanding but there's room for improvement in certain areas." :
      "Consider focusing more on fundamentals and practice more interview questions."}`,
    aiModel: "basic",
  };
}
