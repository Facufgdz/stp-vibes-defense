// stp_vibes/plays/start.ts
import * as World from "base/world";
import { FriendlyRobot } from "base/robot";
import { defense } from "stp_vibes/tactics/defense";
import { transition } from "stp_vibes/tactics/transition"; // <-- NUEVO

export class Start {
  private defense: defense | null = null;
  private transition: transition | null = null; // <-- NUEVO

  run() {
    const robots: FriendlyRobot[] = (World as any).FriendlyRobots ?? [];
    if (!robots?.length) return;

    const ball = (World as any).Ball?.pos;
    if (!ball) return;

    // Oponentes del mundo RA (nombre típico en RA)
    const opponents = (World as any).OpponentRobots ?? [];

    // ¿Algún rival a 3 m o menos de la pelota?
    const R = 3.0;
    const r2 = R * R;
    const rivalCerca = opponents?.some((opp: any) => {
      if (!opp || opp.isVisible === false || !opp.pos) return false;
      const dx = opp.pos.x - ball.x;
      const dy = opp.pos.y - ball.y;
      return dx * dx + dy * dy <= r2;
    }) ?? false;

    if (rivalCerca) {
      // DEFENSA
      this.defense ??= new defense(robots);
      this.defense.run();
    } else {
      // TRANSICIÓN
      this.transition ??= new transition(robots);
      this.transition.run();
    }
  }
}
