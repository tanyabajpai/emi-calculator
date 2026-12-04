
import { useState } from "react";
import "./App.css";

const formatCurrency = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

function calculateEMI(principal, annualRate, tenureMonths) {
  if (annualRate === 0) {
    return principal / tenureMonths;
  }

  const monthlyRate = annualRate / 12 / 100;
  const factor = Math.pow(1 + monthlyRate, tenureMonths);

  return (principal * monthlyRate * factor) / (factor - 1);
}

function App() {
  const [amount, setAmount] = useState("500000");
  const [rate, setRate] = useState("10.5");
  const [tenure, setTenure] = useState("60");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleCalculate = (event) => {
    event.preventDefault();

    const principal = Number(amount);
    const annualRate = Number(rate);
    const months = Number(tenure);

    if (!amount || !rate || !tenure) {
      setError("Please fill in all fields.");
      setResult(null);
      return;
    }

    if (
      !Number.isFinite(principal) ||
      !Number.isFinite(annualRate) ||
      !Number.isFinite(months) ||
      principal <= 0 ||
      annualRate < 0 ||
      months <= 0 ||
      !Number.isInteger(months)
    ) {
      setError("Enter a valid loan amount, interest rate and tenure.");
      setResult(null);
      return;
    }

    if (principal > 1000000000 || annualRate > 100 || months > 600) {
      setError("Please enter values within the supported limits.");
      setResult(null);
      return;
    }

    const emi = calculateEMI(principal, annualRate, months);
    const totalPayment = emi * months;
    const totalInterest = totalPayment - principal;

    setError("");
    setResult({
      emi,
      totalPayment,
      totalInterest,
      principal,
    });
  };

  const handleReset = () => {
    setAmount("");
    setRate("");
    setTenure("");
    setResult(null);
    setError("");
  };

  const principalPercentage = result
    ? (result.principal / result.totalPayment) * 100
    : 0;

  return (
    <main className="page">
      <nav className="navbar">
        <a className="brand" href="/">
          <span className="brand-icon">₹</span>
          Credit<span>Calc</span>
        </a>
        <span className="nav-label">EMI PLANNER</span>
      </nav>

      <section className="hero">
        <p className="eyebrow">SMARTER BORROWING STARTS HERE</p>
        <h1>Plan your loan.<br /><span>Know your EMI.</span></h1>
        <p className="subtitle">
          Calculate your monthly payments and understand
          the total cost of your loan before you borrow.
        </p>
      </section>

      <section className="calculator">
        <form className="input-panel" onSubmit={handleCalculate}>
          <div className="panel-heading">
            <div>
              <p className="eyebrow">LOAN DETAILS</p>
              <h2>Calculate your EMI</h2>
            </div>
            <span className="calculator-icon">⌗</span>
          </div>

          <label htmlFor="amount">Loan amount</label>
          <div className="input-wrapper">
            <span>₹</span>
            <input
              id="amount"
              type="number"
              min="1"
              max="1000000000"
              placeholder="Enter loan amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>

          <label htmlFor="rate">Annual interest rate</label>
          <div className="input-wrapper">
            <input
              id="rate"
              type="number"
              min="0"
              max="100"
              step="0.01"
              placeholder="e.g. 10.5"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
            />
            <span>%</span>
          </div>

          <label htmlFor="tenure">Loan tenure</label>
          <div className="input-wrapper">
            <input
              id="tenure"
              type="number"
              min="1"
              max="600"
              step="1"
              placeholder="Enter tenure in months"
              value={tenure}
              onChange={(e) => setTenure(e.target.value)}
            />
            <span>Months</span>
          </div>

          <p className="helper">
            Enter the loan duration in months. For example,
            5 years = 60 months.
          </p>

          {error && <p className="error" role="alert">{error}</p>}

          <button className="calculate-button" type="submit">
            Calculate EMI <span>→</span>
          </button>

          <button className="reset-button" type="button" onClick={handleReset}>
            Reset calculator
          </button>
        </form>

        <section className="result-panel" aria-live="polite">
          <div className="result-heading">
            <p className="eyebrow">YOUR REPAYMENT SUMMARY</p>
            <span className="result-icon">↗</span>
          </div>

          {result ? (
            <>
              <div className="emi-card">
                <p>YOUR MONTHLY EMI</p>
                <h2>{formatCurrency(result.emi)}</h2>
                <span>For {tenure} monthly payments</span>
              </div>

              <div className="summary-list">
                <div className="summary-row">
                  <span>Principal amount</span>
                  <strong>{formatCurrency(result.principal)}</strong>
                </div>
                <div className="summary-row">
                  <span>Total interest</span>
                  <strong>{formatCurrency(result.totalInterest)}</strong>
                </div>
                <div className="summary-row total-row">
                  <span>Total repayment</span>
                  <strong>{formatCurrency(result.totalPayment)}</strong>
                </div>
              </div>

              <div className="breakdown">
                <div className="breakdown-heading">
                  <strong>Payment breakdown</strong>
                  <span>100%</span>
                </div>
                <div className="breakdown-bar">
                  <div
                    className="principal-bar"
                    style={{ width: `${principalPercentage}%` }}
                  />
                  <div
                    className="interest-bar"
                    style={{ width: `${100 - principalPercentage}%` }}
                  />
                </div>
                <div className="legend">
                  <span><i className="dot principal-dot" /> Principal</span>
                  <span><i className="dot interest-dot" /> Interest</span>
                </div>
              </div>
            </>
          ) : (
            <div className="empty-state">
              <div className="empty-icon">₹</div>
              <h3>Your results will appear here</h3>
              <p>
                Enter your loan details and calculate your EMI
                to see your monthly payment and repayment breakdown.
              </p>
            </div>
          )}

          <p className="disclaimer">
            This calculator provides an estimate. Actual EMI may vary
            depending on lender terms, fees and applicable charges.
          </p>
        </section>
      </section>

      <footer>
        <span>CreditCalc · EMI Calculator</span>
        <span>Plan responsibly. Borrow wisely.</span>
      </footer>
    </main>
  );
}

export default App;
