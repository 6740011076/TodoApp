"use client";
import { useState } from "react";

type TipFormProps = {
  bill: string;
  setBill: (value: string) => void;
  tipPercent: number;
  setTipPercent: (value: number) => void;
  tipOptions: number[];
  calculateTip: () => void;
};

const TipForm = ({
  bill,
  setBill,
  tipPercent,
  setTipPercent,
  tipOptions,
  calculateTip,
}: TipFormProps) => {
  return (
    <div className="flex-1 space-y-5">
      <h1 className="text-2xl font-bold text-center">Tip Calculator</h1>

      <div>
        <label className="block font-semibold mb-1"> Bill Amount</label>
        <input
          type="number"
          min="0"
          value={bill}
          onChange={(e) => setBill(e.target.value)}
          className="w-full border p-2 rounded-lg"
          placeholder="Enter amount"
        />
      </div>

      <div>
        <label className="block font-semibold mb-2">Tip Percentage</label>

        <div className="grid grid-cols-3 gap-3">
          {tipOptions.map((percent) => (
            <button
              key={percent}
              onClick={() => setTipPercent(percent)}
              className={`p-3 rounded-lg border font-semibold transition ${
                tipPercent === percent
                  ? "bg-purple-500 text-white"
                  : "bg-gray-200 hover:bg-gray-300"
              }`}
            >
              {percent}%
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={calculateTip}
        className="w-full bg-blue-500 text-white p-3 rounded-xl hover:bg-blue-600 transition font-semibold">Calculate</button>
    </div>
  );
};
type ResultProps = {
  tipTotal: number;
  billTotal: number;
  resetAll: () => void;
};

const ResultPanel = ({
  tipTotal,
  billTotal,
  resetAll,
}: ResultProps) => {
  return (
    <div className="flex-1 bg-purple-500 text-white rounded-2xl p-6 flex flex-col justify-between">
      <div className="space-y-8">
        <div>
          <p className="text-lg">Tip Total</p>
          <h2 className="text-3xl font-bold">
            ${tipTotal.toFixed(2)}
          </h2>
        </div>

        <div>
          <p className="text-lg">Bill Total</p>
          <h2 className="text-3xl font-bold">
            ${billTotal.toFixed(2)}
          </h2>
        </div>
      </div>

      <button
        onClick={resetAll}
        className="bg-white text-purple-600 p-3 rounded-xl font-bold hover:bg-gray-200 transition"
      >
        Reset
      </button>
    </div>
  );
};

const Home = () => {
  const [bill, setBill] = useState<string>("");
  const [tipPercent, setTipPercent] = useState<number>(0);

  const [tipTotal, setTipTotal] = useState<number>(0);
  const [billTotal, setBillTotal] = useState<number>(0);

  const tipOptions = [5, 10, 15, 20, 25, 30];

  const calculateTip = () => {
    const billNumber = Number(bill);

    if (!billNumber || billNumber < 0) {
      setTipTotal(0);
      setBillTotal(0);
      return;
    }

    if (tipPercent === 0) {
      setTipTotal(0);
      setBillTotal(billNumber);
      return;
    }

    const tip = (billNumber * tipPercent) / 100;
    const total = billNumber + tip;

    setTipTotal(tip);
    setBillTotal(total);
  };

  const resetAll = () => {
    setBill("");
    setTipPercent(0);
    setTipTotal(0);
    setBillTotal(0);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-200 to-purple-300">
      <div className="bg-white rounded-2xl shadow-2xl w-[800px] p-8 flex gap-8">

        <TipForm
          bill={bill}
          setBill={setBill}
          tipPercent={tipPercent}
          setTipPercent={setTipPercent}
          tipOptions={tipOptions}
          calculateTip={calculateTip}
        />

        <ResultPanel
          tipTotal={tipTotal}
          billTotal={billTotal}
          resetAll={resetAll}
        />

      </div>
    </div>
  );
};

export default Home;
