//src/characters/ThiefCharacter.ts
import { Character } from '../types2';
import { ThiefReminderTokenNegativeVote } from './reminderTokens/ThiefReminderTokenNegativeVote';

export const ThiefCharacter: Character = {
    id: 'thief',
    name: 'Thief',
    edition: 'TB',
    team: 'TRAVELER',
    role: 'THIEF',
    alignment: ['GOOD', 'EVIL'],
    bluffType: 'ACTIVE',
    threatType: 'MEDIUM',
    abilityText: 'Each night, choose a player (not yourself): their vote counts as negative 1 tomorrow.',
    reminderTokens: [ThiefReminderTokenNegativeVote]
};
