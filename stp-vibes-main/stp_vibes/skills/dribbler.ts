// stp_vibes/skills/dribbler.ts
import * as World from "base/world";
import * as plot from "base/plot";
import { FriendlyRobot } from "base/robot";
import { Vector } from "base/vector";
import { MoveTo } from "stp_vibes/skills/moveto";

export interface DribblerOptions {
  /** Distancia a la que consideramos “activar” el dribbler (m) */
  activateRadius?: number;  // default 0.18
  /** Histeresis para evitar ON/OFF constante (m) */
  hysteresis?: number;      // default 0.04
  /** Velocidad del dribbler (0..1 o tu escala) */
  dribblerSpeed?: number;   // default 1.0
  /** Si existe robot.hasBall(), úsalo para decidir apagado/encendido */
  useHasBall?: boolean;     // default true si existe, si no false
  /** Visualizar target/ayudas de depuración */
  visualize?: boolean;      // default false
  /**
   * Offset de captura: nos paramos un poco “detrás” de la pelota,
   * en la línea robot->pelota, para empujarla hacia el dribbler.
   */
  captureOffset?: number;   // default 0.09 m
  /** Ángulo fijo opcional (si false, mira a la pelota) */
  faceBall?: boolean;       // default true
}

export class DribblerSkill {
  private robot: FriendlyRobot;
  private activateRadius: number;
  private hysteresis: number;
  private dribblerSpeed: number;
  private useHasBall: boolean;
  private visualize: boolean;
  private captureOffset: number;
  private faceBall: boolean;

  private _dribblerOn = false;

  constructor(robot: FriendlyRobot, opts: DribblerOptions = {}) {
    this.robot         = robot;
    this.activateRadius = opts.activateRadius ?? 0.18;
    this.hysteresis     = opts.hysteresis ?? 0.04;
    this.dribblerSpeed  = opts.dribblerSpeed ?? 1.0;
    this.visualize      = opts.visualize ?? false;
    this.captureOffset  = opts.captureOffset ?? 0.09;
    this.faceBall       = opts.faceBall ?? true;

    // Si el robot expone hasBall(), por defecto lo usamos; si no, lo apagamos.
    const hasHasBallAPI = typeof (this.robot as any)?.hasBall === "function";
    this.useHasBall = opts.useHasBall ?? hasHasBallAPI;
  }

  run(): void {
    const ball = World?.Ball?.pos;
    if (!ball) return;

    // Vector robot->pelota
    const toBall = ball.sub(this.robot.pos);
    const dist = toBall.length();

    // Punto objetivo “detrás” de la pelota respecto al robot,
    // para entrar con ángulo correcto y capturar con el dribbler.
    const dir = dist > 1e-6 ? toBall.normalized() : new Vector(1, 0);
    const target = ball.sub(dir.scale(this.captureOffset));

    // Mirar a la pelota (o dejar un ángulo fijo = 0)
    const angle = this.faceBall
      ? Math.atan2(ball.y - this.robot.pos.y, ball.x - this.robot.pos.x)
      : 0;

    // Movernos hacia el punto de captura
    new MoveTo(this.robot).run(target, angle);

    // Visualización opcional
    if (this.visualize) {
      try {
        plot.point(target, "target");
        plot.segment(this.robot.pos, ball, "toBall");
      } catch {}
    }

    // Lógica ON/OFF dribbler
    // 1) Si tenemos API hasBall() y está activada, preferimos eso
    let shouldOn = dist <= this.activateRadius;
    if (this.useHasBall) {
      const hb = (this.robot as any).hasBall?.();
      if (hb === true) {
        shouldOn = true;
      }
    }

    // 2) Histeresis: si está ON, no lo apago hasta superar activateRadius + hysteresis
    if (this._dribblerOn) {
      if (shouldOn || dist <= this.activateRadius + this.hysteresis) {
        this.setDribbler(this.dribblerSpeed, true);
      } else {
        this.setDribbler(0, false);
      }
    } else {
      if (shouldOn) this.setDribbler(this.dribblerSpeed, true);
      else          this.setDribbler(0, false);
    }
  }

  private setDribbler(speed: number, on: boolean) {
    try { (this.robot as any).setDribblerSpeed?.(speed); } catch {}
    this._dribblerOn = on;
  }
}
