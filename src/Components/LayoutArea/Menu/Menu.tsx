import { NavLink } from "react-router-dom";
import "./Menu.css";

export function Menu() {
    return (
        <div className="Menu">
            <NavLink to="/home">Home</NavLink>
            <NavLink to="/reports">Reports</NavLink>
            <NavLink to="/ai">AI Advisor</NavLink>
            <NavLink to="/about">About</NavLink>
        </div>
    );
}