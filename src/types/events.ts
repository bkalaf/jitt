// src/types/events.ts

import { DayPhases, ITownMix } from '.';
import { SetupModifications } from './store';

//src/types/events.ts
export interface IEventBase<TType extends string, TDetails = undefined> {
    type: TType;
    details?: TDetails;
    message?: string;
    timestamp: number;
}
export type IPhaseChangeEvent = IEventBase<'PHASE_CHANGE', DayPhases>;
export type IModifiedSetupEvent = IEventBase<'MODIFIED_SETUP', { setup: SetupModifications; townMix: ITownMix }>;
export type IRandomizeSeatingEvent = IEventBase<'RANDOMIZE_SEATS'>;
export type IPassOutTokensEvent = IEventBase<'PASS_OUT_TOKENS'>;
export type IEvent = IPhaseChangeEvent | IModifiedSetupEvent | IPassOutTokensEvent | IRandomizeSeatingEvent;
export type EventCategory = IEvent['type'];