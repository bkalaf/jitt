//src/characters/SlayerReminderNoAbility.ts
import { ReminderToken } from '../../types2';


export const SlayerReminderNoAbility: ReminderToken = {
    id: 'SLAYER_NO_ABILITY',
    text: 'No Ability',
    role: 'SLAYER' as any,
    alignment: 'GOOD',
    singleton: true,
    restricted: [['ROLE', 'SLAYER']]
};
