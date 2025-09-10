import { Button } from '../button/Button';
import { Search, Sorting } from './components';
import styles from './ControlPanel.module.css';

export function ControlPanel({ onTodoAdd, onSearch, onSorting }) {
	return (
		<div className={styles.controlPanel}>
			<Search onSearch={onSearch} />
			<Sorting onSorting={onSorting} />
			<Button onClick={onTodoAdd}>✚</Button>
		</div>
	);
}
