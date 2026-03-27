import { config } from 'dotenv';
config();

import '@/ai/flows/generate-improved-resume.ts';
import '@/ai/flows/match-resume-to-job-role.ts';
import '@/ai/flows/analyze-uploaded-resume.ts';