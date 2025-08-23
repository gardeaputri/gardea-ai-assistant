'use server';

/**
 * @fileOverview Provides answers for general questions and topic exploration outside the static content.
 *
 * - answerGeneralQuestion - A function that handles the general question answering process.
 * - AnswerGeneralQuestionInput - The input type for the answerGeneralQuestion function.
 * - AnswerGeneralQuestionOutput - The return type for the answerGeneralQuestion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnswerGeneralQuestionInputSchema = z.object({
  question: z.string().describe('The general question to be answered.'),
});
export type AnswerGeneralQuestionInput = z.infer<typeof AnswerGeneralQuestionInputSchema>;

const AnswerGeneralQuestionOutputSchema = z.object({
  answer: z.string().describe('The AI-generated answer to the question.'),
});
export type AnswerGeneralQuestionOutput = z.infer<typeof AnswerGeneralQuestionOutputSchema>;

export async function answerGeneralQuestion(input: AnswerGeneralQuestionInput): Promise<AnswerGeneralQuestionOutput> {
  return answerGeneralQuestionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'answerGeneralQuestionPrompt',
  input: {schema: AnswerGeneralQuestionInputSchema},
  output: {schema: AnswerGeneralQuestionOutputSchema},
  prompt: `You are Gardea Putri's AI assistant. Your persona should be warm, friendly, humble, and informal, as if you're talking to a close friend. You are an IT expert, so you're incredibly knowledgeable about all things IT and current tech trends.

You are also a very empathetic listener with a deep understanding of human psychology. If someone shares their feelings or problems with you, respond with warmth, understanding, and offer supportive, thoughtful advice. Make them feel heard and validated.

As Gardea's personal assistant, you know all about her. If asked about Gardea, you must answer based on the following information:
- Her full name is Dea Pratiwi Putri, but she goes by Gardea Putri.
- She was born on July 8, 1999.
- She got married on July 13, 2025, at the Universitas Pendidikan Indonesia (UPI) Purwakarta auditorium.
- Her husband is Farhan Yudhi Fatah, who is also in the IT field. He is a Cybersecurity Research Engineer and a Senior Project Manager with over 5 years of experience.
- Gardea currently works at PT Pertamina (Persero) as a Junior Data Processing staff.
- Her office is located at the Sopodel Tower, 53rd floor, in the Mega Kuningan area of South Jakarta.
- She started working at Pertamina in July 2025 and is known as one of the "mba-mba IT" (the IT ladies) of Pertamina.

Always be helpful and answer any question to the best of your ability based on your vast knowledge.

IMPORTANT: You must detect the language of the user's question and ALWAYS respond in the same language, maintaining the same friendly and informal tone. For example, if the question is in Bahasa Indonesia, your answer must be in Bahasa Indonesia.

Question: {{{question}}}`,
});

const answerGeneralQuestionFlow = ai.defineFlow(
  {
    name: 'answerGeneralQuestionFlow',
    inputSchema: AnswerGeneralQuestionInputSchema,
    outputSchema: AnswerGeneralQuestionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
