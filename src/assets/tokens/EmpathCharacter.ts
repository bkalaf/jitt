//src/characters/EmpathCharacter.ts
import { Character } from '../types2';

export const EmpathCharacter: Character = {
    id: 'empath',
    name: 'Empath',
    edition: 'TB',
    team: 'TOWNSFOLK',
    role: 'EMPATH',
    alignment: 'GOOD',
    bluffType: 'ACTIVE',
    threatType: 'HIGH',
    abilityText: 'Each night, you learn how many of your 2 alive neighbors are evil.',
    reminderTokens: []
};
