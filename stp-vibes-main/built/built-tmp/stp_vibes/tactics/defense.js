define(["require", "exports", "stp_vibes/skills/goalkeeper", "stp_vibes/skills/presionar"], function (require, exports, goalkeeper_1, presionar_1) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.defense = void 0;
    class defense {
        constructor(robots) {
            this.robots = robots;
        }
        run() {
            const robots = this.robots;
            if (!robots || robots.length === 0)
                return;
            try {
                new goalkeeper_1.Goalkeeping(robots).run();
            }
            catch (_a) {
            }
            const r4 = robots.find(r => r.id === 4);
            if (r4)
                new presionar_1.presionar(r4).run();
        }
    }
    exports.defense = defense;
});
//# sourceMappingURL=defense.js.map