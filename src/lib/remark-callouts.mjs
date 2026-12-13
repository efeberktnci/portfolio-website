/**
 * GitHub-style callouts in plain Markdown:
 *
 *   > [!NOTE] Optional custom title
 *   > Body text…
 *
 * Types: NOTE, TIP, IMPORTANT, WARNING, CAUTION, DEFENSE (blue-team takeaway).
 * No dependencies — a tiny recursive walk over the mdast tree.
 */
const TYPES = {
  note: 'Note',
  tip: 'Tip',
  important: 'Important',
  warning: 'Warning',
  caution: 'Caution',
  defense: 'Defensive takeaway',
};

const MARKER = /^\[!(\w+)\][ \t]*([^\n]*)\n?/;

function walk(node) {
  if (!node || !Array.isArray(node.children)) return;
  for (const child of node.children) {
    if (child.type === 'blockquote') transform(child);
    walk(child);
  }
}

function transform(bq) {
  const first = bq.children?.[0];
  if (!first || first.type !== 'paragraph') return;
  const text = first.children?.[0];
  if (!text || text.type !== 'text') return;
  const m = MARKER.exec(text.value);
  if (!m) return;
  const type = m[1].toLowerCase();
  if (!(type in TYPES)) return;

  const title = m[2].trim() || TYPES[type];
  text.value = text.value.slice(m[0].length);
  if (!text.value) first.children.shift();
  if (first.children.length === 0) bq.children.shift();

  bq.data = {
    hName: 'aside',
    hProperties: { className: ['callout', `callout--${type}`], role: 'note', 'aria-label': title },
  };
  bq.children.unshift({
    type: 'paragraph',
    data: { hName: 'p', hProperties: { className: ['callout__title'] } },
    children: [{ type: 'text', value: title }],
  });
}

export function remarkCallouts() {
  return (tree) => walk(tree);
}
