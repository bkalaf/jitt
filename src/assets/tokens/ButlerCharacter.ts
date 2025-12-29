//src/characters/ButlerCharacter.ts
import { Character } from '../types2';
import { ButlerReminderMaster } from './reminderTokens/ButlerReminderMaster';

export const ButlerCharacter: Character = {
    id: 'butler',
    name: 'Butler',
    team: 'OUTSIDER',
    role: 'BUTLER',
    edition: 'TB',
    alignment: 'GOOD',
    bluffType: 'EASY',
    threatType: 'LOW',
    abilityText: 'Each night, choose a player (not yourself): tomorrow, you may only vote if they are voting too.',
    reminderTokens: [ButlerReminderMaster]
};
