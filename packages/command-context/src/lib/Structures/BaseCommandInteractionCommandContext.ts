/* eslint-disable @typescript-eslint/consistent-type-imports, @typescript-eslint/explicit-function-return-type */
import { CommandContext } from "./CommandContext.js";
import type {
    APIMessage,
    ChatInputCommandInteraction,
    ContextMenuCommandInteraction,
    InteractionDeferReplyOptions,
    InteractionEditReplyOptions,
    InteractionReplyOptions,
    Message,
    MessagePayload
} from "discord.js";
import type { Args } from "@sapphire/framework";
import { cast } from "@sapphire/utilities";

export class BaseInteractionCommandContext extends CommandContext {
    declare protected readonly data: { context: ChatInputCommandInteraction | ContextMenuCommandInteraction };
    public constructor(context: ChatInputCommandInteraction | ContextMenuCommandInteraction, args?: Args) {
        super(context, args);
    }

    public get version() {
        return this.data.context.version;
    }

    public get memberPermissions() {
        return this.data.context.memberPermissions;
    }

    public get locale() {
        return this.data.context.locale;
    }

    public get guildLocale() {
        return this.data.context.guildLocale;
    }

    public inCachedGuild() {
        return this.data.context.inCachedGuild();
    }

    public inRawGuild() {
        return this.data.context.inRawGuild();
    }

    public isChatInputCommand() {
        return this.data.context.isChatInputCommand();
    }

    public isCommand() {
        return this.data.context.isCommand();
    }

    public isContextMenuCommand() {
        return this.data.context.isContextMenuCommand();
    }

    public isUserContextMenuCommand() {
        return this.data.context.isUserContextMenuCommand();
    }

    public isMessageContextMenuCommand() {
        return this.data.context.isMessageContextMenuCommand();
    }

    public get commandId() {
        return this.data.context.commandId;
    }

    public get commandName() {
        return this.data.context.commandName;
    }

    public get deferred() {
        return this.data.context.deferred;
    }

    public get replied() {
        return this.data.context.replied;
    }

    public get ephemeral() {
        return this.data.context.ephemeral;
    }

    public get webhook() {
        return this.data.context.webhook;
    }

    public get command() {
        return this.data.context.command;
    }

    public deferReply(options?: InteractionDeferReplyOptions) {
        return this.data.context.deferReply(options);
    }

    public reply(options: InteractionReplyOptions | MessagePayload | string) {
        return this.data.context.reply(options);
    }

    public editReply(options: InteractionReplyOptions | MessagePayload | string): Promise<APIMessage | Message> {
        return this.data.context.editReply(cast<InteractionEditReplyOptions | MessagePayload | string>(options));
    }

    public fetchReply() {
        return this.data.context.fetchReply();
    }

    public deleteReply() {
        return this.data.context.deleteReply();
    }

    public async showModal(modal: Parameters<ChatInputCommandInteraction["showModal"]>["0"]): Promise<void> {
        await this.data.context.showModal(modal);
    }

    public followUp(options: InteractionReplyOptions | MessagePayload | string) {
        return this.data.context.followUp(options);
    }
}
