"use client";

import { useEffect, useRef, useState } from "react";
import BuiVang from "@/components/BuiVang";
import { NHAC_CU, TAB, type NhacCu } from "@/data/am-thanh";

/* Sân khấu nhạc cụ (Figma 3061:52251) + chi tiết 3 tab (52263) + vai trò trong dàn (52265).
   5 khung Figma gộp thành một trang. Mở thẳng một nhạc cụ bằng đường dẫn, ví dụ /am-thanh/dan-nhac#dan-nhi. */

const NHOM_NC = [
  { ten: "Dẫn giai điệu, đệm hát", moTa: "Tiếng dây và tiếng hơi nâng đỡ giọng ca, luyến láy theo tâm trạng nhân vật.", ds: [1, 2, 3] },
  { ten: "Giữ nhịp, tạo điểm nhấn", moTa: "Tiếng gõ điều tiết tiết tấu, bắt nhịp với lời ca, động tác và tình huống trên chiếu.", ds: [0, 4] },
];

const anhNC = (x: NhacCu) => `/am-thanh/${x.id}.jpg`;

export default function SanKhauNhacCu() {
  const n = NHAC_CU.length;
  const [st, setSt] = useState({ i: 0, huong: 1, tab: 0 });
  const dau = useRef<HTMLDivElement>(null);
  const x = NHAC_CU[st.i];
  const truoc = (st.i + n - 1) % n;
  const sau = (st.i + 1) % n;

  useEffect(() => {
    const doc = () => {
      const i = NHAC_CU.findIndex((y) => `#${y.id}` === window.location.hash);
      if (i >= 0) setSt({ i, huong: 1, tab: 0 });
    };
    doc();
    window.addEventListener("hashchange", doc);
    return () => window.removeEventListener("hashchange", doc);
  }, []);

  const chon = (i: number, huong: 1 | -1, cuon = false) => {
    setSt({ i, huong, tab: 0 });
    window.history.replaceState(window.history.state, "", `#${NHAC_CU[i].id}`);
    if (cuon) dau.current?.scrollIntoView({ block: "center" });
  };

  const ben = (i: number, trai: boolean) => {
    const y = NHAC_CU[i];
    return (
      <button type="button" onClick={() => chon(i, trai ? -1 : 1)} className="nc-ben hidden flex-col items-center gap-[12px] lg:flex" aria-label={`Xem ${y.ten}`}>
        <span key={y.id} className={`nc-ben-anh relative block h-[240px] w-[200px] overflow-hidden rounded-b-[12px] rounded-t-[100px] border-[1.5px] border-[rgba(239,199,103,0.5)] bg-giay ${st.huong > 0 ? "tu-phai" : "tu-trai"}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={anhNC(y)} alt="" className={`absolute inset-0 size-full ${y.vua ? "object-contain" : "object-cover"}`} />
        </span>
        <span className="font-serif text-[18px] font-bold leading-[normal] text-kem">{trai ? `‹ ${y.ten}` : `${y.ten} ›`}</span>
      </button>
    );
  };

  return (
    <>
      {/* ================= SÂN KHẤU NHẠC CỤ ================= */}
      <section
        className="relative overflow-hidden pb-[56px] pt-[56px] lg:pt-[72px]"
        style={{ background: "radial-gradient(62.5% 55.55% at 50% 33.33%, #a3180d 0%, #780d07 45%, #590905 72.5%, #3a0502 100%)" }}
      >
        <BuiVang />
        <div className="khung relative flex flex-col items-center gap-[18px]">
          <p className="vao-len text-[14px] font-semibold leading-[normal] tracking-[3.36px] text-vang">ÂM THANH CHÈO · DÀN NHẠC</p>
          <h1 className="vao-len text-center font-serif text-[40px] font-bold leading-[1.15] text-nhat sm:text-[56px] lg:text-[72px] lg:leading-[normal]" style={{ ["--tre" as string]: 1 }}>
            Dàn nhạc Chèo cổ truyền
          </h1>
          <p className="vao-len max-w-[760px] text-center text-[16px] leading-[1.7] text-kem lg:text-[18px]" style={{ ["--tre" as string]: 2 }}>
            Năm nhạc cụ, mỗi người một việc: có tiếng tạo giai điệu, có tiếng giữ nhịp, có tiếng điểm xuyết cho lời ca. Chọn một nhạc cụ để bước lên chiếu.
          </p>

          <div ref={dau} className="vao-len mt-[16px] flex items-end gap-[28px] lg:mt-[34px]" style={{ ["--tre" as string]: 3 }}>
            {ben(truoc, true)}
            <div className="relative flex w-[min(440px,calc(100vw-32px))] flex-col items-center">
              <span aria-hidden className="den-chieu absolute left-1/2 top-[-60px] h-[560px] w-[640px] -translate-x-1/2" />
              <div key={x.id} className="buoc-len relative w-full max-w-[380px] px-[16px] sm:px-0">
                <div className="vom-nc relative h-[360px] w-full overflow-hidden rounded-b-[16px] rounded-t-[190px] border-[3px] border-vang bg-giay sm:h-[440px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={anhNC(x)} alt={x.ten} className={`absolute inset-0 size-full ${x.vua ? "object-contain" : "object-cover"}`} />
                </div>
              </div>
              <span aria-hidden className="chieu-ke relative h-[26px] w-full rounded-[8px] border border-[#8a6a2e] bg-[#c9a055]" />
              <div key={`ten-${x.id}`} className="doi-chang mt-[20px] flex flex-col items-center text-center">
                <p className="font-serif text-[34px] font-bold leading-[normal] text-nhat">{x.ten}</p>
                <p className="font-serif text-[18px] font-medium italic leading-[normal] text-vang">{x.phu}</p>
              </div>
            </div>
            {ben(sau, false)}
          </div>

          <div className="flex flex-wrap justify-center gap-[10px] pt-[12px]" role="group" aria-label="Chọn nhạc cụ">
            {NHAC_CU.map((y, i) => {
              const dang = i === st.i;
              return (
                <button
                  key={y.id}
                  type="button"
                  aria-pressed={dang}
                  onClick={() => chon(i, i >= st.i ? 1 : -1)}
                  className={`chip-loc h-[42px] w-[148px] rounded-[999px] border-[1.5px] text-[15px] font-semibold leading-[normal] sm:w-[160px] ${dang ? "border-vang bg-vang text-[#730f08]" : "border-[rgba(233,173,73,0.45)] text-kem"}`}
                >
                  {y.ten}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= CHI TIẾT ================= */}
      <section aria-label={x.ten} className="bg-tram py-[72px] lg:py-[88px]">
        <div className="khung flex flex-col gap-[40px] lg:min-h-[526px] lg:flex-row lg:items-start">
          <div data-hien="trai" className="min-w-0 flex-1">
            <div className="flex flex-col items-start gap-[20px]">
              <div key={x.id} className="doi-chang flex flex-col items-start gap-[20px]">
                <p className="text-[13px] font-semibold leading-[normal] tracking-[2.4px] text-vang sm:text-[14px] sm:tracking-[3.36px]">{x.loai}</p>
                <h2 className="font-serif text-[32px] font-bold leading-[1.15] text-nhat lg:text-[44px]">{x.tieuDe}</h2>
                <p className="text-[17px] leading-[1.75] text-kem lg:text-[18px]">{x.moDau}</p>
              </div>
              <div className="flex flex-wrap gap-[10px]" role="group" aria-label={`Thông tin về ${x.ten}`}>
                {TAB.map((t, i) => {
                  const dang = i === st.tab;
                  return (
                    <button
                      key={t}
                      type="button"
                      aria-pressed={dang}
                      onClick={() => setSt((s) => ({ ...s, tab: i }))}
                      className={`tab-nc rounded-[12px] border-[1.5px] px-[20px] py-[12px] text-[15px] font-semibold leading-[19px] ${dang ? "dang-chon text-nhat" : "text-[rgba(247,242,232,0.8)]"}`}
                    >
                      {t}
                    </button>
                  );
                })}
              </div>
              <div className="den-roi w-full rounded-[16px] border-[1.5px] border-[#e9ad49] bg-son px-[20px] py-[24px] sm:px-[32px] sm:py-[28px]">
                <div key={`${x.id}-${st.tab}`} className="doi-chang flex flex-col gap-[12px]">
                  <h3 className="font-serif text-[22px] font-bold leading-[normal] text-vang">{TAB[st.tab]}</h3>
                  <p className="text-[16px] leading-[1.8] text-kem">{x.tab[st.tab]}</p>
                </div>
              </div>
            </div>
          </div>
          <div data-hien="phai" className="lg:w-[460px] lg:shrink-0">
            <div className="khung-tranh den-roi rounded-[18px] border-[1.5px] border-[rgba(233,173,73,0.6)]">
              <div className="khung-anh relative aspect-[457/351] overflow-hidden rounded-[16.5px] bg-dem">
                {NHAC_CU.map((y, i) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={y.id} src={`/am-thanh/nn-${y.id}.jpg`} alt={i === st.i ? `${y.ten} trong dàn nhạc Chèo` : ""} aria-hidden={i !== st.i} loading="lazy" className={`anh-doi absolute inset-0 size-full object-cover ${i === st.i ? "dang-hien" : ""}`} />
                ))}
              </div>
            </div>
            <p className="mt-[12px] text-center text-[14px] leading-[normal] text-[rgba(247,242,232,0.7)]">{x.ten} trong dàn nhạc Chèo</p>
          </div>
        </div>
      </section>

      {/* ================= VAI TRÒ TRONG DÀN ================= */}
      <section className="bg-son pb-[72px] pt-[72px] lg:py-[96px]">
        <div className="khung flex flex-col items-center gap-[28px] lg:gap-[40px]">
          <p data-hien className="text-[14px] font-semibold leading-[normal] tracking-[3.36px] text-vang">
            MỖI NGƯỜI MỘT VIỆC
          </p>
          <h2 data-hien className="text-center font-serif text-[34px] font-bold leading-[1.2] text-nhat lg:text-[48px] lg:leading-[normal]">
            Ai dẫn giai điệu, ai giữ nhịp?
          </h2>
          <div className="grid w-full gap-[24px] lg:grid-cols-2">
            {NHOM_NC.map((g, k) => (
              <div key={g.ten} data-hien={k === 0 ? "trai" : "phai"}>
                <div className="the-noi-bat den-roi flex h-full flex-col items-start gap-[18px] rounded-[18px] border-[1.5px] border-[rgba(233,173,73,0.5)] bg-[rgba(43,4,2,0.4)] p-[24px] sm:p-[28px]">
                  <h3 className="font-serif text-[26px] font-bold leading-[normal] text-nhat">{g.ten}</h3>
                  <p className="text-[15px] leading-[1.6] text-[rgba(247,242,232,0.85)]">{g.moTa}</p>
                  <div className="flex flex-wrap gap-[14px]">
                    {g.ds.map((i) => {
                      const y = NHAC_CU[i];
                      const dang = i === st.i;
                      return (
                        <button
                          key={y.id}
                          type="button"
                          aria-pressed={dang}
                          onClick={() => chon(i, i >= st.i ? 1 : -1, true)}
                          className={`tab-nc nut-nc flex items-center gap-[12px] rounded-[999px] border-[1.5px] py-[8px] pl-[8px] pr-[18px] text-[15px] font-semibold leading-[normal] text-kem ${dang ? "dang-chon" : ""}`}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={anhNC(y)} alt="" loading="lazy" className="size-[44px] rounded-full object-cover" />
                          {y.ten}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p data-hien className="w-full rounded-[32px] border border-dashed border-[rgba(233,173,73,0.6)] px-[24px] py-[22px] text-center text-[16px] leading-[1.6] text-kem lg:rounded-[999px] lg:leading-[normal]">
            Hai nhóm hoà vào nhau để nâng đỡ <b className="font-semibold text-vang">lời ca</b>, <b className="font-semibold text-vang">động tác múa</b> và <b className="font-semibold text-vang">lối diễn</b> của nghệ sĩ – làm nên nhịp điệu riêng của từng lớp trò.
          </p>
        </div>
      </section>
    </>
  );
}
