//src/characters/MonkReminderSafe.ts
import { ReminderToken } from '../../types2';


export const MonkReminderSafe: ReminderToken = {
    id: 'MONK_SAFE',
    text: 'Safe',
    role: 'MONK',
    alignment: 'GOOD',
    singleton: true,
    restricted: [['SELECTION', 'NOT_SELF']]
};
