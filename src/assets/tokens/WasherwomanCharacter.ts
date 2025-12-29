//src/characters/WasherwomanCharacter.ts
import { Character, IGameState, ISeat } from '../types2';
import { WasherwomanReminderFalse } from './reminderTokens/WasherwomanReminderFalse';
import { WasherwomanReminderTrue } from './reminderTokens/WasherwomanReminderTrue';

export const WasherwomanCharacter: Character = {
    id: 'washerwoman',
    name: 'Washerwoman',
    team: 'TOWNSFOLK',
    edition: 'TB',
    role: 'WASHERWOMAN',
    alignment: 'GOOD',
    bluffType: 'START_KNOWING',
    threatType: 'MEDIUM',
    abilityText: 'You start knowing that 1 of 2 players is a particular Townsfolk.',
    reminderTokens: [WasherwomanReminderTrue, WasherwomanReminderFalse]
};

function generateWasherwomanInfo(gameState: IGameState, washerWoman: ISeat) {}
