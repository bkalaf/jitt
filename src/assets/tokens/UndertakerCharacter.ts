//src/characters/UndertakerCharacter.ts
import { Character } from '../types2';
import { UndertakerReminderDead } from './reminderTokens/UndertakerReminderDead';

export const UndertakerCharacter: Character = {
    id: 'undertaker',
    name: 'Undertaker',
    team: 'TOWNSFOLK',
    edition: 'TB',
    role: 'UNDERTAKER',
    alignment: 'GOOD',
    bluffType: 'ACTIVE',
    threatType: 'HIGH',
    abilityText: 'Each night*, you learn which character died by execution today.',
    reminderTokens: [UndertakerReminderDead]
};
