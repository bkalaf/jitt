//src/characters/InvestigatorReminderFalse.ts
import { ReminderToken } from '../../types2';


export const InvestigatorReminderFalse: ReminderToken = {
    id: 'INVESTIGATOR_WRONG',
    text: 'Wrong',
    role: 'INVESTIGATOR' as any,
    alignment: 'GOOD',
    singleton: true
};
