import axios from "axios";
import { CoinModel } from "../Models/CoinModel";
import { appConfig } from "../Utils/AppConfig";
import { initCoins, setCoinChecked, setCoinInfo, uncheckAll } from "../../Redux/CoinsSlice"; 
import { store } from "../../Redux/store"; 

class CoinService {

    // Get All Coins (For Home Page)
    public async getAllCoins(): Promise<CoinModel[]> {
        // Check Redux first (Cache)
        if (store.getState().coins.length > 0) {
            return store.getState().coins;
        }

        // Fetch API
        const response = await axios.get<CoinModel[]>(appConfig.coinsUrl);
        const coins = response.data;

        // Update Redux (Auto-saved to LocalStorage by store.ts)
        store.dispatch(initCoins(coins));

        return coins;
    }

    // Fetch prices in USD, EUR, ILS 
    public async getCoinPrices(id: string) {
        
        // 1. Check if we already have this info in Redux
        const coin = store.getState().coins.find(c => c.id === id);

        // If coin exists AND has the extra prices data -> Return it
        if (coin && coin.prices) {
            return coin.prices;
        }

        // 2. If not in Redux, fetch from API
        const response = await axios.get(appConfig.coinInfoUrl + id);
        const prices = response.data.market_data.current_price;
        
        const data = {
            usd: prices.usd,
            eur: prices.eur,
            ils: prices.ils
        };

        // 3. Save to Redux (Auto-saved to LocalStorage by store.ts)
        store.dispatch(setCoinInfo({ id: id, prices: data }));

        return data;
    }

    // Fetch data for the graph
    public async getChartData(symbols: string) {
        // symbols(ticker) means: "btc,eth,xrp"
        const response = await axios.get(appConfig.reportsUrl + symbols);
        return response.data;
    }

    // Toggle Check
    public toggleCoin(coinId: string): void {
        store.dispatch(setCoinChecked(coinId));
    }
    
    // Get Count
    public getSelectedCoinsCount(): number {
        return store.getState().coins.filter(c => c.checked).length;
    }

    public uncheckAllCoins(): void {
        store.dispatch(uncheckAll());
    }
}

export const coinService = new CoinService();
