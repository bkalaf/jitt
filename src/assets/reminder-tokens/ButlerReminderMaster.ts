//src/characters/reminderTokens/ButlerReminderMaster.ts
import { ReminderToken } from '../../types2';

export const ButlerReminderMaster: ReminderToken = {
    text: 'Master',
    role: 'BUTLER' as any,
    alignment: 'GOOD',
    id: 'BUTLER_MASTER',
    singleton: true,
    restricted: [['SELECTION', 'NOT_SELF']]
};
