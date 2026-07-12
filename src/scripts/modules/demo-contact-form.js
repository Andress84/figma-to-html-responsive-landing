export const initDemoContactForm = () => {
	const demoButton = document.querySelector("[data-demo-contact-button]");
	const demoStatus = document.querySelector("[data-demo-contact-status]");

	if (
		!(demoButton instanceof HTMLButtonElement) ||
		!(demoStatus instanceof HTMLElement)
	) {
		return;
	}

	demoButton.addEventListener("click", () => {
		demoStatus.textContent =
			"Demo only — no message was sent. Please contact me through Upwork.";
	});
};
