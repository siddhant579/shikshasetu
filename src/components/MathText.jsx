import { useEffect, useRef } from "react";
import { useKaTeX } from "../hooks/useKaTeX";

/**
 * MathText
 * Renders a string that may contain LaTeX expressions.
 *   Inline:  $...$
 *   Display: $$...$$
 */
export default function MathText({ text, block = false }) {
  const katexLoaded = useKaTeX();
  const ref = useRef(null);

  useEffect(() => {
    if (!katexLoaded || !ref.current || !text) return;
    const el = ref.current;
    el.innerHTML = "";

    // Split on $$ first, then $
    const parts = text.split(/(\$\$[\s\S]*?\$\$|\$[^$\n]+?\$)/g);

    parts.forEach((part) => {
      if (part.startsWith("$$") && part.endsWith("$$") && part.length > 4) {
        const span = document.createElement("span");
        try {
          window.katex.render(part.slice(2, -2), span, {
            displayMode: true,
            throwOnError: false,
          });
        } catch {
          span.textContent = part;
        }
        el.appendChild(span);
      } else if (part.startsWith("$") && part.endsWith("$") && part.length > 2) {
        const span = document.createElement("span");
        try {
          window.katex.render(part.slice(1, -1), span, {
            displayMode: false,
            throwOnError: false,
          });
        } catch {
          span.textContent = part;
        }
        el.appendChild(span);
      } else {
        el.appendChild(document.createTextNode(part));
      }
    });
  }, [text, katexLoaded]);

  return (
    <span
      ref={ref}
      className={block ? "block" : "inline"}
      style={{ lineHeight: 1.7 }}
    >
      {text}
    </span>
  );
}
