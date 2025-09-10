import { useState, useRef } from 'react';
import { debounce } from './utils';
import styles from './Search.module.css';

export function Search({ onSearch }) {
	const [value, setValue] = useState('');

	const debouncedOnSearch = useRef(debounce(onSearch, 1500)).current;

	const onChange = ({ target }) => {
		setValue(target.value);
		debouncedOnSearch(target.value);
	};
	const onSubmit = (event) => {
		event.preventDefault();
		onSearch(value);
	};
	return (
		<form className={styles.search} action="submit" onSubmit={onSubmit}>
			<input
				className={styles.input}
				type="text"
				value={value}
				placeholder="Search..."
				onChange={onChange}
			/>
		</form>
	);
}
