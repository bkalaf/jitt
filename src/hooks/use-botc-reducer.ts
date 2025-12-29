// src/hooks/use-botc-reducer.ts
import { useReducer, useCallback, useRef, useMemo } from 'react';
import { thunkMiddleware } from './thunk-middleware';

export function useBotCReducer<S, A>(reducer: (state: S, action: A) => S, initialState: S) {
    const [state, reactDispatch] = useReducer(reducer, initialState);
    const stateRef = useRef(state);
    stateRef.current = state;

    const getState = useCallback(() => stateRef.current, []);

    // The enhanced dispatcher
    const dispatch = useMemo(() => {
        // This mimics the Redux 'compose' logic
        const middlewareApi = { getState, dispatch: (act: any) => dispatch(act) };

        // Standard Thunk implementation
        return thunkMiddleware(middlewareApi.dispatch, middlewareApi.getState)(reactDispatch);
    }, [getState]);

    return [state, dispatch] as const;
}
