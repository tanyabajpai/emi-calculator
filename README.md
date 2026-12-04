# EMI Calculator

A responsive EMI (Equated Monthly Instalment) Calculator built using React.js and Vite. It helps users estimate monthly loan payments, total interest payable, and total repayment amount based on their loan details.

## Live Demo

[Open EMI Calculator](https://emi-calculator-c3e2szivc-tanya-bajpai-s-projects.vercel.app/)

## GitHub Repository

https://github.com/tanyabajpai/emi-calculator

## Features

- Calculate monthly EMI using loan amount, annual interest rate, and loan tenure.
- Display total interest payable.
- Display total repayment amount.
- Visual breakdown of principal and interest.
- Input validation for invalid or out-of-range values.
- Handles zero-interest loans.
- Reset functionality to clear inputs and results.
- Responsive interface for desktop and mobile devices.
- Currency formatting in Indian Rupees (INR).

## Tech Stack

- React.js
- JavaScript
- Vite
- CSS

## EMI Calculation Formula

The calculator uses the standard EMI formula:

\[
EMI = \frac{P \times r \times (1+r)^n}{(1+r)^n-1}
\]

Where:

- P = Principal loan amount
- r = Monthly interest rate (Annual interest rate / 12 / 100)
- n = Loan tenure in months

For a zero-interest loan:

\[
EMI = \frac{P}{n}
\]

Total Interest = (EMI × Number of Months) − Principal Amount

Total Repayment = EMI × Number of Months

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/tanyabajpai/emi-calculator.git
cd emi-calculator
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

### Production Build

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## Project Structure

```text
emi-calculator/
├── public/
├── src/
│   ├── assets/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Input Validation

- Loan amount must be greater than zero.
- Annual interest rate cannot be negative.
- Loan tenure must be a positive whole number of months.
- Inputs must remain within supported limits.
- All fields must be completed before calculation.

## Disclaimer

The calculator provides estimated EMI and repayment values. Actual loan repayment amounts may vary depending on lender terms, processing fees, and other applicable charges.

---

Developed by Tanya Bajpai

[GitHub Profile](https://github.com/tanyabajpai)