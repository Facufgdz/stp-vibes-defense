define(["require", "exports", "base/world", "stp_vibes/skills/moveto"], function (require, exports, World, moveto_1) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.transitionToDribbler = void 0;
    function calculateDistance(position1, position2) {
        const dx = position1.x - position2.x;
        const dy = position1.y - position2.y;
        return Math.sqrt(dx * dx + dy * dy);
    }
    class transitionToDribbler {
        constructor(robots) {
            this.robots = robots;
        }
        run() {
            const robots = this.robots;
            if (!robots || robots.length === 0)
                return;
            const ball = World.Ball;
            if (!ball || !ball.pos)
                return;
            const ballPosition = ball.pos;
            let closestRobot = null;
            let closestDistance = Infinity;
            robots.forEach((robot) => {
                const robotPosition = robot.pos;
                const distance = calculateDistance(robotPosition, ballPosition);
                if (distance < closestDistance) {
                    closestDistance = distance;
                    closestRobot = robot;
                }
            });
            if (closestRobot) {
                this.moveToBall(closestRobot, ballPosition);
                closestRobot.setDribblerSpeed(1.0);
            }
        }
        moveToBall(robot, ballPosition) {
            const targetRobotOrientation = robot.dir;
            const moveToSkill = new moveto_1.MoveTo(robot);
            moveToSkill.run(ballPosition, targetRobotOrientation, 1.0);
        }
    }
    exports.transitionToDribbler = transitionToDribbler;
});
//# sourceMappingURL=transition.js.map