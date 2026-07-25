import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { prefersReducedMotion } from "../utils/motion.js";

const DESKTOP_POINTER_QUERY = "(hover: hover) and (pointer: fine)";
const IS_FIREFOX = navigator.userAgent.includes("Firefox/");

const shouldEnableSmoothScroll = () =>
	!IS_FIREFOX &&
	window.matchMedia(DESKTOP_POINTER_QUERY).matches &&
	!prefersReducedMotion.matches;

export const initSmoothScroll = () => {
	let resizeFrameId = 0;

	if (!shouldEnableSmoothScroll()) {
		return null;
	}

	const lenis = new Lenis({
		autoRaf: true,
		smoothWheel: true,
		syncTouch: false,
		anchors: {
			duration: 1.15,
			easing: (time) => 1 - (1 - time) ** 4,
		},
		duration: 1.05,
		easing: (time) => 1 - (1 - time) ** 4,
		wheelMultiplier: 0.85,
		touchMultiplier: 1,
		overscroll: false,
		prevent: (node) =>
			node.closest(".site-menu, .site-header__search, [data-native-scroll]"),
	});

	const scheduleLenisResize = () => {
		if (resizeFrameId) {
			return;
		}

		resizeFrameId = window.requestAnimationFrame(() => {
			resizeFrameId = 0;

			if (!document.hidden) {
				lenis.resize();
			}
		});
	};

	document.addEventListener("visibilitychange", () => {
		if (document.hidden) {
			lenis.stop();
			return;
		}

		lenis.start();
		scheduleLenisResize();
	});

	window.addEventListener("resize", scheduleLenisResize);

	return lenis;
};
