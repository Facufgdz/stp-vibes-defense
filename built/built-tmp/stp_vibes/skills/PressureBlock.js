define(["require", "exports", "base/world", "base/vector", "stp_vibes/skills/moveto"], function (require, exports, World, vector_1, moveto_1) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.PressureBlock = void 0;
    function vscale(v, s) {
        return new vector_1.Vector(v.x * s, v.y * s);
    }
    function vlen(v) {
        return Math.hypot(v.x, v.y);
    }
    function vnormalize(v) {
        const L = vlen(v);
        if (L === 0)
            return new vector_1.Vector(0, 0);
        return new vector_1.Vector(v.x / L, v.y / L);
    }
    class PressureBlock {
        constructor(params) {
            this.blockDistance = 0.35;
            this.minSeparation = 0.18;
            this.faceBall = true;
            this.ourGoalAtPositiveX = false;
            this.movers = new Map();
            Object.assign(this, params);
        }
        run(marker, enemyPos, ballPos) {
            var _a;
            const ourGoal = this.getOurGoalCenter();
            const dirToGoal = vnormalize(ourGoal.sub(enemyPos));
            let target = enemyPos.add(vscale(dirToGoal, this.blockDistance));
            const vecE = enemyPos.sub(target);
            const dE = vlen(vecE);
            if (dE < this.minSeparation) {
                const push = vscale(vnormalize(vecE), (this.minSeparation - dE));
                target = target.sub(push);
            }
            const look = (this.faceBall && ballPos) ? ballPos : ourGoal;
            const faceAngle = Math.atan2(look.y - marker.pos.y, look.x - marker.pos.x);
            let mover = this.movers.get(marker.id);
            if (!mover) {
                mover = new moveto_1.MoveTo(World.FriendlyRobotsById
                    ? World.FriendlyRobotsById[marker.id]
                    : marker);
                this.movers.set(marker.id, mover);
            }
            mover.run(new vector_1.Vector(target.x, target.y), faceAngle);
            (_a = amun === null || amun === void 0 ? void 0 : amun.log) === null || _a === void 0 ? void 0 : _a.call(amun, `PressureBlock: r${marker.id} -> (${target.x.toFixed(2)},${target.y.toFixed(2)}) face=${faceAngle.toFixed(2)}`);
        }
        getOurGoalCenter() {
            var _a, _b, _c;
            const field = (_a = World.Field) !== null && _a !== void 0 ? _a : {};
            const length = (_c = (_b = field.Length) !== null && _b !== void 0 ? _b : field.length) !== null && _c !== void 0 ? _c : 12;
            const x = this.ourGoalAtPositiveX ? (length / 2) : (-length / 2);
            return new vector_1.Vector(x, 0);
        }
    }
    exports.PressureBlock = PressureBlock;
});
//# sourceMappingURL=PressureBlock.js.map