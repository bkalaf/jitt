// src/store/slices/event-logger-slice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { EventCategory, IEvent, IModifiedSetupEvent } from '../../types/events';
import { DayPhases, ITownMix } from '../../types';
import { SetupModifications } from '../../types/store';

export interface IEventLoggerState {
    history: IEvent[];
}
const initialState: IEventLoggerState = { history: [] };

type LogPayload =
    | PayloadAction<DayPhases, 'PHASE_CHANGE'>
    | PayloadAction<{ setup: SetupModifications; townMix: ITownMix }, 'MODIFIED_SETUP'>
    | PayloadAction<void, 'RANDOMIZE_SEATS'>
    | PayloadAction<void, 'PASS_OUT_TOKENS'>;

// 1. Overload Signatures (The "Contract")
function $logEntry(state: IEventLoggerState, action: PayloadAction<DayPhases, 'PHASE_CHANGE'>): void;
function $logEntry(
    state: IEventLoggerState,
    action: PayloadAction<{ setup: SetupModifications; townMix: ITownMix }, 'MODIFIED_SETUP'>,
): void;
function $logEntry(state: IEventLoggerState, action: PayloadAction<void, 'RANDOMIZE_SEATS'>): void;
function $logEntry(state: IEventLoggerState, action: PayloadAction<void, 'PASS_OUT_TOKENS'>): void;

// 2. Implementation Signature (The "Logic")
// Note: We use the union type 'LogPayload' to cover all cases.
function $logEntry(state: IEventLoggerState, action: PayloadAction<LogPayload[0], LogPayload[1]>): void {
    switch (action.type) {
        case 'PHASE_CHANGE':
            // TypeScript now knows action.payload has 'data' (DayPhases)
            state.history.push({ type: action.type, timestamp: Date.now(), details: action.payload, message: action.payload === 'NIGHT' ? `Night has fallen.` : `A new dawn breaks.` });
            break;
        case 'RANDOMIZE_SEATS':
            state.history.push({ type: action.type, timestamp: Date.now(), details: action.payload, message: `Randomizing players seats.` });
            break;
        case 'PASS_OUT_TOKENS':
            state.history.push({ type: action.type, timestamp: Date.now(), details: action.payload, message: `Pass out assigned tokens.` });
            break;
        case 'MODIFIED_SETUP':
            const message = action.payload === 'NIGHT' ? `Night has fallen.` : `A new dawn breaks.`;
            action.payload
            state.history.push({ type: action.type, timestamp: Date.now(), details: action.payload, message });
            break;
    }
}

const eventLoggerSlice = createSlice({
    name: 'logger',
    initialState,
    reducers: {
        logEntry: (state, { payload: { category, ...details } }: PayloadAction<{ category: EventCategory }>) => {
            state.history.push({ timestamp: Date.now(), details, type: category });
        },
    },
});
