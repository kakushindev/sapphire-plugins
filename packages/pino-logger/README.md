<div align="center">

# @kakushin/pino-logger

**Plugin for @sapphire/framework to have pino logger**

[![GitHub](https://img.shields.io/npm/l/@kakushindev/pino-logger)](https://github.com/kakushindev/sapphire-plugins/blob/main/packages/command-context/LICENSE)
[![npm](https://img.shields.io/npm/v/@kakushin/pino-logger?color=crimson&logo=npm&style=flat-square)](https://www.npmjs.com/package/@kakushin/pino-logger)

</div>

# Requirements
- Node.js 24 or newer.
- An ES module project: this package is ESM-only, so load it with `import` from an `.mjs` file or a package with `"type": "module"`.
- `@sapphire/framework` 6 and `discord.js` 14.

# Instalation 
```
npm install @sapphire/framework discord.js @kakushin/pino-logger
```

# Example
```ts
import { SapphireClient, type SapphireClientOptions } from "@sapphire/framework";
import { IntentsBitField } from "discord.js";
import { join } from "node:path";
import "@kakushin/pino-logger/register";

class TestClient extends SapphireClient {
    public constructor(clientOptions?: SapphireClientOptions) {
        super({
            fetchPrefix: () => "t!",
            intents: [
                IntentsBitField.Flags.Guilds, IntentsBitField.Flags.GuildMessages, IntentsBitField.Flags.MessageContent
            ],
            logger: {
                pino: {
                    timestamp: true
                }
            },
            loadMessageCommandListeners: true,
            baseUserDirectory: join(import.meta.dirname),
            ...clientOptions
        });
    }
}
```

# Example with pino-pretty
```ts
import { SapphireClient, type SapphireClientOptions } from "@sapphire/framework";
import { IntentsBitField } from "discord.js";
import { join } from "node:path";
import "@kakushin/pino-logger/register";

class TestClient extends SapphireClient {
    public constructor(clientOptions?: SapphireClientOptions) {
        super({
            fetchPrefix: () => "t!",
            intents: [
                IntentsBitField.Flags.Guilds, IntentsBitField.Flags.GuildMessages, IntentsBitField.Flags.MessageContent
            ],
            logger: {
                pino: {
                    timestamp: true,
                    transport: {
                        targets: [{
                            target: "pino-pretty",
                            level: "info",
                            options: {
                                translateTime: "SYS:yyyy-mm-dd HH:MM:ss.l o"
                            }
                        }]
                    }
                }
            },
            loadMessageCommandListeners: true,
            baseUserDirectory: join(import.meta.dirname),
            ...clientOptions
        });
    }
}
```
