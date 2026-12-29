---
"@kakushin/command-context": major
---

Support `@sapphire/framework` v6 and discord.js 14.29.

**Breaking changes**

- The package is now ESM-only, because `@sapphire/framework` v6 no longer ships CommonJS. Use `import` instead of `require`.
- Node.js 24 or newer is required.
- `@sapphire/framework` and `discord.js` are now peer dependencies. Install them in your project if you have not already.
- `CommandContext#channel` can be a partial group DM, which has no `send` method. Check `channel.isSendable()` before sending to it directly.

**Fixes**

- `CommandContext#send` keeps follow-ups ephemeral when the original reply was made ephemeral through `flags`.
- `CommandContext#send` no longer drops the content of a `MessagePayload` on replies and follow-ups.
- `CommandContext#send` with `fetchReply` makes one request instead of two.
- `MessageContextMenuInteractionCommandContext` is now exported.
