import { Button } from './../button/Button';
import styles from './Todo.module.css';

export function Todo({
	title,
	completed,
	isEditing,
	onTitleChange,
	onCompletedChange,
	onSave,
	onRemove,
	onEdit,
}) {
	return (
		<div className={styles.todo}>
			<input
				className={styles.checkbox}
				type="checkbox"
				checked={completed}
				onChange={({ target }) => onCompletedChange(target.checked)}
			/>
			<div className={styles.title}>
				{isEditing ? (
					<input
						type="text"
						value={title}
						onChange={({ target }) => onTitleChange(target.value)}
					></input>
				) : (
					<p onClick={onEdit}>{title}</p>
				)}
			</div>
			<div className={styles.button}>
				{isEditing ? (
					<Button onClick={onSave}>✔</Button>
				) : (
					<Button onClick={onRemove}>✖</Button>
				)}
			</div>
		</div>
	);
}
