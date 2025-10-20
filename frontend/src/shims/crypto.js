/* Runtime shim for webcrypto in environments that lack it */
try {
  if (!(globalThis.crypto && typeof globalThis.crypto.getRandomValues === "function")) {
    // dynamic import to avoid bundler complaints in browsers
    import("node:crypto").then((m) => {
      // @ts-ignore
      globalThis.crypto = m.webcrypto;
    }).catch(() => {});
  }
} catch (e) { /* ignore */ }
