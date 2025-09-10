export const debounce = (fn, delay) => {
	let timerId;
	return (...arg) => {
		clearTimeout(timerId);
		timerId = setTimeout(() => fn(...arg), delay);
	};
};
