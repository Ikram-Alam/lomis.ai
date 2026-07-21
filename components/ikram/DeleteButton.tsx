"use client";

export default function DeleteButton({
  confirmText = "Delete this post? This can't be undone.",
  label = "Delete",
}: {
  confirmText?: string;
  label?: string;
}) {
  return (
    <button
      type="submit"
      onClick={(event) => {
        if (!confirm(confirmText)) {
          event.preventDefault();
        }
      }}
      className="text-sm font-medium text-red-600 hover:underline"
    >
      {label}
    </button>
  );
}
