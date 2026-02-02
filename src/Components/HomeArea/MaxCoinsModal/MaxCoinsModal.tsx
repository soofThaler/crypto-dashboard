import { useEffect } from "react";
import ReactDOM from "react-dom";
import { CoinModel } from "../../../Models/CoinModel";
import { coinService } from "../../../Services/CoinService";
import "./MaxCoinsModal.css";

interface MaxCoinsModalProps {
    selectedCoins: CoinModel[];
    onClose: () => void;
}

export function MaxCoinsModal(props: MaxCoinsModalProps) {

    useEffect(() => {
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = "unset";
        };
    }, []);

    function handleToggle(coinId: string) {
        coinService.toggleCoin(coinId);
    }

    const modalContent = (
        <div className="MaxCoinsModal">
            <div className="backdrop" onClick={(e) => e.stopPropagation()}></div>

            <div className="box">
                <h3>Limit Reached!</h3>
                <p>To add a coin, you must remove one of the selected coins:</p>

                <div className="list">
                    {props.selectedCoins.map(c => (
                        <div key={c.id} className="coin-row">
                            <div className="coin-info">
                                <img src={c.image} alt="" />
                                <span>{c.symbol.toUpperCase()}</span>
                            </div>

                            <button 
                                className="remove-btn" 
                                onClick={() => handleToggle(c.id)}
                                title="Remove Coin"
                            >
                                ✕
                            </button>
                        </div>
                    ))}
                </div>

                <button className="close-btn" onClick={props.onClose}>Cancel / Close</button>
            </div>
        </div>
    );

    return ReactDOM.createPortal(modalContent, document.body);
}