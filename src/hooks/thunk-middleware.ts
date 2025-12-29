// src/hooks/thunk-middleware.ts
import { Dispatch } from 'react';

/**
 * A Thunk is a function that receives dispatch and the current state.
 */
export type ThunkAction<S, A> = (dispatch: Dispatch<A | ThunkAction<S, A>>, getState: () => S) => void;

export const thunkMiddleware =
    <S, A>(dispatch: Dispatch<A>, getState: () => S) =>
    (next: (action: A | ThunkAction<S, A>) => void) =>
    (action: A | ThunkAction<S, A>) => {
        if (typeof action === 'function') {
            return (action as any)(dispatch, getState);
        }
        return next(action);
    };
