import { ApplyOptions } from "@sapphire/decorators";
import { Events, Listener } from "@sapphire/framework";

@ApplyOptions<Listener.Options>({
    name: "ready",
    event: Events.ClientReady
})

export class ready extends Listener {
    public run(): void {
        this.container.logger.info("Client ready and logged in.");
        // Test error
        throw new Error("Hello world.");
    }
}
