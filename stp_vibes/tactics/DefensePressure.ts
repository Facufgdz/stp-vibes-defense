// stp_vibes/tactics/DefensePressure.ts
import * as World from "base/world";
import { Vector } from "base/vector";
import { PressureBlock, PressureBlockParams } from "stp_vibes/skills/PressureBlock";

declare const amun: { log: (msg: string) => void };

type Robo = {
  id: number;
  pos: Vector;
  dir: number;
};

export type DefensePressureParams = {
  numMarkers?: number;
  ballCloseThresh?: number;    // <= esto consideramos “posesión”
  swapHysteresis?: number;
  fallbackAlwaysBlock?: boolean;
  senseEnemyBallDist?: number; // activa si un rival está a <= de esto (m)
  senseBallSpeed?: number;     // activa si |v_ball| >= esto (m/s)
  skillParams?: PressureBlockParams;
};

export class DefensePressure {
  private numMarkers = 1;
  private ballCloseThresh = 0.35;
  private swapHysteresis = 0.05;
  private fallbackAlwaysBlock = true;
  private senseEnemyBallDist = 1.0;
  private senseBallSpeed = 0.05;
  private skill: PressureBlock;

  private assigned: Robo[] = [];

  constructor(params?: DefensePressureParams) {
    Object.assign(this, params);
    this.skill = new PressureBlock(params?.skillParams);
  }

  run() {
    const ball = (World as any).Ball;
    const enemies: { id: number; pos: Vector }[] =
      (World as any).EnemyRobots ?? (World as any).OpponentRobots ?? [];
    const ours: Robo[] =
      (World as any).FriendlyRobots ?? (World as any).OurRobots ?? [];

    if (!ball || enemies.length === 0 || ours.length === 0) {
      (amun as any)?.log?.(`no-run: ball=${!!ball} ours=${ours.length} enemies=${enemies.length}`);
      return;
    }

    // Pelota en movimiento
    const v = (ball as any).vel ? Math.hypot(ball.vel.x, ball.vel.y) : 0.0;

    // Rival más cercano a la pelota
    const nearest = this.findNearest(enemies, ball.pos);
    const dNB = nearest ? nearest.pos.distanceTo(ball.pos) : Infinity;

    // Triggers de activación
    const activeBecauseEnemyNearBall = dNB <= this.senseEnemyBallDist;
    const activeBecauseBallMoves = v >= this.senseBallSpeed;

    (amun as any)?.log?.(
      `triggers: dEnemyBall=${dNB.toFixed(3)}<=${this.senseEnemyBallDist} vBall=${v.toFixed(3)}>=${this.senseBallSpeed}`
    );

    if (!activeBecauseEnemyNearBall && !activeBecauseBallMoves && !this.fallbackAlwaysBlock) {
      (amun as any)?.log?.("defense inactive (no triggers and no fallback)");
      return;
    }

    // Carrier bajo umbral estricto
    const { carrier, dist } = this.findCarrier(enemies, ball.pos);
    let targetEnemy = carrier;

    if (!targetEnemy) {
      if (activeBecauseEnemyNearBall || activeBecauseBallMoves || this.fallbackAlwaysBlock) {
        targetEnemy = nearest;
        (amun as any)?.log?.(`use nearest enemy id=${targetEnemy?.id ?? -1} (carrierDist=${dist.toFixed(3)})`);
      }
    }
    if (!targetEnemy) return;

    // Elegir marcadores (k-NN con histéresis)
    const markers = this.pickMarkers(ours, targetEnemy.pos, this.numMarkers);
    (amun as any)?.log?.(`markers: ${markers.map(m => m.id).join(",")} -> enemy ${targetEnemy.id}`);

    // Ejecutar skill con MoveTo para cada marcador
    for (const m of markers) {
      this.skill.run(m, targetEnemy.pos, ball.pos);
    }
    this.assigned = markers;
  }

  // --- helpers ---
  private findCarrier(enemies: { id: number; pos: Vector }[], ballPos: Vector) {
    let best: { id: number; pos: Vector } | null = null;
    let bestD = Infinity;
    for (const e of enemies) {
      const d = e.pos.distanceTo(ballPos);
      if (d < bestD) { bestD = d; best = e; }
    }
    (amun as any)?.log?.(`carrierDist=${bestD.toFixed(3)} thresh=${this.ballCloseThresh}`);
    if (!best || bestD > this.ballCloseThresh) return { carrier: null as any, dist: bestD };
    return { carrier: best, dist: bestD };
  }

  private findNearest(enemies: { id: number; pos: Vector }[], p: Vector) {
    let best: { id: number; pos: Vector } | null = null;
    let bestD = Infinity;
    for (const e of enemies) {
      const d = e.pos.distanceTo(p);
      if (d < bestD) { bestD = d; best = e; }
    }
    return best!;
  }

  private pickMarkers(ours: Robo[], targetPos: Vector, k: number): Robo[] {
    const sorted = [...ours].sort(
      (a, b) => a.pos.distanceTo(targetPos) - b.pos.distanceTo(targetPos)
    );

    const chosen: Robo[] = [];
    // preferir los ya asignados si siguen competitivos
    for (const r of sorted) {
      if (chosen.length >= k) break;
      if (this.assigned.includes(r)) chosen.push(r);
    }
    for (const r of sorted) {
      if (chosen.length >= k) break;
      if (!chosen.includes(r)) {
        const curr = this.assigned.find(ar => ar !== r);
        if (curr) {
          const dr = r.pos.distanceTo(targetPos);
          const dc = curr.pos.distanceTo(targetPos);
          if (dc + this.swapHysteresis < dr) continue;
        }
        chosen.push(r);
      }
    }
    return chosen.slice(0, k);
  }
}
