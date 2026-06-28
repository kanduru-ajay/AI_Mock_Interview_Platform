import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { type, difficulty, count, topic, company, role, jobDescription } = body;

    // Generate questions based on parameters
    const questions = generateQuestions(type, difficulty, count, topic, company, role);

    return NextResponse.json({ questions });
  } catch (error) {
    console.error("Error generating questions:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}

function generateQuestions(
  type: string,
  difficulty: string,
  count: number,
  topic?: string,
  company?: string,
  role?: string
) {
  const questionBank: Record<string, string[]> = {
    TECHNICAL: [
      "Explain the difference between TCP and UDP protocols.",
      "What is the time complexity of binary search? Explain why.",
      "Describe the difference between a stack and a queue data structure.",
      "What is a hash table? How does it handle collisions?",
      "Explain the concept of polymorphism in object-oriented programming.",
      "What is the difference between a process and a thread?",
      "Describe the ACID properties in database transactions.",
      "What is the difference between SQL and NoSQL databases?",
      "Explain the concept of microservices architecture.",
      "What is REST? What are its constraints?",
    ],
    HR: [
      "Tell me about yourself and your professional journey.",
      "Why do you want to work at our company?",
      "What are your greatest strengths and weaknesses?",
      "Where do you see yourself in 5 years?",
      "Describe a challenging situation at work and how you handled it.",
      "What motivates you in your career?",
      "How do you handle pressure and tight deadlines?",
      "Tell me about a time you had a conflict with a team member.",
      "What is your ideal work environment?",
      "Why should we hire you over other candidates?",
    ],
    BEHAVIORAL: [
      "Describe a time when you had to learn a new technology quickly.",
      "Tell me about a project where you had to work with a difficult team member.",
      "Give an example of when you took initiative on a project.",
      "Describe a situation where you had to make a difficult decision.",
      "Tell me about a time you failed and what you learned from it.",
      "Describe a time when you had to adapt to a significant change.",
      "Give an example of how you've mentored or helped a colleague.",
      "Tell me about a time you had to manage multiple priorities.",
      "Describe a situation where you had to persuade someone.",
      "Tell me about your most significant professional achievement.",
    ],
    CODING: [
      "Write a function to reverse a linked list.",
      "Implement a function to find the maximum depth of a binary tree.",
      "Write a function to check if a string is a palindrome.",
      "Implement the quicksort algorithm.",
      "Write a function to find the longest common subsequence of two strings.",
      "Implement a function to detect a cycle in a linked list.",
      "Write a function to merge two sorted arrays.",
      "Implement a function to find all unique triplets that sum to zero.",
      "Write a function to serialize and deserialize a binary tree.",
      "Implement LRU cache with O(1) operations.",
    ],
    SYSTEM_DESIGN: [
      "Design a URL shortening service like bit.ly.",
      "Design a real-time chat application.",
      "Design a social media newsfeed.",
      "Design an e-commerce product search system.",
      "Design a video streaming platform.",
      "Design a ride-sharing service.",
      "Design a notification system.",
      "Design a distributed cache system.",
      "Design a rate limiter API.",
      "Design a file sharing system.",
    ],
  };

  const questions = questionBank[type] || questionBank.TECHNICAL;
  const selectedQuestions = questions.slice(0, count);

  return selectedQuestions.map((content, index) => ({
    id: `q-${index + 1}`,
    content,
    type: type === "CODING" ? "CODING" : type === "SYSTEM_DESIGN" ? "SYSTEM_DESIGN" : "DESCRIPTIVE",
    category: topic || type,
    difficulty,
    order: index + 1,
    timeLimit: type === "CODING" ? 1800 : type === "SYSTEM_DESIGN" ? 2700 : 300,
    options: null,
  }));
}
