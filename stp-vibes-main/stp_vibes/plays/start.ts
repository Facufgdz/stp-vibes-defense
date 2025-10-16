import * as World from "base/world";
import { FriendlyRobot } from "base/robot";
import { defense } from "stp_vibes/tactics/defense";
import { transitionToDribbler } from "stp_vibes/tactics/transition"; // Corregimos la importación para que coincida con el nombre del archivo

export class Start {
  private defense: defense | null = null;
  private transition: transitionToDribbler | null = null;

  run() {
    const robots: FriendlyRobot[] = (World as any).FriendlyRobots ?? [];
    if (!robots?.length) return;

    const ball = (World as any).Ball?.pos;
    if (!ball) return;

    // Oponentes del mundo RA
    const opponents = (World as any).OpponentRobots ?? [];

    // ¿Algún rival a 3 m o menos de la pelota?
    const R = 0.5;
    const r2 = R * R;
    const rivalCerca = opponents?.some((opp: any) => {
      if (!opp || opp.isVisible === false || !opp.pos) return false;
      const dx = opp.pos.x - ball.x;
      const dy = opp.pos.y - ball.y;
      return dx * dx + dy * dy <= r2;
    }) ?? false;

    if (rivalCerca) {
      // Si hay un rival cerca de la pelota, activar la defensa
      this.defense ??= new defense(robots);
      this.defense.run();
    } else {
      // Si no hay rivales cerca, activar la tactic de transición
      this.transition ??= new transitionToDribbler(robots);
      this.transition.run();
    }
  }
}
