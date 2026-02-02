import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Header } from "../Header/Header";
import { Menu } from "../Menu/Menu";
import { Routing } from "../Routing/Routing";
import "./Layout.css";

import bgImage from "../../../assets/bg3.jpg";

export function Layout() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"]
    });

    const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

    return (
        <div className="Layout" ref={ref}>
            
            <motion.div 
                className="parallax-bg"
                style={{
                    backgroundImage: `url(${bgImage})`,
                    y: backgroundY
                }}
            />

            <div className="overlay"></div>

            <div className="content-layer">
                <header>
                    <Header />
                </header>

                <aside>
                    <Menu />
                </aside>

                <main>
                    <Routing />
                </main>

                <footer>
                    <p>All Rights Reserved to Soof &copy; 2026</p>
                </footer>
            </div>
        </div>
    );
}