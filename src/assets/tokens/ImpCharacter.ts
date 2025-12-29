//src/characters/ImpCharacter.ts
import { Character, IPlayer } from '../types2';
import { ImpReminderDead } from './reminderTokens/ImpReminderDead';

export const ImpCharacter: Character = {
    id: 'imp',
    name: 'Imp',
    edition: 'TB',
    team: 'DEMON',
    role: 'IMP',
    alignment: 'EVIL',
    bluffType: 'RISKY',
    threatType: 'HIGH',
    reminderTokens: [ImpReminderDead],
    abilityText: 'Each night*, choose a player: they die. If you kill yourself this way, a Minion becomes the Imp.'
};
