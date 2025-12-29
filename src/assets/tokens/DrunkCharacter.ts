//src/characters/DrunkCharacter.ts
import { Character } from '../types2';
import { DrunkReminderIsTheDrunk } from './reminderTokens/DrunkReminderIsTheDrunk';
import { DrunkSetupModifier } from './setupModifiers/DrunkSetupModifier';
import { ITokenInfo } from '../store/token-info';

export const DrunkCharacter: Character = {
    id: 'drunk',
    name: 'Drunk',
    team: 'OUTSIDER',
    role: 'DRUNK',
    edition: 'TB',
    alignment: 'GOOD',
    bluffType: 'EASY',
    threatType: 'LOW',
    abilityText: 'You do not know you are the Drunk. You think you are a Townsfolk character, but you are not.',
    setupModifiers: [DrunkSetupModifier],
    reminderTokens: [DrunkReminderIsTheDrunk],
    attributes: {
        isDrunk: true
    },
    onCreate: (seat) => {
        const info: ITokenInfo = {
            isFlipped: false,
            source: seat.id,
            target: seat.id,
            reminderToken: DrunkReminderIsTheDrunk
        } as any;
        info.checkSource = function (this: ITokenInfo) {
            return this;
        };
        // TODO fix this
        // seat.reminderTokens.push(info);
        return seat;
    }
};
