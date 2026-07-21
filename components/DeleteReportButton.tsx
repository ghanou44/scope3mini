"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import DeleteConfirmModal from "./DeleteConfirmModal";

export default function DeleteReportButton({
  reportId,
}: {
  reportId: string;
}) {
  const router = useRouter();

  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleDelete() {
    setLoading(true);

    const response = await fetch("/api/delete-report", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id: reportId,
      }),
    });

    setLoading(false);

    if (response.ok) {
      setOpen(false);
      router.refresh();
    } else {
      alert("Failed to delete report.");
    }
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="
          flex-1
          rounded-lg
          border
          border-red-500
          text-red-500
          bg-transparent
          py-2
          font-semibold
          transition
          hover:bg-red-600
          hover:text-white
        "
      >
        Delete
      </button>

      <DeleteConfirmModal
        open={open}
        loading={loading}
        onCancel={() => setOpen(false)}
        onConfirm={handleDelete}
      />
    </>
  );
}