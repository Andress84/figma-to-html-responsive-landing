const navToggle = document.querySelector(".site-nav__toggle");
const navList = document.querySelector(".site-nav__list");

if (navToggle && navList) {
	navToggle.addEventListener("click", () => {
		const isOpen = navList.classList.toggle("is-open");
		navToggle.setAttribute("aria-expanded", String(isOpen));
	});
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
