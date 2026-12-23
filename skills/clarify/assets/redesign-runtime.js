(() => {
  for (const name of ["pushState", "replaceState"]) {
    const native = history[name].bind(history);
    history[name] = (state, title, url) => {
      if (url == null) return native(state, title);
      const at = String(url).indexOf("#");
      return native(state, title, location.href.split("#")[0] + (at < 0 ? "" : String(url).slice(at)));
    };
  }
  addEventListener("click", (event) => {
    const link = event.target.closest?.("a[href]");
    if (!link || event.defaultPrevented) return;
    const to = link.getAttribute("href");
    if (to.startsWith("#")) return;
    event.preventDefault();
    if (to.includes("#")) location.hash = to.slice(to.indexOf("#"));
  });
  try {
    void navigator.serviceWorker;
  } catch {
    Object.defineProperty(navigator, "serviceWorker", { value: undefined });
  }
  for (const name of ["localStorage", "sessionStorage"]) {
    try {
      void window[name].length;
    } catch {
      const kept = new Map();
      Object.defineProperty(window, name, {
        value: {
          getItem: (key) => kept.get(key) ?? null,
          setItem: (key, value) => void kept.set(key, String(value)),
          removeItem: (key) => void kept.delete(key),
          clear: () => kept.clear(),
          key: (n) => [...kept.keys()][n] ?? null,
          get length() {
            return kept.size;
          },
        },
      });
    }
  }
  let first = {};
  try {
    first = JSON.parse(window.name) ?? {};
  } catch {}
  const redesign = { settings: { mode: "proposed", ...first.settings }, open: first.open ?? null };
  Object.defineProperty(window, "redesign", { value: redesign });
  if (first.hash && location.hash !== first.hash) location.hash = first.hash;
  addEventListener("message", ({ source, data }) => {
    if (source !== parent || data?.proto !== true) return;
    if (data.settings) redesign.settings = { ...redesign.settings, ...data.settings };
    if (data.open !== undefined) redesign.open = data.open;
    if (data.hash && location.hash !== data.hash) location.hash = data.hash;
    dispatchEvent(new CustomEvent("redesign", { detail: { settings: data.settings, hash: data.hash, open: data.open } }));
  });
})();
