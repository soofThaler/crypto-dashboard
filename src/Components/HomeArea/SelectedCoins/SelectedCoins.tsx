import { useEffect, useState } from "react";
import { store } from "../../../../Redux/store";
import { CoinModel } from "../../../Models/CoinModel";
import { coinService } from "../../../Services/CoinService";
import "./SelectedCoins.css";

export function SelectedCoins() {

    const [selectedCoins, setSelectedCoins] = useState<CoinModel[]>([]);

    useEffect(() => {
        const update = () => {
            const coins = store.getState().coins.filter(c => c.checked);
            setSelectedCoins(coins);
        };

        update();

        const unsubscribe = store.subscribe(update);

        return () => unsubscribe();
    }, []);

    function removeCoin(id: string) {
        coinService.toggleCoin(id);
    }

    function clearAll() {
        coinService.uncheckAllCoins(); 
    }
    // if there is no selected coins display nothing
    if (selectedCoins.length === 0) return null;

    return (
        <div className="SelectedCoins">
            <div className="sc-header">
                <span>Selected: {selectedCoins.length}</span>
                <button className="clear-btn" onClick={clearAll}>Clear All</button>
            </div>
            
            <div className="sc-list">
                {selectedCoins.map(c => (
                    <div key={c.id} className="sc-item">
                        <img src={c.image} alt={c.symbol} />
                        <span>{c.symbol.toUpperCase()}</span>
                        <button onClick={() => removeCoin(c.id)}>✕</button>
                    </div>
                ))}
            </div>
        </div>
    );
}