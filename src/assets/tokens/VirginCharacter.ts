//src/characters/VirginCharacter.ts
import { Character } from '../types2';
import { VirginReminderNoAbility } from './reminderTokens/VirginReminderNoAbility';

export const VirginCharacter: Character = {
    id: 'virgin',
    name: 'Virgin',
    team: 'TOWNSFOLK',
    edition: 'TB',
    role: 'VIRGIN',
    alignment: 'GOOD',
    bluffType: 'RISKY',
    threatType: 'MEDIUM',
    abilityText: 'The 1st time you are nominated, if the nominator is a Townsfolk, they are executed immediately.',
    reminderTokens: [VirginReminderNoAbility]
};
