//src/characters/ScarletWomanCharacter.ts
import { Character } from '../types2';
import { ScarletWomanReminderIsTheDemon } from './reminderTokens/ScarletWomanReminderIsTheDemon';

export const ScarletWomanCharacter: Character = {
    id: 'scarlet-woman',
    name: 'Scarlet Woman',
    team: 'MINION',
    edition: 'TB',
    role: 'SCARLET_WOMAN',
    alignment: 'EVIL',
    bluffType: 'ACTIVE',
    threatType: 'HIGH',
    abilityText:
        "If there are 5 or more players alive & the Demon dies, you become the Demon. (Travellers don't count.)",
    reminderTokens: [ScarletWomanReminderIsTheDemon]
};
