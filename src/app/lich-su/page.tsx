import type { Metadata } from "next";
import Link from "next/link";
import BuiVang from "@/components/BuiVang";
import VongQuay from "@/components/lich-su/VongQuay";

/* Trang LỊCH SỬ – dựng theo Figma (4 khung "Lịch sử • Chặng I…IV", rộng 1440). */

export const metadata: Metadata = {
  title: "Lịch sử phát triển",
  description: "Vòng quay mười thế kỷ: bốn chặng đường hình thành và phát triển của nghệ thuật Chèo.",
};

const DOC_TIEP = [
  { nhan: "ĐỌC TIẾP", ten: "Giá trị văn hoá của Chèo", moTa: "Vì sao một loại hình sân đình lại sống được gần mười thế kỷ?", href: "/van-hoa" },
  { nhan: "XEM THÊM", ten: "Bốn vở Chèo cổ tiêu biểu", moTa: "Những tích trò được hoàn thiện và lưu truyền từ thế kỷ XVIII – XIX.", href: "/tac-pham" },
];

export default function LichSu() {
  return (
    <main className="overflow-x-clip">
      {/* ================= HERO ================= */}
      <section className="relative flex min-h-[440px] flex-col items-start justify-end gap-[18px] overflow-hidden pb-[56px] lg:h-[520px] lg:pb-[64px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/lich-su/hero.jpg"
          alt="Một cảnh diễn Chèo: các nghệ sĩ trong trang phục truyền thống trên sân khấu"
          data-thi-sai="0.12"
          className="anh-hero absolute inset-x-0 -top-[10%] h-[120%] w-full object-cover"
        />
        <div
          className="absolute inset-0"
          aria-hidden
          style={{ background: "linear-gradient(180deg, rgba(43,4,2,0.15) 20%, rgba(58,5,2,0.92) 82%, #3a0502 100%)" }}
        />
        <BuiVang />
        <div className="khung relative flex flex-col items-start gap-[18px]">
          <p className="vao-len text-[12px] font-semibold leading-[normal] tracking-[3.36px] text-vang sm:text-[14px]">KHÁM PHÁ CHÈO · LỊCH SỬ PHÁT TRIỂN</p>
          <h1 className="vao-len font-serif text-[44px] font-bold leading-[1.1] text-nhat sm:text-[60px] lg:text-[76px] lg:leading-[normal]" style={{ ["--tre" as string]: 1 }}>
            Vòng quay mười thế kỷ
          </h1>
          <p className="vao-len max-w-[720px] text-[16px] leading-[1.7] text-kem lg:text-[19px]" style={{ ["--tre" as string]: 2 }}>
            Khởi nguồn từ nền văn minh lúa nước sông Hồng và tiếng trống hội sân đình, Chèo đã đi qua gần mười thế kỷ. Xoay bánh xe để đi qua từng chặng đường.
          </p>
        </div>
      </section>

      <VongQuay />

      {/* ================= CA DAO ================= */}
      <section
        className="flex flex-col items-center gap-[16px] px-4 py-[72px] text-center lg:py-[88px]"
        style={{ background: "radial-gradient(50% 50% at 50% 50%, #a7120a 0%, #810e07 50%, #5a0904 100%)" }}
      >
        <p className="font-thu-phap text-[34px] font-bold leading-[1.15] text-nhat sm:text-[44px] lg:text-[54px]" data-hien="to">
          “Ăn no rồi lại nằm khoèo,
          <br />
          Nghe giục trống chèo bế bụng đi xem.”
        </p>
        <p className="text-[15px] font-semibold leading-[normal] tracking-[1.8px] text-vang" data-hien style={{ ["--tre" as string]: 2 }}>
          CA DAO
        </p>
      </section>

      {/* ================= ĐỌC TIẾP ================= */}
      <section className="-mb-[8px] bg-son pb-[80px] pt-[64px] lg:py-[72px]">
        <div className="khung grid gap-[20px] md:grid-cols-2">
          {DOC_TIEP.map((d, i) => (
            <div key={d.ten} data-hien={i === 0 ? "trai" : "phai"}>
              <Link
                href={d.href}
                className="the-dan den-roi flex h-full flex-col gap-[8px] rounded-[16px] border-[1.5px] border-[rgba(233,173,73,0.6)] bg-[rgba(43,4,2,0.4)] px-[24px] py-[24px] sm:px-[32px] sm:py-[28px]"
              >
                <span className="text-[13px] font-semibold leading-[normal] tracking-[2.6px] text-vang">{d.nhan}</span>
                <span className="ten-the font-serif text-[24px] font-bold leading-[normal] text-nhat sm:text-[28px]">
                  {d.ten} <span className="mui-ten-dan inline-block">→</span>
                </span>
                <span className="text-[15px] leading-[normal] text-[rgba(247,242,232,0.85)]">{d.moTa}</span>
              </Link>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
