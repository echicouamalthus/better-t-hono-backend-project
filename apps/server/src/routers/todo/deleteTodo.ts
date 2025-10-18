import { todo } from '@/db/schema/todo';
import { publicProcedure } from '@/lib/orpc';
import { todoIdSchema } from '@/schemas/todo.schema';
import { eq } from 'drizzle-orm';

export const deleteTodo = publicProcedure
	.route({
		path: '/{id}',
		method: 'DELETE',
		summary: 'Delete a todo',
		tags: ['todo'],
		successStatus: 201,
	})
	.input(todoIdSchema)
	.output(todoIdSchema)
	.errors({
		NOT_FOUND: {
			message: 'Todo not found',
		},
	})
	.handler(async ({ context, input, errors }) => {
		const [delete_item] = await context.db
			.delete(todo)
			.where(eq(todo.id, input.id))
			.returning({ id: todo.id });

		if (!delete_item) {
			throw errors.NOT_FOUND();
		}

		return delete_item;
	});
