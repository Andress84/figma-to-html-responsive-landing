export const clampValue = (value, min, max) =>
	Math.min(Math.max(value, min), max);

export const isHTMLElement = (value) => value instanceof HTMLElement;
