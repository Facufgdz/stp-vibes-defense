define(["require", "exports", "base/world", "stp_vibes/skills/PressureBlock"], function (require, exports, World, PressureBlock_1) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.DefensePressure = void 0;
    class DefensePressure {
        constructor(params) {
            this.numMarkers = 1;
            this.ballCloseThresh = 0.35;
            this.swapHysteresis = 0.05;
            this.fallbackAlwaysBlock = true;
            this.senseEnemyBallDist = 1.0;
            this.senseBallSpeed = 0.05;
            this.assigned = [];
            Object.assign(this, params);
            this.skill = new PressureBlock_1.PressureBlock(params === null || params === void 0 ? void 0 : params.skillParams);
        }
        run() {
            var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k;
            const ball = World.Ball;
            const enemies = (_b = (_a = World.EnemyRobots) !== null && _a !== void 0 ? _a : World.OpponentRobots) !== null && _b !== void 0 ? _b : [];
            const ours = (_d = (_c = World.FriendlyRobots) !== null && _c !== void 0 ? _c : World.OurRobots) !== null && _d !== void 0 ? _d : [];
            if (!ball || enemies.length === 0 || ours.length === 0) {
                (_e = amun === null || amun === void 0 ? void 0 : amun.log) === null || _e === void 0 ? void 0 : _e.call(amun, `no-run: ball=${!!ball} ours=${ours.length} enemies=${enemies.length}`);
                return;
            }
            const v = ball.vel ? Math.hypot(ball.vel.x, ball.vel.y) : 0.0;
            const nearest = this.findNearest(enemies, ball.pos);
            const dNB = nearest ? nearest.pos.distanceTo(ball.pos) : Infinity;
            const activeBecauseEnemyNearBall = dNB <= this.senseEnemyBallDist;
            const activeBecauseBallMoves = v >= this.senseBallSpeed;
            (_f = amun === null || amun === void 0 ? void 0 : amun.log) === null || _f === void 0 ? void 0 : _f.call(amun, `triggers: dEnemyBall=${dNB.toFixed(3)}<=${this.senseEnemyBallDist} vBall=${v.toFixed(3)}>=${this.senseBallSpeed}`);
            if (!activeBecauseEnemyNearBall && !activeBecauseBallMoves && !this.fallbackAlwaysBlock) {
                (_g = amun === null || amun === void 0 ? void 0 : amun.log) === null || _g === void 0 ? void 0 : _g.call(amun, "defense inactive (no triggers and no fallback)");
                return;
            }
            const { carrier, dist } = this.findCarrier(enemies, ball.pos);
            let targetEnemy = carrier;
            if (!targetEnemy) {
                if (activeBecauseEnemyNearBall || activeBecauseBallMoves || this.fallbackAlwaysBlock) {
                    targetEnemy = nearest;
                    (_h = amun === null || amun === void 0 ? void 0 : amun.log) === null || _h === void 0 ? void 0 : _h.call(amun, `use nearest enemy id=${(_j = targetEnemy === null || targetEnemy === void 0 ? void 0 : targetEnemy.id) !== null && _j !== void 0 ? _j : -1} (carrierDist=${dist.toFixed(3)})`);
                }
            }
            if (!targetEnemy)
                return;
            const markers = this.pickMarkers(ours, targetEnemy.pos, this.numMarkers);
            (_k = amun === null || amun === void 0 ? void 0 : amun.log) === null || _k === void 0 ? void 0 : _k.call(amun, `markers: ${markers.map(m => m.id).join(",")} -> enemy ${targetEnemy.id}`);
            for (const m of markers) {
                this.skill.run(m, targetEnemy.pos, ball.pos);
            }
            this.assigned = markers;
        }
        findCarrier(enemies, ballPos) {
            var _a;
            let best = null;
            let bestD = Infinity;
            for (const e of enemies) {
                const d = e.pos.distanceTo(ballPos);
                if (d < bestD) {
                    bestD = d;
                    best = e;
                }
            }
            (_a = amun === null || amun === void 0 ? void 0 : amun.log) === null || _a === void 0 ? void 0 : _a.call(amun, `carrierDist=${bestD.toFixed(3)} thresh=${this.ballCloseThresh}`);
            if (!best || bestD > this.ballCloseThresh)
                return { carrier: null, dist: bestD };
            return { carrier: best, dist: bestD };
        }
        findNearest(enemies, p) {
            let best = null;
            let bestD = Infinity;
            for (const e of enemies) {
                const d = e.pos.distanceTo(p);
                if (d < bestD) {
                    bestD = d;
                    best = e;
                }
            }
            return best;
        }
        pickMarkers(ours, targetPos, k) {
            const sorted = [...ours].sort((a, b) => a.pos.distanceTo(targetPos) - b.pos.distanceTo(targetPos));
            const chosen = [];
            for (const r of sorted) {
                if (chosen.length >= k)
                    break;
                if (this.assigned.includes(r))
                    chosen.push(r);
            }
            for (const r of sorted) {
                if (chosen.length >= k)
                    break;
                if (!chosen.includes(r)) {
                    const curr = this.assigned.find(ar => ar !== r);
                    if (curr) {
                        const dr = r.pos.distanceTo(targetPos);
                        const dc = curr.pos.distanceTo(targetPos);
                        if (dc + this.swapHysteresis < dr)
                            continue;
                    }
                    chosen.push(r);
                }
            }
            return chosen.slice(0, k);
        }
    }
    exports.DefensePressure = DefensePressure;
});
//# sourceMappingURL=DefensePressure.js.map