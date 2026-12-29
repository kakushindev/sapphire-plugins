/* eslint-disable @typescript-eslint/consistent-type-imports, @typescript-eslint/explicit-function-return-type */
import type { MessageContextMenuInteractionCommandContext } from "./MessageContextMenuInteractionCommandContext.js";
import type { UserContextMenuInteractionCommandContext } from "./UserContextMenuInteractionCommandContext.js";
import type { CommandInteractionCommandContext } from "./CommandInteractionCommandContext.js";
import type { MessageCommandContext } from "./MessageCommandContext.js";
import {
    BaseInteraction,
    ChatInputCommandInteraction,
    CommandInteraction,
    ContextMenuCommandInteraction,
    GuildMember,
    type InteractionCallbackResponse,
    type InteractionReplyOptions,
    Message,
    MessageContextMenuCommandInteraction,
    type MessageCreateOptions,
    MessageFlags,
    MessageFlagsBitField,
    type MessageFlagsResolvable,
    MessagePayload,
    type SendableChannels,
    UserContextMenuCommandInteraction
} from "discord.js";
import type { Args } from "@sapphire/framework";
import { cast } from "@sapphire/utilities";

export class CommandContext {
    protected readonly data!: { args?: Args; context: ChatInputCommandInteraction | ContextMenuCommandInteraction | Message };
    public constructor(context: ChatInputCommandInteraction | ContextMenuCommandInteraction | Message, args?: Args) {
        this.data = { context, args };
    }

    public get id() {
        return this.data.context.id;
    }

    public get channel() {
        return this.data.context.channel;
    }

    public get author() {
        return this.data.context instanceof BaseInteraction ? this.data.context.user : this.data.context.author;
    }

    public get createdTimestamp() {
        return this.data.context.createdTimestamp;
    }

    public get guild() {
        return this.data.context.guild;
    }

    public get createdAt() {
        return this.data.context.createdAt;
    }

    public get member(): GuildMember | null {
        return cast<GuildMember>(this.data.context.member);
    }

    public get guildId() {
        return this.data.context.guildId;
    }

    public get channelId() {
        return this.data.context.channelId;
    }

    public get client() {
        return this.data.context.client;
    }

    public get type() {
        return this.data.context.type;
    }

    public toJSON() {
        return this.data.context.toJSON();
    }

    public toString() {
        return this.data.context.toString();
    }

    public get applicationId() {
        return this.data.context.applicationId;
    }

    public inGuild() {
        return this.data.context.inGuild();
    }

    public isMessageContext(): this is MessageCommandContext {
        return this.data.context instanceof Message;
    }

    public isCommandInteractionContext(): this is CommandInteractionCommandContext {
        return this.data.context instanceof CommandInteraction;
    }

    public isUserContextMenuInteractionContext(): this is UserContextMenuInteractionCommandContext {
        return this.data.context instanceof UserContextMenuCommandInteraction;
    }

    public isMessageContextMenuInteractionContext(): this is MessageContextMenuInteractionCommandContext {
        return this.data.context instanceof MessageContextMenuCommandInteraction;
    }

    public isContextCommandContext(): this is CommandInteractionCommandContext | MessageContextMenuInteractionCommandContext | UserContextMenuInteractionCommandContext {
        return this.isCommandInteractionContext() || this.isUserContextMenuInteractionContext() || this.isMessageContextMenuInteractionContext();
    }

    public async send(options: InteractionReplyOptions | MessageCreateOptions | MessagePayload | string, fetchReply?: true): Promise<Message>;
    public async send(options: InteractionReplyOptions | MessageCreateOptions | MessagePayload | string, fetchReply = false) {
        if (this.isCommandInteractionContext()) {
            if (this.deferred && !this.replied) {
                return this.editReply(cast<InteractionReplyOptions | MessagePayload | string>(options));
            }

            const payload = typeof options === "string" ? { content: options } : cast<InteractionReplyOptions>(options instanceof MessagePayload ? options.options : options);
            if (this.replied) {
                const flags = new MessageFlagsBitField(cast<MessageFlagsResolvable>(payload.flags ?? 0));
                if (this.ephemeral) flags.add(MessageFlags.Ephemeral);
                return this.followUp(cast<InteractionReplyOptions>({ ...payload, ephemeral: undefined, flags: flags.bitfield }));
            }

            const response = await this.reply({ ...payload, withResponse: fetchReply });
            return fetchReply ? cast<InteractionCallbackResponse>(response).resource!.message! : response;
        }

        return cast<SendableChannels>(this.channel).send(cast<MessageCreateOptions | MessagePayload | string>(options));
    }
}
