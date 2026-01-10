export const suppressGoogleErrors = () => {
  const ignorePhrases = [
    "Cross-Origin-Opener-Policy",
    "window.closed",
    "block the window.closed call"
  ];

  const patchConsole = (method) => {
    const original = console[method];

    console[method] = (...args) => {
      const message = args.join(" ");
      if (ignorePhrases.some(phrase => message.includes(phrase))) return;
      original.apply(console, args);
    };
  };

  ["log", "warn", "error", "debug"].forEach(patchConsole);
};
