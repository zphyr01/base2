// Config file for the frontend to trace the API
// NEXT_PUBLIC_ vars are inlined into the browser bundle at build time,
// so this must reference process.env.NEXT_PUBLIC_API_URL

export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";
