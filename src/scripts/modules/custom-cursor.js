import { isHTMLElement } from "../utils/dom.js";

const customCursorInteractiveSelector = [
	"a[href]",
	"button:not([disabled])",
	'[role="button"]',
	"summary",
	"label",
	'input[type="button"]',
	'input[type="submit"]',
	"[data-cursor-target]",
].join(",");

export const initCustomCursor = () => {
	const customCursor = document.querySelector("[data-custom-cursor]");
	const customCursorMediaQuery = window.matchMedia(
		"(hover: hover) and (pointer: fine)",
	);
	const isCustomCursorReady = isHTMLElement(customCursor);

	let customCursorAnimationFrame = 0;
	let customCursorX = -100;
	let customCursorY = -100;

	const getCustomCursorInteractiveElement = (target) => {
		if (!(target instanceof Element)) {
			return null;
		}

		const interactiveElement = target.closest(customCursorInteractiveSelector);

		if (!isHTMLElement(interactiveElement)) {
			return null;
		}

		if (interactiveElement.matches("input, textarea, select, option")) {
			return null;
		}

		return interactiveElement;
	};

	const renderCustomCursor = () => {
		if (!isCustomCursorReady) {
			return;
		}

		customCursor.style.setProperty("--cursor-x", `${customCursorX}px`);
		customCursor.style.setProperty("--cursor-y", `${customCursorY}px`);
		customCursorAnimationFrame = 0;
	};

	const updateCustomCursorPosition = (event) => {
		customCursorX = event.clientX;
		customCursorY = event.clientY;

		if (customCursorAnimationFrame === 0) {
			customCursorAnimationFrame =
				window.requestAnimationFrame(renderCustomCursor);
		}
	};

	const showCustomCursor = () => {
		if (!isCustomCursorReady) {
			return;
		}

		customCursor.classList.add("is-visible");
	};

	const hideCustomCursor = () => {
		if (!isCustomCursorReady) {
			return;
		}

		customCursor.classList.remove("is-visible", "is-hovering", "is-pressed");
	};

	if (!isCustomCursorReady || !customCursorMediaQuery.matches) {
		return;
	}

	document.documentElement.classList.add("has-custom-cursor");

	window.addEventListener("pointermove", updateCustomCursorPosition);

	document.addEventListener("pointerenter", showCustomCursor);
	document.addEventListener("pointerleave", hideCustomCursor);

	document.addEventListener("pointerover", (event) => {
		if (getCustomCursorInteractiveElement(event.target) === null) {
			return;
		}

		customCursor.classList.add("is-hovering");
	});

	document.addEventListener("pointerout", (event) => {
		const interactiveElement = getCustomCursorInteractiveElement(event.target);

		if (interactiveElement === null) {
			return;
		}

		if (
			event.relatedTarget instanceof Node &&
			interactiveElement.contains(event.relatedTarget)
		) {
			return;
		}

		customCursor.classList.remove("is-hovering");
	});

	window.addEventListener("pointerdown", () => {
		customCursor.classList.add("is-pressed");
	});

	window.addEventListener("pointerup", () => {
		customCursor.classList.remove("is-pressed");
	});

	window.addEventListener("blur", hideCustomCursor);
};
