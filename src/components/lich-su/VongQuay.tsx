"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/* Vùng bánh xe + "Di sản để lại" của trang Lịch sử (Figma 3061:27399 / 29296 / 31193 / 33093).
   Bánh xe 8 ô ảnh (1120 × 1120) xoay quanh đĩa giữa; mỗi chặng xoay thêm −90° để 2 ô của chặng đó
   quay về phía mũi tên bên phải. Tự xoay mỗi 6 giây, bấm dòng chữ dưới nút để dừng / chạy lại. */

type Moc = { ten: string; moTa: string };
type Chang = {
  so: string;
  thoiKy: string;
  thoiKyHoa: string;
  ten: string;
  moTa: string;
  moc: Moc[];
  diSan: string;
  anh: string;
};

const CHANG: Chang[] = [
  {
    so: "I",
    thoiKy: "Thế kỷ X – XI",
    thoiKyHoa: "THẾ KỶ X – XI",
    ten: "Hình thành và phát triển",
    moTa: "Chèo bắt nguồn từ các hình thức diễn xướng dân gian ở đồng bằng Bắc Bộ, gắn với lễ hội, sinh hoạt làng xã và sân đình. Hát, múa, kể chuyện và diễn xuất dần kết hợp, đặt nền móng cho nghệ thuật Chèo.",
    moc: [
      { ten: "Thế kỷ X", moTa: "Chèo được cho là hình thành từ các trò diễn dân gian dưới thời Đinh, gắn với tên tuổi bà Phạm Thị Trân theo một số tài liệu." },
      { ten: "Thế kỷ XI – XIV", moTa: "Hát, múa và diễn trò phát triển, dần hình thành những tích trò có cốt truyện hoàn chỉnh hơn." },
    ],
    diSan: "Nền tảng diễn xướng kết hợp lời ca, âm nhạc, múa và diễn xuất – cùng không gian sân đình làm nên bản sắc Chèo truyền thống.",
    anh: "Ảnh: Bậc thầy sân khấu Chèo cổ – những cánh chim đầu đàn của nghệ thuật kịch hát dân tộc.",
  },
  {
    so: "II",
    thoiKy: "Thế kỷ XV",
    thoiKyHoa: "THẾ KỶ XV",
    ten: "Gắn bó với làng quê",
    moTa: "Chèo gắn bó mật thiết với đời sống nông dân, thành thú vui quen thuộc trong hội làng và lễ hội truyền thống. Tích trò khai thác cuộc sống thường ngày, phong tục và đạo lý của cộng đồng.",
    moc: [
      { ten: "Thế kỷ XV", moTa: "Dưới thời vua Lê Thánh Tông, Chèo không còn được khuyến khích trong cung đình, theo một số tài liệu lịch sử." },
      { ten: "Sau đó", moTa: "Các phường Chèo ở làng xã chỉnh lý tích trò cũ, sáng tạo vở mới và hoàn thiện cách biểu diễn." },
    ],
    diSan: "Mối liên kết bền chặt giữa Chèo và đời sống nông thôn – lối diễn gần gũi, đạo lý, phong tục và tiếng cười dân gian được trao truyền qua nhiều thế hệ.",
    anh: "Ảnh: Ảnh tư liệu nghệ nhân Chèo cổ truyền – cốt cách phong nhã nghìn năm.",
  },
  {
    so: "III",
    thoiKy: "Thế kỷ XVIII – XIX",
    thoiKyHoa: "THẾ KỶ XVIII – XIX",
    ten: "Phản ánh đời sống xã hội",
    moTa: "Chèo phong phú về nội dung và nghệ thuật, tập trung phản ánh mâu thuẫn, bất công trong xã hội phong kiến. Tiếng cười trào phúng và nhân vật điển hình thể hiện tinh thần phê phán, khát vọng công bằng.",
    moc: [
      { ten: "Thế kỷ XVIII", moTa: "Chèo phát triển mạnh ở nông thôn Bắc Bộ, cốt truyện phong phú, nhân vật đặc sắc." },
      { ten: "Thế kỷ XVIII – XIX", moTa: "Lưu truyền các vở Quan Âm Thị Kính, Kim Nham, Lưu Bình Dương Lễ, Trương Viên." },
      { ten: "Cuối thế kỷ XIX", moTa: "Chèo đạt độ chín về nội dung, diễn xuất và sự kết hợp ca, múa, nhạc." },
    ],
    diSan: "Kho tàng tích trò, nhân vật Chèo cổ cùng tinh thần trào phúng, phê phán bất công và những bài học về tình nghĩa, đạo đức.",
    anh: "Ảnh: Chèo phát triển rực rỡ ở làng quê Bắc Bộ với những tích trò kinh điển.",
  },
  {
    so: "IV",
    thoiKy: "Thế kỷ XX – nay",
    thoiKyHoa: "THẾ KỶ XX – NAY",
    ten: "Chuyên nghiệp hoá và bảo tồn",
    moTa: "Chèo chuyên nghiệp hoá cùng các nhà hát, đoàn nghệ thuật và hoạt động đào tạo diễn viên. Hôm nay Chèo tiếp tục sống qua sân khấu, câu lạc bộ, lễ hội và nền tảng số, đến gần hơn với người trẻ.",
    moc: [
      { ten: "Đầu thế kỷ XX", moTa: "Chèo lên sân khấu thành thị; xuất hiện hình thức thường gọi là Chèo văn minh hay Chèo cải lương." },
      { ten: "1951", moTa: "Tổ Chèo thuộc Đoàn Văn công Nhân dân Trung ương ra đời tại chiến khu Việt Bắc – tiền thân của Nhà hát Chèo Việt Nam." },
      { ten: "2024", moTa: "Hồ sơ “Nghệ thuật Chèo” của 14 tỉnh, thành được trình UNESCO." },
      { ten: "Hôm nay", moTa: "Biểu diễn, nghiên cứu, phục dựng và lan toả qua nhà hát, trường học và nền tảng số." },
    ],
    diSan: "Hệ thống nhà hát, câu lạc bộ và lớp truyền dạy giữ gìn làn điệu, tích trò, kỹ thuật biểu diễn – để di sản tiếp tục sống trong đời sống hôm nay.",
    anh: "Ảnh: Chiếu Chèo hội làng – không gian ba bề khán giả xoá nhoà khoảng cách người diễn, người xem.",
  },
];

/* 8 ô ảnh trên bánh xe (toạ độ trong khung 1120 × 1120 khi chưa xoay), chặng của từng ô, nhãn. */
type O = {
  src: string;
  hop: [number, number, number, number]; // left, top, width, height của khung
  anh: [number, number, number, number]; // lệch & cỡ ảnh bên trong
  nhan: string;
  nhanHop: [number, number, number | null, number | null];
  xoay: number;
  chang: number;
};
const O_ANH: O[] = [
  { src: "/lich-su/o1.webp", hop: [820, 331, 300, 458], anh: [-0.5, -0.75, 301, 459.5], nhan: "THẾ KỶ X · HỘI LÀNG", nhanHop: [890, 544.5, null, null], xoay: 0, chang: 0 },
  { src: "/lich-su/o2.webp", hop: [669.81, 669.81, 448.09, 448.09], anh: [-0.6, -0.6, 449.56, 449.56], nhan: "THẾ KỶ XI · CUNG ĐÌNH", nhanHop: [782.39, 782.39, 160.51, 160.51], xoay: 45, chang: 0 },
  { src: "/lich-su/o3.webp", hop: [331, 820, 458, 300], anh: [-0.75, -0.5, 459.5, 301], nhan: "THẾ KỶ XV · VỀ LÀNG", nhanHop: [544.5, 890, 31, 177], xoay: 90, chang: 1 },
  { src: "/lich-su/o4.webp", hop: [2.09, 669.81, 448.09, 448.09], anh: [-0.9, -0.6, 449.56, 449.56], nhan: "PHƯỜNG CHÈO LÀNG XÃ", nhanHop: [172.86, 782.39, 164.76, 164.76], xoay: 135, chang: 1 },
  { src: "/lich-su/o5.webp", hop: [0, 331, 300, 458], anh: [-0.5, -0.75, 301, 459.5], nhan: "THẾ KỶ XVIII · TRÀO PHÚNG", nhanHop: [0, 544.5, null, null], xoay: 180, chang: 2 },
  { src: "/lich-su/o6.webp", hop: [2.09, 2.09, 448.09, 448.09], anh: [-0.9, -0.9, 449.56, 449.56], nhan: "TÍCH TRÒ KINH ĐIỂN", nhanHop: [188.42, 188.42, 149.2, 149.2], xoay: -135, chang: 2 },
  { src: "/lich-su/o7.webp", hop: [331, 0, 458, 300], anh: [-0.75, -0.5, 459.5, 301], nhan: "1951 · CHÈO CHUYÊN NGHIỆP", nhanHop: [544.5, -3, 31, 233], xoay: -90, chang: 3 },
  { src: "/lich-su/o8.webp", hop: [669.81, 2.09, 448.09, 448.09], anh: [-0.6, -0.9, 449.56, 449.56], nhan: "HÔM NAY · KHÔNG GIAN SỐ", nhanHop: [782.39, 156.6, 181.02, 181.02], xoay: -45, chang: 3 },
];

const NHIP = 6000;

function BangThongTin({ c, k }: { c: Chang; k: number }) {
  return (
    <div key={k} className="doi-chang flex flex-col gap-[16px]">
      <p className="text-[13px] font-semibold leading-[normal] tracking-[2.86px] text-vang">{c.thoiKyHoa}</p>
      <h2 className="font-serif text-[30px] font-bold leading-[1.15] text-nhat lg:text-[36px]">{c.ten}</h2>
      <p className="text-[16px] leading-[1.7] text-kem">{c.moTa}</p>
      <p className="text-[12px] font-semibold leading-[normal] tracking-[2.4px] text-vang">CÁC DẤU MỐC</p>
      <ol className="flex flex-col gap-[16px] border-l-[1.5px] border-[rgba(233,173,73,0.6)] pl-[24px]">
        {c.moc.map((m, i) => (
          <li key={m.ten} className="moc-ls flex flex-col gap-[2px]" style={{ ["--tre" as string]: i }}>
            <span className="font-serif text-[17px] font-bold leading-[normal] text-nhat">{m.ten}</span>
            <span className="text-[14px] leading-[1.6] text-[rgba(247,242,232,0.9)]">{m.moTa}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function VongQuay() {
  // buoc = tổng số bước đã xoay (để bánh xe quay liền mạch); chặng = buoc mod 4
  const [buoc, setBuoc] = useState(0);
  const chang = ((buoc % 4) + 4) % 4;
  const [tuXoay, setTuXoay] = useState(true);
  const henRef = useRef<number | undefined>(undefined);

  /* tien: +1 / −1 bước; dich: nhảy thẳng tới chặng (đi đường ngắn nhất) */
  const den = useCallback((dich: number, tien?: 1 | -1) => {
    setBuoc((b) => {
      if (tien) return b + tien;
      const cu = ((b % 4) + 4) % 4;
      let d = dich - cu;
      if (d > 2) d -= 4;
      if (d < -2) d += 4;
      return b + d;
    });
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setTuXoay(false);
  }, []);

  useEffect(() => {
    window.clearInterval(henRef.current);
    if (!tuXoay) return;
    henRef.current = window.setInterval(() => den(0, 1), NHIP);
    return () => window.clearInterval(henRef.current);
  }, [tuXoay, chang, den]);

  const c = CHANG[chang];
  const goc = -22.5 - 90 * buoc;

  const banhXe = (
    <div className="san-banh-xe absolute left-0 top-0 h-[980px] w-[1440px]">
      {/* vòng viền vàng mảnh ngoài cùng */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/lich-su/vong-ngoai.svg" alt="" aria-hidden className="pointer-events-none absolute left-[-234px] top-[-84px] size-[1148px] max-w-none" />
      {/* bánh xe 8 ô ảnh */}
      <div
        className="banh-xe absolute left-[-220px] top-[-70px] size-[1120px]"
        style={{ rotate: `${goc}deg` }}
      >
        {O_ANH.map((o, i) => (
          <button
            key={o.nhan}
            type="button"
            aria-label={`Đến chặng ${CHANG[o.chang].so}: ${o.nhan.toLowerCase()}`}
            onClick={() => den(o.chang)}
            className={`o-anh absolute cursor-pointer ${o.chang === chang ? "dang-chon" : ""}`}
            style={{ left: o.hop[0], top: o.hop[1], width: o.hop[2], height: o.hop[3] }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={o.src}
              alt=""
              loading={i < 2 ? "eager" : "lazy"}
              className="absolute max-w-none"
              style={{ left: o.anh[0], top: o.anh[1], width: o.anh[2], height: o.anh[3] }}
            />
          </button>
        ))}
        {O_ANH.map((o) => (
          <div
            key={o.nhan + "-nhan"}
            aria-hidden
            className="pointer-events-none absolute flex items-center justify-center"
            style={{ left: o.nhanHop[0], top: o.nhanHop[1], width: o.nhanHop[2] ?? undefined, height: o.nhanHop[3] ?? undefined }}
          >
            <span
              className="block shrink-0 whitespace-nowrap border border-[rgba(233,173,73,0.7)] bg-[rgba(43,4,2,0.82)] px-[12px] py-[6px] font-serif text-[13px] font-bold leading-[normal] tracking-[1.04px] text-nhat"
              style={{ rotate: `${o.xoay}deg` }}
            >
              {o.nhan}
            </span>
          </div>
        ))}
      </div>
      {/* mũi tên chỉ chặng */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/lich-su/mui-ten.svg" alt="" aria-hidden className="mui-ten-chang pointer-events-none absolute left-[908px] top-[478px] h-[24px] w-[18px]" />
      {/* viền đĩa + đĩa giữa */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/lich-su/vien-dia.svg" alt="" aria-hidden className="pointer-events-none absolute left-[80.5px] top-[230.5px] size-[519px] max-w-none" />
      <div
        className="dia-giua absolute left-[110px] top-[260px] flex size-[460px] flex-col items-center justify-center gap-[12px] overflow-hidden rounded-[230px] border-2 border-vang px-[64px] text-center"
        style={{ background: "radial-gradient(50% 50% at 50% 50%, #780d07 0%, #4a0603 100%)" }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/lich-su/quat.svg" alt="" aria-hidden className="quat-dia h-[36px] w-[72px]" />
        <div key={chang} className="doi-chang flex flex-col items-center gap-[12px]">
          <p className="text-[13px] font-semibold leading-[normal] tracking-[3.12px] text-vang">CHẶNG {c.so} / IV</p>
          <p className="w-[332px] font-serif text-[44px] font-bold leading-[1.05] text-nhat">{c.thoiKy}</p>
          <p className="w-[332px] font-serif text-[20px] font-medium italic leading-[normal] text-vang">{c.ten}</p>
        </div>
        <div className="flex items-center gap-[14px]">
          <button
            type="button"
            aria-label="Chặng trước"
            onClick={() => den(0, -1)}
            className="nut-chang flex size-[52px] items-center justify-center rounded-[26px] border-[1.5px] border-vang text-[20px] font-semibold text-vang"
          >
            ←
          </button>
          <div className="flex gap-[8px]" role="tablist" aria-label="Chọn chặng">
            {CHANG.map((x, i) => (
              <button
                key={x.so}
                type="button"
                role="tab"
                aria-selected={i === chang}
                aria-label={`Chặng ${x.so}: ${x.thoiKy}`}
                onClick={() => den(i)}
                className="flex size-[14.14px] items-center justify-center"
              >
                <span className={`block size-[10px] rotate-45 border-[1.5px] border-vang transition-colors duration-300 ${i === chang ? "bg-vang" : ""}`} />
              </button>
            ))}
          </div>
          <button
            type="button"
            aria-label="Chặng tiếp"
            onClick={() => den(0, 1)}
            className="nut-chang nut-chang-tiep flex size-[52px] items-center justify-center rounded-[26px] bg-gradient-to-b from-[#fff0bf] to-[#f0c27b] text-[20px] font-semibold text-[#730f08]"
          >
            →
          </button>
        </div>
        <button
          type="button"
          onClick={() => setTuXoay((v) => !v)}
          className="text-[13px] leading-[normal] text-[rgba(247,242,232,0.75)] underline-offset-4 hover:text-nhat hover:underline"
        >
          {tuXoay ? "Đang tự xoay · bấm để dừng" : "Đã dừng · bấm để tự xoay"}
        </button>
      </div>
      {/* bảng thông tin (màn lớn) */}
      <div className="absolute left-[980px] top-[490px] hidden w-[400px] -translate-y-1/2 xl:block" aria-live="polite">
        <BangThongTin c={c} k={chang} />
      </div>
    </div>
  );

  return (
    <>
      <section
        aria-label="Bánh xe lịch sử Chèo"
        className="vung-banh-xe relative overflow-hidden"
        style={{ background: "radial-gradient(60% 75% at 50% 50%, #5e0b06 0%, #3a0502 48%, #2b0402 100%)" }}
      >
        {/* màn từ 1280px: sân khấu 1440 × 980 thu nhỏ theo bề ngang */}
        <div className="relative hidden h-[calc(980px*var(--ti-le,1))] xl:block">
          <div className="absolute left-1/2 top-0 h-[980px] w-[1440px] origin-top -translate-x-1/2" style={{ scale: "var(--ti-le, 1)" }}>
            {banhXe}
          </div>
        </div>
        {/* điện thoại: bánh xe thu nhỏ quanh đĩa giữa, bảng thông tin xếp bên dưới */}
        <div className="xl:hidden">
          <div className="relative h-[400px] overflow-hidden">
            <div className="absolute left-1/2 top-[200px] h-[980px] w-[1440px] origin-top-left" style={{ scale: "0.62", translate: "-210.8px -303.8px" }}>
              {banhXe}
            </div>
          </div>
          <div className="mx-auto max-w-[640px] px-4 pb-12 pt-6" aria-live="polite">
            <BangThongTin c={c} k={chang} />
          </div>
        </div>
      </section>

      {/* ================= DI SẢN ĐỂ LẠI ================= */}
      <section className="border-y-[10px] border-[#d3283c] bg-giay py-[56px] lg:py-[72px]">
        <div key={chang} className="khung doi-chang flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-[40px]">
          <span className="an-chang flex size-[96px] shrink-0 items-center justify-center rounded-[60px] border-2 border-[#d3283c] font-serif text-[36px] font-bold leading-[normal] text-do sm:size-[120px] sm:text-[44px]">
            {c.so}
          </span>
          <div className="flex min-w-0 flex-1 flex-col gap-[10px]">
            <p className="text-[13px] font-semibold leading-[normal] tracking-[2.86px] text-do">DI SẢN CHẶNG {c.so} ĐỂ LẠI</p>
            <p className="font-serif text-[20px] font-semibold leading-[1.45] text-[#5a0904] lg:text-[24px]">{c.diSan}</p>
            <p className="text-[14px] leading-[normal] text-[#7a0f08]">{c.anh}</p>
          </div>
        </div>
      </section>
    </>
  );
}
