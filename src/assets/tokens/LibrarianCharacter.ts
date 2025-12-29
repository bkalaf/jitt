//src/characters/LibrarianCharacter.ts
import { Character } from '../types2';
import { LibrarianReminderFalse } from './reminderTokens/LibrarianReminderFalse';
import { LibrarianReminderTrue } from './reminderTokens/LibrarianReminderTrue';

export const LibrarianCharacter: Character = {
    id: 'librarian',
    name: 'Librarian',
    edition: 'TB',
    team: 'TOWNSFOLK',
    role: 'LIBRARIAN',
    alignment: 'GOOD',
    bluffType: 'START_KNOWING',
    threatType: 'MEDIUM',
    reminderTokens: [LibrarianReminderTrue, LibrarianReminderFalse],
    abilityText: 'You start knowing that 1 of 2 players is a particular Outsider. (Or that zero are in play.)'
};
