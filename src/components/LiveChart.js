import React, { useEffect, useRef } from "react";

function LiveChart() {
  const chartContainer = useRef();

  useEffect(() => {
    const container = chartContainer.current;
    if (!container) return;

    const injectScript = () => {
      const script = document.createElement("script");
      script.src =
        "https://s3.tradingview.com/external-embedding/embed-widget-symbol-overview.js";
      script.type = "text/javascript";
      script.async = true;
      script.innerHTML = JSON.stringify({
        symbols: [
          ["USD/INR", "FX_IDC:USDINR"],
          ["EUR/USD", "FX:EURUSD"],
          ["BTC/USD", "COINBASE:BTCUSD"],
        ],
        chartOnly: false,
        width: "100%",
        height: "400",
        locale: "en",
        colorTheme: "light",
        autosize: true,
        showVolume: true,
        scalePosition: "right",
        scaleMode: "Normal",
        fontFamily: "Arial",
        fontSize: "12",
        noTimeScale: false,
        valuesTracking: "1",
        changeMode: "price-and-percent",
        chartType: "candlesticks",
        container_id: "tradingview_chart",
      });

      container.innerHTML = ""; // clear if re-render
      container.appendChild(script);
    };

    const timeout = setTimeout(injectScript, 0);

    // Cleanup on unmount
    return () => {
      clearTimeout(timeout);
      if (container) {
        container.innerHTML = "";
      }
    };
  }, []);

  return (
    <div className="live-chart" ref={chartContainer} id="tradingview_chart">
      {/* Chart will load here */}
    </div>
  );
}

export default LiveChart;
