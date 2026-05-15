import { writable } from 'svelte/store';
import { browser } from '$app/environment';

const initialTheme =
	browser && localStorage.getItem('theme') === 'dark';

export const isDark = writable(initialTheme);

if (browser) {
	isDark.subscribe((value) => {
		localStorage.setItem('theme', value ? 'dark' : 'light');

		document.documentElement.classList.toggle(
			'dark',
			value
		);
	});
}