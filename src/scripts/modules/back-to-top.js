const VISIBLE_CLASS = "is-visible";

export const initBackToTop = () => {
	const backToTop = document.querySelector("[data-back-to-top]");
	const hero = document.querySelector(".offer-hero");

	if (!backToTop || !hero) {
		return;
	}

	let isTicking = false;

	const updateVisibility = () => {
		const heroBottom = hero.offsetTop + hero.offsetHeight;
		const shouldShow = window.scrollY > heroBottom - 80;

		backToTop.classList.toggle(VISIBLE_CLASS, shouldShow);
		isTicking = false;
	};

	const requestUpdate = () => {
		if (isTicking) {
			return;
		}

		isTicking = true;
		window.requestAnimationFrame(updateVisibility);
	};

	backToTop.addEventListener("click", (event) => {
		event.preventDefault();

		window.scrollTo({
			top: 0,
			behavior: "smooth",
		});
	});

	window.addEventListener("scroll", requestUpdate, { passive: true });
	window.addEventListener("resize", requestUpdate);
	window.addEventListener("load", requestUpdate);

	updateVisibility();
};
