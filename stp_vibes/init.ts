import "base/base";
import "base/entrypoints";
import * as debug from "base/debug";
import * as plot from "base/plot";
import * as World from "base/world";
import * as EntryPoints from "base/entrypoints";
import { DefensePressure } from "stp_vibes/tactics/DefensePressure";

declare const amun: { log: (msg: string) => void };

let defense: DefensePressure;

function ensureDefense() {
  if (!defense) {
    defense = new DefensePressure({
      numMarkers: 1,
      ballCloseThresh: 0.35,      // posesión estricta
      swapHysteresis: 0.05,
      fallbackAlwaysBlock: true,   // acción incluso sin posesión clara
      senseEnemyBallDist: 1.0,     // activa si rival ≤1m de la pelota
      senseBallSpeed: 0.05,        // o si la pelota se mueve
      skillParams: {
        blockDistance: 0.35,
        minSeparation: 0.20,
        faceBall: true,
        ourGoalAtPositiveX: false, // ponelo true si TU arco está en +x
      }
    });
  }
}

function main(): boolean {
  amun.log("UruBots - DefensePressure (MoveTo)");

  // (Opcional) test de 1.5s para verificar que llegan comandos
  // Descomentar si el bot no se mueve:
  /*
  {
    const ours: any[] = (World as any).FriendlyRobots ?? (World as any).OurRobots ?? [];
    const t = (World as any).Time ?? 0;
    if (ours[0] && t < 1.5) {
      // Si tu MoveTo no empuja aún, esto asegura movimiento forward
      ours[0].setControllerInput?.({ v_f: 0.5, v_s: 0.0, omega: 0.0 });
      amun.log("test: r0 v_f=0.5 (1.5s)");
    }
  }
  */

  ensureDefense();
  defense.run();

  return true;
}

EntryPoints.add("Demo", main);

function wrapper(func: () => boolean): () => void {
  function f() {
    World.update();
    func();
    World.setRobotCommands();
    debug.resetStack();
    plot._plotAggregated();
  }
  return f;
}

export let scriptInfo = { name: "Urubots Defense Strategy", entrypoints: EntryPoints.get(wrapper) }
