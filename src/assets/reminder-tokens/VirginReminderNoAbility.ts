//src/characters/VirginReminderNoAbility.ts
import { ReminderToken } from '../../types2';


export const VirginReminderNoAbility: ReminderToken = {
    id: 'VIRGIN_NO_ABILITY',
    text: 'No Ability',
    role: 'VIRGIN',
    alignment: 'GOOD',
    singleton: true,
    restricted: [['ROLE', 'VIRGIN']]
};
