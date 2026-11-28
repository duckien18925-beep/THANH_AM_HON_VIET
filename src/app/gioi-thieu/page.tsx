import type { Metadata } from "next";
import Link from "next/link";
import BuiVang from "@/components/BuiVang";
import BaChang from "@/components/gioi-thieu/BaChang";

/* Trang GIỚI THIỆU – dựng theo Figma (khung 3061:61365 "GIỚI THIỆU • Bản cải tiến", rộng 1440). */

export const metadata: Metadata = {
  title: "Giới thiệu dự án",
  description: "Thanh Âm Hồn Việt – bảo tàng số kể lại Chèo bằng câu chuyện, hình ảnh, âm thanh và trải nghiệm.",
};

function Hat({ co = 9, mau = "bg-vang" }: { co?: number; mau?: string }) {
  return <span aria-hidden className={`block shrink-0 rotate-45 ${mau}`} style={{ width: co, height: co }} />;
}

function HoaVan({ dai = 160 }: { dai?: number }) {
  return (
    <div className="hoa-van-gt flex items-center gap-[14px]" aria-hidden>
      <span className="h-px" style={{ width: dai, background: "linear-gradient(90deg, rgba(239,199,103,0) 0%, #efc767 100%)" }} />
      <Hat />
      <span className="h-px" style={{ width: dai, background: "linear-gradient(90deg, #efc767 0%, rgba(239,199,103,0) 100%)" }} />
    </div>
  );
}

function DongNho({ children, mau = "text-vang" }: { children: React.ReactNode; mau?: string }) {
  return <p className={`text-[13px] font-semibold leading-[normal] tracking-[1.56px] ${mau}`}>{children}</p>;
}

const TU_KINH = [
  { so: "01", icon: "/gioi-thieu/icon-sach.svg", ten: "Tích trò kinh điển", moTa: "Quan Âm Thị Kính, Kim Nham, Lưu Bình – Dương Lễ, Trương Viên… mỗi vở một bài học về đạo lý làng quê.", lk: "Câu chuyện Chèo →", href: "/tac-pham" },
  { so: "02", icon: "/gioi-thieu/icon-mat.svg", ten: "Nhân vật và trang phục", moTa: "Năm tuyến vai Sinh, Lão, Hề, Đào, Mụ và bảy loại trang phục sân khấu.", lk: "Thế giới Chèo →", href: "/nhan-vat" },
  { so: "03", icon: "/gioi-thieu/icon-trong.svg", ten: "Làn điệu và nhạc cụ", moTa: "Trống, đàn nguyệt, đàn nhị, sáo trúc và những làn điệu được trao truyền qua nhiều đời.", lk: "Khám phá Chèo →", href: "/am-thanh" },
];

const BA_VIEC = [
  { icon: "/gioi-thieu/icon-gin-giu.svg", ten: "Gìn giữ", moTa: "Lưu lại giá trị văn hoá của nghệ thuật Chèo truyền thống, để những ký ức ấy không phai đi.", trong: "Kho tư liệu nhân vật, trang phục và tích trò." },
  { icon: "/gioi-thieu/icon-ket-noi.svg", ten: "Kết nối", moTa: "Thu hẹp khoảng cách giữa Chèo và thế hệ trẻ bằng ngôn ngữ của hôm nay.", trong: "Lật thẻ bí mật, thử làm người cầm chầu, trắc nghiệm “Bạn là vai nào?”." },
  { icon: "/gioi-thieu/icon-lan-toa.svg", ten: "Lan toả", moTa: "Để Chèo tiếp tục được biết đến, tìm hiểu và chia sẻ trong đời sống đương đại.", trong: "Thẻ kết quả để chia sẻ, lịch diễn các nhà hát và lớp học Chèo." },
];

const CON_SO = [
  { so: "~10", don: "thế kỷ", moTa: "Chèo hình thành và phát triển gắn với làng quê đồng bằng Bắc Bộ." },
  { so: "14", don: "tỉnh, thành", moTa: "Cùng tham gia hồ sơ “Nghệ thuật Chèo” được trình UNESCO năm 2024." },
  { so: "10", don: "nhà hát, đơn vị nghệ thuật", moTa: "Trên khắp miền Bắc vẫn đang biểu diễn và truyền dạy Chèo." },
];

const THANH_VIEN = [
  { ten: "Đồng Đức Trung Kiên", tat: "TK" },
  { ten: "Phạm Uyên Nhi", tat: "UN" },
  { ten: "Hoàng Ngọc Bích", tat: "NB" },
  { ten: "Nguyễn Tuyết Mai", tat: "TM" },
  { ten: "Thái Trung Tuấn", tat: "TT" },
];

const NEN_SON_MAI =
  "radial-gradient(50% 50% at 50% 50%, rgba(122,18,8,1) 0%, rgba(90,12,5,1) 27.5%, rgba(58,5,2,1) 55%, rgba(28,2,1,1) 100%)";

export default function GioiThieu() {
  return (
    <main className="overflow-x-clip">
      {/* ================= HERO ================= */}
      <section
        className="relative overflow-hidden pb-[96px] pt-[56px] lg:h-[717px] lg:pb-0 lg:pt-[96px]"
        style={{
          background:
            "linear-gradient(180deg, rgba(74,6,3,0) 78%, #4a0603 100%), radial-gradient(70% 85% at 42% 58%, #a7120a 0%, #7d0d07 48%, #5a0904 100%)",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/gioi-thieu/trong-dong-do.png" alt="" aria-hidden data-thi-sai="-0.15" className="trong-dong-xoay pointer-events-none absolute left-[-170px] top-[-150px] size-[717px] max-w-none opacity-[0.45]" />
        <BuiVang />
        <div className="khung relative flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex flex-col items-start lg:w-[690px]">
            <nav aria-label="Đường dẫn" className="vao-len flex items-center gap-[12px] text-[13px] font-semibold leading-[normal] tracking-[1.56px]">
              <Link href="/" className="text-[rgba(247,242,232,0.6)] transition-colors hover:text-nhat">
                SẢNH CHÍNH
              </Link>
              <Hat co={6} mau="bg-[rgba(239,199,103,0.6)]" />
              <span className="text-vang" aria-current="page">
                GIỚI THIỆU DỰ ÁN
              </span>
            </nav>
            <h1
              className="vao-len mt-[18px] font-serif text-[40px] font-bold leading-[1.05] text-nhat sm:text-[64px] lg:text-[78px]"
              style={{ ["--tre" as string]: 1 }}
            >
              Đưa Chèo bước vào
              <br />
              không gian số
            </h1>
            <p className="vao-len mt-[26px] max-w-[520px] text-[17px] leading-[1.6] text-kem lg:text-[19px]" style={{ ["--tre" as string]: 2 }}>
              Một bảo tàng số kể lại Chèo bằng câu chuyện, hình ảnh, âm thanh và những trải nghiệm bạn tự tay khám phá.
            </p>
            <div className="vao-len mt-[38px] flex flex-wrap items-center gap-[28px]" style={{ ["--tre" as string]: 3 }}>
              <a
                href="#cau-chuyen"
                className="nut-dat-vang flex h-[48px] w-[320px] max-w-full items-center justify-center rounded-[50px] border border-[#b78c41] text-[16px] font-semibold leading-[29px] text-son"
                style={{ backgroundImage: "linear-gradient(108.54deg, #b78c41 0%, #fff0a7 50%, #e9ad49 100%)" }}
              >
                Đọc câu chuyện của chúng tôi
              </a>
              <Link href="/" className="lien-ket-gach flex flex-col gap-[3px] text-[16px] font-semibold leading-[normal] text-nhat">
                Vào Sảnh chính →
                <span className="gach h-px w-full bg-[rgba(239,199,103,0.6)]" aria-hidden />
              </Link>
            </div>
            <div
              className="vao-len mt-[52px] flex w-full max-w-[560px] flex-wrap gap-x-[28px] gap-y-2 border-t border-[rgba(239,199,103,0.3)] pt-[20px] text-[14px] leading-[normal] text-[rgba(247,242,232,0.72)]"
              style={{ ["--tre" as string]: 4 }}
            >
              <p>
                <span className="font-semibold text-vang">5</span> sinh viên Truyền thông đa phương tiện
              </p>
              <p>
                <span className="font-semibold text-vang">2026</span> năm thực hiện
              </p>
            </div>
          </div>

          <figure className="vao-len flex w-full flex-col gap-[12px] lg:mt-[86px] lg:w-[526px]" style={{ ["--tre" as string]: 2 }}>
            <div className="khung-tranh rounded-[22px] border border-[rgba(239,199,103,0.55)] bg-[rgba(43,4,2,0.25)] p-[8px]">
              <div className="khung-anh relative aspect-[508/243] overflow-hidden rounded-[15px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/gioi-thieu/tranh-minh-hoa.png" alt="Tranh minh hoạ Thanh Âm Hồn Việt: hai cô đào cầm quạt, chú hề và cổng đình" className="absolute inset-0 size-full object-cover" />
              </div>
            </div>
            <figcaption className="text-[13px] leading-[normal] text-[rgba(247,242,232,0.6)]">Tranh minh hoạ “Thanh Âm Hồn Việt” của nhóm thực hiện</figcaption>
          </figure>
        </div>
      </section>

      {/* ================= CÂU CHUYỆN HÌNH THÀNH ================= */}
      <section id="cau-chuyen" className="scroll-mt-[120px] bg-tram pb-[40px] pt-[40px] lg:pb-0">
        <div className="khung flex flex-col gap-10 lg:flex-row lg:gap-[64px]">
          <div className="flex flex-col items-start gap-[22px] pt-[24px] lg:w-[460px] lg:shrink-0" data-hien="trai">
            <DongNho>CÂU CHUYỆN HÌNH THÀNH</DongNho>
            <p className="font-serif text-[34px] font-medium italic leading-[1.3] text-nhat lg:text-[42px]">
              “Có những giá trị văn hoá không mất đi, chỉ dần trở nên xa lạ.”
            </p>
            <div className="flex items-center gap-[14px]" aria-hidden>
              <span className="h-px w-[80px]" style={{ background: "linear-gradient(90deg, rgba(239,199,103,0) 0%, #efc767 100%)" }} />
              <Hat />
            </div>
            <p className="text-[14px] leading-[normal] text-[rgba(247,242,232,0.6)]">Di chuột vào từng chặng để đọc thêm.</p>
          </div>
          <BaChang />
        </div>
      </section>

      {/* ================= ẢNH SÂN ĐÌNH (bắc cầu sang nền giấy) ================= */}
      <section
        className="relative px-0 pt-[48px] lg:pt-[64px]"
        style={{ background: "linear-gradient(180deg, #4a0603 0%, #4a0603 54.49%, #f1e4c6 54.5%, #f1e4c6 100%)" }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/gioi-thieu/mep-giay-tren.svg" alt="" aria-hidden className="pointer-events-none absolute left-0 top-[54.49%] h-[30px] w-full -translate-y-[28px]" />
        <figure
          data-hien="man"
          className="khung khung-san-dinh relative rounded-[24px] p-[12px] shadow-[0px_30px_60px_rgba(0,0,0,0.35)]"
          style={{ background: "linear-gradient(90deg, #b78c41 0%, #fff0a7 50%, #e9ad49 100%)" }}
        >
          <div className="khung-anh relative aspect-[1256/588] overflow-hidden rounded-[14px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/gioi-thieu/san-dinh.png"
              alt="Buổi diễn Chèo về đêm trên sân đình, chiếu trải giữa sân, khán giả ngồi vây quanh"
              className="absolute max-w-none"
              style={{ height: "153.79%", left: "-8.68%", top: "-14.19%", width: "117.4%" }}
            />
          </div>
          <figcaption className="flex flex-wrap items-start justify-between gap-x-6 gap-y-1 px-[8px] pb-[2px] pt-[12px] leading-[normal] text-[#5a0904]">
            <span className="font-serif text-[17px] font-bold">Sân đình – nơi Chèo bắt đầu</span>
            <span className="text-[14px]">Chiếu trải giữa sân, khán giả ngồi vây quanh</span>
          </figcaption>
        </figure>
      </section>

      {/* ================= MỘT BẢO TÀNG KHÔNG CÓ TỦ KÍNH ================= */}
      <section className="bg-giay pb-[80px] pt-[72px] lg:pb-[110px] lg:pt-[96px]">
        <div className="khung flex flex-col gap-[48px]">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:gap-[56px]" data-hien>
            <div className="flex flex-col gap-[14px] text-do lg:w-[470px] lg:shrink-0">
              <DongNho mau="text-do">BẢO TÀNG SỐ “CHÈO”</DongNho>
              <h2 className="font-serif text-[38px] font-bold leading-[1.15] lg:text-[48px]">Một bảo tàng không có tủ kính</h2>
            </div>
            <div className="flex min-w-0 flex-1 flex-col gap-[14px] text-[16px] leading-[1.7] text-chu lg:text-[17px]">
              <p>Bảo tàng lưu giữ và kể lại những giá trị của nghệ thuật sân khấu truyền thống: từ tích trò kinh điển, hệ thống nhân vật đến làn điệu và nghệ thuật hoá trang.</p>
              <p>Ở đây, Chèo không nằm sau lớp kính trưng bày. Di sản được mở ra qua những trải nghiệm, để mỗi người lắng nghe, cảm nhận và tìm thấy sợi dây nối với cội nguồn văn hoá dân tộc.</p>
            </div>
          </div>
          <div className="grid gap-[24px] md:grid-cols-3">
            {TU_KINH.map((t, i) => (
              <div key={t.so} data-hien="to" style={{ ["--tre" as string]: i }}>
                <Link
                  href={t.href}
                  className="the-giay flex h-full flex-col gap-[12px] rounded-[18px] border border-[rgba(167,18,10,0.25)] bg-[rgba(255,255,255,0.55)] px-[26px] pb-[24px] pt-[28px]"
                >
                  <span className="flex items-start justify-between">
                    <span className="vong-icon-giay flex size-[56px] items-center justify-center rounded-[28px] border-[1.5px] border-[#d9ae5a] bg-gradient-to-b from-[#faeed1] to-[#f4d895]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={t.icon} alt="" width={30} height={30} className="size-[30px]" />
                    </span>
                    <span className="so-mo font-serif text-[56px] font-bold leading-[normal] text-[rgba(167,18,10,0.1)]">{t.so}</span>
                  </span>
                  <span className="font-serif text-[24px] font-bold leading-[normal] text-do">{t.ten}</span>
                  <span className="text-[15.5px] leading-[1.65] text-chu">{t.moTa}</span>
                  <span className="lien-ket-the mt-auto text-[15px] font-semibold leading-[normal] text-do">{t.lk}</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mép giấy nối sang Mục tiêu */}
      <div className="h-[30px] bg-son" aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/gioi-thieu/mep-giay-duoi.svg" alt="" className="block h-[20px] w-full" />
      </div>

      {/* ================= MỤC TIÊU ================= */}
      <section
        className="relative overflow-hidden pb-[160px] pt-[64px] lg:pb-[230px] lg:pt-[90px]"
        style={{ background: "linear-gradient(180deg, rgba(74,6,3,0) 82%, #4a0603 100%), #780d07" }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/gioi-thieu/trong-dong-do.png" alt="" aria-hidden data-thi-sai="0.15" className="trong-dong-xoay pointer-events-none absolute left-[calc(50%+260px)] top-[40px] size-[717px] max-w-none opacity-[0.5]" />
        <div className="khung relative flex flex-col items-center gap-[44px]">
          <div className="flex flex-col items-center gap-[44px]" data-hien>
            <DongNho>MỤC TIÊU</DongNho>
            <p className="max-w-[980px] text-balance text-center font-serif lg:[text-wrap:wrap] text-[30px] font-bold leading-[1.3] text-nhat sm:text-[36px] lg:text-[44px]">
              Để Chèo không chỉ được lưu giữ, mà tiếp tục được biết đến, khám phá và yêu mến trong đời sống hôm nay.
            </p>
            <HoaVan />
          </div>
          <div className="grid w-full max-w-[1040px] gap-[32px] md:grid-cols-2 md:gap-[48px]">
            {[
              ["Đến gần người trẻ hơn", "Đưa Chèo đến gần công chúng, đặc biệt là thế hệ trẻ, bằng cách tiếp cận trực quan, sinh động và hợp với thói quen xem nội dung trên môi trường số."],
              ["Giữ gốc, mở đường", "Gìn giữ giá trị truyền thống, thu hẹp khoảng cách giữa Chèo và công chúng hôm nay, để câu chuyện và nhân vật của Chèo tiếp tục được khám phá, lan toả."],
            ].map(([ten, moTa], i) => (
              <div key={ten} className="flex flex-col gap-[10px]" data-hien={i === 0 ? "trai" : "phai"} style={{ ["--tre" as string]: i }}>
                <h3 className="font-serif text-[24px] font-bold leading-[normal] text-vang">{ten}</h3>
                <p className="text-[16px] leading-[1.7] text-kem">{moTa}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= Ý NGHĨA · VÌ SAO LÀ LÚC NÀY ================= */}
      <section className="pb-[160px] pt-[24px] lg:pb-[216px]" style={{ background: "linear-gradient(180deg, rgba(120,13,7,0) 90%, #780d07 100%), #4a0603" }}>
        <div className="khung flex flex-col items-center gap-[44px]">
          <div className="flex flex-col items-center gap-[12px] text-center" data-hien>
            <DongNho>Ý NGHĨA</DongNho>
            <h2 className="font-serif text-[34px] font-bold leading-[1.2] text-nhat lg:text-[48px] lg:leading-[normal]">Ba việc chúng tôi muốn làm với Chèo</h2>
          </div>
          <div className="grid w-full gap-[24px] md:grid-cols-3">
            {BA_VIEC.map((v, i) => (
              <div key={v.ten} data-hien="to" style={{ ["--tre" as string]: i }}>
                <div className="the-son-mai flex h-full flex-col gap-[14px] rounded-[20px] border border-[rgba(233,173,73,0.5)] px-[28px] py-[32px]" style={{ background: NEN_SON_MAI }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={v.icon} alt="" width={44} height={44} className="icon-son-mai size-[44px]" />
                  <h3 className="ten-the font-serif text-[28px] font-bold leading-[normal] text-nhat">{v.ten}</h3>
                  <p className="text-[15.5px] leading-[1.7] text-kem">{v.moTa}</p>
                  <div className="flex flex-col gap-[4px] border-t border-[rgba(233,173,73,0.35)] pt-[14px]">
                    <p className="text-[12px] font-semibold leading-[normal] tracking-[1.44px] text-vang">TRONG BẢO TÀNG</p>
                    <p className="text-[14px] leading-[1.6] text-[rgba(247,242,232,0.8)]">{v.trong}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="pb-[8px] pt-[40px]" data-hien>
            <HoaVan />
          </div>
          <h2 className="font-serif text-[32px] font-bold leading-[normal] text-nhat lg:text-[38px]" data-hien>
            Vì sao là lúc này?
          </h2>
          <div className="grid w-full gap-[32px] md:grid-cols-3 md:gap-[24px]">
            {CON_SO.map((c, i) => (
              <div key={c.don} className="con-so-gt flex flex-col items-center gap-[6px] text-center" data-hien style={{ ["--tre" as string]: i }}>
                <span data-dem={c.so} className="so font-serif text-[60px] font-bold leading-[normal] text-vang">{c.so}</span>
                <span className="text-[16px] font-semibold leading-[normal] text-nhat">{c.don}</span>
                <span className="max-w-[300px] text-[14.5px] leading-[1.6] text-[rgba(247,242,232,0.8)]">{c.moTa}</span>
              </div>
            ))}
          </div>
          <p className="max-w-[875px] text-center text-[12.5px] lg:max-w-none lg:whitespace-nowrap leading-[1.5] text-[rgba(247,242,232,0.55)]" data-hien>
            Nguồn: Văn bản 2082/VPCP-KGVX ngày 29/3/2024 của Văn phòng Chính phủ (qua VietnamPlus, Báo Nhân Dân); tổng hợp của nhóm thực hiện.
          </p>
        </div>
      </section>

      {/* ================= NHÓM THỰC HIỆN ================= */}
      <section className="-mb-[8px] pb-[140px] pt-[16px] lg:pb-[214px]" style={{ background: "linear-gradient(180deg, rgba(126,41,44,0) 86%, #7e292c 100%), #780d07" }}>
        <div className="khung flex flex-col items-center gap-[40px]">
          <div className="flex flex-col items-center gap-[14px] text-center" data-hien>
            <DongNho>NHÓM THỰC HIỆN</DongNho>
            <h2 className="font-serif text-[36px] font-bold leading-[normal] text-nhat lg:text-[48px]">Những người trải chiếu</h2>
            <p className="max-w-[720px] text-[16px] leading-[1.7] text-kem lg:text-[17px]">
              Chúng mình là nhóm sinh viên Truyền thông đa phương tiện. Không biết hát Chèo, chúng mình chọn cách làm bảo tàng này để các bạn trẻ có dịp ngồi xuống, xem và lắng nghe làn điệu Chèo truyền thống.
            </p>
          </div>
          <div
            className="grid w-full grid-cols-2 gap-x-[20px] gap-y-8 rounded-[16px] border border-[rgba(233,173,73,0.4)] bg-[rgba(201,160,85,0.16)] px-[24px] pb-[30px] pt-[36px] sm:grid-cols-3 lg:grid-cols-5"
            data-hien
          >
            {THANH_VIEN.map((t) => (
              <div key={t.tat} className="thanh-vien flex flex-col items-center gap-[10px] text-center">
                <span
                  className="anh-dai-dien flex size-[96px] items-center justify-center rounded-[48px] font-serif text-[26px] font-bold leading-[normal] text-[#780d07] shadow-[0px_0px_0px_5px_rgba(240,199,102,0.18)]"
                  style={{ background: "linear-gradient(90deg, #b78c41 0%, #fff0a7 50%, #e9ad49 100%)" }}
                >
                  {t.tat}
                </span>
                <span className="ten-the font-serif text-[16px] font-bold leading-[normal] text-nhat">{t.ten}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
