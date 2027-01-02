import type { Attachment } from 'svelte/attachments';

/** Déplace un élément à la fin du document (modales, overlays). */
export const portal: Attachment<HTMLElement> = (node) => {
	document.body.appendChild(node);
	return () => node.remove();
};
