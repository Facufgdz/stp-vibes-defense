define(["require", "exports", "base/world", "stp_vibes/skills/moveto", "base/vector"], function (require, exports, World, moveto_1, vector_1) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.defensa = void 0;
    class defensa {
        constructor(robot) {
            this.yLine = -3.0;
            this.robot = robot;
            this.defaultX = (robot.id === 1) ? -0.5 : 0.5;
        }
        run() {
            var _a;
            const ball = (_a = World === null || World === void 0 ? void 0 : World.Ball) === null || _a === void 0 ? void 0 : _a.pos;
            let targetX = this.defaultX;
            if (ball) {
                const bx = ball.x;
                if (this.robot.id === 1 && bx >= -1 && bx <= 0) {
                    targetX = bx;
                }
                else if (this.robot.id === 2 && bx >= 0 && bx <= 1) {
                    targetX = bx;
                }
            }
            const targetPos = new vector_1.Vector(targetX, this.yLine);
            const angle = ball
                ? Math.atan2(ball.y - this.robot.pos.y, ball.x - this.robot.pos.x)
                : 0;
            new moveto_1.MoveTo(this.robot).run(targetPos, angle);
        }
    }
    exports.defensa = defensa;
});
//# sourceMappingURL=defensa.js.map