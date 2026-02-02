import { CoinModel } from "../Models/CoinModel";
import { Prompt } from "../Models/Prompt";
import { AiResultModel } from "../Models/AiResultModel";
import { gptService } from "./GptService";

class PromptService {
    
    // Function that receives a coin object and returns a structured AI recommendation
    public async getCoinRecommendation(coin: CoinModel): Promise<AiResultModel> {
        
        const prompt = new Prompt();
        
        // 1. System: Define the persona and the required JSON output format
        prompt.systemContent = `
            You are an expert Cryptocurrency Financial Advisor.
            Your task is to analyze coin data provided by the user and give a recommendation.
            
            You must return the result strictly in the following JSON format:
            {
                "verdict": "Strong Buy / Buy / Hold / Sell / Risky",
                "explanation": "A short paragraph explaining why based on the data provided."
            }
        `;

        // 2. User: Send specific coin data EXACTLY as required in the spec
        // Now we map the real data from our Model to the JSON structure requested
        prompt.userContent = `
            Please analyze the following cryptocurrency based on this JSON data:
            
            {
                "name": "${coin.name}",
                "usd_price_current": ${coin.current_price},
                "usd_cap_market": ${coin.market_cap},
                "usd_h24_volume": ${coin.total_volume},
                "currency_in_d30_percentage_change_price": ${coin.price_change_percentage_30d_in_currency},
                "currency_in_d60_percentage_change_price": ${coin.price_change_percentage_60d_in_currency},
                "currency_in_d200_percentage_change_price": ${coin.price_change_percentage_200d_in_currency}
            }
        `;

        // 3. Send request to GPT
        const completion = await gptService.getCompletion(prompt);

        // 4. Parse the response
        try {
            // Clean unnecessary characters if GPT returns a Markdown Code Block
            const cleanJson = completion.replace(/```json|```/g, "").trim();
            
            const result: AiResultModel = JSON.parse(cleanJson);
            return result;
        } catch (err) {
            console.error("Error parsing GPT response:", completion);
            
            const errorResult = new AiResultModel();
            errorResult.verdict = "Error";
            errorResult.explanation = "Could not parse AI recommendation.";
            return errorResult;
        }
    }
}

export const promptService = new PromptService();
