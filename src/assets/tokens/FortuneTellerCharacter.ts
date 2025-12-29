//src/characters/FortuneTellerCharacter.ts
import { Character } from '../types2';
import { FortuneTellerReminderRedHerring } from './reminderTokens/FortuneTellerReminderRedHerring';

export const FortuneTellerCharacter: Character = {
    id: 'fortune-teller',
    name: 'Fortune Teller',
    edition: 'TB',
    team: 'TOWNSFOLK',
    role: 'FORTUNE_TELLER',
    alignment: 'GOOD',
    bluffType: 'ACTIVE',
    threatType: 'HIGH',
    reminderTokens: [FortuneTellerReminderRedHerring],
    abilityText:
        'Each night, choose 2 players: you learn if either is a Demon. There is a good player that registers as a Demon to you.'
};
