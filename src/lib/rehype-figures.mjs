/**
 * Turns a paragraph that contains only an image into a <figure>.
 * If the image has a Markdown title — ![alt](src "Caption") — it becomes the
 * <figcaption>. Figures are opt-in zoomable via the lightbox script.
 */
function isWhitespace(n) {
  return n.type === 'text' && !n.value.trim();
}

function walk(node) {
  if (!Array.isArray(node.children)) return;
  node.children = node.children.map((child) => {
    if (child.type === 'element' && child.tagName === 'p') {
      const kids = child.children.filter((k) => !isWhitespace(k));
      if (kids.length === 1 && kids[0].type === 'element' && kids[0].tagName === 'img') {
        const img = kids[0];
        const caption = img.properties?.title;
        if (caption) delete img.properties.title;
        const children = [img];
        if (caption) children.push({ type: 'element', tagName: 'figcaption', properties: {}, children: [{ type: 'text', value: String(caption) }] });
        return { type: 'element', tagName: 'figure', properties: { className: ['prose-figure'], 'data-zoom': '' }, children };
      }
    }
    walk(child);
    return child;
  });
}

export function rehypeFigures() {
  return (tree) => walk(tree);
}
