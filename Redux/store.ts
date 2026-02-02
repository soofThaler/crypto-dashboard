import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { coinsSlice } from "./CoinsSlice";

/**
 * ---------------------------------------------------------------------
 * LocalStorage Helpers
 * ---------------------------------------------------------------------
 */

/**
 * Loads the state from the browser's LocalStorage.
 * This function is executed once when the application starts to restore the user's session.
 * * @returns {any | undefined} The parsed state object if found, otherwise undefined.
 */
const loadFromLocalStorage = () => {
    try {
        const serializedState = localStorage.getItem("cryptoState");
        if (serializedState === null) {
            return undefined; // No state found, let Redux initialize with default values.
        }
        return JSON.parse(serializedState);
    } catch (e) {
        console.warn("Could not load state from LocalStorage", e);
        return undefined;
    }
};

/**
 * Saves the current Redux state to the browser's LocalStorage.
 * This ensures that the selected coins and data persist across page reloads (F5).
 * * @param {any} state - The current state tree of the application.
 */
const saveToLocalStorage = (state: any) => {
    try {
        const serializedState = JSON.stringify(state);
        localStorage.setItem("cryptoState", serializedState);
    } catch (e) {
        console.warn("Could not save state to LocalStorage", e);
    }
};

/**
 * ---------------------------------------------------------------------
 * Store Configuration
 * ---------------------------------------------------------------------
 */

// I use 'combineReducers' manually to create the root reducer.
const rootReducer = combineReducers({
    coins: coinsSlice.reducer
});

export const store = configureStore({
    // Pass the combined root reducer
    reducer: rootReducer,

    // Hydrate the store with data from LocalStorage (if exists).
    preloadedState: loadFromLocalStorage() as any 
});

/**
 * ---------------------------------------------------------------------
 * Store Subscription
 * ---------------------------------------------------------------------
 */

// Listen to every state change and save the updated 'coins' slice to LocalStorage immediately.
// This guarantees that the cache is always up-to-date.
store.subscribe(() => {
    saveToLocalStorage({
        coins: store.getState().coins
    });
});

// Export inferred types for RootState and AppDispatch to be used throughout the app
export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;