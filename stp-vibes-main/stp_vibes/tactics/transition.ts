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

export class transitionToDribbler {
  constructor(private robots: FriendlyRobot[]) {}

  run() {
    const robots = this.robots;
    if (!robots || robots.length === 0) return;

    const ball = World.Ball; // Obtener la pelota correctamente
    if (!ball || !ball.pos) return; // Asegúrate de que la pelota exista

    const ballPosition = ball.pos; // Posición de la pelota
    let closestRobot: FriendlyRobot | null = null;
    let closestDistance = Infinity;

    // Recorrer los robots aliados y calcular la distancia a la pelota
    robots.forEach((robot) => {
      const robotPosition = robot.pos; // Obtener la posición del robot
      const distance = calculateDistance(robotPosition, ballPosition);

      if (distance < closestDistance) {
        closestDistance = distance;
        closestRobot = robot;
      }
    });

    // Si encontramos un robot cercano, le asignamos la tarea de moverse y activar el dribbler
    if (closestRobot) {
      this.moveToBall(closestRobot, ballPosition);
      closestRobot.setDribblerSpeed(1.0); // Activar el dribbler
    }
  }

  private moveToBall(robot: FriendlyRobot, ballPosition: Position) {
    const targetRobotOrientation = robot.dir; // Usamos robot.dir en lugar de getOrientation()
    const moveToSkill = new MoveTo(robot);
    moveToSkill.run(ballPosition, targetRobotOrientation, 1.0); // Mover hacia la pelota
  }
}
