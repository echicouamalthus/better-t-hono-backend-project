import { publicProcedure } from '@/lib/orpc';
import { todoSchema } from '@/schemas/todo.schema';
import { todo } from '@/db/schema/todo';

export const getTodos = publicProcedure
	.route({
		method: 'GET',
		path: '/',
		summary: 'Get all todos',
		tags: ['todo'],
	})
	.output(todoSchema)
	.handler(async ({ context }) => {
		const todos = await context.db.select().from(todo);

		return todos;
	});
