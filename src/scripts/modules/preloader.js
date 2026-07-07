import {
	PRELOADER_COMPLETE_DELAY,
	PRELOADER_DURATION,
	PRELOADER_EXPAND_DELAY,
	PRELOADER_HIDE_DELAY,
} from "../config/constants.js";
import { clampValue, isHTMLElement } from "../utils/dom.js";
import { prefersReducedMotion } from "../utils/motion.js";

const easeOutCubic = (value) => 1 - (1 - value) ** 3;

export const initPreloader = () => {
	const preloader = document.querySelector("[data-preloader]");
	const preloaderCounter = document.querySelector("[data-preloader-counter]");
	const body = document.body;
	const isPreloaderReady =
		isHTMLElement(preloader) && isHTMLElement(preloaderCounter);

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

	const setPreloaderProgress = (progress) => {
		if (!isPreloaderReady) {
			return;
		}

		const normalizedProgress = clampValue(progress, 0, 100);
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
