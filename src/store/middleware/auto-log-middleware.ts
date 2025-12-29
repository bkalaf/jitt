// src/store/middleware/auto-log-middleware.ts
import { Middleware } from '@reduxjs/toolkit';
import { gameSlice } from '../game-slice';
import { logEvent } from '../event-logger-slice';

export const autoLogMiddleware: Middleware = (store) => (next) => (action) => {
    const result = next(action);

    if (gameSlice.actions.onDusk.match(action)) {
        store.dispatch(logEvent({ category: 'NIGHT', message: 'The sun sets...' }));
        store.dispatch(logEvent({ category: }))
    }

    return result;
};
