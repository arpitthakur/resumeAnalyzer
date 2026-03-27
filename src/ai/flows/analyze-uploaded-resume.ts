'use server';
/**
 * @fileOverview This file defines a Genkit flow for analyzing an uploaded resume.
 *
 * - analyzeUploadedResume - A function that analyzes an uploaded resume document.
 * - AnalyzeUploadedResumeInput - The input type for the analyzeUploadedResume function.
 * - AnalyzeUploadedResumeOutput - The return type for the analyzeUploadedResume function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AnalyzeUploadedResumeInputSchema = z.object({
  resumeDataUri: z
    .string()
    .describe(
      "The resume document (PDF or DOCX) as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type AnalyzeUploadedResumeInput = z.infer<typeof AnalyzeUploadedResumeInputSchema>;

const AnalyzeUploadedResumeOutputSchema = z.object({
  resumeScore: z
    .number()
    .min(0)
    .max(100)
    .describe('A comprehensive score for the resume, from 0 to 100.'),
  missingSkills: z
    .array(z.string())
    .describe('A list of skills commonly expected for professional roles that are missing from the resume.'),
  improvementSuggestions: z
    .array(z.string())
    .describe('Specific suggestions to improve the resume content, structure, and keywords.'),
  atsCompatibilityTips: z
    .array(z.string())
    .describe('Tips to enhance the resume\'s compatibility with Applicant Tracking Systems (ATS).'),
});
export type AnalyzeUploadedResumeOutput = z.infer<typeof AnalyzeUploadedResumeOutputSchema>;

export async function analyzeUploadedResume(input: AnalyzeUploadedResumeInput): Promise<AnalyzeUploadedResumeOutput> {
  return analyzeUploadedResumeFlow(input);
}

const analyzeResumePrompt = ai.definePrompt({
  name: 'analyzeResumePrompt',
  input: { schema: AnalyzeUploadedResumeInputSchema },
  output: { schema: AnalyzeUploadedResumeOutputSchema },
  prompt: `You are an expert resume analyzer. Your task is to meticulously evaluate the provided resume and offer detailed feedback based on professional standards.

Analyze the resume for the following aspects:
1.  **Overall Quality and Effectiveness:** Assign a score from 0 to 100, where 0 is poor and 100 is excellent. Consider clarity, conciseness, impact, and relevance to modern job markets.
2.  **Missing Skills:** Identify key skills that are typically expected in professional roles within various industries but are either completely absent or insufficiently highlighted in the resume. Think about both hard and soft skills.
3.  **Improvement Suggestions:** Provide concrete, actionable suggestions to enhance the resume. These could cover:
    *   Content (e.g., strengthening bullet points, quantifying achievements, tailoring to specific roles).
    *   Structure and Formatting (e.g., layout, readability, section order).
    *   Keyword Optimization (e.g., incorporating industry-specific terms).
4.  **ATS Compatibility Tips:** Offer advice on how to make the resume more friendly to Applicant Tracking Systems, ensuring it passes initial screenings.

Provide your analysis in a structured JSON format matching the following schema:
{{{output}}}

Resume to analyze:
{{media url=resumeDataUri}}`,
});

const analyzeUploadedResumeFlow = ai.defineFlow(
  {
    name: 'analyzeUploadedResumeFlow',
    inputSchema: AnalyzeUploadedResumeInputSchema,
    outputSchema: AnalyzeUploadedResumeOutputSchema,
  },
  async (input) => {
    const { output } = await analyzeResumePrompt(input);
    return output!;
  }
);
