const PORTFOLIO_ANIMATION_DURATION = 420;
const PORTFOLIO_STAGGER_DELAY = 70;

export const initPortfolio = () => {
	const portfolio = document.querySelector("[data-portfolio]");

	if (!(portfolio instanceof HTMLElement)) {
		return;
	}

	const filterButtons = portfolio.querySelectorAll("[data-portfolio-filter]");
	const items = portfolio.querySelectorAll("[data-portfolio-item]");
	const toggleButton = portfolio.querySelector("[data-portfolio-toggle]");

	if (filterButtons.length === 0 || items.length === 0) {
		return;
	}

	let activeFilter = "all";
	let isExpanded = false;
	const itemTimeouts = new Map();

	const clearItemTimeout = (item) => {
		const timeoutId = itemTimeouts.get(item);

		if (!timeoutId) {
			return;
		}

		window.clearTimeout(timeoutId);
		itemTimeouts.delete(item);
	};

	const getItemCategories = (item) =>
		item.dataset.portfolioCategories?.split(" ") ?? [];

	const isExtraItem = (item) => item.dataset.portfolioExtra === "true";

	const itemMatchesFilter = (item) =>
		activeFilter === "all" || getItemCategories(item).includes(activeFilter);

	const shouldShowItem = (item) =>
		itemMatchesFilter(item) && (isExpanded || !isExtraItem(item));

	const showItem = (item, index) => {
		clearItemTimeout(item);

		item.hidden = false;
		item.classList.add("is-filter-hidden");
		item.style.transitionDelay = `${index * PORTFOLIO_STAGGER_DELAY}ms`;

		window.requestAnimationFrame(() => {
			item.classList.remove("is-filter-hidden");
		});
	};

	const hideItem = (item) => {
		clearItemTimeout(item);

		item.style.transitionDelay = "0ms";
		item.classList.add("is-filter-hidden");

		const timeoutId = window.setTimeout(() => {
			item.hidden = true;
			itemTimeouts.delete(item);
		}, PORTFOLIO_ANIMATION_DURATION);

		itemTimeouts.set(item, timeoutId);
	};

	const updateToggleButton = () => {
		if (!(toggleButton instanceof HTMLButtonElement)) {
			return;
		}

		const hasMatchingExtraItems = [...items].some(
			(item) => isExtraItem(item) && itemMatchesFilter(item),
		);

		toggleButton.hidden = !hasMatchingExtraItems;
		toggleButton.textContent = isExpanded ? "Less" : "View all works";
		toggleButton.setAttribute("aria-expanded", String(isExpanded));
	};

	const updateFilterButtons = () => {
		filterButtons.forEach((button) => {
			if (!(button instanceof HTMLButtonElement)) {
				return;
			}

			const isActive = button.dataset.portfolioFilter === activeFilter;

			button.classList.toggle("is-active", isActive);
			button.setAttribute("aria-pressed", String(isActive));
		});
	};

	const updatePortfolioItems = () => {
		let visibleIndex = 0;

		items.forEach((item) => {
			if (!(item instanceof HTMLElement)) {
				return;
			}

			if (shouldShowItem(item)) {
				showItem(item, visibleIndex);
				visibleIndex += 1;
				return;
			}

			hideItem(item);
		});

		updateToggleButton();
	};

	filterButtons.forEach((button) => {
		if (!(button instanceof HTMLButtonElement)) {
			return;
		}

		button.addEventListener("click", () => {
			const nextFilter = button.dataset.portfolioFilter ?? "all";

			if (nextFilter === activeFilter) {
				return;
			}

			activeFilter = nextFilter;
			isExpanded = false;

			updateFilterButtons();
			updatePortfolioItems();
		});
	});

	if (toggleButton instanceof HTMLButtonElement) {
		toggleButton.addEventListener("click", () => {
			isExpanded = !isExpanded;
			updatePortfolioItems();
		});
	}

	const revealPortfolioItems = () => {
		if (!("IntersectionObserver" in window)) {
			items.forEach((item) => {
				if (item instanceof HTMLElement) {
					item.classList.add("is-portfolio-visible");
				}
			});

			return;
		}

		const itemObserver = new IntersectionObserver(
			(entries, observer) => {
				entries.forEach((entry) => {
					if (!entry.isIntersecting || !(entry.target instanceof HTMLElement)) {
						return;
					}

					entry.target.classList.add("is-portfolio-visible");
					observer.unobserve(entry.target);
				});
			},
			{
				threshold: 0.18,
				rootMargin: "0px 0px -8% 0px",
			},
		);

		items.forEach((item) => {
			if (item instanceof HTMLElement) {
				itemObserver.observe(item);
			}
		});
	};

	updateFilterButtons();
	updatePortfolioItems();
	revealPortfolioItems();
};
