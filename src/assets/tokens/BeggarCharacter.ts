//src/characters/BeggarCharacter.ts
import { Character } from '../types2';

export const BeggarCharacter: Character = {
    id: 'beggar',
    name: 'Beggar',
    edition: 'TB',
    team: 'TRAVELER',
    role: 'BEGGAR',
    alignment: ['GOOD', 'EVIL'],
    bluffType: 'EASY',
    threatType: 'LOW',
    abilityText:
        'You must use a vote token to vote. If a dead player gives you theirs, you learn their alignment. You are sober & healthy.',
    reminderTokens: []
};
