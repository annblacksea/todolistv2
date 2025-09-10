import { useState, useEffect } from 'react';
import { Todo } from './components/todo/Todo';
import { ControlPanel } from './components/control-panel/ControPanel';
import { createTodo, readTodos, updateTodo, deleteTodo } from './api';
import {
	addTodoInTodos,
	findTodo,
	setTodoInTodos,
	removeTodoInTodos,
} from './utils';
import styles from './App.module.css';
import { NEW_TODO_ID } from './constants/new-todo-id';

function App() {
	const [todos, setTodos] = useState([]);
	const [searchPhrase, setSearchPhrase] = useState('');
	const [isAlphabetSorting, setIsAlphabetSorting] = useState(false);

	const onTodoAdd = () => {
		setTodos(addTodoInTodos(todos));
	};

	const onTodoSave = (todoId) => {
		const { title, completed } = findTodo(todos, todoId) || {};
		if (todoId === NEW_TODO_ID) {
			createTodo({ title, completed }).then((todo) => {
				let updatedTodos = setTodoInTodos(todos, {
					id: NEW_TODO_ID,
					isEditing: false,
				});
				updatedTodos = removeTodoInTodos(updatedTodos, NEW_TODO_ID);
				updatedTodos = addTodoInTodos(updatedTodos, todo);
				setTodos(updatedTodos);
			});
		} else {
			updateTodo({ id: todoId, title }).then(() => {
				setTodos(
					setTodoInTodos(todos, { id: todoId, isEditing: false }),
				);
			});
		}
	};

	const onTodoRemove = (id) => {
		deleteTodo(id).then(() => setTodos(removeTodoInTodos(todos, id)));
	};

	const onTodoEdit = (id) => {
		setTodos(setTodoInTodos(todos, { id, isEditing: true }));
	};

	const onTodoTitleChange = (id, newTitle) => {
		setTodos(setTodoInTodos(todos, { id, title: newTitle }));
	};

	const onTodoCompletedChange = (id, newCompleted) => {
		updateTodo({ id, completed: newCompleted }).then(() => {
			setTodos(setTodoInTodos(todos, { id, completed: newCompleted }));
		});
	};

	useEffect(() => {
		readTodos(searchPhrase, isAlphabetSorting).then((loadedTodos) =>
			setTodos(loadedTodos),
		);
	}, [searchPhrase, isAlphabetSorting]);

	return (
		<div className={styles.app}>
			<ControlPanel
				onTodoAdd={onTodoAdd}
				onSearch={setSearchPhrase}
				onSorting={setIsAlphabetSorting}
			/>
			<ul className={styles.todo}>
				{todos.map(({ id, title, completed, isEditing = false }) => (
					<li key={id}>
						<Todo
							id={id}
							title={title}
							completed={completed}
							isEditing={isEditing}
							onTitleChange={(newTitle) =>
								onTodoTitleChange(id, newTitle)
							}
							onCompletedChange={(newCompleted) =>
								onTodoCompletedChange(id, newCompleted)
							}
							onEdit={() => onTodoEdit(id)}
							onSave={() => onTodoSave(id)}
							onRemove={() => onTodoRemove(id)}
						/>
					</li>
				))}
			</ul>
		</div>
	);
}

export default App;
