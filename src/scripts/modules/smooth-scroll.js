import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { prefersReducedMotion } from "../utils/motion.js";

const DESKTOP_POINTER_QUERY = "(hover: hover) and (pointer: fine)";

const shouldEnableSmoothScroll = () =>
	window.matchMedia(DESKTOP_POINTER_QUERY).matches &&
	!prefersReducedMotion.matches;

export const initSmoothScroll = () => {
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

	window.addEventListener("resize", () => {
		lenis.resize();
	});

	return lenis;
};
