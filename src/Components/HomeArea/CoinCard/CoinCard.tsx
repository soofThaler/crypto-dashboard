import { Switch, Collapse } from "@mui/material"; 
import { useState } from "react";
import { CoinModel } from "../../../Models/CoinModel";
import { coinService } from "../../../Services/CoinService";
import { notify } from "../../../Utils/Notify";
import "./CoinCard.css";
import { Spinner } from "../../SharedArea/Spinner/Spinner";

export function CoinCard(props: { coin: CoinModel, onToggle: (coin: CoinModel) => void }) {

    const [isOpen, setOpen] = useState(false);
    const [prices, setPrices] = useState<{ usd: number, eur: number, ils: number } | null>(null);
    const [loading, setLoading] = useState(false);

    async function toggleInfo() {
        if (!isOpen && !prices) {
            try {
                setLoading(true);
                const data = await coinService.getCoinPrices(props.coin.id);
                setPrices(data);
            } catch (err) {
                notify.error(err);
            } finally {
                setLoading(false);
            }
        }
        setOpen(!isOpen);
    }

    return (
        <div className="CoinCard">
            <div className="header">
                <span className="symbol">{props.coin.symbol}</span>
                <Switch 
                    checked={props.coin.checked || false} 
                    onChange={() => props.onToggle(props.coin)} 
                />
            </div>

            <p className="name">{props.coin.name}</p>
            <img src={props.coin.image} alt={props.coin.name} />

            <button className="info-btn" onClick={toggleInfo}>
                {isOpen ? "Less Info" : "More Info"}
            </button>

            <Collapse in={isOpen}>
                <div className="prices-box">
                    {loading && <Spinner />}
                    
                    {prices && !loading && (
                        <>
                            <p>🇺🇸 {prices.usd} USD</p>
                            <p>🇪🇺 {prices.eur} EUR</p>
                            <p>🇮🇱 {prices.ils} ILS</p>
                        </>
                    )}
                </div>
            </Collapse>
        </div>
    );
}