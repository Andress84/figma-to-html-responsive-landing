import { SEARCH_ANIMATION_DURATION } from "../config/constants.js";

let searchCloseTimer;

const getSearchElements = () => {
	const searchForm = document.querySelector("[data-search-form]");
	const searchToggle = document.querySelector("[data-search-toggle]");
	const searchClose = document.querySelector("[data-search-close]");
	const searchInput = document.querySelector("[data-search-input]");
	const isSearchReady =
		searchForm instanceof HTMLFormElement &&
		searchToggle instanceof HTMLButtonElement &&
		searchClose instanceof HTMLButtonElement &&
		searchInput instanceof HTMLInputElement;

	return { isSearchReady, searchClose, searchForm, searchInput, searchToggle };
};

const openSearch = () => {
	const { isSearchReady, searchForm, searchInput, searchToggle } =
		getSearchElements();

	if (!isSearchReady) {
		return;
	}

	window.clearTimeout(searchCloseTimer);
	searchForm.classList.remove("is-search-closing");
	searchForm.classList.add("is-search-open");
	document.body.classList.add("is-search-open");
	searchToggle.setAttribute("aria-expanded", "true");
	searchToggle.setAttribute("aria-label", "Focus search field");
	searchInput.removeAttribute("tabindex");

	window.setTimeout(() => {
		searchInput.focus();
	}, 260);
};

export const closeSearch = ({ returnFocus = true } = {}) => {
	const { isSearchReady, searchForm, searchInput, searchToggle } =
		getSearchElements();

	if (!isSearchReady || !searchForm.classList.contains("is-search-open")) {
		return;
	}

	window.clearTimeout(searchCloseTimer);
	searchForm.classList.remove("is-search-open");
	searchForm.classList.add("is-search-closing");
	document.body.classList.remove("is-search-open");
	searchToggle.setAttribute("aria-expanded", "false");
	searchToggle.setAttribute("aria-label", "Open search");
	searchInput.setAttribute("tabindex", "-1");
	searchInput.value = "";

	searchCloseTimer = window.setTimeout(() => {
		searchForm.classList.remove("is-search-closing");

		if (returnFocus) {
			searchToggle.focus();
		}
	}, SEARCH_ANIMATION_DURATION);
};

export const initSearch = () => {
	const { isSearchReady, searchClose, searchForm, searchInput, searchToggle } =
		getSearchElements();

	if (!isSearchReady) {
		return;
	}

	searchToggle.addEventListener("click", () => {
		if (searchForm.classList.contains("is-search-open")) {
			searchInput.focus();
			return;
		}

		openSearch();
	});

	searchClose.addEventListener("click", () => {
		closeSearch();
	});

	searchForm.addEventListener("submit", (event) => {
		event.preventDefault();
	});

	document.addEventListener("keydown", (event) => {
		const isSearchOpen = searchForm.classList.contains("is-search-open");
		const isMenuOpen = document.body.classList.contains("is-menu-open");

		if (event.key === "Escape" && isSearchOpen && !isMenuOpen) {
			closeSearch();
		}
	});
};
