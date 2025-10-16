import * as World from "base/world";
import { FriendlyRobot } from "base/robot";
import { Vector, Position } from "base/vector";
import { MoveTo } from "stp_vibes/skills/moveto";

// Asegúrate de que esta función de utilidad exista y esté disponible en el proyecto
function calculateDistance(position1: Position, position2: Position): number {
  const dx = position1.x - position2.x;
  const dy = position1.y - position2.y;
  return Math.sqrt(dx * dx + dy * dy); // Distancia euclidiana
}

export class DribblerSkill {
  private robot: FriendlyRobot;

  constructor(robot: FriendlyRobot) {
    this.robot = robot;
  }

  run(): void {
    const ball = World.Ball; // Obtener la pelota correctamente
    if (!ball || !ball.pos) return; // Asegúrate de que la pelota exista

    const ballPosition = ball.pos; // Posición de la pelota
    const robotPosition = this.robot.pos; // Posición del robot

    const distanceToBall = calculateDistance(robotPosition, ballPosition);

    // Si está lo suficientemente cerca, tomar la pelota con el dribbler
    if (distanceToBall <= 1.0) {
      this.robot.setDribblerSpeed(1.0); // Activar el dribbler
    } else {
      this.robot.setDribblerSpeed(0); // Desactivar el dribbler si está lejos
    }

    // Alinear el robot hacia la pelota
    this.alignRobotToBall(ballPosition);

    // Mover el robot hacia la pelota
    this.moveToBall(ballPosition);
  }

  private alignRobotToBall(ballPosition: Position): void {
    // Calcular el ángulo entre la posición del robot y la pelota para orientarlo
    const robotPosition = this.robot.pos;
    const deltaX = ballPosition.x - robotPosition.x;
    const deltaY = ballPosition.y - robotPosition.y;

    // Calculamos el ángulo de orientación hacia la pelota
    const targetOrientation = Math.atan2(deltaY, deltaX);

    // Orientamos el robot hacia la pelota
    this.robot.setControllerInput({
      spline: [], // Movimiento directo sin spline
      v_f: 1.0,   // Velocidad hacia adelante
      v_s: 0.0,   // Sin movimiento lateral
      omega: targetOrientation // Orientación hacia la pelota
    });
  }

  private moveToBall(ballPosition: Position): void {
    const moveToSkill = new MoveTo(this.robot);
    moveToSkill.run(ballPosition, this.robot.dir, 1.0); // Mover hacia la pelota
  }
}
