import * as World from "base/world";
import { FriendlyRobot } from "base/robot";
import { Goalkeeping } from "stp_vibes/skills/goalkeeper";
import { presionar } from "stp_vibes/skills/presionar";

export class defense {
  constructor(private robots: FriendlyRobot[]) {}

  run() {
    const robots = this.robots;
    if (!robots || robots.length === 0) return;

    try {
      new Goalkeeping(robots as any).run();
    } catch {
    }
    const r4 = robots.find(r => r.id === 4);
    if (r4) new presionar(r4).run();
  }
}
