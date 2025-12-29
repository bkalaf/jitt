//src/characters/RavenkeeperReminderDiedTonight.ts
import { ReminderToken } from '../../types2';


export const RavenkeeperReminderDiedTonight: ReminderToken = {
    text: 'Died Tonight',
    role: 'RAVENKEEPER' as any,
    alignment: 'GOOD',
    id: 'RAVENKEEPER_DIED_TONIGHT',
    singleton: true,
    restricted: [['ROLE', 'RAVENKEEPER']]
};
