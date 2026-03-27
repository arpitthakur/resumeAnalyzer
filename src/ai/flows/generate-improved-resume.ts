'use server';
/**
 * @fileOverview A Genkit flow for generating an improved version of a resume based on AI suggestions.
 *
 * - generateImprovedResume - A function that handles the resume improvement process.
 * - GenerateImprovedResumeInput - The input type for the generateImprovedResume function.
 * - GenerateImprovedResumeOutput - The return type for the generateImprovedResume function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateImprovedResumeInputSchema = z.object({
  originalResumeText: z.string().describe('The original text content of the user\'s resume.'),
  improvementSuggestions: z.string().describe('AI-generated suggestions for improving the resume.'),
});
export type GenerateImprovedResumeInput = z.infer<typeof GenerateImprovedResumeInputSchema>;

const GenerateImprovedResumeOutputSchema = z.object({
  improvedResumeText: z.string().describe('The AI-generated improved version of the resume.'),
});
export type GenerateImprovedResumeOutput = z.infer<typeof GenerateImprovedResumeOutputSchema>;

export async function generateImprovedResume(
  input: GenerateImprovedResumeInput
): Promise<GenerateImprovedResumeOutput> {
  return generateImprovedResumeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateImprovedResumePrompt',
  input: {schema: GenerateImprovedResumeInputSchema},
  output: {schema: GenerateImprovedResumeOutputSchema},
  prompt: `You are an expert career coach and resume writer.
Your task is to rewrite and improve a user's resume based on the provided original resume text and specific improvement suggestions.
Focus on making the resume more impactful, concise, and ATS-friendly, incorporating all relevant suggestions.
Do not omit crucial information unless explicitly suggested.

Original Resume Text:
{{{originalResumeText}}}

Improvement Suggestions:
{{{improvementSuggestions}}}

Rewritten and Improved Resume:`,
});

const generateImprovedResumeFlow = ai.defineFlow(
  {
    name: 'generateImprovedResumeFlow',
    inputSchema: GenerateImprovedResumeInputSchema,
    outputSchema: GenerateImprovedResumeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
