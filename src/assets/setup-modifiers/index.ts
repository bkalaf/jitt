import { BaronSetupModifier } from './BaronSetupModifier';
import { DrunkSetupModifier } from './DrunkSetupModifier';

//src/assets/setup-modifiers/index.ts
const setupModifiersLookup = { DRUNK_WRAP_MODIFIER: DrunkSetupModifier, BARON_GLOBAL_MODIFIER: BaronSetupModifier };

export type SetupModifierKeys = keyof typeof setupModifiersLookup;
export default setupModifiersLookup;