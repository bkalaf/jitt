//src/characters/ScarletWomanReminderIsTheDemon.ts
import { ReminderToken } from '../../types2';


export const ScarletWomanReminderIsTheDemon: ReminderToken = {
    text: 'Is the Demon',
    role: 'SCARLET_WOMAN',
    alignment: 'EVIL',
    id: 'SCARLET_WOMAN_IS_THE_DEMON',
    singleton: true,
    restricted: [['ROLE', 'SCARLET_WOMAN']]
};
