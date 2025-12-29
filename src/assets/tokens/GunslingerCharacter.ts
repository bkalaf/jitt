//src/characters/GunslingerCharacter.ts
import { Character } from '../types2';

export const GunslingerCharacter: Character = {
    id: 'gunslinger',
    name: 'Gunslinger',
    edition: 'TB',
    team: 'TRAVELER',
    role: 'GUNSLINGER',
    alignment: ['GOOD', 'EVIL'],
    bluffType: 'ACTIVE',
    threatType: 'HIGH',
    abilityText: 'Each day, after the 1st vote has been tallied, you may choose a player that voted: they die.',
    reminderTokens: []
};
