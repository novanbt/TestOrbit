import type { DifficultyLevel, MockTest, TestQuestion } from "../../src/types";

export interface SeedTestEntry {
  test: MockTest;
  questions: TestQuestion[];
}

export interface CompactQuestionInput {
  text: string;
  options: [string, string, string, string];
  correct: "A" | "B" | "C" | "D";
  topic: string;
  explanation: string;
  marks?: number;
  negativeMarks?: number;
}

export interface TestMetaInput {
  id: string;
  slug: string;
  title: string;
  difficulty: DifficultyLevel;
  durationMinutes: number;
  description: string;
  topics: string[];
  tags: string[];
  isFeatured?: boolean;
  negativeMarkingNote?: string;
}

const NOW_ISO = "2026-12-12T06:00:00.000Z";

export function buildQuestions(
  testId: string,
  items: CompactQuestionInput[]
): TestQuestion[] {
  return items.map((item, idx) => ({
    id: `q-${testId}-${idx + 1}`,
    questionNumber: idx + 1,
    text: item.text,
    options: [
      { id: "A", text: item.options[0] },
      { id: "B", text: item.options[1] },
      { id: "C", text: item.options[2] },
      { id: "D", text: item.options[3] },
    ],
    correctOptionId: item.correct,
    marks: item.marks ?? 4,
    negativeMarks: item.negativeMarks ?? 0,
    topic: item.topic,
    explanation: item.explanation,
  }));
}

export function buildSeedEntry(
  meta: TestMetaInput,
  items: CompactQuestionInput[]
): SeedTestEntry {
  const questions = buildQuestions(meta.id, items);
  const maxMarks = questions.reduce((sum, q) => sum + q.marks, 0);

  const test: MockTest = {
    id: meta.id,
    slug: meta.slug,
    title: meta.title,
    categoryId: "cat-school",
    categoryName: "School Education",
    targetAudience:
      "CBSE Class 12 Science, JEE Main, NEET UG, and State Board Chemistry students.",
    tags: meta.tags,
    description: meta.description,
    questionCount: questions.length,
    durationMinutes: meta.durationMinutes,
    maxMarks,
    difficulty: meta.difficulty,
    language: "English",
    priceInPaise: 0,
    isFree: true,
    topics: meta.topics,
    expectations: [
      meta.negativeMarkingNote ??
        "Standard CBT evaluation: +4 marks for each correct answer with zero negative marking.",
      "100% aligned with NCERT Class 12 Chemistry textbook concepts, tables, and numericals.",
      "Detailed step-by-step explanations provided immediately after test submission.",
    ],
    published: true,
    isFeatured: meta.isFeatured ?? false,
    createdAt: NOW_ISO,
    updatedAt: NOW_ISO,
  };

  return { test, questions };
}
