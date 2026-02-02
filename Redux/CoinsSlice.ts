import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { CoinModel } from "../src/Models/CoinModel";

// ---------------------------------------------------------------------
// 1. Standalone Reducer Functions
// ---------------------------------------------------------------------

// Init Coins: Sets the list of coins from the API
function initCoinsReducer(_state: any, action: PayloadAction<CoinModel[]>) {
    return action.payload;
}

// Toggle Check: Marks a coin as selected/unselected
function setCoinCheckedReducer(state: any, action: PayloadAction<string>) {
    const idToToggle = action.payload;
    const coin = state.find((c: CoinModel) => c.id === idToToggle);
    if (coin) {
        coin.checked = !coin.checked;
    }
}

// Uncheck All: Resets all selections
function uncheckAllReducer(state: any) {
    state.forEach((c: CoinModel) => c.checked = false);
}

// Set Coin Info: Updates specific coin prices (Caching)
function setCoinInfoReducer(state: any, action: PayloadAction<{id: string, prices: any}>) {
    const coin = state.find((c: CoinModel) => c.id === action.payload.id);
    if (coin) {
        coin.prices = action.payload.prices;
    }
}

// ---------------------------------------------------------------------
// 2. Slice Definition
// ---------------------------------------------------------------------

export const coinsSlice = createSlice({
    name: "coins", 
    initialState: [] as CoinModel[],
    reducers: { 
        // Linking the external functions to the slice actions
        initCoins: initCoinsReducer, 
        setCoinChecked: setCoinCheckedReducer, 
        uncheckAll: uncheckAllReducer, 
        setCoinInfo: setCoinInfoReducer 
    } 
});

// ---------------------------------------------------------------------
// 3. Exports
// ---------------------------------------------------------------------

export const { initCoins, setCoinChecked, uncheckAll, setCoinInfo } = coinsSlice.actions;

export const coinsReducer = coinsSlice.reducer;