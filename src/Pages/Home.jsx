import { useState, useEffect } from "react";
import { FaChevronDown } from "react-icons/fa";
import "./Home.css";
import heroImg from "../assets/rightimg.png";
import manageImg from "../assets/manage-right.png";

import {
    FaChartBar,
    FaClock,
    FaBell,
    FaSearch,
    FaShieldAlt,
    FaChartLine
} from "react-icons/fa";



const Home = () => {

    const [data, setData] = useState([]);

    const symbols = [
        "EUR/USD",
        "GBP/USD",
        "USD/JPY",
        "AUD/USD",
        "USD/CAD",
        "NZD/USD"
    ];

    const API_KEY = import.meta.env.VITE_API_KEY;

    useEffect(() => {
        const fetchPrices = async () => {
            try {

                const requests = symbols.map((symbol) =>
                    fetch(
                        `https://api.twelvedata.com/price?symbol=${symbol}&apikey=${API_KEY}`
                    ).then((res) => res.json())
                );

                const results = await Promise.all(requests);

                const formatted = results.map((item, index) => ({
                    pair: symbols[index].replace("/", ""),
                    price: item.price,
                    change: (Math.random() * 0.5).toFixed(2) + "%",
                    up: Math.random() > 0.5
                }));

                setData(formatted);

            } catch (error) {
                console.log("API Error:", error);
            }
        };

        fetchPrices();

        // refresh every 15 seconds
        const interval = setInterval(fetchPrices, 1500);

        return () => clearInterval(interval);

    }, []);

    /* ================= FAQ COMPONENT ================= */
    const FAQItem = ({ question, answer, defaultOpen = false }) => {
        const [open, setOpen] = useState(defaultOpen);

        return (
            <div className={`faq-item ${open ? "active" : ""}`}>
                <div
                    className="faq-question"
                    onClick={() => setOpen(!open)}
                >
                    <span>{question}</span>
                    <FaChevronDown
                        className={`icon ${open ? "rotate" : ""}`}
                    />
                </div>

                {open && (
                    <div className="faq-answer">
                        <p>{answer}</p>
                    </div>
                )}
            </div>
        );
    };
    return (

        <section className="Main">
            {/* //----------------------------------------- Top -------------------------------------------- // */}


            <section className="hero">

                <div className="hero-container">

                    {/* LEFT CONTENT */}
                    <div className="hero-left">
                        <span className="badge">ABCD UVWXYZ</span>

                        <h1>
                            Improve Your <br />
                            Investment <br />
                            Knowledge.
                        </h1>

                        <p>
                            We offer daily Crypto and Forex market insights based on
                            technical analysis and relevant indicators. Join our expert
                            team today.
                        </p>

                        <div className="hero-buttons">
                            <button className="primary-btn">
                                Explore Our Services
                            </button>

                            <button className="secondary-btn">
                                Watch Demo
                            </button>
                        </div>
                    </div>

                    {/* RIGHT SIDE IMAGE AREA */}
                    <div className="hero-right">
                        {/* Yaha image lagani hai */}
                        <img src={heroImg} alt="dashboard" />
                    </div>

                </div>
            </section>

            {/*---------------------------------------- Scroll bar --------------------------------*/}

            <div className="ticker">
                <div className="ticker-track">

                    {[...data, ...data].map((item, index) => (
                        <div className="ticker-item" key={index}>
                            <span className="pair">{item.pair}</span>

                            <div className="price">{item.price}</div>

                            <div className={item.up ? "change up" : "change down"}>
                                {item.change}
                            </div>
                        </div>
                    ))}

                </div>
            </div>


            {/*------------------------------------------- Market Analysis--------------------------- */}


            <section className="analysis-section">
                <div className="analysis-container">

                    {/* LEFT SIDE */}
                    <div className="analysis-left">
                        <h2>
                            Helping People Grow <br />
                            With Trustworthy <br />
                            Market Analysis
                        </h2>

                        <p>
                            web.name is here to assist you in improving your understanding and
                            understanding of the crypto and forex markets. We are a team of
                            expert analysts providing top-notch Crypto and forex market reports.
                        </p>

                        <div className="features">
                            <div className="feature-item">
                                <span className="check">✔</span>
                                <span>Experienced Market Analyst</span>
                            </div>

                            <div className="feature-item">
                                <span className="check">✔</span>
                                <span>100% Genuine Services</span>
                            </div>

                            <div className="feature-item">
                                <span className="check">✔</span>
                                <span>Prompt Customer Support</span>
                            </div>

                            <div className="feature-item">
                                <span className="check">✔</span>
                                <span>Premium Community Base</span>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT SIDE CARD */}
                    <div className="analysis-right">
                        <div className="stats-card">
                            <h3>100,000 +</h3>
                            <p>Happy Clients & Still Counting...</p>

                            <button className="stats-btn primary">
                                Explore Services
                            </button>

                            <button className="stats-btn secondary">
                                Join Our Free Group
                            </button>
                        </div>
                    </div>

                </div>
            </section>


            {/* -------------------================= WHY CHOOSE SECTION-------------- ================= */}


            <section className="why-section">
                <div className="why-container">

                    <div className="why-heading">
                        <h2>Why Choose web.name?</h2>
                        <div className="underline"></div>
                    </div>

                    <div className="why-grid">

                        <div className="why-card">
                            <div className="icon-box">
                                <FaChartBar />
                            </div>
                            <h3>Short Term Reports</h3>
                            <p>
                                Get premium short term reports to ensure good profits specially
                                developed by our expert market researchers.
                            </p>
                        </div>

                        <div className="why-card">
                            <div className="icon-box">
                                <FaClock />
                            </div>
                            <h3>1 to 4 Analysis Per Day</h3>
                            <p>
                                Gain valuable insights for all trading sessions, from Asia to
                                London and the USA with multiple daily updates.
                            </p>
                        </div>

                        <div className="why-card">
                            <div className="icon-box">
                                <FaBell />
                            </div>
                            <h3>Live Telegram Alerts</h3>
                            <p>
                                Get instant important alerts on our exclusive members-only
                                Telegram channel for real-time market execution.
                            </p>
                        </div>

                        <div className="why-card">
                            <div className="icon-box">
                                <FaSearch />
                            </div>
                            <h3>Weekly Balances</h3>
                            <p>
                                Deep dive into weekly performance reviews and portfolio
                                rebalancing suggestions from our head analysts.
                            </p>
                        </div>

                        <div className="why-card">
                            <div className="icon-box">
                                <FaShieldAlt />
                            </div>
                            <h3>Risk Management</h3>
                            <p>
                                Get curated and experts backed personalized risk management
                                reports to protect your capital.
                            </p>
                        </div>

                        <div className="why-card">
                            <div className="icon-box">
                                <FaChartLine />
                            </div>
                            <h3>Forex & Crypto Reports</h3>
                            <p>
                                Get exclusive individual reports with market technical analysis
                                and insider news in our unified platform.
                            </p>
                        </div>

                    </div>
                </div>

            </section>



            {/*-------------- ================= MANAGE INVEST SECTION--------------------- ================= */}


            <section className="manage-section">
                <div className="manage-container">

                    {/* LEFT SIDE */}
                    <div className="manage-left">
                        <h2>
                            Manage, Invest, <br />
                            Earn
                        </h2>

                        <h4>We do All the Hard Work For You.</h4>

                        <p>
                            To deliver top-notch analyses and reports to our clients,
                            our team consists of analysts with specialized knowledge
                            in many fields.
                        </p>

                        <div className="manage-buttons">
                            <button className="manage-primary">
                                Get Started Now
                            </button>

                            <button className="manage-secondary">
                                Join Free Group
                            </button>
                        </div>
                    </div>

                    {/* RIGHT SIDE CARD */}
                    {/* RIGHT SIDE IMAGE */}
                    <div className="manage-right">
                        <img src={manageImg} alt="Dashboard Preview" />
                    </div>

                </div>
            </section>


            {/* =================-------------- FAQ SECTION----------------------------- ================= */}


            <section className="faq-section">
                <div className="faq-container">

                    <h2 className="faq-heading">Frequently Asked Questions</h2>

                    <FAQItem
                        question="How do I start with web.name?"
                        answer="Simply click on 'Get Started' and choose your preferred service tier. You'll gain access to our dashboard and Telegram community instantly."
                        defaultOpen={true}
                    />

                    <FAQItem
                        question="What markets do you analyze?"
                        answer="We analyze Forex, Crypto, Indices, and Commodities markets using technical and fundamental strategies."
                    />

                    <FAQItem
                        question="Is there a free trial?"
                        answer="Yes, we occasionally provide trial access to selected services. Contact our support team for availability."
                    />

                </div>
            </section>
            

        </section >

    );
};

export default Home;