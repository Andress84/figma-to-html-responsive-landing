export const initRevealAnimations = () => {
	const revealElements = document.querySelectorAll(".reveal");

	if (revealElements.length === 0) {
		return;
	}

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
};
