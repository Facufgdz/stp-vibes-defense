define(["require", "exports", "base/world", "base/vector", "stp_vibes/skills/moveto"], function (require, exports, World, vector_1, moveto_1) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.PressureBlock = void 0;
    function vscale(v, s) { return new vector_1.Vector(v.x * s, v.y * s); }
    function vlen(v) { return Math.hypot(v.x, v.y); }
    function vnormalize(v) {
        const L = vlen(v);
        return L === 0 ? new vector_1.Vector(0, 0) : new vector_1.Vector(v.x / L, v.y / L);
    }
    class PressureBlock {
        constructor(params) {
            this.blockDistance = 0.35;
            this.minSeparation = 0.18;
            this.faceBall = true;
            this.ourGoalAtPositiveX = false;
            this.targetMode = "nearest-to-our-goal";
            this.carrierThreshold = 0.20;
            this.movers = new Map();
            Object.assign(this, params);
        }
        run(marker) {
            var _a, _b, _c;
            const ball = (_a = World === null || World === void 0 ? void 0 : World.Ball) === null || _a === void 0 ? void 0 : _a.pos;
            const target = this.pickEnemyTarget(ball);
            if (!target)
                return;
            const ourGoal = this.getOurGoalCenter();
            const dirToGoal = vnormalize(ourGoal.sub(target));
            let dest = target.add(vscale(dirToGoal, this.blockDistance));
            const sepVec = target.sub(dest);
            const sep = vlen(sepVec);
            if (sep < this.minSeparation) {
                const push = vscale(vnormalize(sepVec), (this.minSeparation - sep));
                dest = dest.sub(push);
            }
            const look = (this.faceBall && ball) ? ball : ourGoal;
            const faceAngle = Math.atan2(look.y - marker.pos.y, look.x - marker.pos.x);
            let mover = this.movers.get(marker.id);
            if (!mover) {
                const friendly = (_c = (_b = World.FriendlyRobotsById) === null || _b === void 0 ? void 0 : _b[marker.id]) !== null && _c !== void 0 ? _c : marker;
                mover = new moveto_1.MoveTo(friendly);
                this.movers.set(marker.id, mover);
            }
            mover.run(new vector_1.Vector(dest.x, dest.y), faceAngle);
        }
        pickEnemyTarget(ball) {
            var _a;
            const opps = (_a = World === null || World === void 0 ? void 0 : World.OpponentRobots) !== null && _a !== void 0 ? _a : [];
            const candidates = opps.filter((o) => !!(o === null || o === void 0 ? void 0 : o.pos)).map((o) => o.pos);
            if (candidates.length === 0)
                return undefined;
            const ourGoal = this.getOurGoalCenter();
            const nearestTo = (ref, exclude) => {
                let best = undefined;
                let bestD = Infinity;
                for (const c of candidates) {
                    if (exclude && c === exclude)
                        continue;
                    const d = this.dist(c, ref);
                    if (d < bestD) {
                        bestD = d;
                        best = c;
                    }
                }
                return best;
            };
            let carrier;
            if (ball) {
                carrier = nearestTo(ball);
                if (carrier && this.dist(carrier, ball) > this.carrierThreshold) {
                    carrier = undefined;
                }
            }
            switch (this.targetMode) {
                case "ball-carrier":
                    return carrier !== null && carrier !== void 0 ? carrier : (ball ? nearestTo(ball) : nearestTo(ourGoal));
                case "nearest-to-carrier":
                    if (carrier)
                        return nearestTo(carrier, carrier);
                    return ball ? nearestTo(ball) : nearestTo(ourGoal);
                case "nearest-to-ball":
                    return ball ? nearestTo(ball) : nearestTo(ourGoal);
                case "nearest-to-our-goal":
                default:
                    return nearestTo(ourGoal);
            }
        }
        getOurGoalCenter() {
            var _a, _b, _c;
            const field = (_a = World.Field) !== null && _a !== void 0 ? _a : {};
            const length = (_c = (_b = field.Length) !== null && _b !== void 0 ? _b : field.length) !== null && _c !== void 0 ? _c : 12;
            const x = this.ourGoalAtPositiveX ? (length / 2) : (-length / 2);
            return new vector_1.Vector(x, 0);
        }
        dist(a, b) {
            var _a, _b, _c, _d;
            const dx = ((_a = a === null || a === void 0 ? void 0 : a.x) !== null && _a !== void 0 ? _a : 0) - ((_b = b === null || b === void 0 ? void 0 : b.x) !== null && _b !== void 0 ? _b : 0);
            const dy = ((_c = a === null || a === void 0 ? void 0 : a.y) !== null && _c !== void 0 ? _c : 0) - ((_d = b === null || b === void 0 ? void 0 : b.y) !== null && _d !== void 0 ? _d : 0);
            return Math.hypot(dx, dy);
        }
    }
    exports.PressureBlock = PressureBlock;
});
//# sourceMappingURL=presion.js.map