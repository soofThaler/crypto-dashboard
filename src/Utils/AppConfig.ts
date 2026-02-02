class AppConfig {

    public readonly coinsUrl = "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=100&page=1&sparkline=false&price_change_percentage=30d,60d,200d";
    public readonly reportsUrl = "https://min-api.cryptocompare.com/data/pricemulti?tsyms=usd&fsyms=";
    public readonly coinInfoUrl = "https://api.coingecko.com/api/v3/coins/"; 
    

    public readonly chatGptUrl = "https://api.openai.com/v1/chat/completions";
    public readonly chatGptKey = import.meta.env.VITE_CHATGPT_API_KEY;
}

export const appConfig = new AppConfig();
