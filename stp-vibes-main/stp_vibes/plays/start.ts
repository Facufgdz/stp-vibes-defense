// stp_vibes/plays/start.ts
import * as World from "base/world";
import { FriendlyRobot } from "base/robot";
import { defense } from "stp_vibes/tactics/defense";

export class Start {
  private defense: defense | null = null;

  run() {
    const robots: FriendlyRobot[] = (World as any).FriendlyRobots ?? [];
    if (!robots?.length) return;
    this.defense ??= new defense(robots);
    this.defense.run();
  }
}
