export function initScrollAnimations() {
	const targets = document.querySelectorAll('[data-animate]');
	if (targets.length === 0) return;

	const observer = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (entry.isIntersecting) {
					entry.target.classList.add('is-visible');
					observer.unobserve(entry.target);
				}
			}
		},
		{ threshold: 0.2 }
	);

	for (const target of targets) {
		observer.observe(target);
	}
}
