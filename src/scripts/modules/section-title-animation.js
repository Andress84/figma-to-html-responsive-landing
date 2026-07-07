import { PRELOADER_HIDE_DELAY } from "../config/constants.js";
import { isHTMLElement } from "../utils/dom.js";

const createSectionTitleLetter = (letter, index) => {
	const element = document.createElement("span");

	element.className = "section-title__letter";
	element.textContent = letter === " " ? "\u00A0" : letter;
	element.style.setProperty("--section-letter-delay", `${index * 34}ms`);

	return element;
};

const getSectionTitleTarget = (title) => {
	const section = title.closest("section");

	if (isHTMLElement(section)) {
		return section;
	}

	return title.parentElement;
};

const showAnimatedSection = (section) => {
	if (!isHTMLElement(section)) {
		return;
	}

	const revealSection = () => {
		section.classList.add("is-section-visible");

		if (section.classList.contains("about-company")) {
			section.classList.add("is-about-visible");
		}
	};

	if (document.body.classList.contains("is-preloading")) {
		window.setTimeout(revealSection, PRELOADER_HIDE_DELAY + 160);
		return;
	}

	revealSection();
};

const prepareSectionTitleAnimations = (sectionTitles) => {
	sectionTitles.forEach((title) => {
		if (!isHTMLElement(title) || title.dataset.lettersReady === "true") {
			return;
		}

		let titleLines = Array.from(title.children).filter(
			(element) => isHTMLElement(element) && element.matches("span"),
		);

		if (titleLines.length === 0) {
			const text = title.textContent ?? "";
			const line = document.createElement("span");

			line.textContent = text;
			title.textContent = "";
			title.append(line);

			titleLines = [line];
		}

		let letterIndex = 0;

		titleLines.forEach((line) => {
			const text = line.textContent ?? "";

			line.classList.add("section-title__line");
			line.textContent = "";

			Array.from(text).forEach((letter) => {
				line.append(createSectionTitleLetter(letter, letterIndex));
				letterIndex += 1;
			});
		});

		title.dataset.lettersReady = "true";
	});
};

const observeSectionTitleAnimations = (sectionTitles) => {
	const animatedSections = new Set();

	sectionTitles.forEach((title) => {
		if (!isHTMLElement(title)) {
			return;
		}

		const section = getSectionTitleTarget(title);

		if (!isHTMLElement(section) || animatedSections.has(section)) {
			return;
		}

		animatedSections.add(section);
	});

	if (animatedSections.size === 0) {
		return;
	}

	const sectionObserver = new IntersectionObserver(
		(entries) => {
			entries.forEach((entry) => {
				if (!entry.isIntersecting) {
					return;
				}

				showAnimatedSection(entry.target);
				sectionObserver.unobserve(entry.target);
			});
		},
		{
			threshold: 0.24,
			rootMargin: "0px 0px -12% 0px",
		},
	);

	animatedSections.forEach((section) => {
		sectionObserver.observe(section);
	});
};

export const initSectionTitleAnimations = () => {
	const sectionTitles = document.querySelectorAll("[data-section-title]");

	prepareSectionTitleAnimations(sectionTitles);
	observeSectionTitleAnimations(sectionTitles);
};
