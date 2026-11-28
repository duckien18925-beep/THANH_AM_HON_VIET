import type { Metadata } from "next";
import Link from "next/link";
import BuiVang from "@/components/BuiVang";
import NamGiaTri from "@/components/van-hoa/NamGiaTri";

/* Trang GIÁ TRỊ VĂN HOÁ – dựng theo Figma (khung 3061:34997 "Giá trị văn hoá • Trang", rộng 1440). */

export const metadata: Metadata = {
  title: "Giá trị văn hoá",
  description: "Chèo – tiếng nói của đời sống: năm giá trị cốt lõi giữ Chèo sống qua mười thế kỷ.",
};

const NOI_BAT = [
  { icon: "/van-hoa/icon-tong-hop.svg", ten: "Nghệ thuật tổng hợp", moTa: "Hát, múa, âm nhạc, diễn xuất và lời thoại hoà vào nhau, tạo nên một hình thức sân khấu đậm tính dân gian.", nguon: "Nguồn: Bộ Văn hoá, Thể thao và Du lịch" },
  { icon: "/van-hoa/icon-cong-dong.svg", ten: "Văn hoá cộng đồng", moTa: "Gắn bó với làng xã, lễ hội và sân đình, Chèo phản ánh môi trường văn hoá và đời sống cộng đồng vùng châu thổ Bắc Bộ.", nguon: "Nguồn: Báo Dân Việt" },
  { icon: "/van-hoa/icon-kho-tang.svg", ten: "Kho tàng truyền thống", moTa: "Tích truyện, nhân vật và làn điệu được lưu truyền qua nhiều thế hệ, góp phần gìn giữ ký ức văn hoá.", nguon: "Nguồn: Báo Ngày Mới" },
];

const DOC_TIEP = [
  { nhan: "QUAY LẠI", ten: "← Lịch sử phát triển", moTa: "Bốn chặng đường từ sân đình đến sân khấu hôm nay.", href: "/lich-su" },
  { nhan: "XEM GIÁ TRỊ ẤY TRONG VỞ DIỄN", ten: "Bốn vở Chèo tiêu biểu →", moTa: "Thị Kính, Súy Vân, Châu Long, Thị Phương – mỗi người một bài học.", href: "/tac-pham" },
];

export default function VanHoa() {
  return (
    <main className="overflow-x-clip">
      {/* ================= HERO ================= */}
      <section className="relative flex min-h-[500px] flex-col items-start justify-end overflow-hidden pb-[56px] lg:h-[600px] lg:pb-[72px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/van-hoa/hero.jpg"
          alt="Các nghệ sĩ Chèo chắp tay trước điện thờ trong một cảnh diễn"
          data-thi-sai="0.12"
          className="anh-hero absolute inset-x-0 -top-[10%] h-[120%] w-full object-cover"
        />
        <div className="absolute inset-0" aria-hidden style={{ background: "linear-gradient(180deg, rgba(43,4,2,0.1) 20%, rgba(58,5,2,0.92) 82%, #780d07 100%)" }} />
        <BuiVang />
        <div className="khung relative flex flex-col items-start gap-[18px]">
          <p className="vao-len text-[12px] font-semibold leading-[normal] tracking-[3.36px] text-vang sm:text-[14px]">KHÁM PHÁ CHÈO · GIÁ TRỊ VĂN HOÁ</p>
          <h1 className="vao-len font-serif text-[42px] font-bold leading-[1.1] text-nhat sm:text-[60px] lg:text-[76px] lg:leading-[normal]" style={{ ["--tre" as string]: 1 }}>
            Chèo – tiếng nói của đời sống
          </h1>
          <p className="vao-len max-w-[720px] text-[16px] leading-[1.7] text-kem lg:text-[19px]" style={{ ["--tre" as string]: 2 }}>
            Chèo kết tinh triết lý nhân sinh của cư dân lúa nước sông Hồng: cái thiện thắng cái ác, tình nghĩa gia đình và xóm làng được tôn vinh, còn tiếng cười trào lộng là cách bày tỏ khát vọng tự do và công bằng.
          </p>
        </div>
      </section>

      {/* ================= TUYÊN NGÔN ================= */}
      <section className="bg-son pb-[80px] pt-[56px] lg:pb-[104px] lg:pt-[72px]">
        <div className="khung flex flex-col items-center gap-[48px]">
          <p className="max-w-[960px] text-balance text-center font-serif text-[30px] font-bold leading-[1.25] text-nhat sm:text-[38px] lg:text-[44px]" data-hien>
            Chèo không chỉ kể chuyện trên sân khấu, mà còn kể lại đời sống của cộng đồng.
          </p>
          <div className="grid w-full gap-[24px] md:grid-cols-3">
            {NOI_BAT.map((n, i) => (
              <div key={n.ten} data-hien="to" style={{ ["--tre" as string]: i }}>
                <div className="the-noi-bat den-roi flex h-full flex-col items-start gap-[10px] rounded-[14px] border border-[rgba(233,173,73,0.55)] bg-[rgba(43,4,2,0.4)] p-[28px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={n.icon} alt="" width={36} height={36} className="icon-son-mai size-[36px]" />
                  <h2 className="font-serif text-[22px] font-bold leading-[normal] text-vang">{n.ten}</h2>
                  <p className="text-[16px] leading-[1.65] text-kem">{n.moTa}</p>
                  <p className="mt-auto text-[13px] leading-[normal] text-[rgba(247,242,232,0.65)]">{n.nguon}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= NĂM GIÁ TRỊ CỐT LÕI ================= */}
      <section className="bg-tram py-[72px] lg:py-[104px]">
        <div className="khung flex flex-col gap-[40px]">
          <div className="flex flex-col gap-[12px]" data-hien>
            <p className="text-[14px] font-semibold leading-[normal] tracking-[3.36px] text-vang">NĂM GIÁ TRỊ CỐT LÕI</p>
            <h2 className="chu-anh-kim font-serif text-[34px] font-bold leading-[1.2] sm:text-[42px] lg:text-[48px] lg:leading-[normal]">
              Điều gì giữ Chèo sống qua mười thế kỷ?
            </h2>
          </div>
          <NamGiaTri />
        </div>
      </section>

      {/* ================= TỤC NGỮ ================= */}
      <section className="flex flex-col items-center gap-[14px] border-y-[10px] border-[#d3283c] bg-giay px-4 py-[72px] text-center lg:py-[88px]">
        <p className="font-thu-phap text-[44px] font-bold leading-[normal] text-do sm:text-[62px]" data-hien="to">
          “Đất có lề, quê có thói.”
        </p>
        <p className="text-[15px] font-semibold leading-[normal] tracking-[1.8px] text-do" data-hien style={{ ["--tre" as string]: 1 }}>
          TỤC NGỮ
        </p>
        <p className="max-w-[640px] text-[16px] leading-[1.7] text-chu lg:text-[17px]" data-hien style={{ ["--tre" as string]: 2 }}>
          Mỗi làng có lề lối, phong tục riêng – và chiếu Chèo chính là nơi những nếp sống ấy được kể lại, giữ gìn và truyền cho thế hệ sau.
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
                <span className="ten-the font-serif text-[24px] font-bold leading-[normal] text-nhat sm:text-[28px]">{d.ten}</span>
                <span className="text-[15px] leading-[normal] text-[rgba(247,242,232,0.85)]">{d.moTa}</span>
              </Link>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
