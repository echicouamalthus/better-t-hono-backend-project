import { o, protectedProcedure, publicProcedure } from '../lib/orpc';
import { todoRouter } from './todo';

export const appRouter = o.router({
	healthCheck: publicProcedure.handler(() => {
		return 'OK';
	}),
	privateData: protectedProcedure.handler(({ context }) => {
		return {
			message: 'This is private',
			user: context.session?.user,
		};
	}),
	todo: publicProcedure.prefix('/todo').router(todoRouter),
});

export type AppRouter = typeof appRouter;
