---
"@kakushin/pino-logger": major
---

Support `@sapphire/framework` v6, discord.js 14.29 and pino v10.

**Breaking changes**

- The package is now ESM-only, because `@sapphire/framework` v6 no longer ships CommonJS. Use `import` instead of `require`.
- Node.js 24 or newer is required.
- `@sapphire/framework` and `discord.js` are now peer dependencies. Install them in your project if you have not already.
- pino is upgraded from v9 to v10. The `level` of a single entry in `transport.targets` is now respected, so messages below it are no longer printed.

**Fixes**

- The log methods of `PinoLogger` accept any number of values in their types, so `logger.info("message")` type-checks.
- Logging a string followed by other values no longer loses any of them. The string always starts the message, a following object or error is logged as structured data, and the rest is appended to the message.
