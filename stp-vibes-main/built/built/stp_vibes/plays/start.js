define(["require", "exports", "base/world", "stp_vibes/tactics/defense", "stp_vibes/tactics/transition"], function (require, exports, World, defense_1, transition_1) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.Start = void 0;
    class Start {
        constructor() {
            this.defense = null;
            this.transition = null;
        }
        run() {
            var _a, _b, _c, _d, _e, _f;
            const robots = (_a = World.FriendlyRobots) !== null && _a !== void 0 ? _a : [];
            if (!(robots === null || robots === void 0 ? void 0 : robots.length))
                return;
            const ball = (_b = World.Ball) === null || _b === void 0 ? void 0 : _b.pos;
            if (!ball)
                return;
            const opponents = (_c = World.OpponentRobots) !== null && _c !== void 0 ? _c : [];
            const R = 0.5;
            const r2 = R * R;
            const rivalCerca = (_d = opponents === null || opponents === void 0 ? void 0 : opponents.some((opp) => {
                if (!opp || opp.isVisible === false || !opp.pos)
                    return false;
                const dx = opp.pos.x - ball.x;
                const dy = opp.pos.y - ball.y;
                return dx * dx + dy * dy <= r2;
            })) !== null && _d !== void 0 ? _d : false;
            if (rivalCerca) {
                (_e = this.defense) !== null && _e !== void 0 ? _e : (this.defense = new defense_1.defense(robots));
                this.defense.run();
            }
            else {
                (_f = this.transition) !== null && _f !== void 0 ? _f : (this.transition = new transition_1.transitionToDribbler(robots));
                this.transition.run();
            }
        }
    }
    exports.Start = Start;
});
//# sourceMappingURL=start.js.map