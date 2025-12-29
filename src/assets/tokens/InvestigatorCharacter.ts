//src/characters/InvestigatorCharacter.ts
import { Character } from '../types2';
import { InvestigatorReminderFalse } from './reminderTokens/InvestigatorReminderFalse';
import { InvestigatorReminderTrue } from './reminderTokens/InvestigatorReminderTrue';

export const InvestigatorCharacter: Character = {
    id: 'investigator',
    name: 'Investigator',
    team: 'TOWNSFOLK',
    edition: 'TB',
    role: 'INVESTIGATOR',
    alignment: 'GOOD',
    bluffType: 'START_KNOWING',
    threatType: 'MEDIUM',
    abilityText: 'You start knowing that 1 of 2 players is a particular Minion.',
    reminderTokens: [InvestigatorReminderTrue, InvestigatorReminderFalse]
};
