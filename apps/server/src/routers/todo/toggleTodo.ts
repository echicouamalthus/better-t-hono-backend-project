import { todo } from '@/db/schema/todo';
import { publicProcedure } from '@/lib/orpc';
import { todoIdSchema } from '@/schemas/todo.schema';
import { eq } from 'drizzle-orm';

export const toggleTodo = publicProcedure
	.route({
		method: 'PATCH',
		path: '/{id}',
		summary: 'Toggle todo ',
		tags: ['todo'],
		successStatus: 200,
	})
	.errors({
		NOT_FOUND: {
			message: 'Todo not found',
		},
	})
	.input(todoIdSchema)
	.output(todoIdSchema)
	.handler(async ({ context, input, errors }) => {
		const { id } = input;

		const [existing] = await context.db
			.select()
			.from(todo)
			.where(eq(todo.id, id as number));

		if (!existing) {
			throw errors.NOT_FOUND();
		}

		const [update] = await context.db
			.update(todo)
			.set({ completed: !existing.completed })
			.where(eq(todo.id, id as number))
			.returning({ id: todo.id });

		return update;
	});
