//src/characters/reminderTokens/ImpReminderDead.ts
import { ReminderToken } from '../../types2';

export const ImpReminderDead: ReminderToken = {
    id: 'IMP_DEAD',
    text: 'Dead',
    role: 'IMP',
    alignment: 'EVIL',
    attributes: {
        onDawn(state, player) {
            const result = player.attributes?.onKilled(state, 'DEMON');
            return result || state;
        }
    },
    singleton: true
};
