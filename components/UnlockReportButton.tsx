"use client";

import { useRouter } from "next/navigation";

type Props = {
  reportId: string;
};

export default function UnlockReportButton({ reportId }: Props) {
  const router = useRouter();

  return (
    <button
      onClick={() => {
        router.push(`/pricing?reportId=${reportId}`);
      }}
      className="mt-8 rounded-xl bg-yellow-500 px-6 py-3 font-semibold text-slate-950 hover:bg-yellow-400 transition"
    >
      🔒 Unlock Professional PDF
    </button>
  );
}