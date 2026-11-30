import type { Metadata } from "next";
import Link from "next/link";
import NamTuyen from "@/components/nhan-vat/NamTuyen";

/* Trang NHÂN VẬT (Figma 3061:63619, 64812, 66005, 67198, 68391 – mỗi khung là một tuyến, rộng 1440). */

export const metadata: Metadata = {
  title: "Nhân vật",
  description: "Năm tuyến nhân vật trên chiếu Chèo: Sinh, Đào, Lão, Mụ, Hề – tạo hình, hoá trang, lối diễn và đạo cụ.",
};

const DAO_CU = [
  { id: "quat", ten: "Quạt", moTa: "Đạo cụ quen thuộc nhất: tạo động tác, bộc lộ tâm trạng và hỗ trợ diễn xuất.", ai: "Thường thấy ở Đào, Sinh" },
  { id: "gay", ten: "Gậy", moTa: "Gắn với người già, người có tuổi hoặc một số nhân vật đặc thù.", ai: "Lão (gậy trúc của ông Mãng), hề gậy" },
  { id: "sach", ten: "Sách, bút", moTa: "Gợi hình ảnh nho sinh, người có học.", ai: "Sinh" },
  { id: "kiem", ten: "Kiếm, giáo, cờ", moTa: "Xuất hiện ở các nhân vật võ tướng, quân lính.", ai: "Vai võ tướng, quân lính" },
  { id: "khan", ten: "Khăn, nón, đồ dùng sinh hoạt", moTa: "Vừa tạo hình, vừa hỗ trợ hành động sân khấu; ngoài ra còn nhiều vật dụng khác tuỳ tích trò.", ai: "Nhiều tuyến" },
];

const ANH_DAO_CU = [
  { id: "quat", anh: "/nhan-vat/quat.jpg", alt: "Vai Sinh cầm quạt trên sân khấu Chèo", chuThich: "Quạt · Ảnh: Cục Nghệ thuật Biểu diễn", lop: "" },
  { id: "gay", anh: "/nhan-vat/gay.jpg", alt: "Hai chú hề cầm gậy trên sân khấu Chèo", chuThich: "Gậy · Ảnh: Báo Vietnamnet", lop: "pt-[48px]" },
];

const VO_DANH = ["thầy đồ", "phú ông", "thừa tướng", "thư sinh", "hề"];

const CO_TEN = [
  { ten: "Thị Kính", anh: "/nhan-vat/thi-kinh.jpg", moTa: "Người phụ nữ nhẫn nhục, chịu oan khuất mà vẫn thương người." },
  { ten: "Thị Mầu", anh: "/nhan-vat/thi-mau.jpg", moTa: "Cô gái táo bạo, dám bày tỏ tình cảm vượt khuôn phép." },
  { ten: "Xúy Vân", anh: "/nhan-vat/xuy-van.jpg", moTa: "Người vợ giả dại, tóc rũ rượi, tà áo tứ thân bay hoảng loạn." },
];

const THAN_PHAN = [
  { ten: "Áo nâu, váy đụp, vải thô", moTa: "Người nông dân nghèo, như Nô, mẹ Đốp." },
  { ten: "Áo dài lụa, là lượt", moTa: "Người có chức sắc: lý trưởng, chánh tổng, hương hào." },
];

const DOC_TIEP = [
  { nhan: "GẶP NHÂN VẬT TRONG VỞ DIỄN", ten: "← Bốn vở Chèo tiêu biểu", moTa: "Thị Kính, Súy Vân, Châu Long, Thị Phương.", href: "/tac-pham" },
  { nhan: "ĐỌC TIẾP", ten: "Trang phục Chèo →", moTa: "Bảy bộ áo trên chiếu Chèo.", href: "/trang-phuc" },
];

export default function NhanVat() {
  return (
    <main className="overflow-x-clip">
      <NamTuyen />

      {/* ================= ĐẠO CỤ ================= */}
      <section className="bg-son pb-[96px] pt-[8px]">
        <div className="khung flex flex-col gap-[40px]">
          <div className="flex flex-col gap-[20px] lg:flex-row lg:items-end lg:gap-[56px]">
            <div className="flex flex-col gap-[12px] lg:w-[470px] lg:shrink-0" data-hien="trai">
              <p className="text-[13px] font-semibold leading-[normal] tracking-[1.56px] text-vang">ĐẠO CỤ</p>
              <h2 className="font-serif text-[34px] font-bold leading-[1.15] text-nhat lg:text-[48px]">Ít đồ vật, nhiều ý nghĩa</h2>
            </div>
            <p className="flex-1 text-[16px] leading-[1.7] text-kem lg:text-[17px]" data-hien="phai">
              Đạo cụ Chèo ít nhưng giàu tính biểu tượng. Theo lối ước lệ, một vật không cần giống hệt vật thật: qua động tác của diễn viên, nó có thể đại diện cho cả một không gian hay một hành động lớn hơn.
            </p>
          </div>
          {/* rê vào "Quạt" / "Gậy" trong danh sách thì ảnh tương ứng sáng lên */}
          <div className="vung-dao-cu flex flex-col gap-[24px] lg:flex-row lg:items-start">
            <div className="flex items-start gap-[16px] lg:w-[56.25%] lg:shrink-0">
              {ANH_DAO_CU.map((a, i) => (
                <div key={a.id} data-hien="man" style={{ ["--tre" as string]: i }} className={`min-w-0 flex-1 ${a.lop}`}>
                  <div className={`anh-dao-cu anh-${a.id} khung-anh den-roi relative h-[260px] overflow-hidden rounded-[18px] sm:h-[440px]`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={a.anh} alt={a.alt} loading="lazy" className="absolute inset-0 size-full object-cover" />
                  </div>
                  <p className="mt-[8px] text-[12.5px] leading-[normal] text-[rgba(247,242,232,0.6)]">{a.chuThich}</p>
                </div>
              ))}
            </div>
            <ul className="min-w-0 flex-1">
              {DAO_CU.map((d, i) => (
                <li key={d.id} data-hien="phai" style={{ ["--tre" as string]: i }}>
                  <div className={`muc-dao-cu muc-${d.id} flex items-start gap-[16px] border-b border-[rgba(233,173,73,0.28)] px-[4px] py-[18px]`}>
                    <span aria-hidden className="relative h-[18px] w-[14px] shrink-0">
                      <span className="hat-dao-cu absolute left-[2px] top-[9px] size-[10px] rotate-45 bg-vang" />
                    </span>
                    <div className="flex min-w-0 flex-1 flex-col gap-[4px]">
                      <h3 className="ten-the font-serif text-[21px] font-bold leading-[normal] text-nhat">{d.ten}</h3>
                      <p className="text-[15px] leading-[1.6] text-kem">{d.moTa}</p>
                      <p className="text-[13px] leading-[normal] text-vang">{d.ai}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ================= KHI NHÂN VẬT CÓ TÊN RIÊNG ================= */}
      <div aria-hidden className="h-[30px] bg-son">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/trang-phuc/mep-giay-tren.svg" alt="" className="block h-[31px] w-full max-w-none" />
      </div>
      <section className="relative bg-giay pb-[96px] pt-[72px]">
        <div className="khung flex flex-col items-center gap-[28px] lg:gap-[40px]">
          <p data-hien className="text-center text-[13px] font-semibold leading-[normal] tracking-[1.56px] text-do">
            KHI NHÂN VẬT CÓ TÊN RIÊNG
          </p>
          <h2 data-hien className="max-w-[860px] text-center font-serif text-[34px] font-bold leading-[1.15] text-do lg:text-[48px]">
            Từ “thầy đồ, phú ông” đến Thị Kính, Thị Mầu
          </h2>
          <p data-hien className="max-w-[720px] text-center text-[16px] leading-[1.7] text-chu lg:text-[17px]">
            Nhân vật phụ của Chèo có thể lắp vào bất cứ vở nào nên hầu như không có tên riêng. Qua thời gian, một số nhân vật đã thoát khỏi tính ước lệ ấy và trở thành con người có cá tính của riêng mình.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-[10px]">
            {VO_DANH.map((v, i) => (
              <span key={v} data-hien="to" style={{ ["--tre" as string]: i }}>
                <span className="chip-vo-danh block rounded-[999px] border border-dashed border-[rgba(167,18,10,0.45)] px-[14px] py-[8px] text-[14px] leading-[18px] text-[rgba(58,5,2,0.75)]">{v}</span>
              </span>
            ))}
            <span data-hien="trai" style={{ ["--tre" as string]: 6 }} className="text-[22px] leading-[normal] text-do" aria-hidden>
              <span className="mui-ten-ten inline-block">→</span>
            </span>
            <span data-hien="trai" style={{ ["--tre" as string]: 8 }} className="font-serif text-[18px] font-bold leading-[normal] text-do">
              bốn con người có tên
            </span>
          </div>
          <div className="grid w-full gap-[24px] sm:grid-cols-2 lg:grid-cols-3 lg:gap-[40px] xl:gap-[100px]">
            {CO_TEN.map((c, i) => (
              <div key={c.ten} data-hien="man" style={{ ["--tre" as string]: i }}>
                <div className="the-giay the-co-ten flex h-full flex-col rounded-[18px] border border-[rgba(167,18,10,0.25)] bg-[rgba(255,255,255,0.55)]">
                  <div className="khung-anh relative h-[375px] overflow-hidden rounded-t-[17px]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={c.anh} alt={`${c.ten} trên sân khấu Chèo`} loading="lazy" className="absolute inset-0 size-full object-cover" />
                  </div>
                  <div className="flex flex-col gap-[6px] px-[18px] pb-[20px] pt-[18px]">
                    <h3 className="font-serif text-[22px] font-bold leading-[normal] text-do">{c.ten}</h3>
                    <p className="text-[14px] leading-[1.55] text-chu">{c.moTa}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-[12.5px] leading-[normal] text-[rgba(58,5,2,0.6)]">Ảnh: Báo Lào Cai (Thị Mầu), Báo Tin tức (Thị Kính, Xúy Vân). Ảnh Thiệt Thê đang bổ sung.</p>
        </div>
      </section>
      <div aria-hidden className="relative z-[1] h-[30px] bg-son">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/trang-phuc/mep-giay-duoi.svg" alt="" className="absolute left-0 top-[-1px] block h-[31px] w-full max-w-none" />
      </div>

      {/* ================= TRANG PHỤC KỂ THÂN PHẬN ================= */}
      <section className="bg-son pb-[48px] pt-[72px]">
        <div className="khung flex flex-col gap-[40px] lg:flex-row lg:items-center lg:gap-[56px]">
          <div className="lg:w-[54.69%] lg:shrink-0" data-hien="man">
            <div className="khung-tranh den-roi rounded-[22px] border border-[rgba(239,199,103,0.55)] p-[8px]">
              <div className="khung-anh relative aspect-[682/456] overflow-hidden rounded-[15px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/nhan-vat/me-dop.jpg" alt="Mẹ Đốp và quan lại trong vở Quan Âm Thị Kính" loading="lazy" className="absolute inset-0 size-full object-cover" />
              </div>
            </div>
            <p className="mt-[10px] text-[13px] leading-[normal] text-[rgba(247,242,232,0.6)]">
              Mẹ Đốp (trái) và quan lại (phải) trong “Quan Âm Thị Kính” · Ảnh: Tạp chí điện tử Văn hoá và Phát triển
            </p>
          </div>
          <div className="flex min-w-0 flex-1 flex-col items-start gap-[18px]" data-hien="phai">
            <p className="text-[13px] font-semibold leading-[normal] tracking-[1.56px] text-vang">TRANG PHỤC KỂ THÂN PHẬN</p>
            <h2 className="font-serif text-[34px] font-bold leading-[normal] text-nhat xl:text-[40px]">Nhìn áo là biết người</h2>
            <p className="text-[16px] leading-[1.7] text-kem lg:text-[16.5px]">
              Trang phục Chèo lấy từ đời sống, được chọn lọc và cách điệu cho sân khấu. Qua kiểu dáng, chất liệu và màu sắc, khán giả nhận ra ngay hoàn cảnh và địa vị của nhân vật.
            </p>
            <div className="grid w-full gap-[14px] sm:grid-cols-2">
              {THAN_PHAN.map((x) => (
                <div key={x.ten} className="the-noi-bat den-roi flex flex-col gap-[6px] rounded-[14px] border border-[rgba(233,173,73,0.4)] bg-[rgba(43,4,2,0.35)] p-[18px]">
                  <h3 className="font-serif text-[18px] font-bold leading-[1.25] text-vang">{x.ten}</h3>
                  <p className="text-[14.5px] leading-[1.6] text-kem">{x.moTa}</p>
                </div>
              ))}
            </div>
            <Link href="/trang-phuc" className="lien-ket-gach flex flex-col gap-[3px] text-[16px] font-semibold leading-[normal] text-vang">
              Xem bảy bộ trang phục →
              <span className="gach h-px w-full bg-[rgba(239,199,103,0.6)]" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* ================= ĐỌC TIẾP ================= */}
      <section className="pb-[120px] pt-[56px] lg:pb-[190px]" style={{ background: "linear-gradient(180deg, rgba(126,41,44,0) 72%, #7e292c 100%), #780d07" }}>
        <div className="khung grid gap-[20px] md:grid-cols-2">
          {DOC_TIEP.map((d, i) => (
            <div key={d.href} data-hien={i === 0 ? "trai" : "phai"}>
              <Link
                href={d.href}
                className="the-dan den-roi flex h-full flex-col gap-[8px] rounded-[16px] border-[1.5px] border-[rgba(233,173,73,0.6)] bg-[rgba(43,4,2,0.4)] px-[24px] py-[24px] sm:px-[32px] sm:py-[28px]"
              >
                <span className="text-[13px] font-semibold leading-[normal] tracking-[1.56px] text-vang">{d.nhan}</span>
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
