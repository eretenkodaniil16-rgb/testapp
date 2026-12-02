import type { AnswerOption, PracticeQuestion } from "@/types/domain";

export type SessionQuestion = PracticeQuestion & { answerOptionsShuffled: boolean };
export function shuffled<T>(items: readonly T[], random?: () => number): T[];
export function hasPositionDependentOptions(question: PracticeQuestion): boolean;
export function prepareAttempt(questions: readonly PracticeQuestion[], shuffleAnswers: boolean, random?: () => number): SessionQuestion[];
export function displayOptionLabel(question: PracticeQuestion & { answerOptionsShuffled?: boolean }, option: AnswerOption): string;
export function feedbackOptionLabel(question: PracticeQuestion & { answerOptionsShuffled?: boolean }, option: AnswerOption): string;
