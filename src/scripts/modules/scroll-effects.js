import { prefersReducedMotion } from "../utils/motion.js";

const DESKTOP_POINTER_QUERY = "(hover: hover) and (pointer: fine)";
const VISIBLE_CLASS = "is-aww-visible";
const REVEAL_CLASS = "aww-reveal";

const PARALLAX_ITEMS = [
	{
		selector: ".offer-hero__media",
		strength: -110,
		max: 120,
	},
	{
		selector: ".offer-hero__content",
		strength: 34,
		max: 42,
	},
	{
		selector: ".about-company__image-frame",
		strength: 54,
		max: 62,
	},
	{
		selector: ".about-company__image",
		strength: -38,
		max: 44,
	},
	{
		selector: ".agency-services__slider",
		strength: 26,
		max: 30,
	},
	{
		selector: ".agency-contact__brand",
		strength: -28,
		max: 34,
	},
];
const PARALLAX_VIEWPORT_MARGIN = Math.max(
	...PARALLAX_ITEMS.map(({ max }) => max),
);

const REVEAL_SELECTORS = [
	".agency-team__intro",
	".agency-team__slider",
	".agency-contact__copy",
	".agency-contact__form",
	".site-footer__brand",
	".site-footer__content",
];

const clampValue = (value, min, max) => Math.min(Math.max(value, min), max);

const canUseMotionEffects = () =>
	window.matchMedia(DESKTOP_POINTER_QUERY).matches &&
	!prefersReducedMotion.matches;

const getRevealElements = () =>
	REVEAL_SELECTORS.flatMap((selector) => [
		...document.querySelectorAll(selector),
	]).filter((element) => element instanceof HTMLElement);

const getParallaxElements = () =>
	PARALLAX_ITEMS.map((item) => {
		const element = document.querySelector(item.selector);

		if (!(element instanceof HTMLElement)) {
			return null;
		}

		return {
			...item,
			element,
		};
	}).filter(Boolean);

const initRevealEffects = () => {
	const revealElements = getRevealElements();

	if (!revealElements.length) {
		return;
	}

	revealElements.forEach((element, index) => {
		element.classList.add(REVEAL_CLASS);
		element.style.setProperty("--aww-delay", `${(index % 2) * 120}ms`);
	});

	if (!("IntersectionObserver" in window) || prefersReducedMotion.matches) {
		revealElements.forEach((element) => {
			element.classList.add(VISIBLE_CLASS);
		});

		return;
	}

	const observer = new IntersectionObserver(
		(entries) => {
			entries.forEach((entry) => {
				if (!entry.isIntersecting) {
					return;
				}

				entry.target.classList.add(VISIBLE_CLASS);
				observer.unobserve(entry.target);
			});
		},
		{
			root: null,
			threshold: 0.18,
			rootMargin: "0px 0px -10% 0px",
		},
	);

	revealElements.forEach((element) => {
		observer.observe(element);
	});
};

const initParallaxEffects = () => {
	if (!canUseMotionEffects()) {
		return;
	}

	const parallaxElements = getParallaxElements();

	if (!parallaxElements.length) {
		return;
	}

	let rafId = 0;
	let fallbackRanges = [];
	let fallbackElements = [];
	const visibleElements = new Set();
	const lastValues = new WeakMap();
	const supportsIntersectionObserver = "IntersectionObserver" in window;

	const getDocumentOffsetTop = (element) => {
		let offsetTop = 0;
		let offsetElement = element;

		while (offsetElement instanceof HTMLElement) {
			offsetTop += offsetElement.offsetTop;
			offsetElement = offsetElement.offsetParent;
		}

		return offsetTop;
	};

	const readFallbackRanges = () =>
		parallaxElements.map((parallaxItem) => {
			const { element } = parallaxItem;
			const top = getDocumentOffsetTop(element);

			return {
				parallaxItem,
				top,
				bottom: top + element.offsetHeight,
			};
		});

	const updateFallbackElements = () => {
		const viewportHeight = window.innerHeight || 1;
		const viewportTop = window.scrollY - PARALLAX_VIEWPORT_MARGIN;
		const viewportBottom =
			window.scrollY + viewportHeight + PARALLAX_VIEWPORT_MARGIN;

		fallbackElements = fallbackRanges
			.filter(
				({ top, bottom }) => bottom >= viewportTop && top <= viewportBottom,
			)
			.map(({ parallaxItem }) => parallaxItem);
	};

	const refreshFallbackElements = () => {
		fallbackRanges = readFallbackRanges();
		updateFallbackElements();
	};

	const updateParallax = () => {
		if (document.hidden) {
			rafId = 0;
			return;
		}

		const elementsToUpdate = supportsIntersectionObserver
			? parallaxElements.filter(({ element }) => visibleElements.has(element))
			: fallbackElements;
		const viewportHeight = window.innerHeight || 1;

		const measurements = elementsToUpdate.map((parallaxItem) => ({
			parallaxItem,
			rect: parallaxItem.element.getBoundingClientRect(),
		}));

		const viewportCenter = viewportHeight / 2;
		const updates = measurements.map(
			({ parallaxItem: { element, strength, max }, rect }) => {
				const elementCenter = rect.top + rect.height / 2;
				const progress = clampValue(
					(viewportCenter - elementCenter) / viewportHeight,
					-1,
					1,
				);
				const y = clampValue(progress * strength, -max, max).toFixed(2);

				return { element, y };
			},
		);

		updates.forEach(({ element, y }) => {
			if (lastValues.get(element) === y) {
				return;
			}

			element.style.setProperty("--parallax-y", `${y}px`);
			lastValues.set(element, y);
		});

		rafId = 0;
	};

	const requestUpdate = () => {
		if (rafId) {
			return;
		}

		rafId = window.requestAnimationFrame(updateParallax);
	};

	const requestScrollUpdate = () => {
		if (!supportsIntersectionObserver) {
			updateFallbackElements();
		}

		requestUpdate();
	};

	const requestGeometryUpdate = () => {
		if (!supportsIntersectionObserver) {
			refreshFallbackElements();
		}

		requestUpdate();
	};

	if (supportsIntersectionObserver) {
		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach(({ target, isIntersecting }) => {
					if (isIntersecting) {
						visibleElements.add(target);
						return;
					}

					visibleElements.delete(target);
				});

				requestUpdate();
			},
			{
				root: null,
				rootMargin: `${PARALLAX_VIEWPORT_MARGIN}px 0px`,
				threshold: 0,
			},
		);

		parallaxElements.forEach(({ element }) => {
			observer.observe(element);
		});
	} else {
		refreshFallbackElements();
	}

	window.addEventListener("scroll", requestScrollUpdate, { passive: true });
	window.addEventListener("resize", requestGeometryUpdate);
	window.addEventListener("load", requestGeometryUpdate);
	document.addEventListener("visibilitychange", requestUpdate);

	requestUpdate();
};

const initHeroMouseParallax = () => {
	if (!canUseMotionEffects()) {
		return;
	}

	const hero = document.querySelector(".offer-hero");

	if (!(hero instanceof HTMLElement)) {
		return;
	}

	let rafId = 0;
	let mouseX = 0;
	let mouseY = 0;
	let heroRect = hero.getBoundingClientRect();
	let isHeroVisible = heroRect.bottom > 0 && heroRect.top < window.innerHeight;
	let geometryFrameId = 0;

	const updateHeroGeometry = () => {
		heroRect = hero.getBoundingClientRect();
		isHeroVisible = heroRect.bottom > 0 && heroRect.top < window.innerHeight;
	};

	const updateHeroParallax = () => {
		if (document.hidden || !isHeroVisible) {
			rafId = 0;
			return;
		}

		hero.style.setProperty("--hero-mouse-x", `${mouseX.toFixed(2)}px`);
		hero.style.setProperty("--hero-mouse-y", `${mouseY.toFixed(2)}px`);

		rafId = 0;
	};

	const requestUpdate = () => {
		if (rafId) {
			return;
		}

		rafId = window.requestAnimationFrame(updateHeroParallax);
	};

	const requestGeometryUpdate = () => {
		if (document.hidden || geometryFrameId) {
			return;
		}

		geometryFrameId = window.requestAnimationFrame(() => {
			geometryFrameId = 0;
			updateHeroGeometry();
			requestUpdate();
		});
	};

	window.addEventListener(
		"pointermove",
		(event) => {
			if (document.hidden || !isHeroVisible || heroRect.width <= 0) {
				return;
			}

			const pointerX = clampValue(
				(event.clientX - heroRect.left) / heroRect.width - 0.5,
				-0.5,
				0.5,
			);

			const pointerY = clampValue(
				(event.clientY - heroRect.top) / heroRect.height - 0.5,
				-0.5,
				0.5,
			);

			mouseX = -pointerX * 34;
			mouseY = -pointerY * 22;

			requestUpdate();
		},
		{ passive: true },
	);
	window.addEventListener("scroll", requestGeometryUpdate, { passive: true });
	window.addEventListener("resize", requestGeometryUpdate);
	window.addEventListener("load", requestGeometryUpdate);
	document.addEventListener("visibilitychange", requestGeometryUpdate);
};

const initPortfolioDepthEffect = () => {
	if (!canUseMotionEffects()) {
		return;
	}

	const cards = [
		...document.querySelectorAll(".agency-portfolio__card"),
	].filter((card) => card instanceof HTMLElement);

	if (!cards.length) {
		return;
	}

	cards.forEach((card) => {
		let rafId = 0;
		let rotateX = 0;
		let rotateY = 0;
		let glareX = 50;
		let glareY = 50;
		let cardRect = null;

		const updateCard = () => {
			card.style.setProperty(
				"--portfolio-rotate-x",
				`${rotateX.toFixed(2)}deg`,
			);
			card.style.setProperty(
				"--portfolio-rotate-y",
				`${rotateY.toFixed(2)}deg`,
			);
			card.style.setProperty("--portfolio-glare-x", `${glareX.toFixed(2)}%`);
			card.style.setProperty("--portfolio-glare-y", `${glareY.toFixed(2)}%`);

			rafId = 0;
		};

		const requestUpdate = () => {
			if (rafId) {
				return;
			}

			rafId = window.requestAnimationFrame(updateCard);
		};

		card.addEventListener("pointerenter", () => {
			cardRect = card.getBoundingClientRect();
			card.classList.add("is-depth-active");
			card.style.setProperty("--portfolio-lift", "-8px");
			card.style.setProperty("--portfolio-glare-opacity", "1");
		});

		card.addEventListener("pointermove", (event) => {
			if (document.hidden || cardRect === null || cardRect.width <= 0) {
				return;
			}

			const x = clampValue(
				(event.clientX - cardRect.left) / cardRect.width,
				0,
				1,
			);
			const y = clampValue(
				(event.clientY - cardRect.top) / cardRect.height,
				0,
				1,
			);

			rotateX = (0.5 - y) * 6;
			rotateY = (x - 0.5) * 7;
			glareX = x * 100;
			glareY = y * 100;

			requestUpdate();
		});

		card.addEventListener("pointerleave", () => {
			cardRect = null;
			card.classList.remove("is-depth-active");
			card.style.setProperty("--portfolio-rotate-x", "0deg");
			card.style.setProperty("--portfolio-rotate-y", "0deg");
			card.style.setProperty("--portfolio-lift", "0");
			card.style.setProperty("--portfolio-glare-opacity", "0");
			card.style.setProperty("--portfolio-glare-x", "50%");
			card.style.setProperty("--portfolio-glare-y", "50%");
		});
	});
};

export const initScrollEffects = () => {
	initRevealEffects();
	initParallaxEffects();
	initHeroMouseParallax();
	initPortfolioDepthEffect();
};
