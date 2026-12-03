import type { எண்ணிக்கை } from "ennikkai";
import type { Nuchabäl } from "nuchabal";
import type { Kel } from "@lassi-js/kel";
import type { கிளிக்கை } from "@lassi-js/kilikkai"

declare module "@vue/runtime-core" {
  interface ComponentCustomProperties {
    $எண்ணிக்கை: எண்ணிக்கை;
    $கிளிக்கை; கிளிக்கை;
    $nuchabäl: Nuchabäl;
    $kel: Kel;
  }
}

export {};
