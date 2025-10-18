import 'dotenv/config';
import { RPCHandler } from '@orpc/server/fetch';
import { createContext } from './lib/context';
import { auth } from './lib/auth';
import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { logger } from 'hono/logger';
import { OpenAPIHandler } from '@orpc/openapi/fetch';
import { onError } from '@orpc/server';
import { ZodToJsonSchemaConverter } from '@orpc/zod/zod4';
import { experimental_SmartCoercionPlugin as ZodSmartCoercionPlugin } from '@orpc/json-schema';
import { OpenAPIReferencePlugin } from '@orpc/openapi/plugins';
import { appRouter } from './routers';
import env from './env';

const app = new Hono();

app.use(logger());
app.use(
	'/*',
	cors({
		origin: process.env.CORS_ORIGIN || '',
		allowMethods: ['GET', 'POST', 'OPTIONS'],
		allowHeaders: ['Content-Type', 'Authorization'],
		credentials: true,
	})
);

app.on(['POST', 'GET'], '/api/auth/**', c => auth.handler(c.req.raw));

const openAPIHandler = new OpenAPIHandler(appRouter, {
	interceptors: [
		onError(error => {
			console.log(error);
		}),
	],
	plugins: [
		new ZodSmartCoercionPlugin(),
		new OpenAPIReferencePlugin({
			schemaConverters: [new ZodToJsonSchemaConverter()],
			specGenerateOptions: {
				info: {
					title: '{{PROJECT_TITLE}}',
					version: '1.0.0',
				},
			},
			docsPath: '/doc',
			specPath: '/doc/spec.json',
		}),
	],
});

app.use('/api/*', async (c, next) => {
	const context = await createContext({ context: c });
	const { matched, response } = await openAPIHandler.handle(c.req.raw, {
		prefix: '/api',
		context: context,
	});

	if (matched) {
		return c.newResponse(response.body, response);
	}
	await next();
});

app.get('/', c => {
	return c.json({
		message: `Welcome to the {{PROJECT_TITLE}}! 🔥 You can find the API documentation at ${
			env.NODE_ENV === 'production'
				? env.BETTER_AUTH_URL + '/rpc/doc'
				: 'http://localhost:3000/rpc/doc'
		}`,
	});
});

export default app;
