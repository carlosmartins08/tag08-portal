import assert from "node:assert/strict";
import { test } from "node:test";
import { runInNewContext } from "node:vm";
import { prioritizeHome } from "../tools/home-startup.mjs";

const fixture = '<html><head><link rel="preload" as="image" href="/portrait.webp"/>' +
  '<script src="/_next/static/chunks/framework.js" async=""></script>' +
  '<script src="/_next/static/chunks/page.js" async=""></script></head>' +
  '<body><div data-testid="hero-editorial-stage"></div><a href="/contato">Contato</a></body></html>';

test("Home keeps the native link, image hint and framework and never transforms twice", () => {
  const result = prioritizeHome(fixture);
  assert.ok(result.includes('as="image" href="/portrait.webp"'));
  assert.ok(result.includes('<a href="/contato">Contato</a>'));
  assert.ok(result.includes('<script src="/_next/static/chunks/framework.js"'));
  assert.equal(prioritizeHome(result), result);
  assert.equal(prioritizeHome("<html></html>"), "<html></html>");
  assert.throws(() => prioritizeHome(fixture.replace("page.js", "framework.js")));
});

for (const entry of ["desktop", "paint", "error", "timeout", "keydown", "pointerdown"]) {
  test("Home starts every deferred script once via " + entry, () => {
    const code = prioritizeHome(fixture).match(/<script data-home-startup>([\s\S]*?)<\/script>/)[1];
    const callbacks = {};
    const loaded = [];
    runInNewContext(code, {
      document: {
        createElement: () => ({}),
        head: { appendChild: script => loaded.push(script.src) },
        querySelector: () => ({ decode: () => ({ then: (paint, error) => Object.assign(callbacks, {paint, error}) }) })
      },
      AbortController, matchMedia: () => ({ matches: entry !== "desktop" }),
      requestAnimationFrame: fn => fn(),
      setTimeout: fn => { callbacks.timeout = fn; }, clearTimeout: () => {},
      addEventListener: (name, fn) => { callbacks[name] = fn; }
    });
    if (entry !== "desktop") {
      assert.equal(loaded.length, 0);
      callbacks[entry]();
      callbacks.timeout();
      callbacks.paint();
    }
    assert.deepEqual(loaded, ["/_next/static/chunks/page.js"]);
  });
}
