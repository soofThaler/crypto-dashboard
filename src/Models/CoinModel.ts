export class CoinModel {
    public id: string = "";
    public symbol: string = "";
    public name: string = "";
    public image: string = "";
    public current_price: number = 0;

    public market_cap: number = 0;
    public total_volume: number = 0; 
    public price_change_percentage_30d_in_currency: number = 0;
    public price_change_percentage_60d_in_currency: number = 0;
    public price_change_percentage_200d_in_currency: number = 0;
        
    public checked?: boolean = false; 
    public prices?: { usd: number, eur: number, ils: number };
}