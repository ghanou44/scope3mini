"use client";

type Props = {
  open: boolean;
  loading: boolean;
  onCancel: () => void;
  onConfirm: () => void;
};

export default function DeleteConfirmModal({
  open,
  loading,
  onCancel,
  onConfirm,
}: Props) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">

      <div className="w-full max-w-md rounded-2xl border border-slate-700 bg-slate-900 p-8 shadow-2xl">

        <h2 className="text-2xl font-bold text-white">
          Delete Report
        </h2>

        <p className="mt-4 text-slate-300">
          Are you sure you want to delete this report?
        </p>

        <p className="mt-2 text-red-400 text-sm">
          This action cannot be undone.
        </p>

        <div className="mt-8 flex gap-4">

          <button
            onClick={onCancel}
            disabled={loading}
            className="flex-1 rounded-lg border border-slate-600 py-2 text-white hover:bg-slate-800 transition"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            disabled={loading}
            className="flex-1 rounded-lg bg-red-600 py-2 font-semibold text-white hover:bg-red-500 transition disabled:opacity-50"
          >
            {loading ? "Deleting..." : "Delete"}
          </button>

        </div>

      </div>

    </div>
  );
}