//src/characters/setupModifiers/DrunkSetupModifier.ts
import { IBagSetupModifier } from '../../types2';

export const DrunkSetupModifier: IBagSetupModifier = {
    isWrapper: true,
    increases: 'TOWNSFOLK',
    decreases: 'OUTSIDER'
};
