import { useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "../../../../Redux/store";
import { promptService } from "../../../Services/PromptService";
import { AiResultModel } from "../../../Models/AiResultModel";
import { notify } from "../../../Utils/Notify";
import "./AiReview.css";
import { Spinner } from "../../SharedArea/Spinner/Spinner";

export function AiReview() {

    // 1. Get ONLY checked coins from Redux Global State
    const selectedCoins = useSelector((state: RootState) => state.coins.filter(c => c.checked));

    // 2. Local State for UI handling
    const [selectedCoinId, setSelectedCoinId] = useState<string>(""); 
    const [result, setResult] = useState<AiResultModel | null>(null);
    const [loading, setLoading] = useState<boolean>(false);

    // This function handles the reset logic
    function handleCoinChange(e: React.ChangeEvent<HTMLInputElement>) {
        setSelectedCoinId(e.target.value); 
        setResult(null); // <--- This clears the old result
    }

    // 3. Handle "Get Recommendation" button click
    async function handleGenerate() {
        // Validation: User must select a coin via radio button first
        if (!selectedCoinId) {
            notify.error("Please select a coin first.");
            return;
        }

        const coin = selectedCoins.find(c => c.id === selectedCoinId);
        if (!coin) return;

        setLoading(true);
        setResult(null); // Reset previous result

        try {
            // Call the service to get AI analysis
            const data = await promptService.getCoinRecommendation(coin);
            setResult(data);
        } catch (err: any) {
            notify.error(err);
        } finally {
            setLoading(false);
        }
    }

    // --- RENDER ---

    // Validation: If no coins were selected in Home Page
    if (selectedCoins.length === 0) {
        return <div className="AiReview">Please go to Home Page and select coins first.</div>;
    }

    return (
        <div className="AiReview">
            <h2>AI Crypto Advisor</h2>

            <div className="container">
                
                {/* Left Side: Coin Selection Area */}
                <div className="selection-area">
                    <h3>Select a Coin:</h3>
                    
                    {/* Render Radio Buttons for each selected coin */}
                    {selectedCoins.map(coin => (
                        <div key={coin.id} className="radio-row">
                            <input 
                                type="radio" 
                                id={coin.id} 
                                name="coinSelect" 
                                value={coin.id}
                                onChange={handleCoinChange} 
                                checked={selectedCoinId === coin.id}
                            />
                            <label htmlFor={coin.id}>
                                {coin.name} ({coin.symbol.toUpperCase()})
                            </label>
                        </div>
                    ))}
                    
                    <button onClick={handleGenerate} disabled={loading} className="generate-btn">
                        {loading ? "Analyzing..." : "Get Recommendation"}
                    </button>
                </div>

                {/* Right Side: AI Result Display */}
                <div className="result-area">
                    
                    {/* State 1: Placeholder (waiting for user action) */}
                    {!result && !loading && <p className="placeholder">Select a coin and click the button.</p>}
                    
                    {/* State 2: Loading Spinner/Text */}
                    {loading && (
                        <div className="loader-wrapper">
                            <Spinner /> 
                            <p>Consulting ChatGPT...</p>
                        </div>
                    )}

                    {/* State 3: Result Card */}
                    {result && (
                        <div className="result-card">
                            <h3>Analysis for: {selectedCoins.find(c => c.id === selectedCoinId)?.name}</h3>
                            
                            {/* Dynamic Styling: Green for Buy, Red for Sell/Risky */}
                            <div className={"verdict " + (result.verdict.toLowerCase().includes("buy") ? "green" : "red")}>
                                {result.verdict}
                            </div>
                            
                            <p className="explanation">
                                {result.explanation}
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
