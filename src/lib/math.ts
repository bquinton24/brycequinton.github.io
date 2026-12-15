import katex from 'katex';
/** Render LaTeX to MathML at build time; browsers render MathML natively, so no client JS or CSS. */
export const tex = (src: string, display = true) =>
  katex.renderToString(src, { output: 'mathml', displayMode: display, throwOnError: false });
