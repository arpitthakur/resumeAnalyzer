'use server';
/**
 * @fileOverview An AI agent that matches a resume to a job role and suggests missing skills.
 *
 * - matchResumeToJobRole - A function that handles the resume to job role matching process.
 * - MatchResumeToJobRoleInput - The input type for the matchResumeToJobRole function.
 * - MatchResumeToJobRoleOutput - The return type for the matchResumeToJobRole function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MatchResumeToJobRoleInputSchema = z.object({
  resumeText: z.string().describe('The extracted text content of the user\'s resume.'),
  jobDescription: z.string().describe('The description of the target job role.'),
});
export type MatchResumeToJobRoleInput = z.infer<typeof MatchResumeToJobRoleInputSchema>;

const MatchResumeToJobRoleOutputSchema = z.object({
  matchPercentage: z
    .number()
    .min(0)
    .max(100)
    .describe('A percentage score (0-100) indicating how well the resume matches the job description.'),
  missingSkills: z
    .array(z.string())
    .describe('A list of skills relevant to the job description that appear to be missing from the resume.'),
  explanation: z
    .string()
    .describe('A brief explanation of the match percentage and reasoning for the suggested missing skills.'),
});
export type MatchResumeToJobRoleOutput = z.infer<typeof MatchResumeToJobRoleOutputSchema>;

export async function matchResumeToJobRole(input: MatchResumeToJobRoleInput): Promise<MatchResumeToJobRoleOutput> {
  return matchResumeToJobRoleFlow(input);
}

const prompt = ai.definePrompt({
  name: 'matchResumeToJobRolePrompt',
  input: {schema: MatchResumeToJobRoleInputSchema},
  output: {schema: MatchResumeToJobRoleOutputSchema},
  prompt: `You are an expert career counselor specializing in resume optimization and job matching.
Your task is to analyze a given resume text against a specific job description.

Based on your analysis, provide:
1. A match percentage (0-100) indicating how well the resume aligns with the job description.
2. A list of skills that are crucial for the job description but are not explicitly mentioned or clearly demonstrated in the resume.
3. A brief explanation of your assessment, detailing why the match percentage was given and justifying the suggested missing skills.

Ensure your output strictly adheres to the provided JSON schema.

Resume Text:
{{{resumeText}}}

Job Description:
{{{jobDescription}}}`,
});

const matchResumeToJobRoleFlow = ai.defineFlow(
  {
    name: 'matchResumeToJobRoleFlow',
    inputSchema: MatchResumeToJobRoleInputSchema,
    outputSchema: MatchResumeToJobRoleOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
