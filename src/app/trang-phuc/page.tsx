import type { Metadata } from "next";
import BuiVang from "@/components/BuiVang";
import ThuTai from "@/components/trang-phuc/ThuTai";
import TuAo from "@/components/trang-phuc/TuAo";

/* Trang TRANG PHỤC – tổng quan (Figma 3061:69609 "TRANG PHỤC • Tổng quan cải tiến", rộng 1440). */

export const metadata: Metadata = {
  title: "Trang phục",
  description: "Nhìn áo, biết người: bảy loại trang phục Chèo, thử tài nhận diện và hai tấm áo đối lập trong Quan Âm Thị Kính.",
};

const BA_DIEU = [
  { ten: "Thân phận", moTa: "Trang phục lấy từ đời sống rồi được cách điệu cho sân khấu. Áo nâu, váy đụp sờn cũ gợi người nông dân nghèo như Nô, mẹ Đốp. Áo dài lụa là, chỉn chu thuộc về lý trưởng, chánh tổng." },
  { ten: "Hồn dân tộc", moTa: "Màu sắc tươi vui của ngày hội, đường kim ngay ngắn của người phụ nữ đảm đang, những hoa văn góp nhặt qua bao đời – tất cả làm nên bản sắc rất riêng của sân khấu Chèo." },
  { ten: "Cái đẹp", moTa: "Về cơ bản vẫn là quần áo người dân quê mặc thường ngày hay dịp hội hè, lễ tết, nhưng được tinh giản và làm đẹp hơn để toát lên thần thái trên sân khấu." },
];

const HAI_AO = [
  {
    nhan: "ĐÀO CHÍNH",
    ten: "Thị Kính",
    anh: "/trang-phuc/thi-kinh.jpg",
    moTa: "Trang phục của Thị Kính thường giản dị, kín đáo, mang vẻ chất phác và thanh đạm. Khi đi tu, nàng khoác lên mình bộ áo nâu tiểu sòng, thể hiện rõ nét tính cách hiền lành, nhẫn nhịn và tấm lòng từ bi.",
    mau: "linear-gradient(90deg, #6b4a35, #7a5236)",
    chuMau: "Màu chủ đạo: nâu sồng, trầm",
  },
  {
    nhan: "ĐÀO LỆCH",
    ten: "Thị Mầu",
    anh: "/trang-phuc/thi-mau.jpg",
    moTa: "Thị Mầu thường xuất hiện trong trang phục rực rỡ với yếm đỏ, áo cánh vàng và áo tứ thân. Sắc màu tươi tắn cùng cách ăn mặc nổi bật góp phần khắc họa vẻ trẻ trung, lẳng lơ và tính cách phóng khoáng của nàng.",
    mau: "linear-gradient(90deg, #c62828, #f2c230)",
    chuMau: "Màu chủ đạo: đỏ, vàng, tươi sáng",
  },
];

const DAO_CU = ["Quạt · tâm trạng, động tác", "Gậy · người già", "Sách, bút · nho sinh", "Kiếm, giáo, cờ · võ tướng", "Khăn, nón · sinh hoạt"];

function NutThoi() {
  return <span aria-hidden className="block size-[13px] rotate-45 border-[1.5px] border-vang bg-son" />;
}

export default function TrangPhucTongQuan() {
  return (
    <main className="overflow-x-clip">
      {/* ================= HERO ================= */}
      <section className="relative min-h-[600px] overflow-hidden bg-dem lg:h-[680px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/trang-phuc/hero.jpg" alt="Các cô đào cầm nón múa cùng chú hề trên sân khấu Chèo" data-thi-sai="0.1" className="anh-hero absolute inset-x-0 -top-[8%] h-[116%] w-full object-cover" />
        <div className="absolute inset-0" aria-hidden style={{ background: "linear-gradient(90deg, rgba(43,4,2,0.95) 0%, rgba(58,5,2,0.8) 42%, rgba(58,5,2,0.15) 100%)" }} />
        <div className="absolute inset-x-0 bottom-0 h-[160px]" aria-hidden style={{ background: "linear-gradient(180deg, rgba(120,13,7,0) 0%, #780d07 100%)" }} />
        <BuiVang />
        <div className="relative mx-auto flex max-w-[1440px] flex-col items-start px-4 pb-[120px] pt-[72px] sm:px-8 lg:px-[104px] lg:pt-[108px]">
          <p className="vao-len flex items-center gap-[12px] text-[13px] font-semibold leading-[normal] tracking-[1.56px]">
            <span className="text-[rgba(247,242,232,0.6)]">THẾ GIỚI CHÈO</span>
            <span aria-hidden className="block size-[6px] rotate-45 bg-vang" />
            <span className="text-vang">TRANG PHỤC</span>
          </p>
          <h1 className="vao-len mt-[18px] font-serif text-[56px] font-bold leading-[1.02] text-nhat sm:text-[72px] lg:text-[88px]" style={{ ["--tre" as string]: 1 }}>
            Nhìn áo,
            <br />
            biết người
          </h1>
          <p className="vao-len mt-[26px] max-w-[560px] text-[16px] leading-[1.65] text-kem lg:text-[18px]" style={{ ["--tre" as string]: 2 }}>
            Trang phục Chèo không chỉ làm nên diện mạo nhân vật mà còn ẩn chứa những câu chuyện riêng. Qua màu sắc, kiểu dáng và phụ kiện, người xem có thể nhận ra tuổi tác, thân phận và tính cách của nhân vật ngay từ khi họ bước ra chiếu diễn.
          </p>
          <div className="vao-len mt-[36px] flex flex-wrap items-center gap-[28px]" style={{ ["--tre" as string]: 3 }}>
            <a href="#bay-loai" className="nut-dat-vang flex h-[48px] w-[214px] items-center justify-center rounded-[50px] border border-[#b78c41] text-[16px] font-semibold text-son" style={{ backgroundImage: "linear-gradient(102.64deg, #b78c41 0%, #fff0a7 50%, #e9ad49 100%)" }}>
              Xem 7 loại trang phục
            </a>
            <a href="#hai-tam-ao" className="lien-ket-gach flex flex-col gap-[3px] text-[16px] font-semibold text-nhat">
              Cùng một vai, hai tấm áo
              <span className="gach h-px w-full bg-[rgba(239,199,103,0.6)]" aria-hidden />
            </a>
          </div>
        </div>
      </section>

      {/* ================= MỘT TẤM ÁO, BA ĐIỀU MUỐN NÓI ================= */}
      <section className="bg-son pb-[72px] pt-[24px]">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-[12px] px-4 sm:px-8 lg:px-[104px]">
          <div className="flex flex-col items-center gap-[12px] text-center" data-hien>
            <p className="text-[13px] font-semibold leading-[normal] tracking-[1.56px] text-vang">VÌ SAO TRANG PHỤC QUAN TRỌNG</p>
            <h2 className="chu-anh-kim font-serif text-[34px] font-bold leading-[1.15] lg:text-[48px]">Một tấm áo, ba điều muốn nói</h2>
          </div>
          <div className="relative mt-[16px] w-full max-w-[1232px] lg:mt-0">
            <span aria-hidden className="duong-noi absolute left-[16%] right-[16%] top-[13px] hidden h-px md:block" data-hien style={{ background: "linear-gradient(90deg, rgba(239,199,103,0) 0%, #efc767 15%, #efc767 85%, rgba(239,199,103,0) 100%)" }} />
            <div className="grid gap-[40px] md:grid-cols-3">
              {BA_DIEU.map((d, i) => (
                <div key={d.ten} className="flex flex-col items-center gap-[30px] text-center" data-hien style={{ ["--tre" as string]: i }}>
                  <span className="relative pt-[6px]">
                    <NutThoi />
                  </span>
                  <div className="flex flex-col items-center gap-[10px]">
                    <h3 className="font-serif text-[28px] font-bold leading-[normal] text-vang">{d.ten}</h3>
                    <p className="max-w-[360px] text-[16px] leading-[1.7] text-kem">{d.moTa}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <div aria-hidden className="h-[120px]" style={{ background: "linear-gradient(180deg, #780d07 0%, #4a0603 100%)" }} />

      {/* ================= BẢY LOẠI TRANG PHỤC + THỬ TÀI ================= */}
      <section id="bay-loai" className="scroll-mt-[120px] bg-tram pb-[96px] pt-[16px]">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-[34px] px-4 sm:px-8 lg:px-[104px]">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between" data-hien>
            <div className="flex flex-col gap-[12px]">
              <p className="text-[13px] font-semibold leading-[normal] tracking-[1.56px] text-vang">BẢY LOẠI TRANG PHỤC</p>
              <h2 className="chu-anh-kim font-serif text-[34px] font-bold leading-[1.15] lg:text-[48px]">Mỗi tấm áo, một thân phận</h2>
              <p className="max-w-[640px] text-[16.5px] leading-[1.65] text-[rgba(247,242,232,0.85)]">Chọn một bộ để xem màu sắc, hình dáng, chất liệu và ý nghĩa của nó trên chiếu Chèo.</p>
            </div>
            <p className="text-[14px] text-[rgba(247,242,232,0.65)]">Kéo ngang để xem đủ 7 bộ ›</p>
          </div>
          <TuAo />
          <div className="flex items-center justify-center gap-[14px] py-[10px]" aria-hidden data-hien>
            <span className="h-px w-[160px]" style={{ background: "linear-gradient(90deg, rgba(239,199,103,0) 0%, #efc767 100%)" }} />
            <span className="block size-[9px] rotate-45 bg-vang" />
            <span className="h-px w-[160px]" style={{ background: "linear-gradient(90deg, #efc767 0%, rgba(239,199,103,0) 100%)" }} />
          </div>
          <ThuTai />
        </div>
      </section>

      {/* ================= CÙNG MỘT VỞ, HAI TẤM ÁO ================= */}
      <section id="hai-tam-ao" className="relative scroll-mt-[120px] bg-giay pb-[96px] pt-[88px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/trang-phuc/mep-giay-tren.svg" alt="" aria-hidden className="pointer-events-none absolute left-0 top-[-29px] h-[30px] w-full" />
        <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-[40px] px-4 sm:px-8 lg:px-[104px]">
          <div className="flex flex-col items-center gap-[14px] text-center" data-hien>
            <p className="text-[13px] font-semibold leading-[normal] tracking-[1.56px] text-do">NGUYÊN TẮC ĐỒNG BỘ</p>
            <h2 className="font-serif text-[34px] font-bold leading-[1.15] text-do lg:text-[48px]">Cùng một vở, hai tấm áo đối lập</h2>
            <p className="max-w-[760px] text-[16px] leading-[1.7] text-chu lg:text-[17px]">
              Nhân vật cùng xuất thân, cùng tính cách thì trang phục mang nhiều nét tương đồng. Nhưng chỉ cần tính cách đối lập hay hoàn cảnh khác nhau tấm áo cũng trở nên khác biệt. Hai cô gái trong vở Chèo Quan Âm Thị Kính là ví dụ tiêu biểu.
            </p>
          </div>
          <div className="flex w-full max-w-[1232px] flex-col items-center gap-4 lg:flex-row lg:gap-0">
            {HAI_AO.map((a, i) => (
              <div key={a.ten} className="contents">
                {i === 1 && (
                  <div className="flex w-[90px] shrink-0 items-center justify-center" data-hien="to">
                    <span className="vong-va flex size-[64px] items-center justify-center rounded-[32px] bg-do font-serif text-[22px] italic text-nhat shadow-[0_0_0_6px_rgba(167,18,10,0.12)]">và</span>
                  </div>
                )}
                <div data-hien={i === 0 ? "trai" : "phai"} className="w-full flex-1">
                  <div className="the-giay flex h-full flex-col gap-[20px] rounded-[20px] border border-[rgba(167,18,10,0.25)] bg-[rgba(255,255,255,0.55)] p-[22px] sm:flex-row lg:min-h-[259px]">
                    <span className="khung-anh relative block h-[213px] w-[160px] shrink-0 overflow-hidden rounded-t-[80px] rounded-b-[12px]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={a.anh} alt={`Trang phục của ${a.ten}`} loading="lazy" className="absolute inset-0 size-full object-cover" />
                    </span>
                    <div className="flex min-w-0 flex-1 flex-col gap-[8px]">
                      <p className="text-[12.5px] font-semibold leading-[normal] tracking-[1.5px] text-do">{a.nhan}</p>
                      <h3 className="font-serif text-[30px] font-bold leading-[normal] text-do">{a.ten}</h3>
                      <p className="text-[15px] leading-[1.65] text-chu">{a.moTa}</p>
                      <span className="flex-1" />
                      <p className="flex items-center gap-[8px] text-[13.5px] text-chu">
                        <span className="h-[10px] w-[44px] rounded-[5px]" style={{ background: a.mau }} aria-hidden />
                        {a.chuMau}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= HOÁ TRANG VÀ ĐẠO CỤ ================= */}
      <section className="relative bg-son pb-[40px] pt-[96px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/trang-phuc/mep-giay-duoi.svg" alt="" aria-hidden className="pointer-events-none absolute left-0 top-0 h-[30px] w-full" />
        <div className="mx-auto grid max-w-[1440px] gap-[24px] px-4 sm:px-8 md:grid-cols-2 lg:px-[104px]">
          <div data-hien="to" className="the-son-mai flex flex-col gap-[12px] rounded-[20px] border border-[rgba(233,173,73,0.45)] bg-[rgba(43,4,2,0.35)] p-[32px] md:h-[313px]">
            <p className="text-[13px] font-semibold leading-[normal] tracking-[1.56px] text-vang">HOÁ TRANG</p>
            <h2 className="ten-the font-serif text-[30px] font-bold leading-[normal] text-nhat">Gương mặt nói thay lời</h2>
            <p className="text-[16px] leading-[1.7] text-kem">
              Thư sinh có bộ mặt thanh tú, trán cao, lông mày thanh. Mụ ác lại mang nước da xám màu chì, mắt sâu, khe mắt hẹp, miệng như sắp buông lời độc địa. Chưa cần cất tiếng, khán giả đã đoán được ai thiện, ai ác.
            </p>
            <span className="flex-1" />
            <a href="/nhan-vat" className="lien-ket-gach flex w-fit flex-col gap-[3px] text-[16px] font-semibold text-nhat">
              Xem hoá trang từng vai →
              <span className="gach h-px w-full bg-[rgba(239,199,103,0.6)]" aria-hidden />
            </a>
          </div>
          <div data-hien="to" style={{ ["--tre" as string]: 1 }} className="the-son-mai flex flex-col gap-[12px] rounded-[20px] border border-[rgba(233,173,73,0.45)] bg-[rgba(43,4,2,0.35)] p-[32px] md:h-[313px]">
            <p className="text-[13px] font-semibold leading-[normal] tracking-[1.56px] text-vang">ĐẠO CỤ</p>
            <h2 className="ten-the font-serif text-[30px] font-bold leading-[normal] text-nhat">Ít mà giàu biểu tượng</h2>
            <p className="text-[16px] leading-[1.7] text-kem">Theo lối ước lệ, một vật không cần giống hệt đồ thật. Qua động tác của diễn viên, nó có thể đại diện cho cả một không gian hay hành động lớn hơn.</p>
            <div className="flex flex-wrap gap-[8px]">
              {DAO_CU.map((d) => (
                <span key={d} className="rounded-[999px] border border-[rgba(233,173,73,0.5)] bg-[rgba(43,4,2,0.4)] px-[12px] py-[7px] text-[13.5px] leading-[normal] text-nhat">
                  {d}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= CA DAO ================= */}
      <section className="relative -mb-[8px] overflow-hidden bg-son pb-[160px] pt-[72px] text-center" style={{ background: "linear-gradient(180deg, #780d07 72%, #7e292c 100%)" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/trang-phuc/trong-dong-mo.png" alt="" aria-hidden className="trong-dong-xoay pointer-events-none absolute left-1/2 top-[-99px] size-[560px] max-w-none -translate-x-1/2 opacity-[0.08]" />
        <div className="relative flex flex-col items-center gap-[14px] px-4">
          <p className="font-thu-phap text-[38px] font-bold leading-[1.2] text-nhat sm:text-[48px] lg:text-[58px]" data-hien="to">
            “Hỡi cô thắt dải lưng xanh,
            <br />
            Có xem chèo Khuốc với anh thì về.”
          </p>
          <p className="text-[13px] font-semibold tracking-[1.56px] text-vang" data-hien style={{ ["--tre" as string]: 2 }}>
            CA DAO VIỆT NAM
          </p>
        </div>
      </section>
    </main>
  );
}
