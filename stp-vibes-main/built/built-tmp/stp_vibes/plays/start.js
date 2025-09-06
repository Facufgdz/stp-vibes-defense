define(["require", "exports", "base/world", "stp_vibes/tactics/defense"], function (require, exports, World, defense_1) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.Start = void 0;
    class Start {
        constructor() {
            this.defense = null;
        }
        run() {
            var _a, _b;
            const robots = (_a = World.FriendlyRobots) !== null && _a !== void 0 ? _a : [];
            if (!(robots === null || robots === void 0 ? void 0 : robots.length))
                return;
            (_b = this.defense) !== null && _b !== void 0 ? _b : (this.defense = new defense_1.defense(robots));
            this.defense.run();
        }
    }
    exports.Start = Start;
});
//# sourceMappingURL=start.js.map