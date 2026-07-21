"use client";

type Props = {
  reportId: string;
};

export default function UnlockReportButton({ reportId }: Props) {
  return (
    <button
      onClick={() => {
        window.location.href =
          `https://scope3mini.lemonsqueezy.com/checkout/buy/b13dd9ea-aea1-48c3-bd78-10ad8c803c83?checkout[custom][report_id]=${reportId}`;
      }}
      className="mt-8 rounded-xl bg-yellow-500 px-6 py-3 font-semibold text-slate-950 hover:bg-yellow-400 transition"
    >
      🔒 Unlock Professional PDF
    </button>
  );
}