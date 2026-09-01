/** Déplace un élément à la racine du document (modales, overlays). */
export function portal(node: HTMLElement, target: string | HTMLElement = 'body') {
	const targetEl =
		typeof target === 'string'
			? (document.querySelector(target) ?? document.body)
			: target;
	targetEl.appendChild(node);

	return {
		destroy() {
			node.remove();
		}
	};
}
