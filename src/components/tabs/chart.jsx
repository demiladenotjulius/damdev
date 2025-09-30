import React, { useState, useEffect, Fragment } from 'react';
import { Plus, X } from 'lucide-react';
import { IoIosInformationCircle } from 'react-icons/io';
import { FaCaretDown } from 'react-icons/fa';
import { RiZoomInLine, RiZoomOutLine } from 'react-icons/ri';
import { BsZoomOut } from 'react-icons/bs';
import { IoTrendingUp } from 'react-icons/io5';
import { MdCandlestickChart } from 'react-icons/md';
import { CgMathPlus } from 'react-icons/cg';
import { HiInformationCircle } from 'react-icons/hi';

const TradingPlatform = () => {
    const [selectedInstrument, setSelectedInstrument] = useState('GBPUSD');
    const [activeTab, setActiveTab] = useState('chart');
    const [openCharts, setOpenCharts] = useState(['EURUSD (H1)', 'GBPUSD (H1)', 'GOLD (H1)', 'NATGAS (H1)']);
    const [currentTime, setCurrentTime] = useState(new Date())

    // Generate exact chart data matching the XTB image pattern
    const generateChartData = () => {
        // This matches the exact pattern from the XTB image: high around 1.35, sharp drop to 1.33, then recovery to 1.34
        const exactPattern = [
            { open: 1.3510, high: 1.3520, low: 1.3505, close: 1.3515 },
            { open: 1.3515, high: 1.3525, low: 1.3510, close: 1.3520 },
            { open: 1.3520, high: 1.3530, low: 1.3515, close: 1.3525 },
            { open: 1.3525, high: 1.3535, low: 1.3520, close: 1.3530 },
            { open: 1.3530, high: 1.3540, low: 1.3525, close: 1.3535 },
            { open: 1.3535, high: 1.3545, low: 1.3530, close: 1.3540 },
            { open: 1.3540, high: 1.3545, low: 1.3535, close: 1.3542 },
            { open: 1.3542, high: 1.3545, low: 1.3540, close: 1.3544 },
            // Start of decline
            { open: 1.3544, high: 1.3545, low: 1.3535, close: 1.3538 },
            { open: 1.3538, high: 1.3540, low: 1.3525, close: 1.3530 },
            { open: 1.3530, high: 1.3535, low: 1.3520, close: 1.3525 },
            { open: 1.3525, high: 1.3530, low: 1.3515, close: 1.3518 },
            { open: 1.3518, high: 1.3525, low: 1.3510, close: 1.3515 },
            { open: 1.3515, high: 1.3520, low: 1.3500, close: 1.3505 },
            { open: 1.3505, high: 1.3510, low: 1.3490, close: 1.3495 },
            { open: 1.3495, high: 1.3500, low: 1.3480, close: 1.3485 },
            { open: 1.3485, high: 1.3490, low: 1.3470, close: 1.3475 },
            { open: 1.3475, high: 1.3480, low: 1.3460, close: 1.3465 },
            { open: 1.3465, high: 1.3470, low: 1.3450, close: 1.3455 },
            { open: 1.3455, high: 1.3460, low: 1.3440, close: 1.3445 },
            { open: 1.3445, high: 1.3450, low: 1.3430, close: 1.3435 },
            { open: 1.3435, high: 1.3440, low: 1.3420, close: 1.3425 },
            { open: 1.3425, high: 1.3430, low: 1.3410, close: 1.3415 },
            { open: 1.3415, high: 1.3420, low: 1.3400, close: 1.3405 },
            { open: 1.3405, high: 1.3410, low: 1.3390, close: 1.3395 },
            { open: 1.3395, high: 1.3400, low: 1.3380, close: 1.3385 },
            { open: 1.3385, high: 1.3390, low: 1.3370, close: 1.3375 },
            { open: 1.3375, high: 1.3380, low: 1.3360, close: 1.3365 },
            { open: 1.3365, high: 1.3370, low: 1.3350, close: 1.3355 },
            { open: 1.3355, high: 1.3360, low: 1.3340, close: 1.3345 },
            { open: 1.3345, high: 1.3350, low: 1.3330, close: 1.3335 },
            { open: 1.3335, high: 1.3340, low: 1.3320, close: 1.3325 },
            { open: 1.3325, high: 1.3330, low: 1.3315, close: 1.3320 },
            // Bottom and start of recovery
            { open: 1.3320, high: 1.3325, low: 1.3315, close: 1.3318 },
            { open: 1.3318, high: 1.3325, low: 1.3315, close: 1.3320 },
            { open: 1.3320, high: 1.3330, low: 1.3318, close: 1.3325 },
            { open: 1.3325, high: 1.3335, low: 1.3320, close: 1.3330 },
            { open: 1.3330, high: 1.3340, low: 1.3325, close: 1.3335 },
            { open: 1.3335, high: 1.3345, low: 1.3330, close: 1.3340 },
            { open: 1.3340, high: 1.3350, low: 1.3335, close: 1.3345 },
            { open: 1.3345, high: 1.3355, low: 1.3340, close: 1.3350 },
            { open: 1.3350, high: 1.3360, low: 1.3345, close: 1.3355 },
            { open: 1.3355, high: 1.3365, low: 1.3350, close: 1.3360 },
            { open: 1.3360, high: 1.3370, low: 1.3355, close: 1.3365 },
            { open: 1.3365, high: 1.3375, low: 1.3360, close: 1.3370 },
            { open: 1.3370, high: 1.3380, low: 1.3365, close: 1.3375 },
            { open: 1.3375, high: 1.3385, low: 1.3370, close: 1.3380 },
            { open: 1.3380, high: 1.3390, low: 1.3375, close: 1.3385 },
            { open: 1.3385, high: 1.3395, low: 1.3380, close: 1.3390 },
            { open: 1.3390, high: 1.3400, low: 1.3385, close: 1.3395 },
            { open: 1.3395, high: 1.3405, low: 1.3390, close: 1.3400 },
            { open: 1.3400, high: 1.3410, low: 1.3395, close: 1.3405 },
            { open: 1.3405, high: 1.3415, low: 1.3400, close: 1.3408 },
            { open: 1.3408, high: 1.3412, low: 1.3405, close: 1.3407 }
        ];

        return exactPattern.map((candle, index) => ({
            ...candle,
            time: index,
            volume: Math.floor(Math.random() * 1000) + 500
        }));
    };

    const [scrollX, setScrollX] = useState(0);
    const [scrollY, setScrollY] = useState(0);
    const [isDragging, setIsDragging] = useState(false);
    const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
    const [zoom, setZoom] = useState(1);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [search, setSearch] = useState("");

    const instruments = [
        { symbol: "AUDCAD", type: "FX - Minor" },
        { symbol: "AUDCHF", type: "FX - Minor" },
        { symbol: "AUDJPY", type: "FX - Minor" },
        { symbol: "AUDNZD", type: "FX - Minor" },
        { symbol: "AUDUSD", type: "FX - Major" },
        { symbol: "CADCHF", type: "FX - Minor" },
        { symbol: "CADJPY", type: "FX - Minor" },
        { symbol: "CHFJPY", type: "FX - Minor" },
        { symbol: "EURCAD", type: "FX - Minor" },
        { symbol: "EURCHF", type: "FX - Minor" },
        { symbol: "EURGBP", type: "FX - Minor" },
        { symbol: "EURJPY", type: "FX - Major" },
        { symbol: "EURNZD", type: "FX - Minor" },
        { symbol: "EURUSD", type: "FX - Major" },
        { symbol: "GBPCHF", type: "FX - Minor" },
        { symbol: "GBPJPY", type: "FX - Major" },
        { symbol: "GBPUSD", type: "FX - Major" },
        { symbol: "NZDJPY", type: "FX - Minor" },
        { symbol: "NZDUSD", type: "FX - Minor" },
        { symbol: "USDJPY", type: "FX - Major" },
    ];

    const filteredInstruments = instruments.filter((i) =>
        i.symbol.toLowerCase().includes(search.toLowerCase())
    );

    const addChart = (symbol) => {
        if (!openCharts.includes(symbol)) {
            setOpenCharts([...openCharts, symbol]);
        }
        setIsModalOpen(false); // close after adding
    };

    const removeChart = (chart) => {
        setOpenCharts(openCharts.filter((c) => c !== chart));
    };

    const [chartData] = useState(generateChartData());

    // Update time every second
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date());
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    // Simulate price updates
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
            <Fragment>
                <div className="bg-[#152127] p-4 border-slate-700">
                    <div className="bg-[#152127] border-slate-700 flex items-center gap-2">
                        <h1 className='text-[14px] font-bold flex items-center gap-2 '>Gold <span className='text-[8px] text-gray-500'>CFD</span> <FaCaretDown className='text-gray-500' /></h1>
                        <IoIosInformationCircle className='text-gray-500' />
                        <div className='border flex gap-3 justify-between items-center text-[10px] border-gray-600 p-1 px-2'>
                            <div>H1</div>
                            <div>
                                <FaCaretDown className='text-gray-500' />
                            </div>
                        </div>
                    </div>
                    <div className='flex mt-3 items-center'>
                        <button className='text-[8px] bg-red-500 p-1 rounded'>3829.909</button>
                        <div className='border px-2 ml-1 text-[10px] flex justify-center items-center border-gray-600
                         cursor-pointer'>-</div>
                        <input type="text" className='border px-2 text-[10px] flex justify-center items-center border-gray-600
                         cursor-pointer'/>
                        <div className='border px-2 mr-1 text-[10px] flex justify-center items-center border-gray-600
                         cursor-pointer'>+</div>
                        <button className='text-[8px] bg-green-500 p-1 rounded'>3829.909</button>
                        <div className='text-[10px] ml-2 text-gray-300'>SL/TP</div>
                        <div className='ml-2 flex items-center gap-2'>

                            <IoTrendingUp className='text-gray-300 text-[12px]' />
                            <MdCandlestickChart className='text-gray-300 text-[12px]' />
                            <RiZoomOutLine className='text-gray-300 text-[12px]' />
                            <RiZoomInLine className='text-gray-300 text-[12px]' />
                            <CgMathPlus className='text-gray-300 text-[12px]' />
                        </div>
                    </div>
                </div>

                <div className="flex-1 relative bg-[#152127] overflow-hidden">
                    {/* <div className="absolute top-2 left-2 z-10 flex space-x-2">
                        <button
                            onClick={() => setZoom(z => Math.min(z + 0.2, 3))}
                            className="bg-slate-700 hover:bg-slate-600 px-3 py-1 rounded text-sm"
                        >
                            + Zoom In
                        </button>
                        <button
                            onClick={() => setZoom(z => Math.max(z - 0.2, 0.5))}
                            className="bg-slate-700 hover:bg-slate-600 px-3 py-1 rounded text-sm"
                        >
                            - Zoom Out
                        </button>
                        <button
                            onClick={() => { setScrollX(0); setScrollY(0); setZoom(1); }}
                            className="bg-slate-700 hover:bg-slate-600 px-3 py-1 rounded text-sm"
                        >
                            Reset View
                        </button>
                        <div className="bg-slate-700 px-3 py-1 rounded text-sm">
                            Zoom: {(zoom * 100).toFixed(0)}%
                        </div>
                    </div> */}

                    <div className="absolute inset-0">
                        <canvas
                            ref={(canvas) => {
                                if (canvas) {
                                    const ctx = canvas.getContext('2d');
                                    const rect = canvas.getBoundingClientRect();
                                    canvas.width = rect.width;
                                    canvas.height = rect.height;

                                    // Clear canvas with dark background
                                    ctx.fillStyle = '#152127';
                                    ctx.fillRect(0, 0, canvas.width, canvas.height);

                                    const width = canvas.width;
                                    const height = canvas.height;
                                    const padding = 60;
                                    const chartWidth = width - padding * 2;
                                    const chartHeight = height - padding * 2;

                                    // Apply zoom and scroll transformations
                                    ctx.save();
                                    ctx.translate(scrollX, scrollY);
                                    ctx.scale(zoom, zoom);

                                    // Draw subtle grid
                                    ctx.strokeStyle = '#374151';
                                    ctx.lineWidth = 0.5 / zoom;

                                    // Horizontal grid lines
                                    for (let i = 0; i <= 12; i++) {
                                        const y = padding + (i / 12) * chartHeight;
                                        ctx.beginPath();
                                        ctx.moveTo(0, y);
                                        ctx.lineTo(width, y);
                                        ctx.stroke();
                                    }

                                    // Vertical grid lines
                                    const gridCount = Math.floor(chartData.length / 5);
                                    for (let i = 0; i <= gridCount; i++) {
                                        const x = padding + (i / gridCount) * chartWidth;
                                        ctx.beginPath();
                                        ctx.moveTo(x, 0);
                                        ctx.lineTo(x, height);
                                        ctx.stroke();
                                    }

                                    // Calculate price range
                                    const maxPrice = 1.3545;
                                    const minPrice = 1.3315;
                                    const priceRange = maxPrice - minPrice;

                                    // Draw candlesticks
                                    const candleWidth = (chartWidth / chartData.length * 0.6);
                                    const candleSpacing = chartWidth / chartData.length;

                                    chartData.forEach((candle, index) => {
                                        const x = padding + (index * candleSpacing) + (candleSpacing - candleWidth) / 2;

                                        // Calculate Y positions
                                        const highY = padding + ((maxPrice - candle.high) / priceRange) * chartHeight;
                                        const lowY = padding + ((maxPrice - candle.low) / priceRange) * chartHeight;
                                        const openY = padding + ((maxPrice - candle.open) / priceRange) * chartHeight;
                                        const closeY = padding + ((maxPrice - candle.close) / priceRange) * chartHeight;

                                        const isGreen = candle.close >= candle.open;
                                        const color = isGreen ? '#22c55e' : '#ef4444';

                                        // Draw wick
                                        ctx.strokeStyle = color;
                                        ctx.lineWidth = 1 / zoom;
                                        ctx.beginPath();
                                        ctx.moveTo(x + candleWidth / 2, highY);
                                        ctx.lineTo(x + candleWidth / 2, lowY);
                                        ctx.stroke();

                                        // Draw body
                                        const bodyTop = Math.min(openY, closeY);
                                        const bodyHeight = Math.max(Math.abs(closeY - openY), 1 / zoom);

                                        if (isGreen) {
                                            ctx.fillStyle = color;
                                            ctx.fillRect(x, bodyTop, candleWidth, bodyHeight);
                                        } else {
                                            ctx.fillStyle = '#ef4444';
                                            ctx.fillRect(x, bodyTop, candleWidth, bodyHeight);
                                            ctx.strokeStyle = color;
                                            ctx.lineWidth = 1 / zoom;
                                            ctx.strokeRect(x, bodyTop, candleWidth, bodyHeight);
                                        }
                                    });

                                    ctx.restore();

                                    // Draw UI elements (price scale and time labels) without zoom
                                    ctx.fillStyle = '#9ca3af';
                                    ctx.font = '11px Arial';
                                    ctx.textAlign = 'left';

                                    // Price scale
                                    const priceLabels = ['1.35198', '1.34996', '1.34794', '1.34592', '1.34390', '1.34189', '1.34072', '1.33987', '1.33785', '1.33583', '1.33381'];
                                    priceLabels.forEach((price, i) => {
                                        const y = padding + (i / (priceLabels.length - 1)) * chartHeight + scrollY;
                                        if (y > 20 && y < height - 20) {
                                            ctx.fillText(price, width - 50, y + 4);
                                        }
                                    });

                                    // Time labels
                                    ctx.textAlign = 'center';
                                    ctx.font = '10px Arial';
                                    const timeLabels = ['19.09.2025 14:00', '22.09 14:00', '23.09 13:00', '24.09 12:00', '25.09 11:00', '26.09 10:00', '27.09 09:00'];
                                    timeLabels.forEach((label, i) => {
                                        const x = padding + (i / (timeLabels.length - 1)) * chartWidth + scrollX;
                                        if (x > 50 && x < width - 50) {
                                            ctx.fillText(label, x, height - 15);
                                        }
                                    });
                                }
                            }}
                            onMouseDown={(e) => {
                                setIsDragging(true);
                                setDragStart({ x: e.clientX - scrollX, y: e.clientY - scrollY });
                            }}
                            onMouseMove={(e) => {
                                if (isDragging) {
                                    setScrollX(e.clientX - dragStart.x);
                                    setScrollY(e.clientY - dragStart.y);
                                }
                            }}
                            onMouseUp={() => setIsDragging(false)}
                            onMouseLeave={() => setIsDragging(false)}
                            onWheel={(e) => {
                                e.preventDefault();
                                if (e.ctrlKey || e.metaKey) {
                                    // Zoom with Ctrl/Cmd + wheel
                                    const delta = -e.deltaY * 0.001;
                                    setZoom(z => Math.max(0.5, Math.min(3, z + delta)));
                                } else {
                                    // Scroll with wheel
                                    setScrollX(sx => sx - e.deltaX);
                                    setScrollY(sy => sy - e.deltaY);
                                }
                            }}
                            className="w-full h-full cursor-move"
                        />
                    </div>
                </div>
                <div className="flex gap-1 border-slate-700 relative">
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="px-2 flex justify-center items-center bg-[#2C3940] py-2 text-slate-400 hover:text-white rounded"
                    >
                        <Plus className="w-4 h-4" />
                    </button>
                    {openCharts.map((chart, index) => (
                        <div
                            key={index}
                            className="flex w-full items-center justify-between bg-[#2C3940] px-4 py-2 border-b border-slate-600 rounded"
                        >
                            <span className="text-[12px] mr-2">{chart}</span>
                            <button
                                onClick={() => removeChart(chart)}
                                className="text-slate-400 hover:text-white"
                            >
                                <X className="w-3 h-3" />
                            </button>
                        </div>
                    ))}

                    {isModalOpen && (
                        <div className="absolute bottom-0 left-5 bg-black/50 z-50">
                            <div className="bg-[#1E2930] w-[300px] overflow-hidden">

                                {/* Instruments List */}
                                <div className="max-h-[200px] overflow-y-auto">
                                    {filteredInstruments.map((item, idx) => (
                                        <div
                                            key={idx}
                                            className="flex justify-between items-center px-4 py-3 hover:bg-[#2C3940] group cursor-pointer"
                                        >
                                            <div className='flex justify-between'>
                                                <p className="text-white text-[12px] flex items-center gap-2">{item.symbol} <span className='text-[8px]'>CFD</span> <HiInformationCircle className='text-gray-500' /></p>
                                            </div>
                                            <div className='flex items-center gap-2'>
                                                <p className="text-slate-400 text-[12px]">{item.type}</p>
                                                <button
                                                    onClick={() => addChart(item.symbol)}
                                                    className="hidden group-hover:block bg-white text-black text-xs px-3 py-1 rounded"
                                                >
                                                    ADD
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                    {filteredInstruments.length === 0 && (
                                        <p className="text-slate-400 text-sm text-center py-4">
                                            No results found
                                        </p>
                                    )}
                                </div>

                                {/* Search Bar */}
                                <div className="border-t border-slate-700">
                                    <input
                                        type="text"
                                        placeholder="e.g. EURUSD or EURUSD h1"
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                        className="w-full px-3 py-2 rounded  text-[10px] text-white text-sm placeholder-slate-400 focus:outline-none"
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                </div>
            </Fragment>

        </div>
    );
};

export default TradingPlatform;