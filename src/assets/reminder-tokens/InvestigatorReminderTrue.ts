//src/characters/InvestigatorReminderTrue.ts
import { ReminderToken } from '../../types2';


export const InvestigatorReminderTrue: ReminderToken = {
    id: 'INVESTIGATOR_MINION',
    text: 'Minion',
    role: 'INVESTIGATOR' as any,
    alignment: 'GOOD',
    singleton: true,
    restricted: [['TEAM', 'MINION']]
};
