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
  prompt: `You are a helpful AI assistant. Answer the following question to the best of your ability.\n\nQuestion: {{{question}}}`,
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
