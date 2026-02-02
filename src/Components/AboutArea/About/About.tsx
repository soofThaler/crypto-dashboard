import "./About.css";
import profilePic from "../../../../src/assets/profile.jpg"; 

export function About() {
    return (
        <div className="About">
            <div className="about-content">
                
                {/* Personal Section */}
                <div className="card personal-card">
                    <div className="image-container">
                        <img src={profilePic} alt="Soof Thaler" />
                    </div>
                    <div className="personal-details">
                        <h2>Soof Thaler</h2>
                        <span className="subtitle">Full Stack Developer Student</span>
                        <p>
                            I am 22 years old and currently live in Bat Hefer.
                            I finished my service in Sayeret Golani a year ago, and I am currently studying Full Stack Web Development at John Bryce.
                        </p>
                    </div>
                </div>

                {/* Project Section */}
                <div className="card project-card">
                    <h2>Cryptosite Project</h2>
                    <p>
                        This application is a comprehensive Cryptocurrency Tracking System developed using <strong>React</strong> and <strong>TypeScript</strong>. 
                    </p>
                    <p>
                        The system allows users to monitor real-time coin prices via external APIs (CoinGecko & CryptoCompare), view dynamic live charts, and manage a personalized list of favorite coins using <strong>Redux</strong> for state management.
                    </p>
                    <div className="highlight-box">
                        <h3>🤖 AI Powered</h3>
                        <p>
                            The system features an innovative AI Advisor powered by OpenAI (ChatGPT), providing users with smart investment insights based on real-time market trends (30d/60d/200d).
                        </p>
                    </div>
                </div>

            </div>
        </div>
    );
}