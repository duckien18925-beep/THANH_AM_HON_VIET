import type { Metadata } from "next";
import Link from "next/link";
import BuiVang from "@/components/BuiVang";
import BangNhip from "@/components/am-thanh/BangNhip";

/* Trang ÂM THANH – sảnh (Figma 3061:36868, rộng 1440). */

export const metadata: Metadata = {
  title: "Âm thanh",
  description: "Âm thanh Chèo: bảy làn điệu có lời ca, năm nhạc cụ trong dàn nhạc và ngôn ngữ nhịp trống sân đình.",
};

const DAI_TEN = ["Đào Liễu", "Đường Trường Phải Chiều", "Luyện Năm Cung", "Lới Lơ", "Dương Xuân", "Sử Rầu – Ba Than", "Chinh Phụ", "Trống Đế", "Đàn Nhị", "Đàn Nguyệt", "Sáo Trúc", "Thanh La"];

const CON_SO = [
  { so: "7", moTa: "làn điệu có lời ca để nghe và đọc" },
  { so: "3", moTa: "sắc thái: trữ tình, vui tươi, bi thương" },
  { so: "5", moTa: "nhạc cụ chính trong dàn nhạc" },
];

const CUA_NHO = [
  { nhan: "02 · DẤU ẤN NHẠC CỤ TRUYỀN THỐNG", ten: "Dàn nhạc Chèo cổ truyền", moTa: "Trống đế, đàn nguyệt, đàn nhị, sáo trúc hoà quyện, nâng đỡ lời ca trên sân đình.", lk: "Khám phá sắc nhạc ›", anh: "/am-thanh/cua-dan-nhac.jpg", href: "/am-thanh/dan-nhac" },
  { nhan: "03 · NGÔN NGỮ NHỊP PHÁCH", ten: "Tiết tấu và nhịp trống sân đình", moTa: "Từ nhịp rộn ràng đến khoảng ngắt tinh tế, tiếng trống dẫn dắt mỗi lớp trò.", lk: "Trải nghiệm nhịp phách ↓", anh: "/am-thanh/cua-nhip.jpg", href: "#nhip-phach" },
];

export default function AmThanh() {
  return (
    <main className="overflow-x-clip">
      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden bg-dem">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/am-thanh/hero.jpg" alt="" aria-hidden data-thi-sai="0.1" className="anh-hero absolute inset-x-0 -top-[10%] h-[120%] w-full object-cover" />
        <div
          aria-hidden
          className="absolute inset-x-0 -bottom-px top-0"
          style={{ background: "linear-gradient(180deg, rgba(120,13,7,0) 78%, #780d07 100%), linear-gradient(90deg, rgba(43,4,2,0.94) 0%, rgba(58,5,2,0.78) 45%, rgba(58,5,2,0.25) 100%)" }}
        />
        <BuiVang />
        <div className="khung relative flex flex-col gap-[40px] pb-[96px] pt-[64px] lg:min-h-[640px] lg:flex-row lg:items-center lg:gap-[48px] lg:pt-[80px]">
          <div className="flex min-w-0 flex-1 flex-col items-start gap-[20px]">
            <p className="vao-len text-[13px] font-semibold leading-[normal] tracking-[3.36px] text-vang sm:text-[14px]">KHÁM PHÁ CHÈO · ÂM THANH</p>
            <h1 className="vao-len font-serif text-[40px] font-bold leading-[1.1] text-nhat sm:text-[52px] xl:text-[70px] xl:leading-[1.06]" style={{ ["--tre" as string]: 1 }}>
              Âm thanh Chèo – hơi thở của sân khấu truyền thống
            </h1>
            <p className="vao-len text-[17px] leading-[1.7] text-kem lg:text-[19px]" style={{ ["--tre" as string]: 2 }}>
              Làn điệu, lời hát và tiếng nhạc cụ không chỉ tạo nên âm hưởng riêng, mà còn kể tâm trạng, tính cách nhân vật và dẫn dắt từng tích trò.
            </p>
            <div className="vao-len flex flex-wrap gap-[12px]" style={{ ["--tre" as string]: 3 }}>
              <Link href="/am-thanh/lan-dieu" className="nut-vang-dac flex h-[50px] items-center gap-[12px] rounded-[999px] bg-vang px-[28px] text-[16px] font-semibold leading-[normal] text-[#730f08]">
                <span aria-hidden className="block border-y-[5px] border-l-[9px] border-y-transparent border-l-[#730f08]" />
                Nghe làn điệu
              </Link>
              <Link href="/am-thanh/dan-nhac" className="nut-vien flex h-[53px] items-center rounded-[999px] border-[1.5px] border-vang px-[26px] text-[16px] font-semibold leading-[normal] text-nhat">
                Gặp dàn nhạc
              </Link>
            </div>
          </div>

          <div className="vao-len w-full max-w-[380px] lg:shrink-0" style={{ ["--tre" as string]: 4 }}>
            <Link href="/am-thanh/lan-dieu#dao-lieu" className="the-nghe den-roi flex w-full flex-col gap-[18px] rounded-[22px] border-[1.5px] border-[rgba(239,199,103,0.7)] bg-[rgba(43,4,2,0.72)] p-[24px] backdrop-blur-[3px]">
              <span className="flex items-center gap-[18px]">
                <span
                  className="dia-nhac relative flex size-[104px] shrink-0 items-center justify-center rounded-full border-2 border-vang"
                  style={{ background: "radial-gradient(circle closest-side, #3a0502 0%, #2b0402 50%, #3a0502 52%, #2b0402 75%, #3a0502 77%, #2b0402 100%)" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/am-thanh/ld-1.jpg" alt="" className="size-[44px] rounded-full object-cover" />
                </span>
                <span className="flex min-w-0 flex-col gap-[4px]">
                  <span className="text-[11px] font-semibold leading-[normal] tracking-[1.6px] text-vang sm:text-[12px] sm:tracking-[2.16px]">GỢI Ý NGHE ĐẦU TIÊN</span>
                  <span className="ten-the font-serif text-[24px] font-bold leading-[normal] text-nhat">Điệu Đào Liễu</span>
                  <span className="text-[14px] leading-[normal] text-[rgba(247,242,232,0.75)]">Trữ tình &amp; lúng liếng</span>
                </span>
              </span>
              <span className="font-serif text-[18px] font-medium italic leading-[1.5] text-kem">
                “Đào Liễu có một <span className="text-[rgba(247,242,232,0.5)]">(í i)</span> mình. Em đi đâu hỡi cô nàng ơi?”
              </span>
              <span className="flex items-center gap-[10px]">
                <span aria-hidden className="nut-phat flex size-[36px] shrink-0 items-center justify-center rounded-full bg-vang">
                  <span className="ml-[3px] block border-y-[6px] border-l-[10px] border-y-transparent border-l-[#730f08]" />
                </span>
                <span aria-hidden className="h-[4px] flex-1 rounded-[2px]" style={{ background: "linear-gradient(90deg, #efc767 28%, rgba(239,199,103,0.25) 28.1%)" }} />
                <span className="text-[13px] leading-[normal] text-vang">Vào kho làn điệu ›</span>
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ================= DẢI TÊN LÀN ĐIỆU ================= */}
      <div aria-hidden className="dai-ten overflow-hidden border-y border-[#c9a055] bg-vang py-[16px]">
        <div className="dai-ten-chay flex w-max font-serif text-[22px] font-bold leading-[29px] text-[#730f08]">
          {[0, 1].map((b) => (
            <span key={b} className="flex shrink-0">
              {DAI_TEN.map((x) => (
                <span key={x} className="flex shrink-0 items-center whitespace-nowrap pl-[40px]">
                  {x}
                  <span className="ml-[9px] mr-[2px] block size-[15px] rotate-45 bg-[#730f08]" />
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* ================= LỜI DẪN VÀ CON SỐ ================= */}
      <section className="bg-son pb-[64px] pt-[72px] lg:pb-[88px] lg:pt-[96px]">
        <div className="khung flex flex-col gap-[40px] lg:flex-row lg:items-center lg:gap-[48px]">
          <p data-hien="trai" className="min-w-0 flex-1 font-serif text-[22px] font-semibold leading-[1.45] text-nhat lg:text-[26px] xl:text-[30px]">
            Từ những điệu hát mượt mà, sâu lắng đến nhịp trống, tiếng đàn giàu sắc thái – âm thanh làm nổi bật lối diễn ước lệ của Chèo, và lưu giữ giá trị văn hoá dân tộc qua từng làn điệu, từng vở diễn.
          </p>
          <div className="grid gap-[16px] sm:grid-cols-3 lg:w-[520px] lg:shrink-0">
            {CON_SO.map((c, i) => (
              <div key={c.so} data-hien="to" style={{ ["--tre" as string]: i }}>
                <div className="the-noi-bat den-roi flex h-full flex-col gap-[6px] rounded-[16px] border border-[rgba(233,173,73,0.5)] bg-[rgba(43,4,2,0.35)] px-[20px] py-[24px] lg:min-h-[200px]">
                  <span data-dem={c.so} className="font-serif text-[56px] font-bold leading-[normal] text-vang">
                    {c.so}
                  </span>
                  <span className="text-[15px] leading-[1.5] text-kem">{c.moTa}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= BA KHÔNG GIAN ÂM THANH ================= */}
      <section className="bg-tram py-[72px] lg:py-[96px]">
        <div className="khung flex flex-col gap-[40px]">
          <div data-hien className="flex flex-col gap-[12px]">
            <p className="text-[14px] font-semibold leading-[normal] tracking-[3.36px] text-vang">BA KHÔNG GIAN ÂM THANH</p>
            <h2 className="font-serif text-[34px] font-bold leading-[normal] text-nhat lg:text-[48px]">Bạn muốn nghe điều gì trước?</h2>
          </div>
          <div className="grid gap-[24px] lg:grid-cols-[666fr_591fr]">
            <div data-hien="trai" className="h-full">
              <Link href="/am-thanh/lan-dieu" className="cua-am den-roi relative flex h-full min-h-[460px] flex-col items-start justify-end gap-[12px] rounded-[22px] border-[1.5px] border-[rgba(233,173,73,0.6)] p-[24px] sm:p-[36px] lg:min-h-[560px]">
                <span aria-hidden className="absolute inset-0 -z-10 overflow-hidden rounded-[20.5px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/am-thanh/cua-lan-dieu.jpg" alt="" className="anh-cua-am absolute inset-0 size-full object-cover" />
                  <span className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(43,4,2,0) 30%, rgba(43,4,2,0.95) 85%)" }} />
                </span>
                <span className="font-serif text-[15px] font-bold leading-[normal] text-vang sm:text-[18px]">01 · HƠN NHỮNG LÀN ĐIỆU – DI SẢN TRONG TỪNG TIẾNG CA</span>
                <span className="font-serif text-[32px] font-bold leading-[1.12] text-nhat sm:text-[40px]">Kho tàng làn điệu Chèo cổ</span>
                <span className="max-w-[560px] text-[16px] leading-[1.65] text-kem">Từ câu hát mộc mạc đến làn điệu giàu cảm xúc, âm nhạc Chèo gửi gắm tâm tư và những câu chuyện đời thường, tiếp nối qua bao thế hệ.</span>
                <span className="lk-cua text-[15px] font-semibold leading-[normal] text-vang">Vào không gian âm vang làn điệu xưa ›</span>
              </Link>
            </div>
            <div className="flex flex-col gap-[24px]">
              {CUA_NHO.map((c, i) => (
                <div key={c.ten} data-hien="phai" style={{ ["--tre" as string]: i }}>
                  <Link href={c.href} className="cua-am den-roi relative flex min-h-[268px] flex-col items-start justify-end gap-[10px] rounded-[22px] border-[1.5px] border-[rgba(233,173,73,0.6)] p-[24px] sm:p-[28px]">
                    <span aria-hidden className="absolute inset-0 -z-10 overflow-hidden rounded-[20.5px]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={c.anh} alt="" loading="lazy" className="anh-cua-am absolute inset-0 size-full object-cover" />
                      <span className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(43,4,2,0.95) 0%, rgba(43,4,2,0.6) 60%, rgba(43,4,2,0.2) 100%)" }} />
                    </span>
                    <span className="font-serif text-[15px] font-bold leading-[normal] text-vang">{c.nhan}</span>
                    <span className="font-serif text-[26px] font-bold leading-[1.12] text-nhat sm:text-[30px]">{c.ten}</span>
                    <span className="max-w-[330px] text-[15px] leading-[1.65] text-kem">{c.moTa}</span>
                    <span className="lk-cua text-[15px] font-semibold leading-[normal] text-vang">{c.lk}</span>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= NGÔN NGỮ NHỊP PHÁCH ================= */}
      <section id="nhip-phach" className="bg-son py-[72px] lg:py-[96px]">
        <BangNhip />
      </section>

      {/* ================= TRÍCH LÀN ĐIỆU ================= */}
      <section className="-mb-[8px] flex flex-col items-center gap-[14px] border-y-[10px] border-[#d3283c] bg-giay px-[24px] py-[72px] text-center lg:py-[88px]">
        <p data-hien="to" className="font-thu-phap text-[40px] font-bold leading-[1.2] text-do sm:text-[52px] lg:text-[62px]">
          “Dây tơ hồng, khéo se mà vấn vít…”
        </p>
        <p data-hien className="text-[14px] font-semibold leading-[normal] tracking-[1.8px] text-do lg:text-[15px]">
          TRÍCH ĐIỆU ĐƯỜNG TRƯỜNG PHẢI CHIỀU
        </p>
        <p data-hien className="max-w-[640px] text-[16px] leading-[1.7] text-chu lg:text-[17px]">
          Một câu hát, vài tiếng đàn, một nhịp trống – thế là đủ để cả sân đình cùng lặng đi nghe chuyện duyên phận.
        </p>
        <div data-hien>
          <Link href="/am-thanh/lan-dieu#duong-truong-phai-chieu" className="nut-do inline-flex rounded-[999px] bg-do px-[24px] py-[14px] text-[15px] font-semibold leading-[normal] text-nhat">
            Nghe trọn làn điệu ›
          </Link>
        </div>
      </section>
    </main>
  );
}
