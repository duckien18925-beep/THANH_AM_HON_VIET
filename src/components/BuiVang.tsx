/* Bụi vàng: những hạt sáng nhỏ bay lên chậm, như ánh đèn sân khấu lấp lánh. Chỉ để trang trí. */

const HAT = [
  [6, 8, 0], [14, 5, 3.2], [22, 7, 1.4], [31, 4, 5.1], [38, 6, 2.3], [46, 9, 6.4], [53, 5, 0.8], [61, 7, 4.2],
  [68, 4, 2.9], [74, 8, 5.7], [81, 5, 1.9], [88, 6, 3.8], [94, 4, 6.9], [10, 5, 7.6], [57, 6, 7.1], [84, 7, 8.3],
];

export default function BuiVang({ className = "" }: { className?: string }) {
  return (
    <div className={`bui-vang pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      {HAT.map(([trai, co, tre], i) => (
        <span
          key={i}
          style={{
            left: `${trai}%`,
            width: co,
            height: co,
            animationDelay: `${tre}s`,
            animationDuration: `${9 + (i % 5) * 1.6}s`,
          }}
        />
      ))}
    </div>
  );
}
