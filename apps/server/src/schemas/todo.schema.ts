import { todo } from '@/db/schema/todo';
import { JSON_SCHEMA_REGISTRY } from '@orpc/zod/zod4';
import { createSelectSchema, createInsertSchema } from 'drizzle-zod';
import { z } from 'zod/v4';

export const todoSelectSchema = createSelectSchema(todo);

JSON_SCHEMA_REGISTRY.add(todoSelectSchema, {
	description: 'Schema for selecting todos',
	examples: [
		{
			id: 1,
			text: 'Sample Todo',
			completed: false,
		},
	],
});

export const todoSchema = z.array(todoSelectSchema);

export const todoIdSchema = todoSelectSchema.pick({ id: true });

export const todoToggleSchema = todoSelectSchema.pick({
	id: true,
	completed: true,
});

JSON_SCHEMA_REGISTRY.add(todoToggleSchema, {
	description: 'Schema for toggling todo completion',
	examples: [
		{
			id: 1,
			completed: true,
		},
	],
});

export const todoInsertSchema = createInsertSchema(todo);

export const updateTodoSchema = todoInsertSchema.pick({
	id: true,
	completed: true,
});

JSON_SCHEMA_REGISTRY.add(updateTodoSchema, {
	description: 'Schema for updating a todo',
	examples: [
		{
			id: 1,
			completed: true,
		},
	],
});

export const deleteTodoSchema = todoSelectSchema.pick({ id: true });

JSON_SCHEMA_REGISTRY.add(deleteTodoSchema, {
	description: 'Schema for deleting a todo',
	examples: [
		{
			id: 1,
		},
	],
});

export const createTodoSchema = z.object({
	text: todoInsertSchema.shape.text.min(1, 'Text is required'),
});

JSON_SCHEMA_REGISTRY.add(createTodoSchema, {
	description: 'Schema for creating a new todo',
	examples: [
		{
			text: 'Buy groceries',
		},
	],
});
