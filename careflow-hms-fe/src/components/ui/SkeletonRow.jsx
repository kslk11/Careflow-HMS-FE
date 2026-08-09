export default function SkeletonRow({ cols = 5 }) {
  const widths = [55, 40, 30, 25, 20, 15, 10];
  return (
    <tr>
      {Array.from({ length: cols }, (_, i) => (
        <td key={i} className="px-6 py-4">
          <div className="h-4 bg-gray-100 rounded animate-pulse" style={{ width: `${widths[i] ?? 30}%` }} />
        </td>
      ))}
    </tr>
  );
}
