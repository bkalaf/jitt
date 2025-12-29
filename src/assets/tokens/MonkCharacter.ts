//src/characters/MonkCharacter.ts
import { Character } from '../types2';
import { MonkReminderSafe } from './reminderTokens/MonkReminderSafe';

export const MonkCharacter: Character = {
    id: 'monk',
    name: 'Monk',
    team: 'TOWNSFOLK',
    edition: 'TB',
    role: 'MONK',
    alignment: 'GOOD',
    bluffType: 'ACTIVE',
    threatType: 'MEDIUM',
    abilityText: 'Each night*, choose a player (not yourself): they are safe from the Demon tonight.',
    reminderTokens: [MonkReminderSafe]
};
