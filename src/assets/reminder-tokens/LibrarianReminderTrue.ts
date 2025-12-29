//src/characters/LibrarianReminderTrue.ts
import { ReminderToken } from '../../types2';


export const LibrarianReminderTrue: ReminderToken = {
    text: 'Outsider',
    role: 'Librarian' as any,
    alignment: 'GOOD',
    id: 'LIBRARIAN_OUTSIDER',
    singleton: true,
    restricted: [['TEAM', 'OUTSIDER']]
};
