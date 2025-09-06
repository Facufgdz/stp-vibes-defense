define(["require", "exports", "base/world", "stp_vibes/plays/halt", "stp_vibes/plays/start", "stp_vibes/plays/movecenter", "stp_vibes/plays/kickoff"], function (require, exports, World, halt_1, start_1, movecenter_1, kickoff_1) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.main = void 0;
    let currentPlay = new halt_1.Halt();
    let lastState = "";
    function pickPlay(state) {
        switch (state) {
            case "": return new movecenter_1.MoveCenter();
            case "Halt": return new halt_1.Halt();
            case "Stop": return new movecenter_1.MoveCenter();
            case "Game": return new start_1.Start();
            case "GameForce": return new start_1.Start();
            case "KickoffOffensivePrepare":
            case "KickoffOffensive": return new kickoff_1.KickOff();
            default: return currentPlay;
        }
    }
    function main() {
        var _a, _b;
        const state = World.RefereeState;
        if (state !== lastState) {
            const next = pickPlay(state);
            if (((_a = currentPlay === null || currentPlay === void 0 ? void 0 : currentPlay.constructor) === null || _a === void 0 ? void 0 : _a.name) !== ((_b = next === null || next === void 0 ? void 0 : next.constructor) === null || _b === void 0 ? void 0 : _b.name)) {
                currentPlay = next;
            }
            lastState = state;
        }
        currentPlay.run();
    }
    exports.main = main;
});
//# sourceMappingURL=trainerstub.js.map