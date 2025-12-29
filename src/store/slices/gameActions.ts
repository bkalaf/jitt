// src/store/slices/gameActions.ts

import { createAsyncThunk } from '@reduxjs/toolkit';
import { getMayorBounce } from '../../routes/api/st/mayor-bounce';

export const triggerMayorDecision = createAsyncThunk('game/triggerMayorDecision', async (gameContext: any, { rejectWithValue }) => {
    try {
        const decision = await getMayorBounce(gameContext);
        return decision;
    } catch (err: any) {
        // 1. Handle Case: Response too long
        if (err instanceof LengthFinishReasonError) {
            return rejectWithValue({
                type: 'LENGTH_ERROR',
                message: "The AI's reasoning was too long. Falling back to manual choice."
            });
        }

        // 2. Handle Case: Safety/Content Filter
        if (err instanceof ContentFilterFinishReasonError) {
            return rejectWithValue({
                type: 'CONTENT_FILTER',
                message: 'The AI refused to answer due to content filters.'
            });
        }

        // 3. Handle Generic API / Network Errors
        return rejectWithValue({
            type: 'SYSTEM_ERROR',
            message: err.message || 'Something went wrong with the Storyteller AI.'
        });
    }
});
