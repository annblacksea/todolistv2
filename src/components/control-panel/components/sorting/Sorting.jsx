import { useState } from 'react';
import { Button } from '../../../button/Button';
import styles from './Sorting.module.css';

export function Sorting({ onSorting }) {
	const [isEnabled, setIsEnabled] = useState(false);

	const onChange = ({ target }) => {
		setIsEnabled(target.checked);
		onSorting(target.checked);
	};
	return (
		<input
			className={styles.checkbox}
			id="sorting-button"
			type="checkbox"
			checked={isEnabled}
			onChange={onChange}
		/>
	);
}
