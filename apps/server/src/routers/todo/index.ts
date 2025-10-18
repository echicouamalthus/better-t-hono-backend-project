import { createTodo } from './createTodo';
import { deleteTodo } from './deleteTodo';
import { getTodos } from './getTodos';
import { toggleTodo } from './toggleTodo';

export const todoRouter = {
	getAll: getTodos,
	create: createTodo,
	toggle: toggleTodo,
	delete: deleteTodo,
};
