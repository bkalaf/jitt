//src/characters/RavenkeeperCharacter.ts
import { Character } from '../types2';
import { RavenkeeperReminderDiedTonight } from './reminderTokens/RavenkeeperReminderDiedTonight';

export const RavenkeeperCharacter: Character = {
    id: 'ravenkeeper',
    name: 'Ravenkeeper',
    team: 'TOWNSFOLK',
    edition: 'TB',
    role: 'RAVENKEEPER',
    alignment: 'GOOD',
    bluffType: 'RISKY',
    threatType: 'MEDIUM',
    abilityText: 'If you die at night, you are woken to choose a player: you learn their character.',
    reminderTokens: [RavenkeeperReminderDiedTonight]
};
