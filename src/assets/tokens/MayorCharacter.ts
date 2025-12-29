//src/characters/MayorCharacter.ts
import { Character } from '../types2';

export const MayorCharacter: Character = {
    id: 'mayor',
    name: 'Mayor',
    team: 'TOWNSFOLK',
    edition: 'TB',
    role: 'MAYOR',
    alignment: 'GOOD',
    bluffType: 'EASY',
    threatType: 'LOW',
    abilityText:
        'If only 3 players live & no execution occurs, your team wins. If you die at night, another player might die instead.',
    reminderTokens: []
};
