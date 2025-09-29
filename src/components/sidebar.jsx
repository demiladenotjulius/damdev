import { BarChart3, Fingerprint, HelpCircle, Home, LogOut, Settings, Target } from 'lucide-react'
import React from 'react'

export default function Sidebar({sidebarTab, setSidebarTab}) {
    return (
        <div className="w-56 bg-[#152127] border-r border-slate-700">
            {/* Logo */}
            <div className="p-4 pb-0 border-slate-700">
                <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-red-600 rounded flex items-center justify-center text-white font-bold">
                        xtb
                    </div>
                </div>
            </div>

            {/* Verification Status */}
            <div className="p-4 border-slate-700">
                <div className="bg-green-400 cursor-pointer text-black font-bold px-3 py-2 rounded text-[12px] flex items-center justify-center">
                    <span className="mr-2">
                        <Fingerprint size={15} />
                    </span>
                    Verify identity
                </div>
                <div className="mt-2 text-sm text-slate-300">
                    <div className="flex items-center gap-2">
                        <img src="https://static.vecteezy.com/system/resources/previews/011/571/446/non_2x/circle-flag-of-usa-free-png.png" className='w-6 h-6 mt-3 ' alt="" />
                        <div>
                            <span className='text-[10px] text-gray-500'>#52979114</span>
                            <div className="text-white text-[11px] font-bold">0.00 USD</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Navigation */}
            <nav className="p-2 pt-0 text-[12px] grid gap-2">
                <a onClick={() => setSidebarTab('home')} className={`flex cursor-pointer items-center space-x-3 ${sidebarTab ==="home" && "bg-green-100/20"} text-slate-300 hover:bg-green-100/10 p-2 rounded`}>
                    <Home className="w-4 h-4" />
                    <span>Home</span>
                </a>
                <a onClick={() => setSidebarTab('my-trades')} className={`flex cursor-pointer ${sidebarTab === "my-trades" && "bg-green-100/20"} items-center space-x-3 text-slate-300 hover:bg-green-100/10 p-2 rounded`}>
                    <BarChart3 className="w-4 h-4" />
                    <span>My Trades</span>
                </a>
                <a onClick={() => setSidebarTab('investment')} className={`flex cursor-pointer ${sidebarTab === "investment" && "bg-green-100/20"} items-center space-x-3 text-slate-300 hover:bg-green-100/10 p-2 rounded`}>
                    <Target className="w-4 h-4" />
                    <span>Investment Plans</span>
                </a>
            </nav>

            <div className="p-2 bottom-4 left-4 space-y-2 w-40 text-[12px]">
                <a href="#" className="flex items-center space-x-3 text-slate-300 hover:text-white p-2 rounded">
                    <HelpCircle className="w-4 h-4" />
                    <span>Support & Help</span>
                </a>
                <a href="#" className="flex items-center space-x-3 text-slate-300 hover:text-white p-2 rounded">
                    <Settings className="w-4 h-4" />
                    <span>Settings</span>
                </a>
                <a href="#" className="flex items-center space-x-3 text-slate-300 hover:text-white p-2 rounded">
                    <LogOut className="w-4 h-4" />
                    <span>Log out</span>
                </a>

                <div className="absolute bottom-16 left-4 text-xs text-slate-500">
                    &lt; Unlock sidebar
                </div>
            </div>


        </div>
    )
}
