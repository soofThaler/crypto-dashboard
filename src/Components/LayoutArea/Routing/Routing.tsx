import { Navigate, Route, Routes } from "react-router-dom";
import { Home } from "../../HomeArea/Home/Home"; 
import { PageNotFound } from "../../PageArea/PageNotFound/PageNotFound";
import { Reports } from "../../ReportsArea/Reports/Reports";
import { AiReview } from "../../AiReviewArea/AiReview/AiReview";
import "./Routing.css";
import { About } from "../../AboutArea/About/About";


export function Routing() {
    return (
        <div className="Routing">
            <Routes>
                {/* Default */}
                <Route path="/" element={<Navigate to="/home" />} />
                
                {/* Home */}
                <Route path="/home" element={<Home />} />
                
                {/* Live Reports */}
                <Route path="/reports" element={<Reports />} />
                
                {/* AI Advisor Route */}
                <Route path="/ai" element={<AiReview />} />

                {/* About Route */}
                <Route path="/about" element={<About />} />

                {/* 404 */}
                <Route path="*" element={<PageNotFound />} />
            </Routes>
        </div>
    );
}