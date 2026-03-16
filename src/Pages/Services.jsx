import React from "react";
import "./Services.css";

import forexImg from "../assets/forex.png";
import cryptoImg from "../assets/crypto.png";

const Services = () => {
    return (
        <div>
            <section className="services">
                <div className="services-container">

                    <h1 className="services-title">MEET OUR SERVICES</h1>

                    <p className="services-desc">
                        Capex Global Solution is a prominent consulting organization dedicated
                        to offering high-quality counsel in a variety of areas through
                        extensive research, analysis, and actionable insights. We carefully
                        track market trends to provide the most effective consultation
                        services. Our offerings are focused on education and training to
                        provide clients with information and skills.
                    </p>

                    <div className="services-grid">

                        <div className="service-wrapper up">
                            <div className="service-bar"></div>
                            <div className="service-card dark">
                                <div className="icon"></div>
                                <h3>Research report</h3>
                                <p>
                                    You will get daily research report, prepared by our highly
                                    experienced research team after all type of analysis.
                                </p>
                            </div>
                        </div>

                        <div className="service-wrapper down">
                            <div className="service-bar"></div>
                            <div className="service-card">
                                <div className="icon"></div>
                                <h3>News and Data</h3>
                                <p>
                                    All Important News and Economic Data like FED Minutes, ECB
                                    Monetary Policy, Foreign Currency Reserves.
                                </p>
                            </div>
                        </div>

                        <div className="service-wrapper up">
                            <div className="service-bar"></div>
                            <div className="service-card">
                                <div className="icon"></div>
                                <h3>Live market updates</h3>
                                <p>
                                    We will save your time by providing live market updates with
                                    newsletters along with 24/7 support.
                                </p>
                            </div>
                        </div>

                        <div className="service-wrapper down">
                            <div className="service-bar"></div>
                            <div className="service-card">
                                <div className="icon"></div>
                                <h3>Expert Trading Assistance</h3>
                                <p>
                                    Positions open at a time, Personal assistance with Lot size,
                                    signals and trading tips after using trading techniques and
                                    indicators.
                                </p>
                            </div>
                        </div>

                    </div>

                </div>
            </section>
            {/*-------------------------------------------------------------------- Forex ------------------------------------*/}

            <section className="forex">

                <div className="forex-top">
                    <div className="forex-line"></div>
                    <h2>FOREX</h2>
                </div>

                <div className="forex-container">

                    <div className="forex-image">
                        <img src={forexImg} alt="forex" />
                    </div>

                    <div className="forex-content">
                        <p>
                            Capex Global Solution provides specialized suggestions in the
                            largest online trading sector, the Forex market. To guarantee that
                            all of our clients receive thorough support, we provide signals for
                            both major and minor currency pairs. These signals are individualized
                            and originate straight from our research team, which meticulously
                            evaluates each trader's profile and creates a custom trading
                            portfolio. This approach enables us to assess each client's risk
                            tolerance and provide signals that promote effective risk
                            management.
                        </p>
                    </div>

                </div>

            </section>

            {/*-------------------------------------------- graph-------------------------------------- */}

            <div className="forex-chart-container">

                <h2 className="chart-title">Forex (USD/JPY) Chart</h2>

                <div className="chart-box">
                    <iframe
                        src="https://s.tradingview.com/widgetembed/?frameElementId=tradingview_chart&symbol=FX:USDJPY&interval=60&hidesidetoolbar=0&symboledit=1&saveimage=1&toolbarbg=f1f3f6&studies=[]&theme=light&style=1&timezone=Etc/UTC&withdateranges=1&hideideas=1"
                        width="100%"
                        height="500"
                        frameBorder="0"
                        allowTransparency="true"
                        scrolling="no"
                        title="Forex Chart"
                    ></iframe>
                </div>

            </div>

            {/* ----------------------------------------Table----------------------------- */}
            <div className="heatmap-container">
                <h2 className="heatmap-title">Forex Heat Map</h2>

                <div className="heatmap-box">
                    <iframe
                        src="https://s.tradingview.com/embed-widget/forex-cross-rates/?locale=en#%7B%22width%22%3A%22100%25%22%2C%22height%22%3A500%2C%22currencies%22%3A%5B%22EUR%22%2C%22USD%22%2C%22JPY%22%2C%22GBP%22%2C%22AUD%22%2C%22CAD%22%2C%22CHF%22%2C%22NZD%22%5D%2C%22theme%22%3A%22light%22%2C%22isTransparent%22%3Afalse%7D"
                        width="100%"
                        height="500"
                        frameBorder="0"
                        scrolling="no"
                        title="Forex Heatmap"
                    ></iframe>
                </div>
            </div>

            {/*----------------------------------------------- COMEX---------------------------------------------------------- */}

            <section className="crypto">

                {/* Heading + line */}
                <div className="crypto-header">
                    <h2>COMEX</h2>
                    <div className="crypto-line"></div>
                </div>

                {/* Content */}
                <div className="crypto-container">

                    <div className="crypto-text">
                        <p>
                            Capex Global Solution provides specialized suggestions in the
                            largest online trading sector, the Forex market. To guarantee
                            that all of our clients receive thorough support, we provide
                            signals for both major and minor currency pairs. These signals
                            are individualized and originate straight from our research team,
                            which meticulously evaluates each trader's profile and creates a
                            custom trading portfolio. This approach enables us to assess each
                            client's risk tolerance and provide signals that promote effective
                            risk management.
                        </p>
                    </div>

                    <div className="crypto-image">
                        <img src={cryptoImg} alt="crypto" />
                    </div>

                </div>

            </section>
            {/*----------------------------------- graph---------------------------- */}
            <section className="gold-chart-section">

                <h2 className="gold-chart-title">
                    Comex (Gold XAU/USD) Chart
                </h2>

                <div className="gold-chart-container">

                    <iframe
                        title="Gold XAUUSD Chart"
                        src="https://s.tradingview.com/widgetembed/?symbol=OANDA:XAUUSD&interval=60&hidesidetoolbar=0&symboledit=1&saveimage=1&toolbarbg=f1f3f6&studies=[]&theme=light&style=1&timezone=Etc/UTC&withdateranges=1&hideideas=1"
                        width="100%"
                        height="550"
                        frameBorder="0"
                        allowTransparency="true"
                        scrolling="no"
                    ></iframe>

                </div>

            </section>


        </div>
    );
};

export default Services;