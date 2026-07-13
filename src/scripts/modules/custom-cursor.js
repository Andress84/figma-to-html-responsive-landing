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

const CUSTOM_CURSOR_QUERY = "(hover: hover) and (pointer: fine)";
const ACTIVE_CLASS = "has-custom-cursor";
const READY_CLASS = "has-custom-cursor-ready";

export const initCustomCursor = () => {
	const customCursor = document.querySelector("[data-custom-cursor]");

	if (!isHTMLElement(customCursor)) {
		return;
	}

	const customCursorMediaQuery = window.matchMedia(CUSTOM_CURSOR_QUERY);
	let customCursorAnimationFrame = 0;
	let customCursorX = -100;
	let customCursorY = -100;
	let hasPointerPosition = false;
	let isCursorEnabled = false;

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
		customCursor.style.setProperty("--cursor-x", `${customCursorX}px`);
		customCursor.style.setProperty("--cursor-y", `${customCursorY}px`);
		customCursorAnimationFrame = 0;
	};

	const requestRenderCustomCursor = () => {
		if (customCursorAnimationFrame !== 0) {
			return;
		}

		customCursorAnimationFrame =
			window.requestAnimationFrame(renderCustomCursor);
	};

	const canShowCustomCursor = () =>
		isCursorEnabled && hasPointerPosition && !document.hidden;

	const showCustomCursor = () => {
		if (!canShowCustomCursor()) {
			return;
		}

		document.documentElement.classList.add(READY_CLASS);
		customCursor.classList.add("is-visible");
	};

	const hideCustomCursor = () => {
		customCursor.classList.remove("is-visible", "is-hovering", "is-pressed");
		document.documentElement.classList.remove(READY_CLASS);
	};

	const enableCustomCursor = () => {
		if (isCursorEnabled) {
			return;
		}

		isCursorEnabled = true;
		document.documentElement.classList.add(ACTIVE_CLASS);
		showCustomCursor();
	};

	const disableCustomCursor = () => {
		isCursorEnabled = false;
		hideCustomCursor();
		document.documentElement.classList.remove(ACTIVE_CLASS);
	};

	const updateCustomCursorPosition = (event) => {
		if (!isCursorEnabled || event.pointerType !== "mouse") {
			return;
		}

		customCursorX = event.clientX;
		customCursorY = event.clientY;
		hasPointerPosition = true;

		requestRenderCustomCursor();
		showCustomCursor();
	};

	const syncCustomCursorCapability = () => {
		if (customCursorMediaQuery.matches) {
			enableCustomCursor();
			return;
		}

		disableCustomCursor();
	};

	window.addEventListener("pointermove", updateCustomCursorPosition, {
		passive: true,
	});

	document.addEventListener("pointerenter", showCustomCursor);
	document.addEventListener("pointerleave", hideCustomCursor);

	document.addEventListener("pointerover", (event) => {
		if (
			!isCursorEnabled ||
			getCustomCursorInteractiveElement(event.target) === null
		) {
			return;
		}

		customCursor.classList.add("is-hovering");
	});

	document.addEventListener("pointerout", (event) => {
		if (!isCursorEnabled) {
			return;
		}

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
		if (!isCursorEnabled) {
			return;
		}

		customCursor.classList.add("is-pressed");
	});

	window.addEventListener("pointerup", () => {
		customCursor.classList.remove("is-pressed");
	});

	window.addEventListener("blur", hideCustomCursor);
	window.addEventListener("focus", showCustomCursor);
	document.addEventListener("visibilitychange", () => {
		if (document.hidden) {
			hideCustomCursor();
			return;
		}

		showCustomCursor();
	});
	customCursorMediaQuery.addEventListener("change", syncCustomCursorCapability);
	syncCustomCursorCapability();
};
