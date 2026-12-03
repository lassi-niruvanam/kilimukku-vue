import { type ComputedRef, type Ref, computed, inject, App } from "vue";
import {
  குறிப்பின்_மதிப்பை_பெறு,
  குறிப்பு_அல்லது_மதிப்பு,
} from "./கருவிகள்.js";
import { Nuchabäl } from "nuchabal";
import {
  விருப்பங்களை_உருவாக்கு,
  விருப்பங்களை_பயன்படுத்து,
} from "./விருப்பங்கள்.js";
import { Constellation } from "@constl/ipa";
import { Kel } from "@lassi-js/kel"

export const nuchabäl_கண்டுப்பிடி = () => {
  const nuchabäl = inject<Nuchabäl>("nuch'ab'äl");
  if (!nuchabäl) throw new Error("Nuch'ab'äl கிடைத்ததில்லை.");
  return nuchabäl;
};

export const மொழிகளைப்_பயன்படுத்து = () => {
  const nuchabäl = nuchabäl_கண்டுப்பிடி();

  const { தேர்ந்தெடுத்தப்பட்ட_மொழிகள் } = விருப்பங்களை_பயன்படுத்து();
  const மொழி = computed(() => தேர்ந்தெடுத்தப்பட்ட_மொழிகள்.value[0]);
  const மாற்றுமொழிகள் = computed(() =>
    தேர்ந்தெடுத்தப்பட்ட_மொழிகள்.value.slice(1),
  );

  const மொழிகளை_தேர்ந்தெடுக்கொள்ளு = (மொழிகள்: string | string[]) => {
    if (Array.isArray(மொழிகள்)) {
      if (மொழிகள்.length) {
        தேர்ந்தெடுத்தப்பட்ட_மொழிகள்.value = மொழிகள்;
      }
    } else {
      தேர்ந்தெடுத்தப்பட்ட_மொழிகள்.value = [
        மொழிகள்,
        ...தேர்ந்தெடுத்தப்பட்ட_மொழிகள்.value.filter((மொ) => மொ !== மொழிகள்),
      ];
    }
  };

  const அகராதியிலிருந்து_மொழிபெயர்ப்பு = (
    அகராதி: Ref<{ [மொ: string]: string } | undefined>,
  ): ComputedRef<string | undefined> => {
    return computed(() => {
      if (!அகராதி.value) return undefined;
      for (const மொ of தேர்ந்தெடுத்தப்பட்ட_மொழிகள்.value) {
        if (அகராதி.value[மொ]) return அகராதி.value[மொ];
      }
      const பிடித்த_எழுத்து = nuchabäl?.rutzibanemChabäl({
        runuk: தேர்ந்தெடுத்தப்பட்ட_மொழிகள்.value[0],
      });
      if (பிடித்த_எழுத்து) {
        for (const மொ of தேர்ந்தெடுத்தப்பட்ட_மொழிகள்.value) {
          if (பிடித்த_எழுத்து === nuchabäl?.rutzibanemChabäl({ runuk: மொ }))
            return அகராதி.value[மொ];
        }
      }
      return Object.values(அகராதி.value)[0];
    });
  };

  const வலதிலிருந்து_இடது_மொழி = (
    மொழி_?: குறிப்பு_அல்லது_மதிப்பு<string>,
  ): ComputedRef<boolean> => {
    return computed(() => {
      const எழுத்து = nuchabäl?.rutzibanemChabäl({
        runuk: குறிப்பின்_மதிப்பை_பெறு(மொழி_) || மொழி.value,
      });
      if (!எழுத்து) return false;
      const திசை = nuchabäl?.rucholanemTzibanem({ runuk: எழுத்து });
      return திசை ? திசை === "←↓" : false;
    });
  };

  return {
    மொழி,
    மாற்றுமொழிகள்,
    மொழிகளை_தேர்ந்தெடுக்கொள்ளு,
    அகராதியிலிருந்து_மொழிபெயர்ப்பு,
    வலதிலிருந்து_இடது_மொழி,
  };
};

export const மொழிகளை_உருவாக்கு = ({
  விண்மீன்,
  மொழி,
  மாற்றுமொழிகள் = [],
  நினைவிகள்,
}: {
  விண்மீன்?: Constellation;
  மொழி: string;
  மாற்றுமொழிகள்?: string[];
  நினைவிகள்?: {
    மொழி?: string;
    எண்ணுரு?: string;
  };
}) => {
  return {
    install: (செயலி: App) => {
      செயலி.use(விருப்பங்களை_உருவாக்கு({ மொழி, மாற்றுமொழிகள், நினைவிகள் }));

      let nuchabäl: Nuchabäl
      if (விண்மீன்) {
        const kel = new Kel({ chumil: விண்மீன் })
        nuchabäl = kel;

        செயலி.provide("kel", kel);
        செயலி.config.globalProperties.$kel = kel;
      } else {
        nuchabäl = new Nuchabäl();
      }
      செயலி.provide("nuch'ab'äl", nuchabäl);
      செயலி.config.globalProperties.$nuchabäl = nuchabäl;
    },
  };
};
