import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BuiVang from "@/components/BuiVang";
import { TRANG_PHUC, anhTrangPhuc } from "@/data/trang-phuc";

/* Trang CHI TIẾT TRANG PHỤC – một mẫu chung cho 7 bộ
   (Figma: các khung "TRANG PHỤC • 01…07", mẫu 3061:70783, rộng 1440). */

const DAT_VANG = "linear-gradient(90deg, #b78c41 0%, #fff0a7 50%, #e9ad49 100%)";
const KHUNG = "mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-[104px]";

export const dynamicParams = false;

export function generateStaticParams() {
  return TRANG_PHUC.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const t = TRANG_PHUC.find((x) => x.slug === slug);
  return t ? { title: t.ten, description: t.gioiThieu } : {};
}

export default async function ChiTietTrangPhuc({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = TRANG_PHUC.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const n = TRANG_PHUC.length;
  const t = TRANG_PHUC[i];
  const iTruoc = (i - 1 + n) % n;
  const iSau = (i + 1) % n;

  return (
    <main className="overflow-x-clip">
      {/* ================= THANH CHỌN TRANG PHỤC ================= */}
      <nav aria-label="Chọn trang phục" className="border-b border-[rgba(239,199,103,0.3)] bg-dem">
        <div className={`${KHUNG} ray-chip flex items-center gap-[6px] overflow-x-auto py-[12px]`}>
          <span className="mr-[14px] shrink-0 text-[13px] leading-[normal] text-[rgba(247,242,232,0.6)]">Chọn trang phục:</span>
          {TRANG_PHUC.map((x, k) => {
            const dang = k === i;
            return (
              <Link
                key={x.slug}
                href={`/trang-phuc/${x.slug}`}
                aria-current={dang ? "page" : undefined}
                className={`chip-tp flex shrink-0 items-center gap-[8px] rounded-[999px] py-[6px] pl-[6px] pr-[14px] text-[14px] font-semibold leading-[normal] ${dang ? "text-son" : "text-kem"}`}
                style={dang ? { background: DAT_VANG } : undefined}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={anhTrangPhuc(k)} alt="" width={30} height={30} className="size-[30px] rounded-full object-cover" />
                {x.chip}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden" style={{ background: "linear-gradient(180deg, #a7120a 0%, #780d07 55%, #5a0904 100%)" }}>
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-[130px]" style={{ background: "linear-gradient(180deg, rgba(74,6,3,0) 0%, #4a0603 100%)" }} />
        <BuiVang />
        <div className={`${KHUNG} relative flex flex-col items-center gap-10 pb-[140px] pt-[40px] lg:flex-row lg:gap-[64px] lg:pt-[64px]`}>
          <figure className="vao-mo flex w-full max-w-[487px] shrink-0 flex-col items-center gap-[10px] lg:w-[487px]">
            <div className="khung-vom w-full rounded-b-[22px] rounded-t-[230px] p-[10px] shadow-[0_30px_60px_rgba(0,0,0,0.35)]" style={{ background: DAT_VANG }}>
              <div className="khung-anh relative aspect-[467/630] overflow-hidden rounded-b-[14px] rounded-t-[220px] bg-dem">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={anhTrangPhuc(i)} alt={t.ten} className="absolute inset-0 size-full object-cover" />
              </div>
            </div>
            <figcaption className="text-[12.5px] leading-[normal] text-[rgba(247,242,232,0.6)]">{t.nguonAnh}</figcaption>
          </figure>

          <div className="flex w-full min-w-0 flex-1 flex-col items-start">
            <p className="vao-len text-[13px] leading-[normal] text-[rgba(247,242,232,0.6)]">
              Thế giới Chèo /{" "}
              <Link href="/trang-phuc" className="transition-colors hover:text-nhat">
                Trang phục
              </Link>{" "}
              / <span className="text-vang">{t.ten}</span>
            </p>
            <p className="vao-len mt-[22px] text-[13px] font-semibold leading-[normal] tracking-[1.56px] text-vang" style={{ ["--tre" as string]: 1 }}>
              TRANG PHỤC {t.so} / 07
            </p>
            <h1 className="vao-len mt-[10px] font-serif text-[40px] font-bold leading-[1.06] text-nhat sm:text-[52px] lg:text-[64px]" style={{ ["--tre" as string]: 1 }}>
              {t.ten}
            </h1>
            <p className="vao-len mt-[14px] font-serif text-[19px] font-medium italic leading-[normal] text-vang lg:text-[21px]" style={{ ["--tre" as string]: 2 }}>
              {t.tagline}
            </p>
            <p className="vao-len mt-[22px] max-w-[600px] text-[16px] leading-[1.7] text-kem lg:text-[17px]" style={{ ["--tre" as string]: 3 }}>
              {t.gioiThieu}
            </p>
            <div className="vao-len mt-[34px] flex w-full flex-col gap-[16px] border-t border-[rgba(239,199,103,0.3)] pt-[22px]" style={{ ["--tre" as string]: 4 }}>
              <h2 className="text-[13px] font-semibold leading-[normal] tracking-[1.56px] text-vang">BẢNG MÀU</h2>
              <ul className="flex flex-wrap gap-[22px] pt-[4px]">
                {t.mau.map((m) => (
                  <li key={m.ten} className="o-mau flex flex-col items-center gap-[12px] text-[13px] leading-[normal] text-kem">
                    <span aria-hidden className="cham-mau block size-[44px] rounded-full" style={{ background: m.ma }} />
                    {m.ten}
                  </li>
                ))}
              </ul>
              <p className="text-[14px] leading-[normal] text-[rgba(247,242,232,0.7)]">{t.ghiChuMau}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= ĐẶC ĐIỂM NHẬN DIỆN ================= */}
      <section className="bg-tram pb-[72px] pt-[16px] lg:pb-[88px]">
        <div className={`${KHUNG} flex flex-col gap-[20px]`}>
          <div className="flex flex-col items-center gap-[10px] text-center" data-hien>
            <p className="text-[13px] font-semibold leading-[normal] tracking-[1.56px] text-vang">ĐẶC ĐIỂM NHẬN DIỆN</p>
            <h2 className="chu-anh-kim font-serif text-[32px] font-bold leading-[1.15] lg:text-[42px]">Nhận ra bộ áo này trên chiếu Chèo</h2>
          </div>

          <div className="relative lg:pt-[40px]">
            <span
              aria-hidden
              data-hien
              className="duong-noi absolute left-[12%] right-[12%] top-[12px] hidden h-px lg:block"
              style={{ background: "linear-gradient(90deg, rgba(239,199,103,0) 0%, #efc767 10%, #efc767 90%, rgba(239,199,103,0) 100%)" }}
            />
            <div className="grid gap-[20px] sm:grid-cols-2 lg:grid-cols-4">
              {t.dacDiem.map((d, k) => (
                <div key={d.ten} data-hien style={{ ["--tre" as string]: k }} className="relative">
                  <span aria-hidden className="absolute left-1/2 top-[-34px] hidden h-[34px] w-px bg-vang lg:block" />
                  <span aria-hidden className="absolute left-1/2 top-[-39px] hidden size-[10px] -translate-x-1/2 rotate-45 border-[1.5px] border-vang bg-tram lg:block" />
                  <div className="the-son-mai flex h-full flex-col gap-[10px] rounded-[18px] border border-[rgba(233,173,73,0.4)] bg-[rgba(43,4,2,0.35)] px-[22px] py-[26px]">
                    <span className="icon-son-mai flex size-[44px] items-center justify-center rounded-full border border-[rgba(239,199,103,0.45)] bg-[rgba(239,199,103,0.12)] font-serif text-[17px] font-bold leading-[normal] text-vang">
                      {String(k + 1).padStart(2, "0")}
                    </span>
                    <h3 className="ten-the font-serif text-[20px] font-bold leading-[normal] text-nhat">{d.ten}</h3>
                    <p className="text-[15px] leading-[1.65] text-kem">{d.moTa}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Hai tấm ảnh ví dụ treo trên dây */}
          <div className="relative pb-[20px] pt-[72px]">
            <span
              aria-hidden
              className="absolute left-[18%] right-[18%] top-[40px] h-px"
              style={{ background: "linear-gradient(90deg, rgba(239,199,103,0) 0%, rgba(239,199,103,0.8) 50%, rgba(239,199,103,0) 100%)" }}
            />
            <div className="flex flex-wrap justify-center gap-x-[41px] gap-y-[32px]">
              {t.viDu.map((v, k) => (
                <div key={v.anh} data-hien="to" style={{ ["--tre" as string]: k }}>
                  <figure className={`anh-vi-du flex w-[300px] max-w-full flex-col gap-[10px] rounded-[16px] bg-kem px-[10px] pb-[14px] pt-[10px] ${k === 0 ? "nghieng-trai" : "nghieng-phai"}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={v.anh} alt={v.chuThich} loading="lazy" className="aspect-[280/373] w-full rounded-[10px] object-cover" />
                    <figcaption className="text-center font-serif text-[16px] font-bold leading-[normal] text-do">{v.chuThich}</figcaption>
                  </figure>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <div aria-hidden className="h-[120px]" style={{ background: "linear-gradient(180deg, #4a0603 0%, #780d07 100%)" }} />

      {/* ================= Ý NGHĨA BIỂU ĐẠT ================= */}
      <section className="bg-son pb-[72px] pt-[8px]">
        <div className={`${KHUNG} flex flex-col gap-6 lg:flex-row lg:gap-[48px]`}>
          <div className="flex flex-col gap-[12px] lg:w-[493px] lg:shrink-0" data-hien="trai">
            <p className="text-[13px] font-semibold leading-[normal] tracking-[1.56px] text-vang">Ý NGHĨA BIỂU ĐẠT</p>
            <h2 className="font-serif text-[32px] font-bold leading-[1.15] text-nhat lg:text-[42px]">Tấm áo này kể điều gì?</h2>
          </div>
          <div className="flex min-w-0 flex-1 flex-col gap-[22px]" data-hien="phai">
            <p className="font-serif text-[20px] font-semibold leading-[1.5] text-nhat lg:text-[24px]">{t.yNghia}</p>
            <div className="den-roi flex gap-[16px] rounded-[16px] border border-[rgba(233,173,73,0.45)] bg-[rgba(43,4,2,0.4)] px-[22px] py-[20px]">
              <span aria-hidden className="flex size-[36px] shrink-0 items-center justify-center rounded-full text-[16px] font-bold text-son" style={{ background: DAT_VANG }}>
                !
              </span>
              <div className="flex min-w-0 flex-col gap-[4px]">
                <p className="text-[13px] font-bold leading-[normal] tracking-[1.3px] text-vang">ĐỪNG VỘI KẾT LUẬN</p>
                <p className="text-[15.5px] leading-[1.65] text-kem">{t.luuY}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CA DAO / TỤC NGỮ (chỉ ở những bộ Figma có) ================= */}
      {t.cauVe && (
        <section className="relative overflow-hidden bg-son px-4 py-[48px] text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/trang-phuc/trong-dong-mo.png" alt="" aria-hidden className="trong-dong-xoay pointer-events-none absolute left-[calc(50%-260px)] top-[-120px] size-[520px] max-w-none opacity-[0.08]" />
          <div className="relative flex flex-col items-center gap-[12px]">
            <p className="font-thu-phap text-[34px] font-bold leading-[1.35] text-nhat sm:text-[44px] lg:text-[52px]" data-hien="to">
              {t.cauVe.dong.map((d) => (
                <span key={d} className="block">
                  {d}
                </span>
              ))}
            </p>
            <p className="text-[13px] font-semibold leading-[normal] tracking-[1.56px] text-vang" data-hien style={{ ["--tre" as string]: 2 }}>
              {t.cauVe.nhan}
            </p>
          </div>
        </section>
      )}

      {/* ================= CHUYỂN BỘ ================= */}
      <section className="-mb-[8px] pb-[172px] pt-[24px]" style={{ background: "linear-gradient(180deg, #780d07 0%, #780d07 60%, #7e292c 100%)" }}>
        <nav aria-label="Chuyển trang phục" className={`${KHUNG} grid gap-[18px] md:grid-cols-[1.085fr_1fr_1.085fr]`}>
          <Link
            href={`/trang-phuc/${TRANG_PHUC[iTruoc].slug}`}
            className="the-dan flex min-h-[114px] items-center gap-[16px] rounded-[16px] border border-[rgba(233,173,73,0.5)] bg-[rgba(43,4,2,0.4)] p-[16px]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={anhTrangPhuc(iTruoc)} alt="" loading="lazy" className="h-[80px] w-[64px] shrink-0 rounded-b-[8px] rounded-t-[32px] object-cover" />
            <span className="flex min-w-0 flex-col gap-[4px]">
              <span className="text-[13px] font-semibold leading-[normal] tracking-[1.56px] text-vang">← BỘ TRƯỚC</span>
              <span className="ten-the font-serif text-[20px] font-bold leading-[1.25] text-nhat">{TRANG_PHUC[iTruoc].ten}</span>
            </span>
          </Link>
          <Link
            href="/trang-phuc"
            className="the-dan flex min-h-[72px] items-center justify-center rounded-[16px] border border-[rgba(233,173,73,0.3)] text-[16px] font-semibold leading-[normal] text-vang md:min-h-[114px]"
          >
            Tất cả trang phục
          </Link>
          <Link
            href={`/trang-phuc/${TRANG_PHUC[iSau].slug}`}
            className="the-dan flex min-h-[114px] items-center justify-end gap-[16px] rounded-[16px] border border-[rgba(233,173,73,0.5)] bg-[rgba(43,4,2,0.4)] p-[16px] text-right"
          >
            <span className="flex min-w-0 flex-col gap-[4px]">
              <span className="text-[13px] font-semibold leading-[normal] tracking-[1.56px] text-vang">BỘ TIẾP THEO →</span>
              <span className="ten-the font-serif text-[20px] font-bold leading-[1.25] text-nhat">{TRANG_PHUC[iSau].ten}</span>
            </span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={anhTrangPhuc(iSau)} alt="" loading="lazy" className="h-[80px] w-[64px] shrink-0 rounded-b-[8px] rounded-t-[32px] object-cover" />
          </Link>
        </nav>
      </section>
    </main>
  );
}
