export const suppressGoogleErrors = () => {
  // 🔒 Só executa em desenvolvimento
  if (process.env.NODE_ENV !== "development") return;

  const ignoredMessages = [
    "Cross-Origin-Opener-Policy",
    "window.closed",
    "A listener indicated an asynchronous response",
    "message channel closed before a response was received",
  ];

  // Guarda os consoles originais
  const originalError = console.error;
  const originalWarn = console.warn;
  const originalInfo = console.info;

  // 🔕 Intercepta console.error
  console.error = (...args) => {
    if (
      typeof args[0] === "string" &&
      ignoredMessages.some(msg => args[0].includes(msg))
    ) {
      return;
    }
    originalError(...args);
  };

  // 🔕 Intercepta console.warn
  console.warn = (...args) => {
    if (
      typeof args[0] === "string" &&
      ignoredMessages.some(msg => args[0].includes(msg))
    ) {
      return;
    }
    originalWarn(...args);
  };

  // 🔕 Intercepta console.info (Google usa bastante)
  console.info = (...args) => {
    if (
      typeof args[0] === "string" &&
      ignoredMessages.some(msg => args[0].includes(msg))
    ) {
      return;
    }
    originalInfo(...args);
  };
};
