import { NEW_TODO_ID } from './../constants/new-todo-id';

export const addTodoInTodos = (todos, todo) => {
	const newTodo = todo || {
		id: NEW_TODO_ID,
		title: '',
		comleted: false,
		isEditing: true,
	};
	return [newTodo, ...todos];
};
