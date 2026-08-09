export default function StatusBadge({ status }) {
  const map = {
    active:   "bg-green-100 text-green-700",
    inactive: "bg-red-100 text-red-700",
    pending:  "bg-yellow-100 text-yellow-700",
  };
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${map[status?.toLowerCase()] ?? "bg-gray-100 text-gray-600"}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${status?.toLowerCase() === "active" ? "bg-green-500" : status?.toLowerCase() === "inactive" ? "bg-red-400" : "bg-gray-400"}`} />
      {status ?? "—"}
    </span>
  );
}
