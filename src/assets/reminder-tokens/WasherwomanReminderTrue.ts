//src/characters/WasherwomanReminderTrue.ts
import { ReminderToken } from '../../types2';


export const WasherwomanReminderTrue: ReminderToken = {
    id: 'WASHERWOMAN_TOWNSFOLK',
    text: 'Townsfolk',
    role: 'WASHERWOMAN' as any,
    alignment: 'GOOD',
    singleton: true,
    restricted: [['TEAM', 'TOWNSFOLK']]
};
