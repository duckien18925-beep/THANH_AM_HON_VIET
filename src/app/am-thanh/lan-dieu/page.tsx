import type { Metadata } from "next";
import BuiVang from "@/components/BuiVang";
import DocTiep from "@/components/am-thanh/DocTiep";
import TrinhNghe from "@/components/am-thanh/TrinhNghe";
import { DS_NHOM, LAN_DIEU, NHOM } from "@/data/am-thanh";

/* Trang KHO TÀNG LÀN ĐIỆU (Figma 3061:38761 và 6 khung làn điệu còn lại, rộng 1440). */

export const metadata: Metadata = {
  title: "Kho tàng làn điệu",
  description: "Bảy làn điệu Chèo cổ kèm lời ca, chia theo ba sắc thái: trữ tình, vui tươi và tự sự, bi thương.",
};

const MEO = [
  { so: "01", ten: "Nghe lời ca", moTa: "Lời hát kể một câu chuyện đời thường: chuyện duyên phận, chuyện đi chợ, chuyện nhớ chồng ra trận." },
  { so: "02", ten: "Nghe tiếng đệm", moTa: "Những tiếng “í, i, ì, ơi” chen giữa lời chính là chỗ nghệ sĩ ngân nga, luyến láy – nét duyên riêng của Chèo." },
  { so: "03", ten: "Nghe tâm trạng", moTa: "Cùng một giọng hát, tiết tấu nhanh thì rộn ràng, câu ngân dài thì trầm buồn – làn điệu vẽ ra nội tâm nhân vật." },
];

export default function KhoLanDieu() {
  return (
    <main className="overflow-x-clip">
      {/* ================= HERO ================= */}
      <section className="relative -mb-px overflow-hidden bg-son pb-px">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/am-thanh/hero-lan-dieu.jpg" alt="Một cảnh trong vở Trương Viên" data-thi-sai="0.1" className="anh-hero absolute inset-x-0 -top-[10%] h-[120%] w-full object-cover" />
        <div aria-hidden className="absolute inset-x-0 -bottom-px top-0" style={{ background: "linear-gradient(180deg, rgba(43,4,2,0.05) 25%, rgba(58,5,2,0.9) 80%, #780d07 100%)" }} />
        <BuiVang />
        <div className="khung relative flex min-h-[480px] flex-col items-start justify-end gap-[18px] pb-[48px] pt-[120px] lg:min-h-[560px] lg:pb-[64px]">
          <p className="vao-len text-[12px] font-semibold leading-[normal] tracking-[2.2px] text-vang sm:text-[14px] sm:tracking-[3.36px]">ÂM THANH CHÈO · KHO TÀNG LÀN ĐIỆU</p>
          <h1 className="vao-len font-serif text-[42px] font-bold leading-[1.15] text-nhat sm:text-[56px] xl:text-[76px] xl:leading-[normal]" style={{ ["--tre" as string]: 1 }}>
            Kho tàng làn điệu Chèo cổ
          </h1>
          <p className="vao-len max-w-[760px] text-[17px] leading-[1.7] text-kem lg:text-[19px]" style={{ ["--tre" as string]: 2 }}>
            Hình thành từ dân ca và đời sống dân gian, mỗi làn điệu gửi gắm một tâm tư riêng: từ tình yêu đôi lứa, niềm vui cuộc sống đến nỗi xót xa trước nghịch cảnh. Chọn một bài để nghe và đọc lời.
          </p>
        </div>
      </section>

      <TrinhNghe />

      {/* ================= BA SẮC THÁI ================= */}
      <section className="bg-tram py-[72px] lg:py-[96px]">
        <div className="khung flex flex-col gap-[40px]">
          <div data-hien className="flex flex-col gap-[12px]">
            <p className="text-[14px] font-semibold leading-[normal] tracking-[3.36px] text-vang">BA SẮC THÁI CỦA LÀN ĐIỆU</p>
            <h2 className="font-serif text-[34px] font-bold leading-[1.2] text-nhat lg:text-[48px] lg:leading-[normal]">Vui, buồn hay thương nhớ – nghe là nhận ra</h2>
          </div>
          <div className="grid gap-[24px] lg:grid-cols-3">
            {DS_NHOM.map((m, i) => {
              const n = NHOM[m];
              return (
                <div key={m} data-hien="to" style={{ ["--tre" as string]: i }}>
                  <div className="the-sac-thai den-roi h-full rounded-[18px] border-[1.5px] border-[rgba(233,173,73,0.5)] bg-son" style={{ ["--mau" as string]: n.mau }}>
                    <div className="h-[8px] rounded-t-[16.5px]" style={{ background: n.mau }} />
                    <div className="flex flex-col gap-[12px] p-[28px]">
                      <p className="text-[13px] font-semibold leading-[normal] tracking-[2.34px]" style={{ color: n.mau }}>
                        {LAN_DIEU.filter((x) => x.nhom === m).length} LÀN ĐIỆU
                      </p>
                      <h3 className="font-serif text-[26px] font-bold leading-[1.2] text-nhat">{n.tieuDe}</h3>
                      <p className="text-[15px] leading-[1.7] text-kem">{n.moTa}</p>
                      <p className="text-[14px] leading-[1.5] text-vang">{n.bai}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= LẦN ĐẦU NGHE CHÈO ================= */}
      <section className="border-y-[10px] border-[#d3283c] bg-giay py-[72px] lg:py-[80px]">
        <div className="khung flex flex-col items-center gap-[28px] lg:gap-[36px]">
          <p data-hien className="text-center text-[14px] font-semibold leading-[normal] tracking-[3.36px] text-do">
            LẦN ĐẦU NGHE CHÈO?
          </p>
          <h2 data-hien="to" className="text-center font-thu-phap text-[42px] font-bold leading-[1.2] text-do sm:text-[52px] lg:text-[60px]">
            Ba điều giúp bạn nghe ra cái hay
          </h2>
          <div className="grid w-full gap-[24px] md:grid-cols-3">
            {MEO.map((x, i) => (
              <div key={x.so} data-hien style={{ ["--tre" as string]: i }}>
                <div className="the-giay flex h-full flex-col gap-[10px] rounded-[16px] border border-[rgba(167,18,10,0.25)] bg-[rgba(255,255,255,0.45)] p-[28px]">
                  <p className="font-serif text-[40px] font-bold leading-[normal] text-[#d3283c]">{x.so}</p>
                  <h3 className="font-serif text-[22px] font-bold leading-[normal] text-chu">{x.ten}</h3>
                  <p className="text-[16px] leading-[1.7] text-chu">{x.moTa}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <DocTiep
        the={[
          { nhan: "QUAY LẠI", ten: "← Âm thanh Chèo", moTa: "Ba không gian: làn điệu, dàn nhạc, nhịp phách.", href: "/am-thanh" },
          { nhan: "AI ĐỆM CHO LỜI CA ẤY?", ten: "Dàn nhạc Chèo cổ truyền →", moTa: "Trống đế, đàn nhị, đàn nguyệt, sáo trúc, thanh la.", href: "/am-thanh/dan-nhac" },
        ]}
      />
    </main>
  );
}
