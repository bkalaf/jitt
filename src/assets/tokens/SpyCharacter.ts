//src/characters/SpyCharacter.ts
import { Character } from '../types2';

export const SpyCharacter: Character = {
    id: 'spy',
    name: 'Spy',
    edition: 'TB',
    team: 'MINION',
    role: 'SPY',
    alignment: 'EVIL',
    bluffType: 'ACTIVE',
    threatType: 'HIGH',
    reminderTokens: [],
    abilityText:
        'Each night, you see the Grimoire. You might register as good & as a Townsfolk or Outsider, even if dead.'
};
