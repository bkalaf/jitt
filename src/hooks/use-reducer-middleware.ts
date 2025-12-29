// src/hooks/use-reducer-middleware.ts
// src/hooks/use-reducer-middleware.ts
import { useReducer, useCallback, useRef } from 'react';

type Middleware<S, A> = (state: S, action: A) => void;

export function useReducerWithMiddleware<S, A>(
    reducer: (state: S, action: A) => S,
    initialState: S,
    middlewares: Middleware<S, A>[],
): [S, (action: A) => void] {
    const [state, dispatch] = useReducer(reducer, initialState);

    // Use a ref to always have access to the latest state inside the dispatcher
    const stateRef = useRef(state);
    stateRef.current = state;

    const dispatchWithMiddleware = useCallback(
        (action: A) => {
            // 1. Run "Before" Middlewares
            middlewares.forEach((m) => m(stateRef.current, action));

            // 2. Dispatch the actual action to update state
            dispatch(action);
        },
        [middlewares],
    );

    return [state, dispatchWithMiddleware];
}
