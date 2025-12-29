//src/characters/BaronCharacter.ts
import { Character, SetupModifier } from '../types2';
import { BaronSetupModifier } from './setupModifiers/BaronSetupModifier';

export const BaronCharacter: Character = {
    id: 'baron',
    name: 'Baron',
    edition: 'TB',
    team: 'MINION',
    role: 'BARON',
    alignment: 'EVIL',
    bluffType: 'EASY',
    threatType: 'LOW',
    abilityText: 'There are extra Outsiders in play. [+2 Outsiders]',
    setupModifiers: [BaronSetupModifier],
    reminderTokens: []
};
