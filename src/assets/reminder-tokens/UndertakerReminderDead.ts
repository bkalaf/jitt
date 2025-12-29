//src/characters/UndertakerReminderDead.ts
import { ReminderToken } from '../../types2';


export const UndertakerReminderDead: ReminderToken = {
    id: 'UNDERTAKER_DEAD',
    text: 'Dead',
    role: 'UNDERTAKER',
    alignment: 'GOOD',
    singleton: true,
    restricted: [['PLAYER_STATUS', 'DEAD']]
};
