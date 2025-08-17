define(["require", "exports", "base/base", "base/entrypoints", "base/debug", "base/plot", "base/world", "base/entrypoints", "stp_vibes/tactics/DefensePressure"], function (require, exports, ___pleasedontusewhydoyoudothis0, ___pleasedontusewhydoyoudothis1, debug, plot, World, EntryPoints, DefensePressure_1) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.scriptInfo = void 0;
    let defense;
    function ensureDefense() {
        if (!defense) {
            defense = new DefensePressure_1.DefensePressure({
                numMarkers: 1,
                ballCloseThresh: 0.35,
                swapHysteresis: 0.05,
                fallbackAlwaysBlock: true,
                senseEnemyBallDist: 1.0,
                senseBallSpeed: 0.05,
                skillParams: {
                    blockDistance: 0.35,
                    minSeparation: 0.20,
                    faceBall: true,
                    ourGoalAtPositiveX: false,
                }
            });
        }
    }
    function main() {
        amun.log("UruBots - DefensePressure (MoveTo)");
        ensureDefense();
        defense.run();
        return true;
    }
    EntryPoints.add("Demo", main);
    function wrapper(func) {
        function f() {
            World.update();
            func();
            World.setRobotCommands();
            debug.resetStack();
            plot._plotAggregated();
        }
        return f;
    }
    exports.scriptInfo = { name: "Urubots Defense Strategy", entrypoints: EntryPoints.get(wrapper) };
});
//# sourceMappingURL=init.js.map