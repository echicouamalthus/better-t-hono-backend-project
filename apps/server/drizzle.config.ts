import env from '@/env';
import type { Config } from 'drizzle-kit';

const isDev = process.env.NODE_ENV === 'development';

export default {
	schema: './src/db/schema',
	out: './src/db/migrations',
	dialect: 'turso',
	dbCredentials: {
		url: env.TURSO_DATABASE_URL,
		authToken: env.TURSO_AUTH_TOKEN,
	},
} satisfies Config;
