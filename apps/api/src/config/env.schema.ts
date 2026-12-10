import { z } from 'zod';

export const envSchema = z.object({
  NODE_ENV: z
    .enum(['development', 'test', 'production'])
    .default('development'),

  APP_ENV: z
    .enum(['sandbox', 'production'])
    .default('sandbox'),

  API_PORT: z.coerce
    .number()
    .int()
    .min(1)
    .max(65535)
    .default(4000),

  DATABASE_URL: z
    .url()
    .refine(
      (url) =>
        url.startsWith('postgresql://') ||
        url.startsWith('postgres://'),
      'Invalid PostgreSQL URL',
    ),

  REDIS_URL: z
    .url()
    .refine(
      (url) =>
        url.startsWith('redis://') ||
        url.startsWith('rediss://'),
      'Invalid Redis URL',
    ),
});

export type Env = z.infer<typeof envSchema>;

export function validateEnv(
  config: Record<string, unknown>,
): Env {
  const result = envSchema.safeParse(config);

  if (!result.success) {
    const errors = result.error.issues
      .map(
        (issue) =>
          `${issue.path.join('.')}: ${issue.message}`,
      )
      .join('\n');

    throw new Error(
      `Invalid environment configuration:\n${errors}`,
    );
  }

  return result.data;
}
