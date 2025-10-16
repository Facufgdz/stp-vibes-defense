define(["require", "exports", "stp_vibes/skills/goalkeeper", "stp_vibes/skills/presionar", "stp_vibes/skills/defensa"], function (require, exports, goalkeeper_1, presionar_1, defensa_1) {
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
            const r0 = robots.find(r => r.id === 0);
            if (r0)
                new goalkeeper_1.Goalkeeping(r0).run();
            const r1 = robots.find(r => r.id === 1);
            if (r1)
                new defensa_1.defensa(r1).run();
            const r2 = robots.find(r => r.id === 2);
            if (r2)
                new defensa_1.defensa(r2).run();
            const r4 = robots.find(r => r.id === 4);
            if (r4)
                new presionar_1.presionar(r4).run();
        }
    }
    exports.defense = defense;
});
//# sourceMappingURL=defense.js.map