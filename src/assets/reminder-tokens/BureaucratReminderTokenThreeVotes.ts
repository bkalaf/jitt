//src/characters/reminderTokens/BureaucratReminderTokenThreeVotes.ts
import { ReminderToken } from '../../types2';

export const BureaucratReminderTokenThreeVotes: ReminderToken = {
    id: 'BUREAUCRAT_THREE_VOTES',
    text: '3 Votes',
    role: 'BUREAUCRAT',
    alignment: ['GOOD', 'EVIL'],
    singleton: true
};
