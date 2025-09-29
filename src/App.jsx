import React, { useState} from 'react';
import Sidebar from './components/sidebar';
import Home from './components/sidebarTabs/home';
import MyTrades from './components/sidebarTabs/my-trades';
import Investment from './components/sidebarTabs/investment';

const TradingPlatform = () => {
  const [sidebarTab, setSidebarTab] = useState('my-trades')

  return (
    <div className="bg-black text-white min-h-screen flex">
      <Sidebar sidebarTab={sidebarTab} setSidebarTab={setSidebarTab} />

      {sidebarTab === "home" && <Home />}
      {sidebarTab === "my-trades" && <MyTrades />}
      {sidebarTab === "investment" && <Investment />}
    </div>
  );
};

export default TradingPlatform;