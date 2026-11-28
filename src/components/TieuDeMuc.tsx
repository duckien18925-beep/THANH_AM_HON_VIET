/* Sảnh/Tiêu đề mục (Figma 2791:93): dòng nhỏ vàng giãn chữ, tiêu đề Playfair, hoa văn 180 × 16. */
export default function TieuDeMuc({
  dongNho,
  tieuDe,
  co = 64,
  id,
}: {
  dongNho?: string;
  tieuDe: string;
  co?: 64 | 48;
  id?: string;
}) {
  return (
    <div data-hien className="flex flex-col items-center gap-[14px] text-center">
      {dongNho && (
        <p className="text-[13px] font-semibold leading-[normal] tracking-[3.36px] text-vang lg:text-[14px]">{dongNho}</p>
      )}
      <h2
        id={id}
        className={`text-balance font-serif font-bold text-[#ffe3b4] ${
          co === 64 ? "text-[40px] leading-[1.2] sm:text-[52px] lg:text-[64px] lg:leading-[normal]" : "text-[34px] leading-[1.2] sm:text-[42px] lg:text-[48px]"
        }`}
      >
        {tieuDe}
      </h2>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/sanh/hoa-van.svg" alt="" width={180} height={16} className="hoa-van h-[16px] w-[180px]" />
    </div>
  );
}
