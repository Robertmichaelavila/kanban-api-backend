import { ZodError } from 'zod';

export function formatZodError(error: ZodError) {
  return error.issues.reduce((acc, issue) => {
    const path = issue.path.join('.');
    acc[path] = acc[path] ? [...acc[path], issue.message] : [issue.message];
    return acc;
  }, {} as Record<string, string[]>);
}