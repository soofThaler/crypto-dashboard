import { useEffect, useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { coinService } from "../../../Services/CoinService";
import { store } from "../../../../Redux/store";
import { notify } from "../../../Utils/Notify";
import "./Reports.css";

export function Reports() {

    const [data, setData] = useState<any[]>([]);
    const [selectedCoins, setSelectedCoins] = useState<string[]>([]);

    useEffect(() => {
        // 1. Get selected coins from Redux
        const coins = store.getState().coins.filter(c => c.checked);
        const symbols = coins.map(c => c.symbol.toUpperCase()); 
        setSelectedCoins(symbols);

        if (symbols.length === 0) return;

        const symbolsString = symbols.join(",");

        // 2. Function to fetch data and update graph
        const fetchData = async () => {
            try {
                const response = await coinService.getChartData(symbolsString);
                
                const now = new Date();
                const time = now.toLocaleTimeString();

                // Create new data point using 'any'
                const newDataPoint: any = { name: time };
                
                // Extract prices from response
                symbols.forEach(s => {
                    if(response[s]) {
                        newDataPoint[s] = response[s].USD;
                    } else if (response[s.toLowerCase()]) { 
                        newDataPoint[s] = response[s.toLowerCase()].USD;
                    }
                });

                // Add to state 
                setData(currentData => {
                    const updatedData = [...currentData, newDataPoint]; 
                    return updatedData;
                });

            } catch (err) {
                notify.error(err);
            }
        };

        // 3. Start Interval
        fetchData(); 
        const intervalId = setInterval(fetchData, 1000);

        return () => clearInterval(intervalId);
    }, []);

    // --- RENDER ---

    if (selectedCoins.length === 0) {
        return <div className="Reports">Please select coins from the Home page to see reports.</div>;
    }

    return (
        <div className="Reports">
            <ResponsiveContainer width="100%" height="100%">
                <LineChart
                    data={data}
                    margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis domain={['auto', 'auto']} /> 
                    <Tooltip />
                    <Legend />
                    
                    {selectedCoins.map((symbol, index) => (
                        <Line 
                            key={symbol}
                            type="monotone" 
                            dataKey={symbol} 
                            stroke={getColor(index)} 
                            strokeWidth={3}
                            dot={false}
                        />
                    ))}

                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}

// Helper for colors
function getColor(index: number): string {
    const colors = ["#8884d8", "#82ca9d", "#ff7300", "#ff0000", "#0088fe"];
    return colors[index % colors.length];
}