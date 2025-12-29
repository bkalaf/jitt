// src/types/store.ts

import { ITownMix, RoleTypes, SetupModifierDiscriminator } from '.';
import { RoleKeys } from '../assets/tokens';


export interface ISetupModifier<TDiscriminator extends SetupModifierDiscriminator> {
    type: TDiscriminator;
    increaseType: RoleTypes;
    decreaseType: RoleTypes;
}
export interface IMaskedSetupModifier extends ISetupModifier<'MASKED'> {
    maskedRole: RoleKeys;
}
export interface IGlobalSetupModifier extends ISetupModifier<'GLOBAL'> {
    value: number;
}
export type SetupModifications = IMaskedSetupModifier | IGlobalSetupModifier;


export interface IEventLoggingSlice {
    events: [];
}
