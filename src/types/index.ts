// src/types/index.ts
import { RoleKeys } from '../assets/tokens';
    
export const RoleTypes = {
    TOWNSFOLK: 'Townsfolk',
    OUTSIDERS: 'Outsiders',
    MINIONS: 'Minions',
    DEMONS: 'Demons',
    TRAVELERS: 'Travelers',
    LORIC: 'Loric',
    FABLED: 'Fabled',
};

export type RoleTypes = keyof typeof RoleTypes;
export type DayPhases = 'DAY' | 'NIGHT';

export type Alignments = 'GOOD' | 'EVIL' | 'NEUTRAL';
export type Teams = Exclude<Alignments, 'NEUTRAL'>;
export type ITownMix = Record<PCRoleTypes, number>;
export type PCRoleTypes = Exclude<RoleTypes, 'LORIC' | 'FABLED'>;
export type NPCRoleTypes = Exclude<RoleTypes, PCRoleTypes>;
export type SetupModifierDiscriminator = 'GLOBAL' | 'MASKED';

export interface IReminderToken {
    id: string;
    owner: RoleKeys;
    multiplesAllowed?: boolean;
    text: string;
    alignment: Alignment;
    /**
     * @deprecated
     */
    singleton: boolean;
}
