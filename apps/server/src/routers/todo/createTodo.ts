import { todo } from '@/db/schema/todo';
import { publicProcedure } from '@/lib/orpc';
import { createTodoSchema, todoIdSchema } from '@/schemas/todo.schema';

export const createTodo = publicProcedure
	.route({
		method: 'POST',
		path: '/',
		summary: 'create todo',
		tags: ['todo'],
		successStatus: 201,
	})
	.input(createTodoSchema)
	.output(todoIdSchema)
	.handler(async ({ context, input }) => {
		const [todo_item] = await context.db
			.insert(todo)
			.values({
				text: input.text,
			})
			.returning({
				id: todo.id,
			});

		return todo_item;
	});
