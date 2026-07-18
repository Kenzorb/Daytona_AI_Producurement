"use client";
import { useState } from "react";
import { parseRequest } from "../lib/ai/parseRequest";
import { ProcurementRequestSchema } from "../lib/procurement/schemas";
import { mockOffers } from "../lib/procurement/mockData";
import { validateOffer } from "../lib/procurement/validate";
import { rankOffers } from "../lib/procurement/rank";

export default function Home() {
  const [input, setInput] = useState("");
  const [parsed, setParsed] = useState(null);
  const [validation, setValidation] = useState(null);
  const [results, setResults] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    setResults(null);
    setParsed(null);
    setValidation(null);
    try {
      // Mock parse
      let req = await parseRequest(input);
      // For MVP, fill with example values if empty
      if (!req.product) {
        req = {
          product: "ergonomic office chair",
          quantity: 50,
          currency: "SGD",
          maximumUnitPrice: 300,
          maximumTotalBudget: 15000,
          deliveryLocation: "Singapore",
          deliveryDeadline: null,
          requiredCriteria: [
            { name: "adjustable lumbar support", importance: "required" },
            { name: "warranty months", value: 24, importance: "required" },
          ],
          preferredCriteria: [],
          excludedCriteria: [],
        };
      }
      setParsed(req);
      // Validate
      const zodResult = ProcurementRequestSchema.safeParse(req);
      setValidation(zodResult);
      if (!zodResult.success) {
        setLoading(false);
        return;
      }
      // Use mock offers
      const offers = mockOffers;
      // Validate and rank
      const validated = offers.map((offer) => ({
        offer,
        validation: validateOffer(offer, req),
      }));
      const eligible = validated.filter((v) => v.validation.eligible).map((v) => v.offer);
      const ranked = rankOffers(eligible, req);
      setResults({ validated, ranked });
    } catch (err) {
      setError(err.message || "Unknown error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black min-h-screen">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-start py-16 px-4 bg-white dark:bg-black sm:items-start">
        <h1 className="text-3xl font-bold mb-6 text-black dark:text-zinc-50">AI Procurement Agent MVP</h1>
        <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4 mb-8">
          <label className="font-medium text-lg text-black dark:text-zinc-50">
            Enter your procurement request:
            <textarea
              className="w-full mt-2 p-2 border rounded min-h-[80px] text-black"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="e.g. Find 50 ergonomic office chairs under S$300 each, deliverable to Singapore, with adjustable lumbar support and at least a two-year warranty."
              required
            />
          </label>
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-2 rounded font-semibold hover:bg-blue-700 disabled:opacity-50"
            disabled={loading}
          >
            {loading ? "Processing..." : "Submit"}
          </button>
        </form>
        {error && <div className="text-red-600 mb-4">{error}</div>}
        {parsed && (
          <div className="w-full mb-6">
            <h2 className="font-semibold text-xl mb-2">Parsed Requirements</h2>
            <pre className="bg-zinc-100 dark:bg-zinc-900 p-3 rounded text-sm overflow-x-auto">
              {JSON.stringify(parsed, null, 2)}
            </pre>
          </div>
        )}
        {validation && !validation.success && (
          <div className="w-full mb-6">
            <h2 className="font-semibold text-xl mb-2 text-red-600">Validation Errors</h2>
            <pre className="bg-red-50 dark:bg-red-900 p-3 rounded text-sm overflow-x-auto">
              {JSON.stringify(validation.error.issues, null, 2)}
            </pre>
          </div>
        )}
        {results && (
          <div className="w-full">
            <h2 className="font-semibold text-xl mb-2">Offer Comparison</h2>
            <table className="w-full border text-sm mb-4">
              <thead>
                <tr className="bg-zinc-200 dark:bg-zinc-800">
                  <th className="p-2">Supplier</th>
                  <th className="p-2">Product</th>
                  <th className="p-2">Unit Price</th>
                  <th className="p-2">Warranty (mo)</th>
                  <th className="p-2">Delivery (days)</th>
                  <th className="p-2">Eligible</th>
                  <th className="p-2">Failures</th>
                  <th className="p-2">Score</th>
                </tr>
              </thead>
              <tbody>
                {results.validated.map((v, i) => (
                  <tr key={i} className="border-t">
                    <td className="p-2">{v.offer.supplierName}</td>
                    <td className="p-2">{v.offer.productName}</td>
                    <td className="p-2">{v.offer.listedUnitPrice}</td>
                    <td className="p-2">{v.offer.warrantyMonths}</td>
                    <td className="p-2">{v.offer.estimatedDeliveryDays ?? "-"}</td>
                    <td className="p-2">{v.validation.eligible ? "✅" : "❌"}</td>
                    <td className="p-2 text-xs">{v.validation.failures.join(", ")}</td>
                    <td className="p-2">
                      {results.ranked.find((r) => r.offer.productName === v.offer.productName)?.score ?? "-"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <h3 className="font-semibold mb-1">Score Breakdown (Eligible Offers)</h3>
            <ul className="mb-4">
              {results.ranked.map((r, i) => (
                <li key={i} className="mb-1">
                  <span className="font-mono">{r.offer.productName}</span>: <span className="font-bold">{r.score}</span>
                  {r.breakdown && (
                    <span className="ml-2 text-xs text-zinc-600">{JSON.stringify(r.breakdown)}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
      </main>
    </div>
  );
}

