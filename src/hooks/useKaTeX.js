import { useState, useEffect } from "react";

const KATEX_JS = "https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/katex.min.js";

export function useKaTeX() {
  const [loaded, setLoaded] = useState(!!window.katex);

  useEffect(() => {
    if (window.katex) { setLoaded(true); return; }
    const script = document.createElement("script");
    script.src = KATEX_JS;
    script.onload = () => setLoaded(true);
    document.head.appendChild(script);
  }, []);

  return loaded;
}
