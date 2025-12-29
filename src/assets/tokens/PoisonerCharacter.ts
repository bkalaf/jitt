//src/characters/PoisonerCharacter.ts
import { Character } from '../types2';
import { PoisonerReminderPoisoned } from './reminderTokens/PoisonerReminderPoisoned';

export const PoisonerCharacter: Character = {
    id: 'poisoner',
    name: 'Poisoner',
    team: 'MINION',
    edition: 'TB',
    role: 'POISONER',
    alignment: 'EVIL',
    bluffType: 'RISKY',
    threatType: 'HIGH',
    abilityText: 'Each night, choose a player: they are poisoned tonight and tomorrow day.',
    reminderTokens: [PoisonerReminderPoisoned]
};
