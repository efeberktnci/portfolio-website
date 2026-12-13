/**
 * Hardens links inside Markdown content:
 *  - absolute http(s) links get rel="noopener noreferrer external"
 *  - `javascript:` and `data:` hrefs are stripped (defence in depth)
 */
const UNSAFE = /^\s*(javascript|data|vbscript):/i;

function walk(node) {
  if (node.type === 'element' && node.tagName === 'a' && node.properties) {
    const href = String(node.properties.href ?? '');
    if (UNSAFE.test(href)) {
      delete node.properties.href;
    } else if (/^https?:\/\//i.test(href)) {
      node.properties.rel = ['noopener', 'noreferrer', 'external'];
    }
  }
  if (Array.isArray(node.children)) node.children.forEach(walk);
}

export function rehypeExternalLinks() {
  return (tree) => walk(tree);
}
