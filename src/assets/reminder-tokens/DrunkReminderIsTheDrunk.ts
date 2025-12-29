//src/characters/DrunkReminderIsTheDrunk.ts
import { ReminderToken } from '../../types2';

export const DrunkReminderIsTheDrunk: ReminderToken = {
    id: 'DRUNK_IS_THE_DRUNK',
    text: 'Is the Drunk',
    role: 'DRUNK',
    alignment: 'GOOD',
    singleton: true,
    restricted: [['TEAM', 'TOWNSFOLK']]
};
