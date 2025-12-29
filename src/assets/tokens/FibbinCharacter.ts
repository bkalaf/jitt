//src/characters/FibbinCharacter.ts
import { Character } from '../types2';
import { FibbinReminderTokenNoAbility } from './reminderTokens/FibbinReminderTokenNoAbility';

export const FibbinCharacter: Character = {
    id: 'fibbin',
    name: 'Fibbin',
    edition: 'TB' as any,
    team: 'FABLED' as any,
    role: 'FIBBIN' as any,
    alignment: 'GOOD',
    bluffType: 'EASY',
    threatType: 'LOW',
    abilityText: 'Once per game, 1 good player might get incorrect information.',
    reminderTokens: [FibbinReminderTokenNoAbility]
};
