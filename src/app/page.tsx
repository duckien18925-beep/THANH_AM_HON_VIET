import Link from "next/link";
import BuiVang from "@/components/BuiVang";
import TieuDeMuc from "@/components/TieuDeMuc";

/* Trang SẢNH – dựng theo Figma (khung 3061:6551, rộng 1440).
   Mọi cỡ chữ, màu, khoảng cách ở màn ≥1024px (lg) lấy đúng số đo trong Figma;
   màn nhỏ hơn thì thu gọn để vẫn đọc được trên điện thoại. */

type Anh = { src: string; style?: React.CSSProperties; cover?: boolean };

/* Cắt ảnh đúng như khung ảnh trong Figma (vị trí, tỉ lệ phần trăm). */
function AnhCat({ src, style, cover, alt }: Anh & { alt: string }) {
  return cover ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} loading="lazy" className="absolute inset-0 size-full object-cover" />
  ) : (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} loading="lazy" className="absolute max-w-none" style={style} />
  );
}

function MuiTen({ trai = false }: { trai?: boolean }) {
  return (
    <span className={`relative block h-0 w-[13px] shrink-0 ${trai ? "rotate-180" : ""}`} aria-hidden>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/sanh/mui-ten-phai.svg" alt="" className="absolute left-[-1px] top-[-5.77px] h-[11.55px] w-[19.77px] max-w-none" />
    </span>
  );
}

/* Nút viền vàng đất (Component 2 trong Figma) */
function NutVien({ href, children, muiTen = false, rong = 214 }: { href: string; children: React.ReactNode; muiTen?: boolean; rong?: number }) {
  return (
    <Link
      href={href}
      className="nut-vien flex h-[48px] items-center justify-center gap-[4px] rounded-[32px] border border-[#b78c41] pb-[10px] pl-[13px] pr-[15px] pt-[9px]"
      style={{ width: rong }}
    >
      {muiTen && <MuiTen trai />}
      <span className="whitespace-nowrap text-[16px] font-semibold leading-[29px] text-[#f4d895]">{children}</span>
      {muiTen && <MuiTen />}
    </Link>
  );
}

/* Sảnh/Nút – kiểu Viền */
function NutVang({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="nut-vang inline-flex items-center rounded-[999px] border-[1.5px] border-vang px-[28px] py-[14px] text-[16px] font-semibold leading-[normal] text-vang"
    >
      {children}
    </Link>
  );
}

const MOC = [
  { so: "I", thoi: "Thế kỷ X – XI", ten: "Manh nha từ hội làng", moTa: "Chèo hình thành từ những trò diễn dân gian trong lễ hội nông nghiệp, rồi được đưa vào chốn cung đình thời Đinh – Lê – Lý." },
  { so: "II", thoi: "Thế kỷ XV", ten: "Trở về với sân đình", moTa: "Khi cung đình đề cao nhã nhạc, Chèo trở về làng quê, gắn bó mật thiết với đời sống người nông dân." },
  { so: "III", thoi: "Thế kỷ XVII – XIX", ten: "Thời kỳ hưng thịnh", moTa: "Các phường Chèo nở rộ khắp đồng bằng Bắc Bộ; những tích trò kinh điển được hoàn thiện và lưu truyền." },
  { so: "IV", thoi: "Thế kỷ XX – nay", ten: "Bước lên sân khấu mới", moTa: "Chèo được chuyên nghiệp hóa qua các nhà hát, đoàn nghệ thuật và hôm nay tiếp tục sống trong không gian số." },
];

const GIA_TRI = [
  { so: "01", ten: "Tính nhân văn", moTa: "Đề cao cái thiện, lòng thủy chung, hiếu nghĩa và sự cảm thông với số phận con người." },
  { so: "02", ten: "Tiếng cười trào lộng", moTa: "Qua vai hề, Chèo phê phán thói hư tật xấu bằng tiếng cười hóm hỉnh mà sâu cay." },
  { so: "03", ten: "Ước lệ & cách điệu", moTa: "Một chiếc quạt, một bước đi đủ gợi cả con đường, dòng sông hay cảnh đời." },
  { so: "04", ten: "Hồn cốt làng quê", moTa: "Sinh ra từ sân đình, Chèo lưu giữ lời ăn tiếng nói và nếp nghĩ của người Việt." },
];

const NHAN_VAT: { ten: string; moTa: string; anh: Anh; toi?: boolean }[] = [
  { ten: "SINH", moTa: "Chàng nho sinh hiền lành, chăm đèn sách – hình mẫu người trí thức.", toi: true, anh: { src: "/sanh/nv-sinh.png", style: { height: "100%", left: "-83.65%", top: 0, width: "245.94%" } } },
  { ten: "ĐÀO", moTa: "Người phụ nữ đức hạnh, thủy chung hoặc tinh nghịch, đa tình.", anh: { src: "/sanh/nv-dao.png", style: { height: "100%", left: "0.18%", top: 0, width: "109.2%" } } },
  { ten: "LÃO", moTa: "Bậc cao niên từng trải, khi mẫu mực, khi gàn dở đáng cười.", anh: { src: "/sanh/nv-lao.png", style: { height: "111.7%", left: "-26.45%", top: "-10.26%", width: "137.18%" } } },
  { ten: "HỀ", moTa: "Tiếng cười trào phúng, châm biếm thói hư tật xấu của xã hội.", anh: { src: "/sanh/nv-he.png", style: { height: "100%", left: "-10.57%", top: 0, width: "110.5%" } } },
  { ten: "MỤ", moTa: "Người đàn bà lớn tuổi, khi hiền hậu, khi chua ngoa đanh đá.", anh: { src: "/sanh/nv-mu.png", style: { height: "126.27%", left: "-110.47%", top: "-26.25%", width: "310.23%" } } },
];

const TRANG_PHUC: { ten: string; moTa: string; anh: Anh }[] = [
  { ten: "Trang phục thiếu nữ", moTa: "Áo tứ thân rực rỡ, nón quai thao duyên dáng.", anh: { src: "/sanh/tp-thieu-nu.png", style: { height: "119.21%", left: "0.15%", top: "-4.33%", width: "100%" } } },
  { ten: "Phụ nữ đã có gia đình", moTa: "Gam màu trầm, kín đáo, gợi nếp sống làng quê.", anh: { src: "/sanh/tp-phu-nu.png", style: { height: "107.94%", left: "-68.47%", top: "-7.89%", width: "203.73%" } } },
  { ten: "Trang phục quan lại", moTa: "Áo rộng, mũ quan, đai lưng – uy nghi, bệ vệ.", anh: { src: "/sanh/tp-quan-lai.png", cover: true } },
  { ten: "Trang phục nông dân", moTa: "Mộc mạc, gần gũi với đời sống lao động.", anh: { src: "/sanh/tp-nong-dan.png", style: { height: "100%", left: "-29.52%", top: 0, width: "178.16%" } } },
];

const TAC_PHAM: { ten: string; moTa: string; anh: Anh }[] = [
  { ten: "Quan Âm Thị Kính", moTa: "Bi kịch của nỗi oan và đức nhẫn nhục, hy sinh.", anh: { src: "/sanh/vo-quan-am.png", style: { height: "100%", left: "-38.3%", top: 0, width: "188.82%" } } },
  { ten: "Kim Nham", moTa: "Xúy Vân giả dại – tiếng lòng khao khát tự do.", anh: { src: "/sanh/vo-kim-nham.png", cover: true } },
  { ten: "Trương Viên", moTa: "Ca ngợi lòng hiếu thảo và nghĩa vợ chồng son sắt.", anh: { src: "/sanh/vo-truong-vien.png", cover: true } },
  { ten: "Lưu Bình Dương Lễ", moTa: "Câu chuyện cảm động về tình bạn thủy chung.", anh: { src: "/sanh/vo-luu-binh.png", style: { height: "100%", left: "-36.77%", top: 0, width: "188.65%" } } },
];

const CHU_DE_AM_THANH = [
  { ten: "Dàn nhạc Chèo cổ truyền", moTa: "Trống, đàn nguyệt, đàn nhị, sáo trúc…", href: "/am-thanh/dan-nhac" },
  { ten: "Kho tàng làn điệu", moTa: "Hàng trăm làn điệu mang nhiều sắc thái", href: "/am-thanh/lan-dieu" },
  { ten: "Tiết tấu & nhịp trống", moTa: "Ngôn ngữ nhịp phách của sân đình", href: "/am-thanh#nhip-phach" },
];

/* Sảnh/Thẻ ảnh chú thích */
function TheAnh({ href, ten, moTa, anh, tre = 0 }: { href: string; ten: string; moTa: string; anh: Anh; tre?: number }) {
  return (
    <div data-hien="man" style={{ ["--tre" as string]: tre }}>
    <Link href={href} className="the-anh group flex flex-col gap-[8px]">
      <span className="khung-anh relative block aspect-[302/380] w-full overflow-hidden rounded-[12px] border-[1.5px] border-[rgba(232,198,109,0.7)]">
        <AnhCat {...anh} alt={ten} />
      </span>
      <span className="block h-[8px]" aria-hidden />
      <span className="ten-the font-serif text-[22px] font-bold leading-[1.25] text-[#f0e7d8]">{ten}</span>
      <span className="text-[14px] italic leading-[1.45] text-[#e8c66d]">{moTa}</span>
    </Link>
    </div>
  );
}

export default function Sanh() {
  return (
    <main className="overflow-x-clip">
      {/* ================= HERO ================= */}
      <section className="relative -mt-[23px] h-[600px] lg:h-[777px]" aria-labelledby="tieu-de-sanh">
        {/* Khung sân khấu: ảnh + lớp phủ */}
        <div className="vao-mo absolute inset-x-0 top-0 h-[540px] overflow-hidden rounded-b-[20px] bg-[rgba(72,8,4,0.7)] shadow-[0px_4px_50.9px_21px_rgba(0,0,0,0.2)] lg:h-[709px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/sanh/hero-anh.png"
            alt="Một cảnh diễn Chèo trên sân khấu"
            data-thi-sai="0.12"
            className="anh-hero absolute inset-x-0 -top-[8%] h-[116%] w-full max-w-none object-cover"
          />
        </div>
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[553px] rounded-b-[20px] bg-[rgba(72,8,4,0.7)] lg:h-[722.5px]" />
        <BuiVang className="h-[553px] lg:h-[722.5px]" />

        {/* Vòng logo + mặt hề */}
        <div className="vao-logo vong-sang absolute left-1/2 top-[40px] size-[130px] -translate-x-1/2 lg:top-[68.6px] lg:h-[190.53px] lg:w-[194.47px] lg:translate-x-[calc(-50%+1px)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/sanh/vong-logo.png" alt="" className="absolute inset-0 size-full" />
          <span className="absolute left-[12.57%] top-[18.45%] h-[66.86%] w-[71.75%] overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/sanh/logo-mat.png" alt="" className="absolute left-[-72.46%] top-0 h-full w-[246.67%] max-w-none" />
          </span>
        </div>

        <h1
          id="tieu-de-sanh"
          style={{ ["--tre" as string]: 1 }}
          className="vao-len chu-dat-vang absolute left-1/2 top-[182px] w-[300px] -translate-x-1/2 text-center font-serif text-[44px] font-bold leading-[normal] lg:top-[270px] lg:w-[443.36px] lg:translate-x-[calc(-50%+1.5px)] lg:text-[64px]"
        >
          BẢO TÀNG SỐ
          <br />
          “CHÈO”
        </h1>

        <p style={{ ["--tre" as string]: 2 }} className="vao-len chu-vang-hoa absolute left-1/2 top-[316px] w-[calc(100%-32px)] -translate-x-1/2 text-center font-thu-phap text-[28px] font-bold leading-[normal] lg:top-[466px] lg:w-[1189px] lg:translate-x-[calc(-50%+1.5px)] lg:text-[40px]">
          “Từ sân khấu truyền thống đến không gian số”
        </p>

        <div style={{ ["--tre" as string]: 3 }} className="vao-len absolute left-1/2 top-[392px] -translate-x-1/2 lg:top-[556px] lg:translate-x-[calc(-50%+1.5px)]">
          <NutVien href="#gioi-thieu" muiTen rong={215.64}>
            Bắt đầu tham quan
          </NutVien>
        </div>

        {/* Dải hoa văn dưới sân khấu – lặp ngang tràn hết màn hình (ở màn 1440 khớp vị trí Figma) */}
        <div
          className="dai-hoa-van absolute left-1/2 top-[520px] h-[35px] w-[20000px] -translate-x-1/2 bg-[url(/sanh/dai-hoa-van-lap.png)] bg-[length:727.5px_35px] bg-repeat-x lg:top-[705px]"
          style={{ backgroundPosition: "9275px 0" }}
          aria-hidden
        />
      </section>

      {/* ================= LỜI MỞ + GIỚI THIỆU ================= */}
      <section id="gioi-thieu" className="scroll-mt-[120px] pt-[48px] lg:pt-[73px]" aria-labelledby="tieu-de-bao-tang">
        <div className="khung flex flex-col items-center">
          <TieuDeMuc tieuDe="BẢO TÀNG SỐ “CHÈO”" id="tieu-de-bao-tang" />
          <p data-hien style={{ ["--tre" as string]: 1 }} className="mt-[10px] max-w-[1080px] text-center font-thu-phap text-[28px] font-bold leading-[1.2] text-[#f0e7d8] lg:text-[40px]">
            “Ăn no rồi lại nằm khoèo
            <br />
            Nghe giục trống chèo bế bụng đi xem”
          </p>
          <p data-hien style={{ ["--tre" as string]: 2 }} className="mt-[4px] w-full max-w-[1080px] text-right text-[14px] leading-[normal] text-[rgba(240,231,216,0.8)] lg:pr-[168px]">
            -Ca dao, dân gian Việt Nam-
          </p>
        </div>

        <div className="khung mt-[24px] flex flex-col gap-[32px] lg:mt-[16px] lg:flex-row lg:gap-[58px] lg:pl-[6px]">
          <div data-hien="man" className="w-full shrink-0 lg:w-[620px]">
          <div className="anh-gioi-thieu khung-anh relative aspect-[620/489] w-full shrink-0 overflow-hidden rounded-[16px] border-2 border-[rgba(239,199,103,0.7)] shadow-[0px_20px_40px_rgba(26,0,0,0.45)] lg:h-[489px] lg:w-[620px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/sanh/anh-san-khau.png" alt="Nghệ nhân Chèo trong vai diễn, khăn đỏ, vác đòn gánh" className="absolute inset-0 size-full object-cover" />
          </div>
          </div>
          <div className="flex min-w-0 flex-col gap-[28px] lg:w-[596px] lg:pt-[30px]">
            <div data-hien style={{ ["--tre" as string]: 1 }} className="text-[16px] leading-[1.65] text-[rgba(240,231,216,0.92)] lg:text-[18px]">
              <p>
                Bảo tàng số Chèo là không gian lưu giữ và tái hiện toàn diện di sản sân khấu truyền thống: từ những tích trò kinh điển, hệ thống nhân vật mẫu mực, đến những điệu hát, làn khói sương và nét vẽ khắc họa độc bản.
              </p>
              <p>
                Tại đây, mỗi màn diễn không chỉ là ký ức nằm lại sau tủ kính, mà còn tiếp tục sống trong những trải nghiệm khám phá. Người xem được mời gọi bước qua ranh giới thời gian để lắng nghe, cảm nhận và tìm hiểu sâu hơn về cội nguồn văn hóa dân tộc.
              </p>
            </div>
            <div data-hien style={{ ["--tre" as string]: 2 }} className="flex flex-wrap gap-x-[40px] gap-y-4">
              {[
                ["7", "Trang phục tiêu biểu"],
                ["7", "Làn điệu tiêu biểu"],
                ["4", "Vở chèo tiêu biểu"],
              ].map(([so, nhan]) => (
                <div key={nhan} className="con-so flex flex-col gap-[2px] border-l-2 border-[rgba(239,199,103,0.6)] pl-[16px]">
                  <span data-dem={so} className="font-serif text-[48px] font-bold leading-[normal] text-vang lg:text-[64px]">{so}</span>
                  <span className="text-[14px] leading-[normal] text-[rgba(240,231,216,0.85)]">{nhan}</span>
                </div>
              ))}
            </div>
            <div data-hien style={{ ["--tre" as string]: 3 }} className="flex flex-wrap gap-[16px]">
              <NutVien href="/lich-su" muiTen>
                Bắt đầu tham quan
              </NutVien>
              <NutVien href="/am-thanh/lan-dieu">Nghe thử làn điệu</NutVien>
            </div>
          </div>
        </div>
      </section>

      {/* ================= LỊCH SỬ HÌNH THÀNH ================= */}
      <section
        className="relative mt-[56px] overflow-hidden pb-[96px] pt-[96px] lg:mt-[63px] lg:h-[788px] lg:pb-0 lg:pt-[136px]"
        style={{ background: "linear-gradient(180deg, rgba(74,6,3,0.9) 0%, rgba(43,4,2,0.95) 100%)" }}
        aria-labelledby="tieu-de-lich-su"
      >
        {/* Hoạ tiết trống đồng hai bên (đã gồm độ mờ 20% của Figma) */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/sanh/trong-dong.png" alt="" aria-hidden data-thi-sai="0.1" className="pointer-events-none absolute right-0 top-[18.36px] h-[734.47px] w-[368px] max-w-none" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/sanh/trong-dong.png" alt="" aria-hidden data-thi-sai="-0.1" className="pointer-events-none absolute left-0 top-[18.36px] h-[734.47px] w-[368px] max-w-none rotate-180" />

        <div className="khung relative">
          <TieuDeMuc dongNho="HÀNH TRÌNH NGHÌN NĂM" tieuDe="LỊCH SỬ HÌNH THÀNH" id="tieu-de-lich-su" />
          <ol className="relative mx-auto mt-[48px] grid max-w-[1278px] gap-[40px] sm:grid-cols-2 lg:mt-[64px] lg:flex lg:gap-[66px]">
            <span data-hien className="duong-noi absolute left-[135px] top-[31px] hidden h-[2px] w-[1010px] bg-[rgba(239,199,103,0.5)] lg:block" aria-hidden />
            {MOC.map((m, i) => (
              <li key={m.so} data-hien style={{ ["--tre" as string]: i }} className="relative lg:w-[270px] lg:shrink-0">
                <Link href="/lich-su" className="moc flex flex-col items-center gap-[14px] text-center">
                  <span className="dau-moc flex size-[64px] items-center justify-center rounded-[32px] border-2 border-vang bg-son font-serif text-[24px] font-bold leading-[normal] text-vang">
                    {m.so}
                  </span>
                  <span className="the-moc -mx-[18px] -mb-[20px] -mt-[14px] flex flex-col items-center gap-[14px] rounded-[18px] border border-transparent px-[18px] pb-[20px] pt-[14px]">
                    <span className="nhan-thoi rounded-[999px] bg-[#dc311b] px-[16px] py-[6px] text-[13px] font-semibold leading-[normal] text-[#f0e7d8]">{m.thoi}</span>
                    <span className="ten-the font-serif text-[24px] font-bold leading-[normal] text-[#f0e7d8]">{m.ten}</span>
                    <span className="text-[16px] leading-[26px] text-[rgba(240,231,216,0.8)]">{m.moTa}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ================= GIÁ TRỊ VĂN HOÁ ================= */}
      <section className="pb-[56px] pt-[56px] lg:pb-[27px] lg:pt-[27px]" aria-labelledby="tieu-de-gia-tri">
        <div className="khung">
          <TieuDeMuc dongNho="BẢN SẮC DI SẢN" tieuDe="GIÁ TRỊ VĂN HOÁ" id="tieu-de-gia-tri" />
          <div className="mt-[40px] grid gap-[24px] sm:grid-cols-2 lg:mt-[56px] lg:grid-cols-4">
            {GIA_TRI.map((g, i) => (
              <div key={g.so} data-hien="to" style={{ ["--tre" as string]: i }}>
              <Link
                href="/van-hoa"
                className="the-gia-tri flex h-full flex-col gap-[14px] rounded-[16px] border border-[rgba(239,199,103,0.45)] bg-[rgba(90,9,4,0.7)] px-[28px] pb-[36px] pt-[32px]"
              >
                <span className="so-vang self-start font-serif text-[64px] font-bold leading-[normal] text-vang">{g.so}</span>
                <span className="gach-vang h-[2px] w-[40px] bg-vang" aria-hidden />
                <span className="ten-the font-serif text-[24px] font-bold leading-[1.25] text-[#f0e7d8]">{g.ten}</span>
                <span className="text-[15px] leading-[1.55] text-[rgba(240,231,216,0.82)]">{g.moTa}</span>
              </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= NHÂN VẬT ================= */}
      <section className="bg-[rgba(74,6,3,0.55)] pb-[80px] pt-[80px] lg:pb-[112px] lg:pt-[104px]" aria-labelledby="tieu-de-nhan-vat">
        <div className="khung flex flex-col items-center">
          <TieuDeMuc dongNho="VAI DIỄN" tieuDe="NHÂN VẬT" id="tieu-de-nhan-vat" />
          <p data-hien className="mt-[48px] max-w-[760px] text-center text-[16px] leading-[1.6] text-[rgba(240,231,216,0.85)] lg:text-[18px]">
            Mỗi vai trong Chèo là một hình mẫu đạo đức và tính cách – được nhận diện qua dáng đi, câu hát và sắc phục.
          </p>
          <div className="mt-[48px] grid w-full grid-cols-2 gap-[16px] sm:grid-cols-3 sm:gap-[24px] lg:grid-cols-5 lg:gap-[30px]">
            {NHAN_VAT.map((n, i) => (
              <div key={n.ten} data-hien="to" style={{ ["--tre" as string]: i }}>
              <Link
                href={`/nhan-vat#${["sinh", "dao", "lao", "he", "mu"][i]}`}
                className="the-nhan-vat relative flex aspect-[232/380] flex-col justify-end gap-[6px] overflow-hidden rounded-[14px] border-[1.5px] border-[rgba(232,198,109,0.7)] px-[16px] pb-[22px] lg:px-[20px]"
              >
                <span className="khung-anh absolute inset-0 overflow-hidden" aria-hidden>
                  <AnhCat {...n.anh} alt="" />
                </span>
                <span
                  className="absolute inset-0"
                  aria-hidden
                  style={{
                    backgroundImage: `${n.toi ? "linear-gradient(90deg, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.2) 100%), " : ""}linear-gradient(180deg, rgba(43,4,2,0) 30%, rgba(43,4,2,0.7) 62%, rgba(43,4,2,0.97) 100%)`,
                  }}
                />
                <span className="ten-the relative font-serif text-[28px] font-bold leading-[normal] text-[#f0e7d8] lg:text-[34px]">{n.ten}</span>
                <span className="relative text-[13px] leading-[1.45] text-[rgba(240,231,216,0.85)] lg:text-[14px]">{n.moTa}</span>
              </Link>
              </div>
            ))}
          </div>
          <div data-hien className="mt-[48px]">
            <NutVang href="/nhan-vat">Khám phá thế giới vai diễn &nbsp;→</NutVang>
          </div>
        </div>
      </section>

      {/* ================= TRANG PHỤC ================= */}
      <section className="pb-[64px] pt-[64px] lg:pb-[74px] lg:pt-[42px]" aria-labelledby="tieu-de-trang-phuc">
        <div className="khung flex flex-col items-center">
          <TieuDeMuc dongNho="SẮC MÀU SÂN KHẤU" tieuDe="TRANG PHỤC" id="tieu-de-trang-phuc" />
          <div className="mt-[48px] grid w-full gap-[24px] sm:grid-cols-2 lg:grid-cols-4">
            {TRANG_PHUC.map((t, i) => (
              <TheAnh key={t.ten} href="/trang-phuc" tre={i} {...t} />
            ))}
          </div>
          <div data-hien className="mt-[48px]">
            <NutVang href="/trang-phuc">Xem đủ 7 loại trang phục &nbsp;→</NutVang>
          </div>
        </div>
      </section>

      {/* ================= TÁC PHẨM TIÊU BIỂU ================= */}
      <section className="bg-[rgba(74,6,3,0.55)] pb-[64px] pt-[64px] lg:pb-[59px] lg:pt-[80px]" aria-labelledby="tieu-de-tac-pham">
        <div className="khung">
          <TieuDeMuc dongNho="KHO TÍCH TRÒ" tieuDe="TÁC PHẨM TIÊU BIỂU" co={48} id="tieu-de-tac-pham" />
          <div className="mt-[48px] grid gap-[24px] sm:grid-cols-2 lg:grid-cols-4">
            {TAC_PHAM.map((t, i) => (
              <TheAnh key={t.ten} href={`/tac-pham#${["quan-am-thi-kinh", "kim-nham", "truong-vien", "luu-binh-duong-le"][i]}`} tre={i} {...t} />
            ))}
          </div>
        </div>
      </section>

      {/* ================= THANH ÂM CHÈO ================= */}
      <section className="relative overflow-hidden" aria-labelledby="tieu-de-thanh-am">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/sanh/thanh-am-cheo.png" alt="" aria-hidden data-thi-sai="0.1" className="anh-hero absolute inset-x-0 -top-[10%] h-[120%] w-full object-cover" />
        <BuiVang />
        <div
          className="absolute inset-0"
          aria-hidden
          style={{ background: "linear-gradient(90deg, rgba(43,4,2,0.96) 0%, rgba(43,4,2,0.85) 60%, rgba(43,4,2,0.45) 100%)" }}
        />
        <div className="relative mx-auto flex max-w-[1440px] flex-col gap-[48px] px-4 py-[80px] sm:px-8 lg:min-h-[570px] lg:flex-row lg:items-center lg:gap-[80px] lg:py-[104px] lg:pl-[115px] lg:pr-[120px]">
          <div data-hien="trai" className="flex flex-col items-start gap-[22px] lg:w-[560px] lg:shrink-0">
            <p className="text-[14px] font-semibold leading-[normal] tracking-[3.36px] text-vang">THANH ÂM CHÈO</p>
            <h2 id="tieu-de-thanh-am" className="font-serif text-[44px] font-bold leading-[normal] text-[#f0e7d8] lg:text-[64px]">
              Lắng nghe
              <br />
              Giai điệu Chèo
            </h2>
            <p className="text-[16px] leading-[1.65] text-[rgba(240,231,216,0.88)] lg:w-[560px] lg:text-[18px]">
              Từ tiếng trống chầu rộn rã, cây nhị réo rắt đến những làn điệu sử rầu, quá giang – hãy đeo tai nghe và để thanh âm Chèo dẫn lối.
            </p>
            <Link
              href="/am-thanh"
              className="nut-vang-dac rounded-[999px] bg-vang px-[28px] py-[14px] text-[16px] font-semibold leading-[normal] text-[#730f08]"
            >
              Âm thanh &nbsp;→
            </Link>
          </div>
          <div className="flex w-full flex-col gap-[16px] lg:w-[400px] lg:shrink-0">
            {CHU_DE_AM_THANH.map((c, i) => (
              <Link
                key={c.ten}
                data-hien="phai"
                style={{ ["--tre" as string]: i + 1 }}
                href={c.href}
                className="the-am-thanh flex items-center gap-[18px] rounded-[14px] border border-[rgba(239,199,103,0.5)] bg-[rgba(43,4,2,0.55)] px-[24px] py-[18px]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/sanh/icon-play.svg" alt="" width={44} height={44} className="icon-play size-[44px] shrink-0" />
                <span className="flex min-w-0 flex-col gap-[4px]">
                  <span className="ten-the font-serif text-[20px] font-bold leading-[normal] text-[#f0e7d8]">{c.ten}</span>
                  <span className="text-[14px] leading-[normal] text-[rgba(240,231,216,0.8)]">{c.moTa}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
