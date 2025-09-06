define(["require", "exports", "base/world", "base/vector", "stp_vibes/skills/moveto"], function (require, exports, World, vector_1, moveto_1) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.presionar = void 0;
    function dist(a, b) {
        var _a, _b, _c, _d;
        const dx = ((_a = a === null || a === void 0 ? void 0 : a.x) !== null && _a !== void 0 ? _a : 0) - ((_b = b === null || b === void 0 ? void 0 : b.x) !== null && _b !== void 0 ? _b : 0);
        const dy = ((_c = a === null || a === void 0 ? void 0 : a.y) !== null && _c !== void 0 ? _c : 0) - ((_d = b === null || b === void 0 ? void 0 : b.y) !== null && _d !== void 0 ? _d : 0);
        return Math.hypot(dx, dy);
    }
    class presionar {
        constructor(robot, standoff = 0.5) {
            this.robot = robot;
            this.standoff = standoff;
            this.mover = null;
            this.mover = new moveto_1.MoveTo(this.robot);
        }
        run() {
            var _a, _b;
            const ball = (_a = World === null || World === void 0 ? void 0 : World.Ball) === null || _a === void 0 ? void 0 : _a.pos;
            const opps = (_b = World === null || World === void 0 ? void 0 : World.OpponentRobots) !== null && _b !== void 0 ? _b : [];
            if (!ball || !opps || opps.length === 0)
                return;
            let targetOpp = opps[0];
            let bestD = (targetOpp === null || targetOpp === void 0 ? void 0 : targetOpp.pos) ? dist(targetOpp.pos, ball) : Infinity;
            for (let i = 1; i < opps.length; i++) {
                const o = opps[i];
                if (!(o === null || o === void 0 ? void 0 : o.pos))
                    continue;
                const d = dist(o.pos, ball);
                if (d < bestD) {
                    bestD = d;
                    targetOpp = o;
                }
            }
            if (!(targetOpp === null || targetOpp === void 0 ? void 0 : targetOpp.pos))
                return;
            const dir = (typeof targetOpp.dir === "number") ? targetOpp.dir : 0;
            const hx = Math.cos(dir), hy = Math.sin(dir);
            let pressPoint = new vector_1.Vector(targetOpp.pos.x + hx * this.standoff, targetOpp.pos.y + hy * this.standoff);
            const faceAngle = Math.atan2(targetOpp.pos.y - this.robot.pos.y, targetOpp.pos.x - this.robot.pos.x);
            this.mover.run(new vector_1.Vector(pressPoint.x, pressPoint.y), faceAngle);
        }
    }
    exports.presionar = presionar;
});
//# sourceMappingURL=presionar.js.map