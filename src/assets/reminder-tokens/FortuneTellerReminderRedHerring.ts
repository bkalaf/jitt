//src/characters/reminderTokens/FortuneTellerReminderRedHerring.ts
import { ReminderToken } from '../../types2';

export const FortuneTellerReminderRedHerring: ReminderToken = {
    id: 'FORTUNE_TELLER_RED_HERRING',
    text: 'Red Herring',
    role: 'FORTUNE_TELLER',
    alignment: 'GOOD',
    attributes: {
        is(toCheck) {
            return toCheck.team === 'DEMON' ? true : false;
        }
    },
    restricted: [['ALIGNMENT', 'GOOD']],
    singleton: true
};
