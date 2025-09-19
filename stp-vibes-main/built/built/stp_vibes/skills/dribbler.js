define(["require", "exports", "base/world", "base/plot", "base/vector", "stp_vibes/skills/moveto"], function (require, exports, World, plot, vector_1, moveto_1) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.DribblerSkill = void 0;
    class DribblerSkill {
        constructor(robot, opts = {}) {
            var _a, _b, _c, _d, _e, _f, _g, _h;
            this._dribblerOn = false;
            this.robot = robot;
            this.activateRadius = (_a = opts.activateRadius) !== null && _a !== void 0 ? _a : 0.18;
            this.hysteresis = (_b = opts.hysteresis) !== null && _b !== void 0 ? _b : 0.04;
            this.dribblerSpeed = (_c = opts.dribblerSpeed) !== null && _c !== void 0 ? _c : 1.0;
            this.visualize = (_d = opts.visualize) !== null && _d !== void 0 ? _d : false;
            this.captureOffset = (_e = opts.captureOffset) !== null && _e !== void 0 ? _e : 0.09;
            this.faceBall = (_f = opts.faceBall) !== null && _f !== void 0 ? _f : true;
            const hasHasBallAPI = typeof ((_g = this.robot) === null || _g === void 0 ? void 0 : _g.hasBall) === "function";
            this.useHasBall = (_h = opts.useHasBall) !== null && _h !== void 0 ? _h : hasHasBallAPI;
        }
        run() {
            var _a, _b, _c;
            const ball = (_a = World === null || World === void 0 ? void 0 : World.Ball) === null || _a === void 0 ? void 0 : _a.pos;
            if (!ball)
                return;
            const toBall = ball.sub(this.robot.pos);
            const dist = toBall.length();
            const dir = dist > 1e-6 ? toBall.normalized() : new vector_1.Vector(1, 0);
            const target = ball.sub(dir.scale(this.captureOffset));
            const angle = this.faceBall
                ? Math.atan2(ball.y - this.robot.pos.y, ball.x - this.robot.pos.x)
                : 0;
            new moveto_1.MoveTo(this.robot).run(target, angle);
            if (this.visualize) {
                try {
                    plot.point(target, "target");
                    plot.segment(this.robot.pos, ball, "toBall");
                }
                catch (_d) { }
            }
            let shouldOn = dist <= this.activateRadius;
            if (this.useHasBall) {
                const hb = (_c = (_b = this.robot).hasBall) === null || _c === void 0 ? void 0 : _c.call(_b);
                if (hb === true) {
                    shouldOn = true;
                }
            }
            if (this._dribblerOn) {
                if (shouldOn || dist <= this.activateRadius + this.hysteresis) {
                    this.setDribbler(this.dribblerSpeed, true);
                }
                else {
                    this.setDribbler(0, false);
                }
            }
            else {
                if (shouldOn)
                    this.setDribbler(this.dribblerSpeed, true);
                else
                    this.setDribbler(0, false);
            }
        }
        setDribbler(speed, on) {
            var _a, _b;
            try {
                (_b = (_a = this.robot).setDribblerSpeed) === null || _b === void 0 ? void 0 : _b.call(_a, speed);
            }
            catch (_c) { }
            this._dribblerOn = on;
        }
    }
    exports.DribblerSkill = DribblerSkill;
});
//# sourceMappingURL=dribbler.js.map