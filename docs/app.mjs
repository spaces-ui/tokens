const themeSelect = document.getElementById('theme');
const searchInput = document.getElementById('search');
const cssLink = document.getElementById('css');
const status = document.getElementById('status');
const tbody = document.getElementById('tokens');

let tokens = [];
let request = 0;

function parseTokens(css) {
	return Array.from(css.matchAll(/^\s*(--[^:\s]+):\s*(.+);$/gm), ([, name, value]) => ({
		name,
		value,
	}));
}

async function copy(name) {
	try {
		await navigator.clipboard.writeText(`var(${name})`);
		status.textContent = `Скопійовано: var(${name})`;
	} catch {
		status.textContent = 'Не вдалося скопіювати';
	}
}

function createRow({ name, value }) {
	const row = document.createElement('tr');
	const nameCell = row.insertCell();
	const button = document.createElement('button');
	button.type = 'button';
	button.textContent = name;
	button.addEventListener('click', () => copy(name));
	nameCell.append(button);

	const valueCell = row.insertCell();
	if (CSS.supports('color', value)) {
		const swatch = document.createElement('span');
		swatch.className = 'swatch';
		swatch.style.background = value;
		valueCell.append(swatch);
	}
	valueCell.append(value);
	return row;
}

function render() {
	const query = searchInput.value.trim().toLowerCase();
	const visible = tokens.filter(({ name, value }) =>
		`${name} ${value}`.toLowerCase().includes(query),
	);
	tbody.replaceChildren(...visible.map(createRow));
	status.textContent = `Токенів: ${visible.length}`;
}

async function loadTheme() {
	const current = ++request;
	const url = `themes/${themeSelect.value}/cssVars/declarations/onlyVariables.css`;
	cssLink.href = url;
	try {
		const response = await fetch(url);
		if (!response.ok) {
			throw new Error(String(response.status));
		}
		const css = await response.text();
		if (current === request) {
			tokens = parseTokens(css);
			render();
		}
	} catch {
		if (current === request) {
			tokens = [];
			tbody.replaceChildren();
			status.textContent = 'Не вдалося завантажити тему';
		}
	}
}

const themes = await fetch('themes.json').then((response) => response.json());
themeSelect.append(...themes.map((name) => new Option(name, name)));
themeSelect.value = themes.includes('spacesBase') ? 'spacesBase' : themes[0];
themeSelect.addEventListener('change', loadTheme);
searchInput.addEventListener('input', render);
document.getElementById('filters').addEventListener('submit', (event) => event.preventDefault());
await loadTheme();
