export const suppressGoogleErrors = () => {
  if (process.env.NODE_ENV !== "development") return;

  const ignoredMessages = [
    "Cross-Origin-Opener-Policy",
    "window.closed",
    "A listener indicated an asynchronous response",
  ];

  const originalError = console.error;
  const originalWarn = console.warn;

  console.error = (...args) => {
    if (
      typeof args[0] === "string" &&
      ignoredMessages.some(msg => args[0].includes(msg))
    ) {
      return;
    }
    originalError(...args);
  };

  console.warn = (...args) => {
    if (
      typeof args[0] === "string" &&
      ignoredMessages.some(msg => args[0].includes(msg))
    ) {
      return;
    }
    originalWarn(...args);
  };
};
