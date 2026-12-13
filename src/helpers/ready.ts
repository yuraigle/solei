import { registerAlias, registerTrigger, sendLine } from "../api";
import { cmdLightOff, cmdLightOn } from "../config";
import { getCharState } from "../state";

registerTrigger(/^Вы зачитали /, () => {
  const name = getCharState().name;
  const prof = getCharState().prof;
  sendLine(`держ ${name}.ОФФ;наде ${name}.ЩИТ щит;воор ${name}.ДВУРУЧ обе`);
});

registerAlias("_свет", () => sendLine(cmdLightOn));
registerAlias("_свет_выкл", () => sendLine(cmdLightOff));
