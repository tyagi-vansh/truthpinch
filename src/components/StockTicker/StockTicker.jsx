import "./StockTicker.css";

const stocks = [
  { name: "SENSEX", value: "82,415", change: "+0.42%" },
  { name: "NIFTY", value: "25,012", change: "+0.38%" },
  { name: "BANKNIFTY", value: "52,341", change: "-0.12%" },
  { name: "USD/INR", value: "83.42", change: "+0.05%" },
  { name: "GOLD", value: "71,250", change: "+0.21%" },
  { name: "SILVER", value: "86,400", change: "-0.08%" },
];

function StockTicker() {
  return (
    <div className="stock-ticker">
      <div className="ticker-track">
        {[...stocks, ...stocks].map((s, i) => (
          <span key={i} className="ticker-item">
            <span className="ticker-name">{s.name}</span>
            <span className="ticker-value">{s.value}</span>
            <span className={`ticker-change ${s.change.startsWith("+") ? "up" : "down"}`}>
              {s.change}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default StockTicker;
