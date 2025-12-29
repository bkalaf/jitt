//src/characters/SlayerCharacter.ts
import { Character } from '../types2';
import { SlayerReminderNoAbility } from './reminderTokens/SlayerReminderNoAbility';

export const SlayerCharacter: Character = {
    id: 'slayer',
    name: 'Slayer',
    team: 'TOWNSFOLK',
    edition: 'TB',
    role: 'SLAYER',
    alignment: 'GOOD',
    bluffType: 'EASY',
    threatType: 'HIGH',
    abilityText: 'Once per game, during the day, publicly choose a player: if they are the Demon, they die.',
    reminderTokens: [SlayerReminderNoAbility]
};
