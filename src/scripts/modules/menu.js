import { MENU_ANIMATION_DURATION } from "../config/constants.js";
import { isHTMLElement } from "../utils/dom.js";
import { closeSearch } from "./search.js";

const createLetter = (letter, index) => {
	const element = document.createElement("span");
	const delay = `${index * 24}ms`;

	element.className = "site-menu__letter";
	element.textContent = letter === " " ? "\u00A0" : letter;
	element.style.setProperty("--letter-index", String(index));
	element.style.setProperty("--letter-delay", delay);

	if (letter === " ") {
		element.classList.add("site-menu__letter--space");
	}

	return element;
};

const createLetterLine = (text, modifierClassName) => {
	const line = document.createElement("span");

	line.className = `site-menu__label-line ${modifierClassName}`;

	Array.from(text).forEach((letter, index) => {
		line.append(createLetter(letter, index));
	});

	return line;
};

const prepareMenuLetterAnimation = (menuLabels) => {
	menuLabels.forEach((label) => {
		if (!isHTMLElement(label) || label.dataset.lettersReady === "true") {
			return;
		}

		const text = label.textContent?.trim() ?? "";
		const link = label.closest(".site-menu__link");

		if (!text) {
			return;
		}

		link?.setAttribute("aria-label", text);
		label.setAttribute("aria-hidden", "true");
		label.dataset.lettersReady = "true";
		label.textContent = "";

		label.append(
			createLetterLine(text, "site-menu__label-line--base"),
			createLetterLine(text, "site-menu__label-line--hover"),
		);
	});
};

export const initMenu = () => {
	const menuToggle = document.querySelector(".site-header__menu-toggle");
	const siteMenu = document.querySelector(".site-menu");
	const menuLinks = document.querySelectorAll(".site-menu__link");
	const menuLabels = document.querySelectorAll(".site-menu__label");
	const body = document.body;
	const isMenuReady =
		menuToggle instanceof HTMLButtonElement && isHTMLElement(siteMenu);

	const getFocusableMenuElements = () => {
		if (!isMenuReady) {
			return [];
		}

		const menuFocusableElements = Array.from(
			siteMenu.querySelectorAll(
				'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
			),
		).filter(isHTMLElement);

		return [menuToggle, ...menuFocusableElements];
	};

	const openMenu = () => {
		if (!isMenuReady) {
			return;
		}

		closeSearch({ returnFocus: false });

		siteMenu.hidden = false;
		menuToggle.setAttribute("aria-expanded", "true");
		menuToggle.setAttribute("aria-label", "Close primary navigation");

		requestAnimationFrame(() => {
			body.classList.add("is-menu-open");
		});
	};

	const closeMenu = ({ returnFocus = true } = {}) => {
		if (!isMenuReady) {
			return;
		}

		body.classList.remove("is-menu-open");
		menuToggle.setAttribute("aria-expanded", "false");
		menuToggle.setAttribute("aria-label", "Open primary navigation");

		window.setTimeout(() => {
			siteMenu.hidden = true;

			if (returnFocus) {
				menuToggle.focus();
			}
		}, MENU_ANIMATION_DURATION);
	};

	const toggleMenu = () => {
		const isOpen = body.classList.contains("is-menu-open");

		if (isOpen) {
			closeMenu();
			return;
		}

		openMenu();
	};

	prepareMenuLetterAnimation(menuLabels);

	if (!isMenuReady) {
		return;
	}

	menuToggle.addEventListener("click", toggleMenu);

	menuLinks.forEach((link) => {
		link.addEventListener("click", () => {
			closeMenu({ returnFocus: false });
		});
	});

	document.addEventListener("keydown", (event) => {
		const isOpen = body.classList.contains("is-menu-open");

		if (!isOpen) {
			return;
		}

		if (event.key === "Escape") {
			closeMenu();
			return;
		}

		if (event.key !== "Tab") {
			return;
		}

		const focusableElements = getFocusableMenuElements();

		if (focusableElements.length === 0) {
			return;
		}

		const firstElement = focusableElements[0];
		const lastElement = focusableElements.at(-1);

		if (event.shiftKey && document.activeElement === firstElement) {
			event.preventDefault();
			lastElement?.focus();
			return;
		}

		if (!event.shiftKey && document.activeElement === lastElement) {
			event.preventDefault();
			firstElement.focus();
		}
	});
};
