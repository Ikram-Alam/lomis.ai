"use client";

export default function DeleteButton() {
  return (
    <button
      type="submit"
      onClick={(event) => {
        if (!confirm("Delete this post? This can't be undone.")) {
          event.preventDefault();
        }
      }}
      className="text-sm font-medium text-red-600 hover:underline"
    >
      Delete
    </button>
  );
}
