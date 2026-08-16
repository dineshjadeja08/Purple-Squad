type LogLevel = "debug" | "info" | "warn" | "error";

type LogContext = {
  requestId?: string;
  userId?: string;
  bookingId?: string;
  paymentAttemptId?: string;
  event?: string;
  [key: string]: string | number | boolean | undefined;
};

function write(level: LogLevel, message: string, context: LogContext = {}) {
  const payload = { level, message, timestamp: new Date().toISOString(), ...context };
  if (level === "error") console.error(JSON.stringify(payload));
  else if (level === "warn") console.warn(JSON.stringify(payload));
  else console.info(JSON.stringify(payload));
}

export const logger = {
  debug: (message: string, context?: LogContext) => write("debug", message, context),
  info: (message: string, context?: LogContext) => write("info", message, context),
  warn: (message: string, context?: LogContext) => write("warn", message, context),
  error: (message: string, context?: LogContext) => write("error", message, context),
};
