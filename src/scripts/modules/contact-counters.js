import { prefersReducedMotion } from "../utils/motion.js";

const COUNTER_DURATION = 4600;
const COUNTER_STAGGER = 180;

const easeOutCubic = (progress) => 1 - (1 - progress) ** 3;

const formatCounterValue = (value, suffix) => `${Math.round(value)}${suffix}`;

const animateCounter = (counter, index) => {
	const targetValue = Number(counter.dataset.counterTo || "0");
	const suffix = counter.dataset.counterSuffix || "";
	const duration = COUNTER_DURATION + index * COUNTER_STAGGER;
	const startTime = performance.now();

	const update = (currentTime) => {
		const elapsed = currentTime - startTime;
		const progress = Math.min(elapsed / duration, 1);
		const easedProgress = easeOutCubic(progress);
		const currentValue = targetValue * easedProgress;

		counter.textContent = formatCounterValue(currentValue, suffix);

		if (progress < 1) {
			window.requestAnimationFrame(update);
			return;
		}

		counter.textContent = formatCounterValue(targetValue, suffix);
	};

	window.requestAnimationFrame(update);
};

export const initContactCounters = () => {
	const counters = [...document.querySelectorAll("[data-contact-counter]")];

	if (!counters.length) {
		return;
	}

	const setFinalValues = () => {
		counters.forEach((counter) => {
			const targetValue = Number(counter.dataset.counterTo || "0");
			const suffix = counter.dataset.counterSuffix || "";

			counter.textContent = formatCounterValue(targetValue, suffix);
		});
	};

	if (prefersReducedMotion.matches || !("IntersectionObserver" in window)) {
		setFinalValues();
		return;
	}

	const observer = new IntersectionObserver(
		(entries) => {
			entries.forEach((entry) => {
				if (!entry.isIntersecting) {
					return;
				}

				counters.forEach((counter, index) => {
					animateCounter(counter, index);
				});

				observer.disconnect();
			});
		},
		{
			root: null,
			threshold: 0.35,
		},
	);

	observer.observe(
		counters[0].closest(".agency-contact__stats") || counters[0],
	);
};
