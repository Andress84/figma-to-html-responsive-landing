import { clampValue } from "../utils/dom.js";
import { prefersReducedMotion } from "../utils/motion.js";

const TEAM_DRAG_THRESHOLD = 6;
const TEAM_AUTOPLAY_DELAY = 3600;
const TEAM_CURSOR_READY_DELAY = 120;
const TEAM_SLIDE_TRANSITION_DURATION = 980;

export const initTeamSlider = () => {
	const teamSection = document.querySelector("[data-team]");

	if (!(teamSection instanceof HTMLElement)) {
		return;
	}

	const slider = teamSection.querySelector(".agency-team__slider");
	const viewport = teamSection.querySelector(".agency-team__viewport");
	const track = teamSection.querySelector("[data-team-track]");
	const originalSlides = Array.from(
		teamSection.querySelectorAll("[data-team-slide]"),
	);
	const prevButton = teamSection.querySelector("[data-team-prev]");
	const nextButton = teamSection.querySelector("[data-team-next]");
	const customCursor = document.querySelector("[data-custom-cursor]");

	if (
		!(slider instanceof HTMLElement) ||
		!(viewport instanceof HTMLElement) ||
		!(track instanceof HTMLElement) ||
		originalSlides.length === 0
	) {
		return;
	}

	const originalSlideCount = originalSlides.length;
	const minLoopIndex = originalSlideCount;
	const maxLoopIndex = originalSlideCount * 2 - 1;

	let currentIndex = minLoopIndex;
	let slideStep = 0;
	let maxOffset = 0;
	let currentOffset = 0;
	let dragStartX = 0;
	let dragStartOffset = 0;
	let autoplayId = 0;
	let cursorReadyId = 0;
	let loopResetId = 0;
	let isDragging = false;
	let hasDragged = false;
	let isSectionVisible = true;

	const cloneSlide = (slide) => {
		const clone = slide.cloneNode(true);

		if (clone instanceof HTMLElement) {
			clone.setAttribute("aria-hidden", "true");
			clone.dataset.teamClone = "true";
		}

		return clone;
	};

	const setupLoopSlides = () => {
		if (track.dataset.teamLoopReady === "true") {
			return;
		}

		const beforeFragment = document.createDocumentFragment();
		const afterFragment = document.createDocumentFragment();

		originalSlides.forEach((slide) => {
			beforeFragment.append(cloneSlide(slide));
			afterFragment.append(cloneSlide(slide));
		});

		track.prepend(beforeFragment);
		track.append(afterFragment);
		track.dataset.teamLoopReady = "true";
	};

	const getRenderedSlides = () =>
		Array.from(track.querySelectorAll(".agency-team__slide"));

	const getSlideStep = () => {
		const renderedSlides = getRenderedSlides();

		if (renderedSlides.length < 2) {
			return renderedSlides[0]?.getBoundingClientRect().width ?? 0;
		}

		const firstSlide = renderedSlides[0];
		const secondSlide = renderedSlides[1];

		if (
			!(firstSlide instanceof HTMLElement) ||
			!(secondSlide instanceof HTMLElement)
		) {
			return 0;
		}

		return secondSlide.offsetLeft - firstSlide.offsetLeft;
	};

	const updateMeasurements = () => {
		slideStep = getSlideStep();
		maxOffset = Math.max(0, track.scrollWidth - viewport.clientWidth);
	};

	const getOffsetForIndex = (index) =>
		clampValue(index * slideStep, 0, maxOffset);

	const setTrackOffset = (offset, { animate = true } = {}) => {
		currentOffset = clampValue(offset, 0, maxOffset);

		if (!animate) {
			teamSection.classList.add("is-team-jumping");
		}

		track.style.setProperty("--team-slider-x", `${-currentOffset}px`);

		if (!animate) {
			window.requestAnimationFrame(() => {
				window.requestAnimationFrame(() => {
					teamSection.classList.remove("is-team-jumping");
				});
			});
		}
	};

	const updateControls = () => {
		const isSliderAvailable = originalSlideCount > 1;

		if (prevButton instanceof HTMLButtonElement) {
			prevButton.disabled = !isSliderAvailable;
		}

		if (nextButton instanceof HTMLButtonElement) {
			nextButton.disabled = !isSliderAvailable;
		}
	};

	const normalizeLoopIndex = () => {
		if (currentIndex < minLoopIndex) {
			currentIndex += originalSlideCount;
			setTrackOffset(getOffsetForIndex(currentIndex), { animate: false });
			return;
		}

		if (currentIndex > maxLoopIndex) {
			currentIndex -= originalSlideCount;
			setTrackOffset(getOffsetForIndex(currentIndex), { animate: false });
		}
	};

	const clearLoopReset = () => {
		if (!loopResetId) {
			return;
		}

		window.clearTimeout(loopResetId);
		loopResetId = 0;
	};

	const queueLoopReset = () => {
		clearLoopReset();

		if (currentIndex >= minLoopIndex && currentIndex <= maxLoopIndex) {
			return;
		}

		loopResetId = window.setTimeout(() => {
			loopResetId = 0;
			normalizeLoopIndex();
			updateControls();
		}, TEAM_SLIDE_TRANSITION_DURATION + 60);
	};

	const goToIndex = (index, { animate = true } = {}) => {
		updateMeasurements();

		currentIndex = index;

		setTrackOffset(getOffsetForIndex(currentIndex), { animate });

		if (animate) {
			queueLoopReset();
		} else {
			clearLoopReset();
			normalizeLoopIndex();
		}

		updateControls();
	};

	const stopAutoplay = () => {
		if (!autoplayId) {
			return;
		}

		window.clearInterval(autoplayId);
		autoplayId = 0;
	};

	const startAutoplay = () => {
		stopAutoplay();

		if (
			prefersReducedMotion.matches ||
			originalSlideCount <= 1 ||
			document.hidden ||
			!isSectionVisible
		) {
			return;
		}

		autoplayId = window.setInterval(() => {
			goToIndex(currentIndex + 1);
		}, TEAM_AUTOPLAY_DELAY);
	};

	const snapToClosestSlide = () => {
		if (slideStep <= 0) {
			goToIndex(minLoopIndex, { animate: false });
			return;
		}

		goToIndex(Math.round(currentOffset / slideStep));
	};

	const addTeamCursor = () => {
		stopAutoplay();

		if (cursorReadyId) {
			window.clearTimeout(cursorReadyId);
			cursorReadyId = 0;
		}

		if (!(customCursor instanceof HTMLElement)) {
			return;
		}

		customCursor.classList.add("is-team-slider");

		cursorReadyId = window.setTimeout(() => {
			customCursor.classList.add("is-ready");
			cursorReadyId = 0;
		}, TEAM_CURSOR_READY_DELAY);
	};

	const removeTeamCursor = () => {
		if (cursorReadyId) {
			window.clearTimeout(cursorReadyId);
			cursorReadyId = 0;
		}

		if (isDragging) {
			return;
		}

		if (customCursor instanceof HTMLElement) {
			customCursor.classList.remove("is-team-slider");
			customCursor.classList.remove("is-dragging");
			customCursor.classList.remove("is-ready");
		}

		startAutoplay();
	};

	const syncAutoplayState = () => {
		if (document.hidden || !isSectionVisible || isDragging) {
			stopAutoplay();
			return;
		}

		if (!slider.matches(":hover")) {
			startAutoplay();
		}
	};

	const startDragging = (event) => {
		if (!(event instanceof PointerEvent)) {
			return;
		}

		updateMeasurements();

		isDragging = true;
		stopAutoplay();

		hasDragged = false;
		dragStartX = event.clientX;
		dragStartOffset = currentOffset;

		teamSection.classList.add("is-team-dragging");
		slider.classList.add("is-team-dragging");

		if (customCursor instanceof HTMLElement) {
			customCursor.classList.add("is-team-slider");
			customCursor.classList.add("is-ready");
			customCursor.classList.add("is-dragging");
		}

		slider.setPointerCapture(event.pointerId);
	};

	const dragSlider = (event) => {
		if (!isDragging || !(event instanceof PointerEvent)) {
			return;
		}

		const dragDistance = event.clientX - dragStartX;

		if (Math.abs(dragDistance) > TEAM_DRAG_THRESHOLD) {
			hasDragged = true;
		}

		setTrackOffset(dragStartOffset - dragDistance);
	};

	const stopDragging = (event) => {
		if (!isDragging || !(event instanceof PointerEvent)) {
			return;
		}

		isDragging = false;

		teamSection.classList.remove("is-team-dragging");
		slider.classList.remove("is-team-dragging");

		if (customCursor instanceof HTMLElement) {
			customCursor.classList.remove("is-dragging");
		}

		if (slider.hasPointerCapture(event.pointerId)) {
			slider.releasePointerCapture(event.pointerId);
		}

		snapToClosestSlide();

		if (!slider.matches(":hover")) {
			removeTeamCursor();
		}
	};

	const preventImageDrag = (event) => {
		event.preventDefault();
	};

	const preventClickAfterDrag = (event) => {
		if (!hasDragged) {
			return;
		}

		event.preventDefault();
		event.stopPropagation();
		hasDragged = false;
	};

	const handleTransitionEnd = (event) => {
		if (event.target !== track || event.propertyName !== "transform") {
			return;
		}

		clearLoopReset();
		normalizeLoopIndex();
		updateControls();
	};

	if (prevButton instanceof HTMLButtonElement) {
		prevButton.addEventListener("click", () => {
			stopAutoplay();
			goToIndex(currentIndex - 1);
			syncAutoplayState();
		});
	}

	if (nextButton instanceof HTMLButtonElement) {
		nextButton.addEventListener("click", () => {
			stopAutoplay();
			goToIndex(currentIndex + 1);
			syncAutoplayState();
		});
	}

	slider.addEventListener("pointerenter", addTeamCursor);
	slider.addEventListener("pointerleave", removeTeamCursor);
	slider.addEventListener("pointerdown", startDragging);
	slider.addEventListener("pointermove", dragSlider);
	slider.addEventListener("pointerup", stopDragging);
	slider.addEventListener("pointercancel", stopDragging);
	slider.addEventListener("dragstart", preventImageDrag);
	slider.addEventListener("click", preventClickAfterDrag, true);
	track.addEventListener("transitionend", handleTransitionEnd);

	window.addEventListener("resize", () => {
		goToIndex(currentIndex, { animate: false });
		normalizeLoopIndex();
	});

	window.addEventListener("load", () => {
		goToIndex(currentIndex, { animate: false });
	});
	document.addEventListener("visibilitychange", syncAutoplayState);

	if ("IntersectionObserver" in window) {
		const visibilityObserver = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.target !== teamSection) {
						return;
					}

					isSectionVisible = entry.isIntersecting;
					syncAutoplayState();
				});
			},
			{
				threshold: 0.08,
			},
		);

		visibilityObserver.observe(teamSection);
	}

	setupLoopSlides();
	goToIndex(minLoopIndex, { animate: false });
	startAutoplay();
};
