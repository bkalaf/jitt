//src/characters/ScapegoatCharacter.ts
import { Character } from '../types2';

export const ScapegoatCharacter: Character = {
    id: 'scapegoat',
    name: 'Scapegoat',
    edition: 'TB',
    team: 'TRAVELER',
    role: 'SCAPEGOAT',
    alignment: ['GOOD', 'EVIL'],
    bluffType: 'ACTIVE',
    threatType: 'MEDIUM',
    abilityText: 'If a player of your alignment is executed, you might be executed instead.',
    reminderTokens: []
};
