"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { VO } from "@/data/tac-pham";

/* Bốn cửa vở + nội dung vở đang xem (Figma 3061:19790, 21695, 23572, 25448).
   4 khung Figma gộp thành một trang: bấm cửa để đổi vở, bấm thẻ để đổi nhân vật.
   Mở thẳng một vở bằng đường dẫn, ví dụ /tac-pham#kim-nham.
   Lưu ý: các khối có data-hien luôn nằm ngoài phần có key, để đổi vở không làm mất hiệu ứng hiện. */

const so = (i: number) => String(i + 1).padStart(2, "0");

function KhungCho() {
  return (
    <span className="absolute inset-0 flex items-center justify-center" style={{ background: "radial-gradient(70% 90% at 50% 50%, #780d07 0%, #2b0402 100%)" }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/chung/trong-dong-tron.png" alt="" aria-hidden className="trong-dong-xoay h-[88%] w-auto max-w-none opacity-60" />
      <span className="absolute inset-x-0 bottom-[12px] text-center text-[12.5px] leading-[normal] text-[rgba(247,242,232,0.7)]">Ảnh đang được bổ sung</span>
    </span>
  );
}

export default function BonVo() {
  const [chon, setChon] = useState({ vo: 0, nv: 0 });
  const dau = useRef<HTMLElement>(null);
  const bang = useRef<HTMLDivElement>(null);
  const trich = useRef<HTMLElement>(null);

  const v = VO[chon.vo];
  const nv = v.nhanVat[chon.nv];

  useEffect(() => {
    const doc = () => {
      const i = VO.findIndex((x) => `#${x.id}` === window.location.hash);
      if (i >= 0) setChon({ vo: i, nv: 0 });
    };
    doc();
    window.addEventListener("hashchange", doc);
    return () => window.removeEventListener("hashchange", doc);
  }, []);

  const moVo = (i: number) => {
    setChon({ vo: i, nv: 0 });
    window.history.replaceState(window.history.state, "", `#${VO[i].id}`);
    dau.current?.scrollIntoView({ block: "start" });
  };

  /* màn hẹp: thẻ xếp dọc nên bấm xong thì cuộn tới bảng nhân vật */
  const chonNhanVat = (i: number) => {
    setChon((c) => ({ ...c, nv: i }));
    if (window.innerWidth < 1024) bang.current?.scrollIntoView({ block: "start" });
  };

  return (
    <>
      {/* ================= BỐN CỬA VỞ ================= */}
      <section aria-label="Chọn một vở" className="bon-cua grid bg-chu sm:grid-cols-2 lg:grid-cols-4">
        {VO.map((x, i) => {
          const dang = i === chon.vo;
          return (
            <div key={x.id} data-hien="cua" style={{ ["--tre" as string]: i }} className="o-cua relative">
              <button
                type="button"
                aria-pressed={dang}
                onClick={() => moVo(i)}
                className={`cua-vo relative flex h-[460px] w-full flex-col items-start justify-end gap-[12px] overflow-hidden px-[32px] pb-[44px] text-left lg:h-[620px] ${dang ? "dang-chon" : ""}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/tac-pham/cua-${i + 1}.jpg`} alt="" className="anh-cua absolute inset-0 size-full object-cover object-[50%_20%]" />
                <span aria-hidden className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(43,4,2,0.05) 25%, rgba(43,4,2,0.95) 82%)" }} />
                <span aria-hidden className="den-san-khau absolute inset-0" />
                <span aria-hidden className="vien-cua absolute inset-0" />
                {dang && <span className="nhan-dang-xem absolute right-[29px] top-[20px] rounded-[999px] bg-vang px-[12px] py-[6px] text-[12px] font-semibold leading-[normal] text-[#730f08]">Đang xem</span>}
                <span className="relative w-full text-[13px] font-semibold leading-[normal] tracking-[2.6px] text-vang">
                  VỞ {so(i)} · {x.chuDe}
                </span>
                <span className="ten-cua relative w-full font-serif text-[32px] font-bold leading-[1.12] text-nhat xl:text-[36px]">{x.ten}</span>
                <span className="relative w-full text-[16px] leading-[1.55] text-[rgba(247,242,232,0.92)]">{x.cauHoi}</span>
                <span className="relative text-[15px] font-semibold leading-[normal] text-vang">
                  Vào vở <span className="mui-ten-cua inline-block">→</span>
                </span>
              </button>
              {/* hai cánh rèm kéo ra khi cửa hiện lên */}
              <span aria-hidden className="rem rem-trai" />
              <span aria-hidden className="rem rem-phai" />
            </div>
          );
        })}
      </section>

      {/* ================= GIỚI THIỆU VỞ ================= */}
      <section ref={dau} aria-label={`Vở ${v.ten}`} className="bg-tram pb-[32px] pt-[96px]">
        <div className="khung flex flex-col gap-[32px] lg:flex-row lg:items-center lg:gap-[56px]">
          <div data-hien="trai" className="min-w-0 flex-1">
            <div key={v.id} className="doi-chang flex flex-col items-start gap-[18px]">
              <p className="text-[13px] font-semibold leading-[normal] tracking-[2.4px] text-vang lg:text-[14px] lg:tracking-[3.36px]">
                VỞ {so(chon.vo)} / {so(VO.length - 1)} · {v.chuDe}
              </p>
              <h2 className="font-serif text-[42px] font-bold leading-[1.08] text-nhat xl:text-[60px]">{v.ten}</h2>
              <p className="text-[17px] leading-[1.75] text-kem lg:text-[18px]">{v.gioiThieu}</p>
            </div>
          </div>
          <div data-hien="phai" className="lg:w-[51.875%] lg:shrink-0">
            <div className="bia-vo den-roi relative h-[190px] overflow-hidden rounded-[16px] border-2 border-[#e9ad49]">
              {VO.map((x, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={x.id} src={`/tac-pham/bia-${i + 1}.jpg`} alt={i === chon.vo ? `Ảnh bìa vở ${x.ten}` : ""} aria-hidden={i !== chon.vo} loading="lazy" className={`anh-doi absolute inset-0 size-full object-cover ${i === chon.vo ? "dang-hien" : ""}`} />
              ))}
              <span key={v.id} aria-hidden className="rem-doi pointer-events-none absolute inset-0">
                <span className="rem rem-trai" />
                <span className="rem rem-phai" />
              </span>
              <div className="absolute bottom-[20px] right-[20px] z-[3]">
              <button
                type="button"
                onClick={() => trich.current?.scrollIntoView({ block: "start" })}
                className="nut-vang-dac flex items-center gap-[10px] rounded-[999px] bg-vang px-[28px] py-[14px] text-[16px] font-semibold leading-[normal] text-[#730f08]"
              >
                <span aria-hidden className="block border-y-[6px] border-l-[10px] border-y-transparent border-l-[#730f08]" />
                Xem trích đoạn
              </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= HỆ THỐNG NHÂN VẬT ================= */}
      <section className="bg-tram pb-[96px] pt-[32px]">
        <div className="khung flex flex-col gap-[28px]">
          <div data-hien className="flex flex-col gap-[12px] md:flex-row md:items-end md:justify-between">
            <div className="flex flex-col gap-[10px]">
              <p className="text-[14px] font-semibold leading-[normal] tracking-[3.36px] text-vang">HỆ THỐNG NHÂN VẬT</p>
              <h3 className="font-serif text-[32px] font-bold leading-[normal] text-nhat lg:text-[38px]">Ai bước lên chiếu?</h3>
            </div>
            <p className="text-[15px] leading-[normal] text-[rgba(247,242,232,0.8)]">Chọn một nhân vật để xem trang phục và hoá trang</p>
          </div>

          <div data-hien>
            <div key={v.id} className="grid gap-[20px] sm:grid-cols-2 lg:grid-cols-4">
              {v.nhanVat.map((x, i) => {
                const dang = i === chon.nv;
                return (
                  <div key={x.id} className="doi-the" style={{ ["--tre" as string]: i }}>
                    <button type="button" aria-pressed={dang} onClick={() => chonNhanVat(i)} className={`the-vai den-roi flex h-full w-full flex-col items-start rounded-[14px] border-[1.5px] bg-dem text-left ${dang ? "dang-chon" : ""}`}>
                      <span className="khung-anh relative block h-[190px] w-full shrink-0 overflow-hidden rounded-t-[12.5px]">
                        {x.anh ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={`/tac-pham/the-${x.anh}.jpg`} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
                        ) : (
                          <KhungCho />
                        )}
                      </span>
                      <span className="flex w-full flex-col items-start gap-[8px] px-[18px] pb-[20px] pt-[18px]">
                        <span className="rounded-[999px] border border-[#e9ad49] px-[10px] py-[4px] text-[12px] font-semibold leading-[normal] text-vang">{x.loai}</span>
                        <span className="ten-the w-full font-serif text-[22px] font-bold leading-[normal] text-nhat">{x.ten}</span>
                        <span className="w-full text-[14px] leading-[1.55] text-[rgba(247,242,232,0.85)]">{x.net}</span>
                        <span className="flex items-center gap-[5px] text-[14px] font-semibold leading-[normal] text-vang">
                          {dang ? "Đang xem" : "Xem trang phục"}
                          <span aria-hidden className="mui-xuong block border-x-[3px] border-t-[4px] border-x-transparent border-t-vang" />
                        </span>
                      </span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div data-hien="to">
            <div
              ref={bang}
              className="bang-vai flex scroll-mt-[24px] flex-col overflow-hidden rounded-[18px] border-[1.5px] border-[#e9ad49] bg-son lg:min-h-[var(--cao)] lg:flex-row"
              style={{ ["--cao" as string]: `${v.cao}px` }}
            >
              <div className={`flex flex-col gap-[18px] border-b border-[rgba(233,173,73,0.4)] p-[20px] sm:p-[28px] lg:w-[35%] lg:shrink-0 lg:border-b-0 lg:border-r ${nv.giua ? "lg:justify-center" : ""}`}>
                <div className="khung-anh relative h-[240px] w-full shrink-0 overflow-hidden rounded-[10px] border border-[rgba(233,173,73,0.6)] sm:h-[270px]">
                  {!nv.anh && <KhungCho />}
                  {v.nhanVat.map((x) =>
                    x.anh ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img key={x.id} src={`/tac-pham/nv-${x.anh}.jpg`} alt={x.id === nv.id ? `${x.ten} trong vở ${v.ten}` : ""} aria-hidden={x.id !== nv.id} loading="lazy" className={`anh-doi absolute inset-0 size-full object-cover ${x.id === nv.id ? "dang-hien" : ""}`} />
                    ) : null,
                  )}
                </div>
                <p key={nv.id} className="doi-chang text-center text-[16px] leading-[1.7] text-kem">
                  {nv.moTa}
                </p>
              </div>

              <div className="flex min-w-0 flex-1 flex-col gap-[22px] px-[20px] py-[28px] sm:px-[36px] sm:py-[32px]">
                <div className="flex flex-col-reverse items-start gap-[16px] sm:flex-row sm:justify-between">
                  <div key={nv.id} className="doi-chang flex flex-col gap-[6px]">
                    <p className="text-[13px] font-semibold uppercase leading-[normal] tracking-[2.6px] text-vang">{nv.loai}</p>
                    <h4 className="font-serif text-[34px] font-bold leading-[normal] text-nhat lg:text-[40px]">{nv.ten}</h4>
                  </div>
                  <button
                    type="button"
                    onClick={() => setChon((c) => ({ ...c, nv: (c.nv + 1) % VO[c.vo].nhanVat.length }))}
                    className="nut-vien shrink-0 rounded-[999px] border-[1.5px] border-vang px-[18px] py-[12px] text-[14px] font-semibold leading-[normal] text-vang"
                  >
                    Nhân vật tiếp →
                  </button>
                </div>
                {nv.ghiChu && <p className="-mb-[14px] text-[15px] leading-[normal] text-[rgba(247,242,232,0.7)]">{nv.ghiChu}</p>}
                {nv.trangPhuc.map((t, a) => (
                  <div key={`${nv.id}-${a}`} className="relative flex flex-col gap-[10px] pt-[17px]">
                    <span aria-hidden className="vach-ve absolute inset-x-0 top-0 h-px bg-[rgba(233,173,73,0.35)]" style={{ ["--tre" as string]: a }} />
                    {t.ten && <p className="doi-chang font-serif text-[20px] font-medium italic leading-[normal] text-vang">{t.ten}</p>}
                    {t.dong.map(([nhan, moTa, dam], b) => (
                      <div key={`${nhan}-${b}`} className="dong-vai flex flex-col gap-x-[16px] text-[15px] leading-[1.6] sm:flex-row" style={{ ["--tre" as string]: a * 3 + b }}>
                        <p className={`shrink-0 text-[rgba(247,242,232,0.7)] sm:w-[150px] ${dam ? "font-bold" : ""}`}>{nhan}</p>
                        <p className="min-w-0 flex-1 text-kem">{moTa}</p>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= DÀN NHẠC ================= */}
      <section className="bg-son py-[72px] lg:py-[96px]">
        <div className="khung flex flex-col gap-[36px]">
          <div data-hien className="flex flex-col gap-[10px]">
            <p className="text-[14px] font-semibold leading-[normal] tracking-[3.36px] text-vang">DÀN NHẠC</p>
            <h3 className="font-serif text-[32px] font-bold leading-[normal] text-nhat lg:text-[38px]">Âm thanh dẫn dắt câu chuyện</h3>
            <p key={v.id} className="doi-chang text-[16px] leading-[1.7] text-[rgba(247,242,232,0.9)] lg:text-[17px]">
              {v.danNhac.moDau}
            </p>
          </div>
          <div data-hien>
            <div key={v.id} className={`grid gap-x-[20px] gap-y-[24px] sm:grid-cols-2 lg:gap-y-[36px] ${v.danNhac.nhacCu.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
              {v.danNhac.nhacCu.map((x, i) => (
                <div key={x.ten} className="doi-the" style={{ ["--tre" as string]: i }}>
                  <Link href={x.anh === "trong-com" ? "/am-thanh/dan-nhac" : `/am-thanh/dan-nhac#${x.anh}`} className="the-nhac-cu den-roi flex h-full flex-col rounded-[14px] border border-[rgba(233,173,73,0.55)] bg-[rgba(43,4,2,0.45)]">
                    <span className="khung-anh relative block h-[190px] w-full shrink-0 overflow-hidden rounded-t-[13px]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={`/tac-pham/${x.anh}.jpg`} alt={x.ten} loading="lazy" className="absolute inset-0 size-full object-cover" />
                    </span>
                    <span className="flex flex-col gap-[8px] px-[20px] pb-[22px] pt-[18px]">
                      <span className="font-serif text-[21px] font-bold leading-[normal] text-vang">{x.ten}</span>
                      <span className="text-[15px] leading-[1.6] text-kem">{x.moTa}</span>
                    </span>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= TRÍCH ĐOẠN KINH ĐIỂN ================= */}
      <section ref={trich} className="border-y-[10px] border-[#d3283c] bg-giay py-[72px] lg:py-[96px]">
        <div className="khung flex flex-col items-center gap-[36px]">
          <p data-hien className="text-center text-[14px] font-semibold leading-[normal] tracking-[3.36px] text-do">
            TRÍCH ĐOẠN KINH ĐIỂN
          </p>
          <h3 data-hien className="text-center font-serif text-[32px] font-bold leading-[normal] text-[#5a0904] lg:text-[40px]">
            Những cảnh khán giả nhớ mãi
          </h3>
          <div data-hien className="w-full">
            <div key={v.id} className="grid gap-[20px] lg:grid-cols-3">
              {v.trichDoan.map((x, i) => (
                <div key={x.ten} className="doi-the" style={{ ["--tre" as string]: i }}>
                  <div className="the-giay the-trich flex h-full flex-col items-start gap-[12px] rounded-[14px] border-[1.5px] border-[#d3283c] bg-[rgba(255,250,238,0.85)] p-[24px] sm:p-[30px]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/tac-pham/quat.svg" alt="" aria-hidden width={40} height={20} className="quat-trich" />
                    <h4 className="font-serif text-[23px] font-bold leading-[1.25] text-[#5a0904]">{x.ten}</h4>
                    <p className="text-[16px] leading-[1.7] text-chu">{x.moTa}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= XEM VỞ KHÁC ================= */}
      <section className="-mb-[8px] bg-tram pb-[72px] pt-[64px]">
        <div data-hien className="khung">
          <div className="flex flex-wrap items-center justify-center gap-[16px]">
            <p className="w-full text-center text-[14px] font-semibold leading-[normal] tracking-[2.8px] text-vang sm:w-auto">XEM VỞ KHÁC</p>
            {VO.map((x, i) =>
              i === chon.vo ? null : (
                <button key={x.id} type="button" onClick={() => moVo(i)} className="nut-vien rounded-[999px] border-[1.5px] border-vang px-[28px] py-[14px] text-[16px] font-semibold leading-[normal] text-vang">
                  {x.ten} &nbsp;→
                </button>
              ),
            )}
          </div>
        </div>
      </section>
    </>
  );
}
