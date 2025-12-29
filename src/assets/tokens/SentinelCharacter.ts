//src/characters/SentinelCharacter.ts
import { Character, SetupModifier } from '../types2';

export const SentinelCharacter: Character = {
    id: 'sentinel',
    name: 'Sentinel',
    edition: 'TB',
    team: 'FABLED',
    role: 'SENTINEL',
    alignment: 'GOOD',
    bluffType: 'EASY',
    threatType: 'LOW',
    abilityText: 'There might be 1 extra or 1 fewer Outsider in play.',
    setupModifiers: [
        { increases: 'OUTSIDER', decreases: 'TOWNSFOLK', isWrapper: false, value: [-1, 0, 1] }
    ] as SetupModifier[],
    reminderTokens: []
};
