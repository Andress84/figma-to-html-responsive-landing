const menuToggle = document.querySelector(".site-header__menu-toggle");
const siteMenu = document.querySelector(".site-menu");
const menuLinks = document.querySelectorAll(".site-menu__link");
const menuLabels = document.querySelectorAll(".site-menu__label");
const body = document.body;
const customCursor = document.querySelector("[data-custom-cursor]");
const customCursorMediaQuery = window.matchMedia(
	"(hover: hover) and (pointer: fine)",
);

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

let customCursorAnimationFrame = 0;
let customCursorX = -100;
let customCursorY = -100;

const isCustomCursorReady = customCursor instanceof HTMLElement;

const getCustomCursorInteractiveElement = (target) => {
	if (!(target instanceof Element)) {
		return null;
	}

	const interactiveElement = target.closest(customCursorInteractiveSelector);

	if (!(interactiveElement instanceof HTMLElement)) {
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

const enableCustomCursor = () => {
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

enableCustomCursor();

const preloader = document.querySelector("[data-preloader]");
const preloaderCounter = document.querySelector("[data-preloader-counter]");

const searchForm = document.querySelector("[data-search-form]");
const searchToggle = document.querySelector("[data-search-toggle]");
const searchClose = document.querySelector("[data-search-close]");
const searchInput = document.querySelector("[data-search-input]");

const MENU_ANIMATION_DURATION = 900;
const SEARCH_ANIMATION_DURATION = 520;
const PRELOADER_DURATION = 1800;
const PRELOADER_COMPLETE_DELAY = 180;
const PRELOADER_EXPAND_DELAY = 160;
const PRELOADER_HIDE_DELAY = 680;

let searchCloseTimer;

const isMenuReady =
	menuToggle instanceof HTMLButtonElement && siteMenu instanceof HTMLElement;

const isSearchReady =
	searchForm instanceof HTMLFormElement &&
	searchToggle instanceof HTMLButtonElement &&
	searchClose instanceof HTMLButtonElement &&
	searchInput instanceof HTMLInputElement;

const isPreloaderReady =
	preloader instanceof HTMLElement && preloaderCounter instanceof HTMLElement;
const prefersReducedMotion = window.matchMedia(
	"(prefers-reduced-motion: reduce)",
);
let lastPreloaderCounter = -1;

const buildPreloaderCounter = () => {
	if (!isPreloaderReady || preloaderCounter.dataset.counterReady === "true") {
		return;
	}

	const track = document.createElement("span");

	track.className = "preloader__counter-track";

	for (let index = 0; index <= 100; index += 1) {
		const value = document.createElement("span");

		value.className = "preloader__counter-value";
		value.textContent = String(index);

		track.append(value);
	}

	preloaderCounter.textContent = "";
	preloaderCounter.append(track);
	preloaderCounter.dataset.counterReady = "true";
};

const updatePreloaderCounter = (value) => {
	if (!isPreloaderReady || value === lastPreloaderCounter) {
		return;
	}

	lastPreloaderCounter = value;
	preloader.style.setProperty("--preloader-counter-value", String(value));
};

const easeOutCubic = (value) => 1 - (1 - value) ** 3;

const setPreloaderProgress = (progress) => {
	if (!isPreloaderReady) {
		return;
	}

	const normalizedProgress = Math.min(Math.max(progress, 0), 100);
	const roundedProgress = Math.round(normalizedProgress);

	preloader.style.setProperty(
		"--preloader-progress",
		String(normalizedProgress),
	);

	preloader.style.setProperty(
		"--preloader-logo-fill",
		String(normalizedProgress / 100),
	);

	preloader.style.setProperty(
		"--preloader-logo-level",
		`${100 - normalizedProgress}%`,
	);

	updatePreloaderCounter(roundedProgress);
};

const completePreloader = () => {
	if (!isPreloaderReady) {
		return;
	}

	setPreloaderProgress(100);
	preloader.classList.add("is-preloader-complete");

	window.setTimeout(() => {
		preloader.classList.add("is-preloader-expanding");
	}, PRELOADER_EXPAND_DELAY);

	window.setTimeout(() => {
		preloader.classList.add("is-preloader-hidden");
		body.classList.remove("is-preloading");
	}, PRELOADER_HIDE_DELAY);
};

const initPreloader = () => {
	if (!isPreloaderReady) {
		return;
	}

	buildPreloaderCounter();
	body.classList.add("is-preloading");

	if (prefersReducedMotion.matches) {
		setPreloaderProgress(100);

		window.setTimeout(() => {
			preloader.classList.add("is-preloader-hidden");
			body.classList.remove("is-preloading");
		}, 120);

		return;
	}

	const startedAt = performance.now();

	const animatePreloader = (currentTime) => {
		const elapsedTime = currentTime - startedAt;
		const progressRatio = Math.min(elapsedTime / PRELOADER_DURATION, 1);
		const easedProgress = easeOutCubic(progressRatio) * 100;

		setPreloaderProgress(easedProgress);

		if (progressRatio < 1) {
			requestAnimationFrame(animatePreloader);
			return;
		}

		window.setTimeout(completePreloader, PRELOADER_COMPLETE_DELAY);
	};

	requestAnimationFrame(animatePreloader);
};

const openSearch = () => {
	if (!isSearchReady) {
		return;
	}

	window.clearTimeout(searchCloseTimer);
	searchForm.classList.remove("is-search-closing");
	searchForm.classList.add("is-search-open");
	body.classList.add("is-search-open");
	searchToggle.setAttribute("aria-expanded", "true");
	searchToggle.setAttribute("aria-label", "Focus search field");
	searchInput.removeAttribute("tabindex");

	window.setTimeout(() => {
		searchInput.focus();
	}, 260);
};

const closeSearch = ({ returnFocus = true } = {}) => {
	if (!isSearchReady || !searchForm.classList.contains("is-search-open")) {
		return;
	}

	window.clearTimeout(searchCloseTimer);
	searchForm.classList.remove("is-search-open");
	searchForm.classList.add("is-search-closing");
	body.classList.remove("is-search-open");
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

const prepareMenuLetterAnimation = () => {
	menuLabels.forEach((label) => {
		if (
			!(label instanceof HTMLElement) ||
			label.dataset.lettersReady === "true"
		) {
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

const getFocusableMenuElements = () => {
	if (!isMenuReady) {
		return [];
	}

	const menuFocusableElements = Array.from(
		siteMenu.querySelectorAll(
			'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
		),
	).filter((element) => element instanceof HTMLElement);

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

prepareMenuLetterAnimation();

if (isSearchReady) {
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
		const isMenuOpen = body.classList.contains("is-menu-open");

		if (event.key === "Escape" && isSearchOpen && !isMenuOpen) {
			closeSearch();
		}
	});
}

if (isMenuReady) {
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
}

const sectionTitles = document.querySelectorAll("[data-section-title]");

const createSectionTitleLetter = (letter, index) => {
	const element = document.createElement("span");

	element.className = "section-title__letter";
	element.textContent = letter === " " ? "\u00A0" : letter;
	element.style.setProperty("--section-letter-delay", `${index * 34}ms`);

	return element;
};

const prepareSectionTitleAnimations = () => {
	sectionTitles.forEach((title) => {
		if (
			!(title instanceof HTMLElement) ||
			title.dataset.lettersReady === "true"
		) {
			return;
		}

		let titleLines = Array.from(title.children).filter(
			(element) => element instanceof HTMLElement && element.matches("span"),
		);

		if (titleLines.length === 0) {
			const text = title.textContent ?? "";
			const line = document.createElement("span");

			line.textContent = text;
			title.textContent = "";
			title.append(line);

			titleLines = [line];
		}

		let letterIndex = 0;

		titleLines.forEach((line) => {
			const text = line.textContent ?? "";

			line.classList.add("section-title__line");
			line.textContent = "";

			Array.from(text).forEach((letter) => {
				line.append(createSectionTitleLetter(letter, letterIndex));
				letterIndex += 1;
			});
		});

		title.dataset.lettersReady = "true";
	});
};

const getSectionTitleTarget = (title) => {
	const section = title.closest("section");

	if (section instanceof HTMLElement) {
		return section;
	}

	return title.parentElement;
};

const showAnimatedSection = (section) => {
	if (!(section instanceof HTMLElement)) {
		return;
	}

	const revealSection = () => {
		section.classList.add("is-section-visible");

		if (section.classList.contains("about-company")) {
			section.classList.add("is-about-visible");
		}
	};

	if (body.classList.contains("is-preloading")) {
		window.setTimeout(revealSection, PRELOADER_HIDE_DELAY + 160);
		return;
	}

	revealSection();
};

const observeSectionTitleAnimations = () => {
	const animatedSections = new Set();

	sectionTitles.forEach((title) => {
		if (!(title instanceof HTMLElement)) {
			return;
		}

		const section = getSectionTitleTarget(title);

		if (!(section instanceof HTMLElement) || animatedSections.has(section)) {
			return;
		}

		animatedSections.add(section);
	});

	if (animatedSections.size === 0) {
		return;
	}

	const sectionObserver = new IntersectionObserver(
		(entries) => {
			entries.forEach((entry) => {
				if (!entry.isIntersecting) {
					return;
				}

				showAnimatedSection(entry.target);
				sectionObserver.unobserve(entry.target);
			});
		},
		{
			threshold: 0.24,
			rootMargin: "0px 0px -12% 0px",
		},
	);

	animatedSections.forEach((section) => {
		sectionObserver.observe(section);
	});
};

prepareSectionTitleAnimations();
observeSectionTitleAnimations();

const servicesSection = document.querySelector("[data-services]");
const servicesTrack = document.querySelector("[data-services-track]");
const servicesSlider = servicesTrack?.closest(".agency-services__slider");

const isServicesSliderReady =
	servicesSection instanceof HTMLElement &&
	servicesTrack instanceof HTMLElement &&
	servicesSlider instanceof HTMLElement;

let servicesSliderFrameId = 0;

const getClampedValue = (value, min, max) =>
	Math.min(Math.max(value, min), max);

const updateServicesSlider = () => {
	if (!isServicesSliderReady || prefersReducedMotion.matches) {
		return;
	}

	const sectionRect = servicesSection.getBoundingClientRect();
	const viewportHeight = window.innerHeight;
	const sliderWidth = servicesSlider.clientWidth;
	const trackWidth = servicesTrack.scrollWidth;
	const maxTranslate = Math.max(trackWidth - sliderWidth, 0);

	const scrollRange = viewportHeight + sectionRect.height;
	const rawProgress = (viewportHeight - sectionRect.top) / scrollRange;
	const progress = getClampedValue(rawProgress, 0, 1);
	const translateX = maxTranslate * progress * -1;

	servicesTrack.style.setProperty("--services-track-x", `${translateX}px`);
};

const requestServicesSliderUpdate = () => {
	if (!isServicesSliderReady || servicesSliderFrameId) {
		return;
	}

	servicesSliderFrameId = window.requestAnimationFrame(() => {
		updateServicesSlider();
		servicesSliderFrameId = 0;
	});
};

if (isServicesSliderReady) {
	updateServicesSlider();

	window.addEventListener("scroll", requestServicesSliderUpdate, {
		passive: true,
	});

	window.addEventListener("resize", requestServicesSliderUpdate);
	window.addEventListener("load", updateServicesSlider);
}

const revealElements = document.querySelectorAll(".reveal");

if (revealElements.length > 0) {
	const observer = new IntersectionObserver(
		(entries) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting) {
					entry.target.classList.add("is-visible");
					observer.unobserve(entry.target);
				}
			});
		},
		{ threshold: 0.16 },
	);

	revealElements.forEach((element) => {
		observer.observe(element);
	});
}

initPreloader();
