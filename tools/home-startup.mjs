// Limit the transformation to local Next chunks on prerendered Home documents.
// Keep the HTML, CSS, images, font hints, structured data and Flight data intact.
const chunk = /<script src="(\/_next\/static\/chunks\/[A-Za-z0-9_-]+\.js)" async=""><\/script>/g;
const preload = /<link rel="preload" (?=[^>]*as="script")(?=[^>]*href="\/_next\/static\/chunks\/[A-Za-z0-9_-]+\.js")[^>]*>/g;

function startHome(urls) {
  const controller = new AbortController();
  const start = () => {
    if (controller.signal.aborted) return;
    controller.abort();
    for (const url of urls) {
      const script = document.createElement("script");
      script.async = true;
      script.src = url;
      document.head.appendChild(script);
    }
  };

  const hero = document.querySelector('[data-testid="hero-editorial-stage"] img');
  if (!hero || !hero.decode || !matchMedia("(max-width: 767px)").matches) return start();

  // Never depend on the image succeeding, animation frames in a hidden tab,
  // or a visitor interacting to make navigation and controls interactive.
  const timer = setTimeout(start, 450);
  controller.signal.addEventListener("abort", () => clearTimeout(timer));
  for (const name of ["pointerdown", "keydown", "touchstart"]) {
    addEventListener(name, start, { capture: true, passive: true, signal: controller.signal });
  }
  hero.decode().then(() => requestAnimationFrame(() => requestAnimationFrame(start)), start);
}

export function prioritizeHome(html) {
  if (!html.includes('data-testid="hero-editorial-stage"') || html.includes('data-home-startup')) return html;
  const sources = Array.from(html.matchAll(chunk), match => match[1]);
  if (sources.length < 2 || new Set(sources).size !== sources.length || !html.endsWith("</body></html>")) {
    throw new Error("Unexpected Next Home markup. Review the startup optimization before publishing.");
  }

  // Keep the first framework chunk in the parser's initial queue. Start the
  // remaining chunks together after the mobile hero can paint, or immediately on desktop.
  const loader = '<script data-home-startup>(' + startHome.toString() + ')(' +
    JSON.stringify(sources.slice(1)) + ')</script>';
  return html
    .replace(preload, tag => tag.replace("<link ", '<link media="(min-width: 768px)" '))
    .replace(chunk, (tag, url) => url === sources[0] ? tag : "")
    .replace("</body></html>", () => loader + "</body></html>");
}
