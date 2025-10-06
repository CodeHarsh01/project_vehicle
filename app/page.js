"use client"
import { useState } from "react";
import vehicles from "./vehicles.json";

export default function VehicleEstimator() {
  const [data, setData] = useState({
    type: "",
    brand: "",
    model: "",
    year: "",
    variant: "",
    condition: "",
    mileage: "",
    accident: "",
    service: "",
    ownership: "",
  });

  const [result, setResult] = useState(null);

  const handleChange = (key, value) => {
    setData({ ...data, [key]: value });
  };

  const handleCalculate = () => {
    const vehicle = vehicles.find(
      (v) =>
        v.type === data.type &&
        v.brand === data.brand &&
        v.model === data.model &&
        v.year === Number(data.year) &&
        v.variant === data.variant
    );

    if (!vehicle) {
      setResult("Not found");
      return;
    }

    let basePrice = vehicle.price;
    let totalAdjustment = 0;

    // Pricing logic
    if (data.condition === "Excellent") totalAdjustment += 0.05;
    else if (data.condition === "Average") totalAdjustment -= 0.1;
    else if (data.condition === "Poor") totalAdjustment -= 0.2;

    const mileage = Number(data.mileage);
    if (mileage < 25000) totalAdjustment += 0.05;
    else if (mileage > 50000 && mileage <= 80000) totalAdjustment -= 0.1;
    else if (mileage > 80000) totalAdjustment -= 0.2;

    if (data.accident === "Minor") totalAdjustment -= 0.05;
    else if (data.accident === "Major") totalAdjustment -= 0.15;

    if (data.service === "Full") totalAdjustment += 0.05;
    else if (data.service === "None") totalAdjustment -= 0.1;

    if (data.ownership === "2nd Owner") totalAdjustment -= 0.05;
    else if (data.ownership === "3rd Owner or more") totalAdjustment -= 0.1;

    const finalPrice = Math.round(basePrice * (1 + totalAdjustment));
    setResult(`₹ ${finalPrice.toLocaleString("en-IN")}`);
  };

  const brands = [...new Set(vehicles.filter(v => v.type === data.type).map(v => v.brand))];
  const models = [...new Set(vehicles.filter(v => v.brand === data.brand).map(v => v.model))];
  const years = [...new Set(vehicles.filter(v => v.model === data.model).map(v => v.year))];
  const variants = [...new Set(vehicles.filter(v => v.year === Number(data.year)).map(v => v.variant))];

  return (
    <div className="p-6 max-w-md mx-auto bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl shadow-xl text-white">
      <h2 className="text-2xl font-semibold mb-4 text-center text-orange-400">Vehicle Price Estimator</h2>

      <select onChange={(e) => handleChange("type", e.target.value)} className="w-full bg-gray-700 border border-gray-600 p-2 mb-2 rounded focus:outline-none">
        <option value="">Select Type</option>
        <option>Car</option>
        <option>Bike</option>
      </select>

      {data.type && (
        <select onChange={(e) => handleChange("brand", e.target.value)} className="w-full bg-gray-700 border border-gray-600 p-2 mb-2 rounded focus:outline-none">
          <option value="">Select Brand</option>
          {brands.map((b) => <option key={b}>{b}</option>)}
        </select>
      )}

      {data.brand && (
        <select onChange={(e) => handleChange("model", e.target.value)} className="w-full bg-gray-700 border border-gray-600 p-2 mb-2 rounded focus:outline-none">
          <option value="">Select Model</option>
          {models.map((m) => <option key={m}>{m}</option>)}
        </select>
      )}

      {data.model && (
        <select onChange={(e) => handleChange("year", e.target.value)} className="w-full bg-gray-700 border border-gray-600 p-2 mb-2 rounded focus:outline-none">
          <option value="">Select Year</option>
          {years.map((y) => <option key={y}>{y}</option>)}
        </select>
      )}

      {data.year && (
        <select onChange={(e) => handleChange("variant", e.target.value)} className="w-full bg-gray-700 border border-gray-600 p-2 mb-2 rounded focus:outline-none">
          <option value="">Select Variant</option>
          {variants.map((v) => <option key={v}>{v}</option>)}
        </select>
      )}

      <select onChange={(e) => handleChange("condition", e.target.value)} className="w-full bg-gray-700 border border-gray-600 p-2 mb-2 rounded focus:outline-none">
        <option value="">Select Condition</option>
        <option>Excellent</option>
        <option>Good</option>
        <option>Average</option>
        <option>Poor</option>
      </select>

      <input
        type="number"
        placeholder="Enter Mileage (km)"
        className="w-full bg-gray-700 border border-gray-600 p-2 mb-2 rounded focus:outline-none"
        onChange={(e) => handleChange("mileage", e.target.value)}
      />

      <select onChange={(e) => handleChange("accident", e.target.value)} className="w-full bg-gray-700 border border-gray-600 p-2 mb-2 rounded focus:outline-none">
        <option value="">Accident History</option>
        <option>No</option>
        <option>Minor</option>
        <option>Major</option>
      </select>

      <select onChange={(e) => handleChange("service", e.target.value)} className="w-full bg-gray-700 border border-gray-600 p-2 mb-2 rounded focus:outline-none">
        <option value="">Service Record</option>
        <option>Full</option>
        <option>Partial</option>
        <option>None</option>
      </select>

      <select onChange={(e) => handleChange("ownership", e.target.value)} className="w-full bg-gray-700 border border-gray-600 p-2 mb-4 rounded focus:outline-none">
        <option value="">Ownership</option>
        <option>1st Owner</option>
        <option>2nd Owner</option>
        <option>3rd Owner or more</option>
      </select>

      <button
        onClick={handleCalculate}
        className="bg-orange-500 hover:bg-orange-600 text-white w-full py-2 rounded-lg transition-all duration-300 font-semibold"
      >
        Get Estimated Price
      </button>

      {result && (
        <div className="mt-5 text-center text-lg font-bold text-orange-400">
          {result === "Not found" ? "Vehicle not found in database" : `Estimated Price: ${result}`}
        </div>
      )}
    </div>
  );
}
