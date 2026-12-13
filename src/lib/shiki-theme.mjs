/**
 * "Aether" — a restrained code theme matched to the site palette.
 * Mostly neutral; violet for keywords, a cool mint for strings,
 * so code reads calmly next to long-form prose.
 */
/** @type {import("shiki").ThemeRegistrationRaw} */
export const aetherTheme = {
  name: 'aether',
  type: 'dark',
  colors: {
    'editor.background': '#0c0c11',
    'editor.foreground': '#d4d4d8',
  },
  settings: [
    { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: '#6b6b78', fontStyle: 'italic' } },
    { scope: ['keyword', 'storage', 'storage.type', 'keyword.control'], settings: { foreground: '#b9a4fb' } },
    { scope: ['keyword.operator', 'punctuation'], settings: { foreground: '#9a9aa6' } },
    { scope: ['string', 'string.quoted', 'markup.inline.raw'], settings: { foreground: '#8fd6b8' } },
    { scope: ['constant.numeric', 'constant.language', 'constant.character'], settings: { foreground: '#f0b37e' } },
    { scope: ['entity.name.function', 'support.function', 'meta.function-call'], settings: { foreground: '#e6e6ea' } },
    { scope: ['entity.name.type', 'entity.name.class', 'support.type', 'support.class'], settings: { foreground: '#c4b5fd' } },
    { scope: ['variable', 'variable.other', 'meta.definition.variable'], settings: { foreground: '#d4d4d8' } },
    { scope: ['variable.parameter', 'variable.other.readwrite.shell'], settings: { foreground: '#e2c08d' } },
    { scope: ['entity.name.tag', 'meta.tag'], settings: { foreground: '#b9a4fb' } },
    { scope: ['entity.other.attribute-name'], settings: { foreground: '#a1a1aa' } },
    { scope: ['support.function.builtin', 'entity.name.command', 'support.function.external.shell'], settings: { foreground: '#ececf1', fontStyle: '' } },
    { scope: ['markup.heading'], settings: { foreground: '#c4b5fd', fontStyle: 'bold' } },
    { scope: ['markup.inserted'], settings: { foreground: '#34d399' } },
    { scope: ['markup.deleted'], settings: { foreground: '#f87171' } },
    { scope: ['invalid'], settings: { foreground: '#f87171' } },
  ],
};
