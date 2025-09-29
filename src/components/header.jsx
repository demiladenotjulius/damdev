import { ArrowDown, Bell, Calendar, DollarSign, Wifi } from 'lucide-react'
import React from 'react'

export default function Header({ activeTab, setActiveTab}) {
    return (
        <header className=" border-slate-700">
            <div className="flex items-center justify-between">
                <div className="flex bg-[#2C3940]">
                    <button className={`px-4 py-2 cursor-pointer ${activeTab === "chart" ? "bg-[#152127]" : ""} flex gap-2 text-[12px] font-bold`} onClick={() => setActiveTab('chart')}>
                        <h2 className="text-[12px] font-semibold text-slate-200">Chart</h2>
                        {activeTab === "chart" && (
                            <div className="flex space-x-2 items-center">
                                <Calendar className='text-slate-400' size={12} />
                                <button className=" text-xs hover:bg-slate-700 text-slate-400">✕</button>
                            </div>
                        )}
                    </button>

                    <button className={`px-4 py-2  ${activeTab === "news" ? "bg-[#152127]" : ""} flex gap-2 text-[12px] font-bold cursor-pointer`} onClick={() => setActiveTab('news')}>
                        <h2 className="text-[12px] font-semibold text-slate-200">News</h2>
                        {activeTab === "news" && (
                            <div className="flex space-x-2 items-center">
                                <Calendar className='text-slate-400' size={12} />
                                <button className=" text-xs hover:bg-slate-700 text-slate-400">✕</button>
                            </div>
                        )}
                    </button>
                    <button className={`px-4 py-2  ${activeTab === "calendar" ? "bg-[#152127]" : ""} flex gap-2 text-[12px] font-bold cursor-pointer`} onClick={() => setActiveTab('calendar')}>
                        <h2 className="text-[12px] font-semibold text-slate-200">Calendar</h2>
                        {activeTab === "calendar" && (
                            <div className="flex space-x-2 items-center">
                                <Calendar className='text-slate-400' size={12} />
                                <button className=" text-xs hover:bg-slate-700 text-slate-400">✕</button>
                            </div>
                        )}
                    </button>
                    <button className={`px-4 py-2  ${activeTab === "market" ? "bg-[#152127]" : ""} flex gap-2 text-[12px] font-bold cursor-pointer`} onClick={() => setActiveTab('market')}>
                        <h2 className="text-[12px] font-semibold text-slate-200">Market analysis</h2>
                        {activeTab === "market" && (
                            <div className="flex space-x-2 items-center">
                                <Calendar className='text-slate-400' size={12} />
                                <button className=" text-xs hover:bg-slate-700 text-slate-400">✕</button>
                            </div>
                        )}
                    </button>
                    <button className={`px-4 py-2  ${activeTab === "education" ? "bg-[#152127]" : ""} flex gap-2 text-[12px] font-bold cursor-pointer`} onClick={() => setActiveTab('education')}>
                        <h2 className="text-[12px] font-semibold text-slate-200">Education</h2>
                        {activeTab === "education" && (
                            <div className="flex space-x-2 items-center">
                                <Calendar className='text-slate-400' size={12} />
                                <button className=" text-xs hover:bg-slate-700 text-slate-400">✕</button>
                            </div>
                        )}
                    </button>
                     <button className={`px-4 py-2  ${activeTab === "account" ? "bg-[#152127]" : ""} flex gap-2 text-[12px] font-bold cursor-pointer`} onClick={() => setActiveTab('account')}>
                        <h2 className="text-[12px] font-semibold text-slate-200">Account history</h2>
                        {activeTab === "account" && (
                            <div className="flex space-x-2 items-center">
                                <Calendar className='text-slate-400' size={12} />
                                <button className=" text-xs hover:bg-slate-700 text-slate-400">✕</button>
                            </div>
                        )}
                    </button>
                </div>
                <div className="flex items-center space-x-4 text-[12px] pr-4">
                    <div className="flex space-x-2 items-center">
                        <span><DollarSign size={15} className='text-gray-400' /></span>
                        <span>
                            <Bell size={15} className='text-gray-400' />
                        </span>
                        <span><Wifi size={15} className='text-gray-400' /></span>
                        <span className='bg-[#152127] p-2 flex items-center gap-2'><span className='font-bold'>REAL</span> 52979114 <ArrowDown size={13} /></span>
                        <span className='text-[15px] text-gray-400'>≡</span>
                    </div>
                </div>
            </div>
        </header>
    )
}
