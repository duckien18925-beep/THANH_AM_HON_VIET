"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

/* Thanh menu theo Figma: Menu/Thanh điều hướng (3124:13282).
   Nền thanh (logo, chữ thương hiệu, khung viền vàng, tìm kiếm, VN/EN) là ảnh xuất từ Figma;
   bốn mục chính và hai bảng sổ được dựng bằng HTML để bấm và di chuột được. */

type The = { ten: string; mo_ta: string; href: string; icon: string };

const KHAM_PHA: The[] = [
  { ten: "Văn hoá", mo_ta: "Giá trị văn hoá", href: "/van-hoa", icon: "/menu/quat.svg" },
  { ten: "Lịch sử", mo_ta: "Lịch sử phát triển", href: "/lich-su", icon: "/menu/lich-su.svg" },
];

const THE_GIOI: The[] = [
  { ten: "Nhân vật", mo_ta: "5 tuyến vai", href: "/nhan-vat", icon: "/menu/nhan-vat.svg" },
  { ten: "Trang phục", mo_ta: "7 loại trang phục", href: "/trang-phuc", icon: "/menu/trang-phuc.svg" },
  { ten: "Tác phẩm tiêu biểu", mo_ta: "4 vở Chèo", href: "/tac-pham", icon: "/menu/tac-pham.svg" },
  { ten: "Âm thanh", mo_ta: "Làn điệu · Dàn nhạc", href: "/am-thanh", icon: "/menu/am-thanh.svg" },
];

type Muc =
  | { nhan: string; href: string; bang?: undefined }
  | { nhan: string; bang: "kham-pha" | "the-gioi"; href?: undefined };

const MUC: Muc[] = [
  { nhan: "SẢNH CHÍNH", href: "/" },
  { nhan: "KHÁM PHÁ CHÈO", bang: "kham-pha" },
  { nhan: "THẾ GIỚI CHÈO", bang: "the-gioi" },
  { nhan: "GIỚI THIỆU", href: "/gioi-thieu" },
];

function dangO(path: string, muc: Muc) {
  if (muc.href) return muc.href === "/" ? path === "/" : path.startsWith(muc.href);
  const ds = muc.bang === "kham-pha" ? KHAM_PHA : THE_GIOI;
  return ds.some((t) => path.startsWith(t.href));
}

function MuiTen({ trangThai }: { trangThai: "thuong" | "mo" | "dang-o" }) {
  const src = trangThai === "dang-o" ? "/menu/mui-ten-dang-o.svg" : trangThai === "mo" ? "/menu/mui-ten-mo.svg" : "/menu/mui-ten.svg";
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt=""
      width={10}
      height={6}
      className={`h-[6px] w-[10px] shrink-0 transition-transform duration-200 ease-[var(--ease-chuan)] ${trangThai === "mo" ? "rotate-180" : ""}`}
    />
  );
}

function BangSo({ loai, path, onChon }: { loai: "kham-pha" | "the-gioi"; path: string; onChon: () => void }) {
  const ds = loai === "kham-pha" ? KHAM_PHA : THE_GIOI;
  const rong = loai === "kham-pha" ? 580 : 620;
  const the = loai === "kham-pha" ? 264 : 284;
  return (
    <div
      className="bang-so absolute left-1/2 top-[calc(100%+9px)] z-10 flex flex-col gap-[14px] rounded-[22px] border border-[rgba(239,199,103,0.55)] p-[18px]"
      style={{
        width: rong,
        background: "linear-gradient(180deg, #560805 0%, #3a0502 60%, #2b0402 100%)",
        filter: "drop-shadow(0px 28px 28px rgba(0,0,0,0.55))",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/menu/mui-chi.svg" alt="" className="absolute -top-[7px] left-1/2 h-[7px] w-[16px] -translate-x-1/2" />
      <div className="flex items-center gap-[10px] border-b border-[rgba(239,199,103,0.25)] px-[4px] pb-[14px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/menu/hat-thoi.svg" alt="" width={10} height={10} className="size-[10px]" />
        <p className="text-[13px] font-semibold leading-[normal] tracking-[1.56px] text-vang">
          {loai === "kham-pha" ? "KHÁM PHÁ CHÈO" : "THẾ GIỚI CHÈO"}
        </p>
      </div>
      <div className="flex flex-wrap gap-[14px]">
        {ds.map((t) => {
          const o = path.startsWith(t.href);
          return (
            <Link
              key={t.href}
              href={t.href}
              onClick={onChon}
              className="the-so group/the flex items-center gap-[14px] rounded-[16px] border px-[16px] py-[14px] transition-colors duration-200"
              style={{
                width: the,
                background: o ? "rgba(239,199,103,0.16)" : "rgba(43,4,2,0.45)",
                borderColor: o ? "rgba(239,199,103,0.8)" : "rgba(239,199,103,0.28)",
              }}
              aria-current={o ? "page" : undefined}
            >
              <span className="vong-icon flex size-[48px] shrink-0 items-center justify-center rounded-[24px] border border-[rgba(239,199,103,0.55)] bg-[rgba(239,199,103,0.1)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={t.icon} alt="" width={24} height={24} className="size-[24px]" />
              </span>
              <span className="flex min-w-0 flex-1 flex-col gap-[3px] whitespace-nowrap">
                <span className="font-serif text-[18px] font-bold leading-[1.25] text-nhat">{t.ten}</span>
                <span className="text-[13px] leading-[1.45] text-[rgba(247,242,232,0.72)]">{o ? "Đang ở" : t.mo_ta}</span>
              </span>
              <span className="text-[16px] font-semibold leading-[normal] text-vang transition-transform duration-200 group-hover/the:translate-x-[3px]">
                →
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export default function Menu() {
  const path = usePathname() || "/";
  const [mo, setMo] = useState<null | "kham-pha" | "the-gioi">(null);
  const [moDiDong, setMoDiDong] = useState(false);
  const thanhRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMo(null);
    setMoDiDong(false);
  }, [path]);

  // Thanh menu dựng đúng 1440px; màn 1280–1440px thì thu nhỏ cả thanh cho vừa.
  useEffect(() => {
    const capNhat = () => {
      const w = document.documentElement.clientWidth;
      document.documentElement.style.setProperty("--ti-le", String(Math.min(1, w / 1440)));
    };
    capNhat();
    window.addEventListener("resize", capNhat);
    return () => window.removeEventListener("resize", capNhat);
  }, []);

  useEffect(() => {
    const dong =(e: KeyboardEvent) => e.key === "Escape" && setMo(null);
    const ngoai = (e: MouseEvent) => {
      if (thanhRef.current && !thanhRef.current.contains(e.target as Node)) setMo(null);
    };
    document.addEventListener("keydown", dong);
    document.addEventListener("mousedown", ngoai);
    return () => {
      document.removeEventListener("keydown", dong);
      document.removeEventListener("mousedown", ngoai);
    };
  }, []);

  /* Tự ẩn / hiện:
     - lướt xuống: thu thanh lên; lướt lên hoặc đưa chuột lên sát mép trên: thanh hiện lại;
     - thanh đang hiện mà không ai dùng tới thì sau 5 giây tự thu lên (khi đã lướt khỏi đầu trang). */
  const [an, setAn] = useState(false);
  const moRef = useRef(false);
  moRef.current = Boolean(mo) || moDiDong;
  const tayRef = useRef(false); // chuột đang ở trên thanh
  useEffect(() => {
    let truoc = window.scrollY;
    let hen: number | undefined;
    const henAn = () => {
      window.clearTimeout(hen);
      hen = window.setTimeout(() => {
        if (tayRef.current || moRef.current) henAn();
        else if (window.scrollY > 140) setAn(true);
      }, 5000);
    };
    const hienRa = () => {
      setAn(false);
      henAn();
    };
    const cuon = () => {
      const y = window.scrollY;
      if (y < 140) hienRa();
      else if (y < truoc - 4) hienRa();
      else if (y > truoc + 6 && !tayRef.current && !moRef.current) setAn(true);
      truoc = y;
    };
    const chuot = (e: MouseEvent) => {
      if (e.clientY < 90) hienRa();
    };
    window.addEventListener("scroll", cuon, { passive: true });
    window.addEventListener("mousemove", chuot, { passive: true });
    henAn();
    return () => {
      window.removeEventListener("scroll", cuon);
      window.removeEventListener("mousemove", chuot);
      window.clearTimeout(hen);
    };
  }, []);

  return (
    <header
      className={`thanh-dieu-huong sticky top-0 z-50 h-[72px] xl:h-[calc(117px*var(--ti-le))] ${an ? "da-an" : ""}`}
      onMouseEnter={() => {
        tayRef.current = true;
        setAn(false);
      }}
      onMouseLeave={() => {
        tayRef.current = false;
      }}
      onFocusCapture={() => setAn(false)}
    >
      {/* ===== Máy tính: khung Figma 1440 × 117, trải tràn hết bề ngang màn hình ===== */}
      <div className="hidden h-full overflow-x-clip xl:block">
        <div
          ref={thanhRef}
          className="thanh-menu vao-tu-tren relative left-1/2 h-[117px] w-[max(1440px,100%)]"
          onMouseLeave={() => setMo(null)}
        >
          {/* Nền thanh ghép 4 mảnh xuất từ Figma: dải nền lặp ngang + đầu trái + khung giữa + đầu phải */}
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[127.5px] bg-[url(/menu/nen.png)] bg-[length:2px_127.5px] bg-repeat-x" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/menu/trai.png" alt="" aria-hidden className="pointer-events-none absolute left-[-4px] top-0 h-[127.5px] w-[364px] max-w-none select-none" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/menu/giua.png" alt="" aria-hidden className="pointer-events-none absolute left-[calc(50%-360px)] top-0 h-[127.5px] w-[910px] max-w-none select-none" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/menu/phai.png" alt="" aria-hidden className="pointer-events-none absolute right-[-4px] top-0 h-[127.5px] w-[174px] max-w-none select-none" />
          <Link href="/" aria-label="Thanh Âm Hồn Việt – về Sảnh chính" className="logo-menu absolute left-[80px] top-[12px] h-[94px] w-[260px] rounded-full" />

          <nav aria-label="Điều hướng chính" className="absolute left-[calc(50%-319px)] top-[25px] flex h-[64px] w-[834px]">
            {MUC.map((m) => {
              const dang = dangO(path, m);
              const dangMo = m.bang !== undefined && mo === m.bang;
              const trangThai = dang ? "dang-o" : dangMo ? "mo" : "thuong";
              const nut = (
                <span
                  className={`muc-chinh flex h-[40px] items-center gap-[8px] rounded-[33px] px-[22px] font-serif text-[16px] font-bold leading-[normal] whitespace-nowrap transition-colors duration-200 ${
                    dang ? "text-[#730f08]" : dangMo ? "bg-[rgba(239,199,103,0.14)] text-nhat" : "text-[#e8c66d] hover:text-nhat"
                  }`}
                  style={
                    dang
                      ? { background: "linear-gradient(180deg, #f0c27b 0%, #fff0bf 100%)", filter: "drop-shadow(0px 4px 2px rgba(239,198,101,0.2))" }
                      : undefined
                  }
                >
                  {m.nhan}
                  {m.bang && <MuiTen trangThai={trangThai} />}
                </span>
              );
              return (
                <div
                  key={m.nhan}
                  className="relative flex h-[64px] w-[208.5px] items-center justify-center"
                  onMouseEnter={() => setMo(m.bang ?? null)}
                >
                  {m.href ? (
                    <Link href={m.href} aria-current={dang ? "page" : undefined}>
                      {nut}
                    </Link>
                  ) : (
                    <button
                      type="button"
                      aria-expanded={dangMo}
                      aria-haspopup="true"
                      onClick={() => setMo(m.bang!)}
                      className="cursor-pointer"
                    >
                      {nut}
                    </button>
                  )}
                  {m.bang && dangMo && <BangSo loai={m.bang} path={path} onChon={() => setMo(null)} />}
                </div>
              );
            })}
          </nav>

          <button type="button" aria-label="Tìm kiếm" className="nut-tron absolute right-[99px] top-[40px] size-[36px] rounded-full" />
          <button type="button" aria-label="Ngôn ngữ" className="nut-tron absolute right-[46px] top-[40px] size-[36px] rounded-full" />
        </div>
      </div>

      {/* ===== Điện thoại / máy tính bảng ===== */}
      <div className="flex h-full items-center justify-between border-b border-[#efc665] bg-[#7d0c07] px-4 shadow-[0_4px_2px_rgba(0,0,0,0.25)] xl:hidden">
        <Link href="/" className="flex items-center gap-3">
          <span className="relative block size-[52px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/sanh/vong-logo.png" alt="" className="absolute inset-0 size-full" />
            <span className="absolute left-[12%] top-[17%] h-[66%] w-[72%] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/sanh/logo-mat.png" alt="" className="absolute left-[-72.46%] top-0 h-full w-[246.67%] max-w-none" />
            </span>
          </span>
          <span className="font-serif text-[18px] font-bold leading-tight text-[#f4d895]">
            Thanh Âm
            <br />
            Hồn Việt
          </span>
        </Link>
        <button
          type="button"
          aria-label={moDiDong ? "Đóng menu" : "Mở menu"}
          aria-expanded={moDiDong}
          onClick={() => setMoDiDong((v) => !v)}
          className="flex size-11 flex-col items-center justify-center gap-[5px] rounded-full border border-[rgba(239,199,103,0.6)]"
        >
          <span className={`h-[2px] w-5 bg-vang transition-transform ${moDiDong ? "translate-y-[7px] rotate-45" : ""}`} />
          <span className={`h-[2px] w-5 bg-vang transition-opacity ${moDiDong ? "opacity-0" : ""}`} />
          <span className={`h-[2px] w-5 bg-vang transition-transform ${moDiDong ? "-translate-y-[7px] -rotate-45" : ""}`} />
        </button>
      </div>
      {moDiDong && (
        <nav
          aria-label="Điều hướng chính"
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-72px)] overflow-y-auto border-b border-[rgba(239,199,103,0.4)] px-4 py-5 xl:hidden"
          style={{ background: "linear-gradient(180deg, #560805 0%, #3a0502 60%, #2b0402 100%)" }}
        >
          <Link href="/" className={`block rounded-[16px] px-4 py-3 font-serif text-[18px] font-bold ${path === "/" ? "bg-[rgba(239,199,103,0.16)] text-nhat" : "text-[#e8c66d]"}`}>
            Sảnh chính
          </Link>
          {[
            { tieuDe: "KHÁM PHÁ CHÈO", ds: KHAM_PHA },
            { tieuDe: "THẾ GIỚI CHÈO", ds: THE_GIOI },
          ].map((nhom) => (
            <div key={nhom.tieuDe} className="mt-4">
              <p className="px-4 pb-2 text-[13px] font-semibold tracking-[1.56px] text-vang">{nhom.tieuDe}</p>
              <div className="grid gap-2 sm:grid-cols-2">
                {nhom.ds.map((t) => (
                  <Link
                    key={t.href}
                    href={t.href}
                    className="flex items-center gap-3 rounded-[16px] border border-[rgba(239,199,103,0.28)] bg-[rgba(43,4,2,0.45)] px-4 py-3"
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-[rgba(239,199,103,0.55)] bg-[rgba(239,199,103,0.1)]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={t.icon} alt="" className="size-5" />
                    </span>
                    <span className="flex flex-col">
                      <span className="font-serif text-[17px] font-bold text-nhat">{t.ten}</span>
                      <span className="text-[13px] text-[rgba(247,242,232,0.72)]">{t.mo_ta}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
          <Link href="/gioi-thieu" className="mt-4 block rounded-[16px] px-4 py-3 font-serif text-[18px] font-bold text-[#e8c66d]">
            Giới thiệu
          </Link>
        </nav>
      )}
    </header>
  );
}
