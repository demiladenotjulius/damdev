import { Box, Calendar, Search, Star } from 'lucide-react';
import React, { useState } from 'react'

export default function MarketWatch() {
    const [selectedInstrument, setSelectedInstrument] = useState('GBPUSD');
    const [instruments, setInstruments] = useState([
        { symbol: 'Apple', type: 'Stock', change: '0.00%', bid: 255.39, ask: 255.44, trending: 'up' },
        { symbol: 'EURUSD', type: 'CFD', change: '0.00%', bid: 1.17051, ask: 1.17064, trending: 'down' },
        { symbol: 'GBPUSD', type: 'CFD', change: '0.00%', bid: 1.34072, ask: 1.34086, trending: 'up' },
        { symbol: 'GOLD', type: 'CFD', change: '0.00%', bid: 3766.70, ask: 3766.98, trending: 'up' },
        { symbol: 'Alphabet', type: 'Stock', change: '0.00%', bid: 246.53, ask: 246.56, trending: 'neutral' },
        { symbol: 'Microsoft', type: 'Stock', change: '0.00%', bid: 511.35, ask: 511.56, trending: 'up' },
        { symbol: 'NATGAS', type: 'CFD', change: '0.00%', bid: 3.175, ask: 3.179, trending: 'down' },
        { symbol: 'OIL', type: 'CFD', change: '0.00%', bid: 68.78, ask: 68.83, trending: 'up' },
        { symbol: 'SILVER', type: 'CFD', change: '0.00%', bid: 46.097, ask: 46.122, trending: 'neutral' },
        { symbol: 'Tesla', type: 'Stock', change: '0.00%', bid: 439.93, ask: 440.43, trending: 'up' },
        { symbol: 'US100', type: 'CFD', change: '0.00%', bid: 24723, ask: 24725, trending: 'down' },
        { symbol: 'US30', type: 'CFD', change: '0.00%', bid: 46547, ask: 46551, trending: 'up' }
    ]);
    return (
        <div className="w-[28rem] p-2 border-r border-slate-700 flex flex-col">
            {/* Market Watch Header */}
            <div className=" border-b border-slate-700">
                <div className="flex items-center gap-2">
                    <div className='flex gap-2 bg-[#152127] p-2'>
                        <h2 className="text-sm font-semibold text-slate-200">Market Watch</h2>
                        <div className="flex space-x-2 items-center">
                            <Calendar className='text-slate-400' size={12} />
                            <button className=" text-xs hover:bg-slate-700 text-slate-400">✕</button>
                        </div>
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex bg-[#152127] p-2 text-[12px] items-center space-x-4 text-sm border-b border-slate-700 pb-2">
                    <div className="flex items-center border-b-2 gap-2 border-slate-500 pb-1">
                        <Star className="fill-yellow-500 text-yellow-500" size={15} />
                        <span className="font-bold text-[12px]">FAV</span>
                    </div>
                    <div className="flex items-center space-x-2 text-slate-400 hover:text-white cursor-pointer">
                        <span className="text-red-500">🔥</span>
                        <span className='font-bold'>HOT</span>
                    </div>
                    <span className="text-slate-500 font-bold cursor-pointer hover:text-white">SEN</span>
                    <span className="text-slate-500 font-bold cursor-pointer hover:text-white">FX</span>
                    <span className="text-slate-500 font-bold cursor-pointer hover:text-white">IND</span>
                    <span className="text-slate-500 font-bold cursor-pointer hover:text-white">CMD</span>
                    <span className="text-slate-500 font-bold cursor-pointer hover:text-white">STC</span>
                    <span className="text-slate-500 font-bold cursor-pointer hover:text-white">»</span>
                </div>
            </div>

            {/* Search Bar */}
            <div className="p-2 border-b flex gap-2 border-slate-700 items-center bg-[#152127]">
                <div className="relative w-full">
                    <input
                        type="text"
                        placeholder="Search e.g. EURUSD"
                        className="w-full bg-[#2b3941] text-white px-3 py-1 text-[12px] pr-20 borderfocus:outline-none focus:border-blue-500 placeholder-slate-500"
                    />
                    <div className="absolute right-2 top-2 flex space-x-2">
                        <button className="text-slate-400 hover:text-white">
                            <Search size={12} />
                        </button>
                    </div>
                </div>
                <div className='text-slate-400 hover:text-white'>
                    <Box size={12} />
                </div>
            </div>

            {/* Table Header */}
            <div className="grid grid-cols-12 gap-2 text-[12px] bg-[#152127] font-medium text-slate-400 py-3 px-10 border-slate-700">
                <div className="col-span-4 flex items-center text-[10px]">
                    SYMBOL <span className="ml-1">▲</span>
                </div>
                <div className="col-span-3 text-right text-[10px]">CHANGE(1D)</div>
                <div className="col-span-2 text-right text-[10px]">BID</div>
                <div className="col-span-3 text-right text-[10px]">ASK</div>
            </div>

            {/* Instruments List */}
            <div className='bg-[#152127] h-full'>
                <div className="overflow-y-auto ">
                    {instruments.map((instrument, index) => (
                        <div
                            key={index}
                            className="grid grid-cols-12 gap-2 items-center py-1 px-4 hover:bg-slate-800 border-b border-slate-800 cursor-pointer transition-colors"
                            onClick={() => setSelectedInstrument(instrument.symbol)}
                        >
                            {/* Symbol Column */}
                            <div className="col-span-4 flex items-center space-x-3">
                                <div className="w-6 h-6 rounded bg-slate-700 flex items-center justify-center text-[10px] font-bold flex-shrink-0">
                                    {instrument.symbol === 'Apple' ? '🍎' :
                                        instrument.symbol === 'Tesla' ? (
                                            <div className="bg-red-600 w-full h-full flex items-center justify-center text-white rounded">T</div>
                                        ) :
                                            instrument.symbol === 'Microsoft' ? (
                                                <div className="w-full h-full flex items-center justify-center">
                                                    <div className="w-5 h-5 bg-gradient-to-br from-red-500 via-green-500 to-blue-500"></div>
                                                </div>
                                            ) :
                                                instrument.symbol === 'Alphabet' ? (
                                                    <div className="text-2xl">G</div>
                                                ) :
                                                    instrument.symbol === 'GOLD' ? (
                                                        <div className="bg-yellow-600 w-full h-full flex items-center justify-center text-black rounded font-bold">Au</div>
                                                    ) :
                                                        instrument.symbol === 'SILVER' ? (
                                                            <div className="bg-slate-400 w-full h-full flex items-center justify-center text-black rounded font-bold">Ag</div>
                                                        ) :
                                                            instrument.symbol === 'OIL' ? (
                                                                <div className="bg-slate-600 w-full h-full flex items-center justify-center rounded">⚫</div>
                                                            ) :
                                                                instrument.symbol === 'NATGAS' ? (
                                                                    <div className="bg-blue-600 w-full h-full flex items-center justify-center rounded">🔥</div>
                                                                ) :
                                                                    instrument.symbol.includes('USD') || instrument.symbol.includes('US') ? (
                                                                        <div className="w-full h-full flex items-center justify-center text-xs">🇺🇸</div>
                                                                    ) : '📈'}
                                </div>
                                <div className="flex items-center gap-2 min-w-0">
                                    <div className="text-white font-medium text-[12px] truncate">{instrument.symbol}</div>
                                    <div className="text-xs text-slate-400 text-[9px]">{instrument.type}</div>
                                </div>
                            </div>

                            {/* Change Column */}
                            <div className={`col-span-3 text-[10px] text-center font-medium ${instrument.changeValue > 0 ? 'text-green-500' :
                                instrument.changeValue < 0 ? 'text-red-500' :
                                    'text-slate-400'
                                }`}>
                                {instrument.change}
                            </div>

                            {/* Bid Column */}
                            <div className="col-span-2 text-[10px] text-right text-white font-medium">
                                {instrument.bid.toLocaleString('en-US', {
                                    minimumFractionDigits: instrument.symbol.includes('USD') && !instrument.symbol.includes('US1') && !instrument.symbol.includes('US3') && !instrument.symbol.includes('US5') ? 5 : 2,
                                    maximumFractionDigits: instrument.symbol.includes('USD') && !instrument.symbol.includes('US1') && !instrument.symbol.includes('US3') && !instrument.symbol.includes('US5') ? 5 : 2
                                })}
                            </div>

                            {/* Ask Column */}
                            <div className="col-span-3 text-[10px] text-right text-white font-medium">
                                {instrument.ask.toLocaleString('en-US', {
                                    minimumFractionDigits: instrument.symbol.includes('USD') && !instrument.symbol.includes('US1') && !instrument.symbol.includes('US3') && !instrument.symbol.includes('US5') ? 5 : 2,
                                    maximumFractionDigits: instrument.symbol.includes('USD') && !instrument.symbol.includes('US1') && !instrument.symbol.includes('US3') && !instrument.symbol.includes('US5') ? 5 : 2
                                })}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>

    )
}
