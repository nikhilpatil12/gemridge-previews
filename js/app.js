/* Entry point: resolves ?c=slug -> renders bespoke business website preview or showcase. */

(async function bootstrap() {
  try {
    const resolved = await window.GEMRIDGE_RESOLVER.resolve();
    if (resolved.mode === "showcase") {
      window.GEMRIDGE_RENDERER.renderShowcase(resolved);
    } else {
      window.GEMRIDGE_RENDERER.renderPreviewSite(resolved);
    }
  } catch (err) {
    const root = document.getElementById("appRoot");
    if (root) {
      root.innerHTML = `<main class="loading-shell"><p>Could not load preview: ${String(err.message || err)}</p></main>`;
    }
  }
})();
