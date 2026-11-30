import Link from "next/link";

/* Hai thẻ "Đọc tiếp" cuối trang Làn điệu và Dàn nhạc (Figma 3061:39100, 3061:52294). */

export default function DocTiep({ the }: { the: { nhan: string; ten: string; moTa: string; href: string }[] }) {
  return (
    <section className="bg-son py-[56px] lg:py-[72px]">
      <div className="khung grid gap-[20px] md:grid-cols-2">
        {the.map((d, i) => (
          <div key={d.ten} data-hien={i === 0 ? "trai" : "phai"}>
            <Link
              href={d.href}
              className="the-dan den-roi flex h-full flex-col gap-[8px] rounded-[16px] border-[1.5px] border-[rgba(233,173,73,0.6)] bg-[rgba(43,4,2,0.4)] px-[24px] py-[24px] sm:px-[32px] sm:py-[28px]"
            >
              <span className="text-[13px] font-semibold leading-[normal] tracking-[2.6px] text-vang">{d.nhan}</span>
              <span className="ten-the font-serif text-[24px] font-bold leading-[normal] text-nhat sm:text-[28px]">{d.ten}</span>
              <span className="text-[15px] leading-[normal] text-[rgba(247,242,232,0.85)]">{d.moTa}</span>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
