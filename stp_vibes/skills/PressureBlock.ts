// stp_vibes/skills/PressureBlock.ts
import * as World from "base/world";
import { Vector } from "base/vector";
import { MoveTo } from "stp_vibes/skills/moveto";

// Tipo de robot (mínimo necesario)
type Robo = {
  id: number;
  pos: Vector;
  dir: number; // rad
};

export type PressureBlockParams = {
  blockDistance?: number;  // m delante del rival (hacia tu arco)
  minSeparation?: number;  // m separación mínima para evitar falta
  faceBall?: boolean;      // mirar a la pelota (true) o al arco propio (false)
  ourGoalAtPositiveX?: boolean; // si tu arco está en +x (default: false = -x)
};

// ==== Helpers de vector (evitamos .scale() / .norm()) ====
function vscale(v: Vector, s: number): Vector {
  return new Vector(v.x * s, v.y * s);
}
function vlen(v: Vector): number {
  return Math.hypot(v.x, v.y);
}
function vnormalize(v: Vector): Vector {
  const L = vlen(v);
  if (L === 0) return new Vector(0, 0);
  return new Vector(v.x / L, v.y / L);
}
// =========================================================

export class PressureBlock {
  private blockDistance = 0.35;
  private minSeparation = 0.18;
  private faceBall = true;
  private ourGoalAtPositiveX = false;

  // caché de MoveTo por robot
  private movers: Map<number, MoveTo> = new Map();

  constructor(params?: PressureBlockParams) {
    Object.assign(this, params);
  }

  run(marker: Robo, enemyPos: Vector, ballPos?: Vector) {
    const ourGoal = this.getOurGoalCenter();

    // Punto sobre la recta enemigo -> nuestro arco, a blockDistance del enemigo
    const dirToGoal = vnormalize(ourGoal.sub(enemyPos));
    let target = enemyPos.add(vscale(dirToGoal, this.blockDistance));

    // Respetar separación mínima
    const vecE = enemyPos.sub(target);
    const dE = vlen(vecE);
    if (dE < this.minSeparation) {
      const push = vscale(vnormalize(vecE), (this.minSeparation - dE));
      target = target.sub(push);
    }

    // Orientación deseada
    const look = (this.faceBall && ballPos) ? ballPos : ourGoal;
    const faceAngle = Math.atan2(look.y - marker.pos.y, look.x - marker.pos.x);

    // Ejecutar MoveTo
    let mover = this.movers.get(marker.id);
    if (!mover) {
      mover = new MoveTo((World as any).FriendlyRobotsById
        ? (World as any).FriendlyRobotsById[marker.id]
        : marker as any);
      this.movers.set(marker.id, mover);
    }
    mover.run(new Vector(target.x, target.y), faceAngle);

    // Log útil (podés comentar si molesta)
    (amun as any)?.log?.(
      `PressureBlock: r${marker.id} -> (${target.x.toFixed(2)},${target.y.toFixed(2)}) face=${faceAngle.toFixed(2)}`
    );
  }

  private getOurGoalCenter(): Vector {
    const field = (World as any).Field ?? {};
    const length = field.Length ?? field.length ?? 12;
    // default: arco propio en -x (cámbialo con ourGoalAtPositiveX)
    const x = this.ourGoalAtPositiveX ? (length / 2) : (-length / 2);
    return new Vector(x, 0);
  }
}
