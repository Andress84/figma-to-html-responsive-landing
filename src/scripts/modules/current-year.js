export const initCurrentYear = () => {
	const yearElements = document.querySelectorAll("[data-current-year]");

	if (!yearElements.length) {
		return;
	}

	const currentYear = String(new Date().getFullYear());

	yearElements.forEach((yearElement) => {
		yearElement.textContent = currentYear;
	});
};
