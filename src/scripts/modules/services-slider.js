import { clampValue, isHTMLElement } from "../utils/dom.js";
import { prefersReducedMotion } from "../utils/motion.js";

export const initServicesSlider = () => {
	const servicesSection = document.querySelector("[data-services]");
	const servicesTrack = document.querySelector("[data-services-track]");
	const servicesSlider = servicesTrack?.closest(".agency-services__slider");
	const isServicesSliderReady =
		isHTMLElement(servicesSection) &&
		isHTMLElement(servicesTrack) &&
		isHTMLElement(servicesSlider);

	let servicesSliderFrameId = 0;

	const updateServicesSlider = () => {
		if (
			!isServicesSliderReady ||
			prefersReducedMotion.matches ||
			document.hidden
		) {
			return;
		}

		const sectionRect = servicesSection.getBoundingClientRect();
		const viewportHeight = window.innerHeight;
		const sliderWidth = servicesSlider.clientWidth;
		const trackWidth = servicesTrack.scrollWidth;
		const maxTranslate = Math.max(trackWidth - sliderWidth, 0);

		const scrollRange = viewportHeight + sectionRect.height;
		const rawProgress = (viewportHeight - sectionRect.top) / scrollRange;
		const progress = clampValue(rawProgress, 0, 1);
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

	if (!isServicesSliderReady) {
		return;
	}

	updateServicesSlider();

	window.addEventListener("scroll", requestServicesSliderUpdate, {
		passive: true,
	});

	window.addEventListener("resize", requestServicesSliderUpdate);
	window.addEventListener("load", updateServicesSlider);
	document.addEventListener("visibilitychange", requestServicesSliderUpdate);
};
