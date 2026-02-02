import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { CoinModel } from "../../../Models/CoinModel";
import { coinService } from "../../../Services/CoinService";
import { notify } from "../../../Utils/Notify";
import { Spinner } from "../../SharedArea/Spinner/Spinner";
import { CoinCard } from "../CoinCard/CoinCard";
import { MaxCoinsModal } from "../MaxCoinsModal/MaxCoinsModal"; 
import "./Home.css";
import { RootState } from "../../../../Redux/store";
import { SelectedCoins } from "../SelectedCoins/SelectedCoins";

export function Home() {

    const allCoins = useSelector((state: RootState) => state.coins);
    const [searchText, setSearchText] = useState<string>("");
    
    // State for the modal
    const [isModalOpen, setModalOpen] = useState(false);

    useEffect(() => {
        if (allCoins.length === 0){
        coinService.getAllCoins().catch(err => notify.error(err));
        }
    }, []);

    // Handle logic when user clicks a switch
    function handleCoinToggle(coin: CoinModel) {
        const selectedCount = allCoins.filter(c => c.checked).length;

        // If trying to check an unchecked coin, and we already have 5:
        if (!coin.checked && selectedCount >= 5) {
            setModalOpen(true);
        } else {
            // Otherwise, just toggle normally
            coinService.toggleCoin(coin.id);
        }
    }

    function getFilteredCoins() {
        if (!searchText) return allCoins;
        return allCoins.filter(c => 
            c.name.toLowerCase().includes(searchText.toLowerCase()) || 
            c.symbol.toLowerCase().includes(searchText.toLowerCase())
        );
    }

    return (
        <div className="Home">
            
            <div className="search-container">
                <input 
                    type="search" 
                    placeholder="Search coin..." 
                    onChange={(e) => setSearchText(e.target.value)} 
                />
            </div>

            {/* Show modal if open */}
            {isModalOpen && (
                <MaxCoinsModal 
                    selectedCoins={allCoins.filter(c => c.checked)} 
                    onClose={() => setModalOpen(false)}
                />
            )}

            {allCoins.length === 0 && <Spinner />}

            <div className="grid">
                {getFilteredCoins().map(c => (
                    <CoinCard 
                        key={c.id} 
                        coin={c} 
                        onToggle={handleCoinToggle} 
                    />
                ))}
            </div>
            <SelectedCoins />
        </div>
    );
}
