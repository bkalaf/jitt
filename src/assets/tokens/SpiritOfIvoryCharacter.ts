//src/characters/SpiritOfIvoryCharacter.ts
import { Character } from '../types2';
import { SpiritOfIvoryReminderTokenNoMoreEvil } from './reminderTokens/SpiritOfIvoryReminderTokenNoMoreEvil';

export const SpiritOfIvoryCharacter: Character = {
    id: 'spiritofivory',
    name: 'Spirit of Ivory',
    edition: 'TB',
    team: 'FABLED',
    role: 'SPIRIT_OF_IVORY',
    alignment: 'GOOD',
    bluffType: 'EASY',
    threatType: 'LOW',
    abilityText: "There can't be more than 1 extra evil player.",
    reminderTokens: [SpiritOfIvoryReminderTokenNoMoreEvil]
};
