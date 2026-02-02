import OpenAI from "openai";
import { appConfig } from "../Utils/AppConfig"; 
import { ChatCompletionCreateParamsNonStreaming } from "openai/resources";
import { Prompt } from "../Models/Prompt";

class GptService {
    
    private openai = new OpenAI({
        apiKey: appConfig.chatGptKey,
        dangerouslyAllowBrowser: true
    });

    public async getCompletion(prompt: Prompt): Promise<string> {

        const body: ChatCompletionCreateParamsNonStreaming = {
            model: "gpt-4", 
            messages: [
                { role: "system", content: prompt.systemContent },
                { role: "user", content: prompt.userContent },
            ]
        };

        const response = await this.openai.chat.completions.create(body);

        const review = response.choices[0].message.content!;
        
        return review;
    }
}

export const gptService = new GptService();
