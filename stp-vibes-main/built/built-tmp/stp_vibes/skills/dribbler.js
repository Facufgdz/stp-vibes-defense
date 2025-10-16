define(["require", "exports", "base/world", "stp_vibes/skills/moveto"], function (require, exports, World, moveto_1) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.DribblerSkill = void 0;
    function calculateDistance(position1, position2) {
        const dx = position1.x - position2.x;
        const dy = position1.y - position2.y;
        return Math.sqrt(dx * dx + dy * dy);
    }
    class DribblerSkill {
        constructor(robot) {
            this.robot = robot;
        }
        run() {
            const ball = World.Ball;
            if (!ball || !ball.pos)
                return;
            const ballPosition = ball.pos;
            const robotPosition = this.robot.pos;
            const distanceToBall = calculateDistance(robotPosition, ballPosition);
            if (distanceToBall <= 1.0) {
                this.robot.setDribblerSpeed(1.0);
            }
            else {
                this.robot.setDribblerSpeed(0);
            }
            this.alignRobotToBall(ballPosition);
            this.moveToBall(ballPosition);
        }
        alignRobotToBall(ballPosition) {
            const robotPosition = this.robot.pos;
            const deltaX = ballPosition.x - robotPosition.x;
            const deltaY = ballPosition.y - robotPosition.y;
            const targetOrientation = Math.atan2(deltaY, deltaX);
            this.robot.setControllerInput({
                spline: [],
                v_f: 1.0,
                v_s: 0.0,
                omega: targetOrientation
            });
        }
        moveToBall(ballPosition) {
            const moveToSkill = new moveto_1.MoveTo(this.robot);
            moveToSkill.run(ballPosition, this.robot.dir, 1.0);
        }
    }
    exports.DribblerSkill = DribblerSkill;
});
//# sourceMappingURL=dribbler.js.map