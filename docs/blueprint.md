# **App Name**: AI Resume Analyzer

## Core Features:

- SaaS Landing Page: Showcases app's benefits, key features, pricing (UI only for Free + Pro plans), and clear calls to action for user onboarding.
- Secure User Authentication: Allow users to sign up and log in securely via email/password, maintaining sessions using cookies without JWT. User data and session information will be stored in MongoDB.
- Resume Management Dashboard: Enable authenticated users to upload PDF/DOCX resumes and view a history of their past analyses and uploaded documents in a clean, card-based or table UI.
- AI-Powered Resume Analysis Tool: This tool extracts text from an uploaded resume and leverages the OpenAI API to provide a comprehensive resume score (0-100), identify missing skills, generate improvement suggestions, and offer ATS compatibility tips.
- AI Job Matching Tool: This tool allows users to input a target job role or description, comparing it with their uploaded resume to calculate a match percentage and intelligently suggest relevant missing skills using the OpenAI API.
- Enhanced User Experience: Implements modern UX elements including skeleton loading states, robust error handling, toast notifications for timely feedback, and a dark mode toggle for customizable interface preferences using Tailwind CSS and ShadCN UI.
- Downloadable Reports: Provides users with the capability to download their detailed resume analysis and job matching results as a portable PDF report.

## Style Guidelines:

- Primary color: A sophisticated, deep indigo (#4B62B4) to convey trust, intelligence, and a professional aesthetic, reflecting the analytical nature of the app.
- Background color: A very light, muted blue-gray (#F3F5FA) providing a clean, spacious canvas that complements the primary color and supports readability.
- Accent color: A vibrant medium-purple (#9A4BBA) for calls to action, highlights, and interactive elements, adding a modern, energetic contrast.
- Body and headline font: 'Inter', a modern sans-serif, chosen for its clarity, legibility, and versatility across all screen sizes, aligning with a professional and objective SaaS aesthetic.
- Utilize minimalist, line-art icons provided by ShadCN UI or similar libraries, ensuring visual consistency and maintaining a clean, uncluttered interface.
- Employ a responsive, grid-based layout with generous white space to enhance readability and user focus, especially for analytical results. Cards and tables should be clean and well-structured.
- Incorporate subtle animations for state changes, such as skeleton loaders during data fetching, gentle transitions for modals or navigation, and interactive elements, for a polished and responsive user experience.