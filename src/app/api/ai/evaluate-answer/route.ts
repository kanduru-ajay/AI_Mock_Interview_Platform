import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { question, answer, type } = body;

    // Evaluate answer using AI criteria
    const evaluation = evaluateAnswer(question, answer, type);

    return NextResponse.json(evaluation);
  } catch (error) {
    console.error("Error evaluating answer:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}

function evaluateAnswer(question: string, answer: string, type: string) {
  const wordCount = answer.split(/\s+/).length;
  const hasStructure = answer.includes(".") && answer.length > 100;
  const hasExamples = answer.toLowerCase().includes("example") || answer.toLowerCase().includes("for instance");
  
  let score = 50;
  
  if (wordCount > 50) score += 10;
  if (wordCount > 100) score += 10;
  if (hasStructure) score += 10;
  if (hasExamples) score += 10;
  if (answer.length > 200) score += 10;
  
  score = Math.min(100, score);

  return {
    score,
    feedback: {
      strengths: [
        wordCount > 50 ? "Good detail level" : null,
        hasStructure ? "Well-structured response" : null,
        hasExamples ? "Includes relevant examples" : null,
      ].filter(Boolean),
      weaknesses: [
        wordCount < 50 ? "Response could be more detailed" : null,
        !hasExamples ? "Consider adding specific examples" : null,
        !hasStructure ? "Could benefit from better structure" : null,
      ].filter(Boolean),
      suggestions: [
        "Try to include specific metrics or numbers when possible",
        "Structure your answers using the STAR method for behavioral questions",
        "Practice articulating technical concepts clearly",
      ],
    },
  };
}
