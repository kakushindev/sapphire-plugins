# Change Log

## 2.0.0

### Major Changes

- 98d49c9: Support `@sapphire/framework` v6 and discord.js 14.29.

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

## 1.2.0

### Minor Changes

- 8c3f8bc: first fixed release of sapphire plugins

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [1.1.1](https://github.com/kakushindev/sapphire-plugins/compare/v1.1.0...v1.1.1) (2023-11-21)

### Bug Fixes

- use npmignore instead ([351ba8e](https://github.com/kakushindev/sapphire-plugins/commit/351ba8e81b403c56ae50b74e55902b27a935da41))

# [1.1.0](https://github.com/kakushindev/sapphire-plugins/compare/v1.0.0...v1.1.0) (2023-11-21)

### Features

- bump all sapphire deps ([e56c2e1](https://github.com/kakushindev/sapphire-plugins/commit/e56c2e13f965340c932a415c4ce821c4641b984f))

# 1.0.0 (2023-11-18)

### Features

- initialize repository ([be51d96](https://github.com/kakushindev/sapphire-plugins/commit/be51d967c7ad91a4b2e2168270c3c9b86f7f78c5))
