import React, { useEffect, useState } from 'react'
import MarketWatch from '../market-watch'
import Header from '../header'
import News from '../tabs/news'
import Calendar from '../tabs/Calendar'
import Market from '../tabs/market'
import Chart from '../tabs/chart';
import { X } from 'lucide-react'

export default function MyTrades() {
     const [activeTab, setActiveTab] = useState('chart');
    useEffect(() => {
        const interval = setInterval(() => {
            setInstruments(prev => prev.map(instrument => ({
                ...instrument,
                bid: instrument.bid + (Math.random() - 0.5) * 0.001,
                ask: instrument.ask + (Math.random() - 0.5) * 0.001
            })));
        }, 3000);
        return () => clearInterval(interval);
    }, []);
    return (
        <div className="flex-1 flex flex-col">

            <div className="flex flex-1 mb-2">
                {/* Left Panel - Market Watch */}
                <MarketWatch />
                {/* Main Chart Area */}
                <div className="flex-1 flex flex-col">
                    <Header activeTab={activeTab} setActiveTab={setActiveTab} />
                    {activeTab === "chart" ? (
                        <Chart />
                    ) : activeTab === "news" ? (
                        <News />
                    ) : activeTab === "calendar" ? (
                        <Calendar />
                    ) : activeTab === "market" ? (
                        <Market />
                    ) : null}
                </div>

            </div>

            {/* Bottom Panel */}
            <div className=" border-t border-slate-700 bg-[#152127] mx-2 h-68">
                {/* Chart Tabs */}
                <div className="flex border-slate-700">
                    <div className="flex items-center bg-[#152127] px-4 py-2 border-r border-slate-600">
                        <span className="text-[12px] mr-2">Open Positions</span>
                        <button
                            className="text-slate-400 hover:text-white"
                        >
                            <X className="w-3 h-3" />
                        </button>
                    </div>
                    <div className="flex items-center bg-[#2C3940] px-4 py-2 border-r border-slate-600">
                        <span className="text-[12px] mr-2">Pending Orders</span>
                        <button
                            className="text-slate-400 hover:text-white"
                        >
                            <X className="w-3 h-3" />
                        </button>
                    </div>
                </div>

                {/* Trading Panel */}
                <div className="p-4">
                    <div>
                        <div className="grid grid-cols-12 gap-4 text-[10px] text-slate-400 uppercase mb-2">
                            <div>POSITION</div>
                            <div>TYPE</div>
                            <div>VOLUME</div>
                            <div>MARKET VAL</div>
                            <div>SL</div>
                            <div>TP</div>
                            <div>OPEN PRICE</div>
                            <div>MARKET PRI...</div>
                            <div>GROSS PROFIT</div>
                            <div>NET PROFIT</div>
                            <div>NET P/L %</div>
                            <div>ROLLOVER</div>
                        </div>
                        <div className="text-center text-sm text-slate-400 py-8">
                            No open positions
                        </div>
                    </div>
                </div>

                {/* Footer */}
            </div>
            <div className="bg-[#1b2327] m-2 flex items-center justify-between">
                <button className="text-white text-sm font-medium bg-[#FF8F00] p-3 px-14">Verify identity</button>
                <div className="flex space-x-8 text-gray-400 text-[12px] ml-3">
                    <div>My Trades Value
                        <div className='text-green-500'>
                            0.00
                        </div>
                    </div>
                    <div>Free funds
                        <div>
                            0.00
                        </div>
                    </div>
                </div>
                <div className="ml-auto mr-2 text-gray-400 text-sm">Profit 0.00 USD</div>
            </div>
        </div>
    )
}
