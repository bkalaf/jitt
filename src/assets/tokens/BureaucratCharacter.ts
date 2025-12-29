//src/characters/BureaucratCharacter.ts
import { Character } from '../types2';
import { BureaucratReminderTokenThreeVotes } from './reminderTokens/BureaucratReminderTokenThreeVotes';

export const BureaucratCharacter: Character = {
    id: 'bureaucrat',
    name: 'Bureaucrat',
    edition: 'TB',
    team: 'TRAVELER',
    role: 'BUREAUCRAT',
    alignment: ['GOOD', 'EVIL'],
    bluffType: 'ACTIVE',
    threatType: 'MEDIUM',
    abilityText: 'Each night, choose a player (not yourself): their vote counts as 3 votes tomorrow.',
    reminderTokens: [BureaucratReminderTokenThreeVotes]
};
