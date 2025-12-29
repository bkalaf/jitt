//src/characters/SoldierCharacter.ts
import { Character } from '../types2';

export const SoldierCharacter: Character = {
    id: 'soldier',
    name: 'Soldier',
    team: 'TOWNSFOLK',
    edition: 'TB',
    role: 'SOLDIER',
    alignment: 'GOOD',
    bluffType: 'EASY',
    threatType: 'LOW',
    abilityText: 'You are safe from the Demon.',
    reminderTokens: []
};
