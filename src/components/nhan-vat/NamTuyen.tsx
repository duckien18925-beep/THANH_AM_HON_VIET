"use client";

import { useEffect, useRef, useState } from "react";
import BuiVang from "@/components/BuiVang";
import { TUYEN } from "@/data/nhan-vat";

/* Hero (Figma 3061:63892) + dải tên chạy (63910) + tuyến đang chọn (63915).
   5 khung Figma (Sinh, Đào, Lão, Mụ, Hề) gộp thành một trang: bấm thẻ để đổi tuyến, bấm nút để đổi kiểu vai.
   Có thể mở thẳng một tuyến bằng đường dẫn /nhan-vat#dao. */

const VANG = "linear-gradient(90deg, #b78c41 0%, #fff0a7 50%, #e9ad49 100%)";
const NEN_O = "radial-gradient(50% 50% at 50% 50%, rgba(122,18,8,0.9) 0%, rgba(90,12,5,0.875) 50%, rgba(58,5,2,0.85) 100%)";
const DAI_TEN = ["SINH", "ĐÀO", "LÃO", "MỤ", "HỀ", "NĂM TUYẾN NHÂN VẬT"];

export default function NamTuyen() {
  const [chon, setChon] = useState({ tuyen: 0, kieu: 0 });
  const bang = useRef<HTMLElement>(null);

  const n = TUYEN.length;
  const t = TUYEN[chon.tuyen];
  const k = t.kieu[chon.kieu];
  const truoc = (chon.tuyen + n - 1) % n;
  const sau = (chon.tuyen + 1) % n;

  useEffect(() => {
    const doc = () => {
      const i = TUYEN.findIndex((x) => `#${x.id}` === window.location.hash);
      if (i >= 0) setChon({ tuyen: i, kieu: 0 });
    };
    doc();
    window.addEventListener("hashchange", doc);
    return () => window.removeEventListener("hashchange", doc);
  }, []);

  const moTuyen = (i: number) => {
    setChon({ tuyen: i, kieu: 0 });
    window.history.replaceState(window.history.state, "", `#${TUYEN[i].id}`);
    bang.current?.scrollIntoView({ block: "start" });
  };

  const chuGiai = [
    { ten: "Tạo hình & ước lệ", moTa: k.taoHinh },
    ...(k.hoaTrang ? [{ ten: "Nét hoá trang", moTa: k.hoaTrang }] : []),
    { ten: "Lối diễn & khẩu quyết vũ đạo", moTa: k.loiDien },
  ];

  return (
    <>
      {/* ================= HERO ================= */}
      <section
        className="relative overflow-hidden pb-[72px] pt-[56px] lg:pt-[80px]"
        style={{ background: "radial-gradient(80.6% 55.6% at 50% 55.6%, #a7120a 0%, #780d07 55%, #5a0904 100%)" }}
      >
        <BuiVang />
        <div className="khung relative flex flex-col items-center">
          <p className="vao-len flex items-center gap-[12px] text-[13px] font-semibold leading-[normal] tracking-[1.56px]">
            <span className="text-[rgba(247,242,232,0.6)]">KHÁM PHÁ CHÈO</span>
            <span aria-hidden className="block size-[6px] rotate-45 bg-[rgba(239,199,103,0.6)]" />
            <span className="text-vang">NHÂN VẬT</span>
          </p>
          <h1 className="vao-len mt-[18px] text-center font-serif text-[40px] font-bold leading-[1.15] text-nhat sm:text-[54px] lg:text-[60px] lg:leading-[normal] xl:whitespace-nowrap xl:text-[72px]" style={{ ["--tre" as string]: 1 }}>
            Năm tuyến nhân vật trên chiếu Chèo
          </h1>
          <p className="vao-len mt-[22px] max-w-[640px] text-center text-[17px] leading-[1.6] text-kem lg:text-[19px]" style={{ ["--tre" as string]: 2 }}>
            Sinh, Đào, Lão, Mụ, Hề – mỗi tuyến một sắc thái, cùng vẽ nên bức tranh về con người và cuộc sống trong Chèo truyền thống.
          </p>

          {/* màn rộng: 5 cột; màn hẹp: vuốt ngang (chừa lề để không cắt bóng sáng) */}
          <div className="ray-chan-dung -mx-4 mt-[12px] w-[calc(100%+32px)] overflow-x-auto px-[22px] pb-[50px] pt-[40px] lg:mx-0 lg:w-full lg:overflow-visible lg:p-0 lg:pt-[40px]">
            <div className="mx-auto flex w-max items-end gap-[18px] lg:grid lg:w-full lg:max-w-[1232px] lg:grid-cols-5">
              {TUYEN.map((x, i) => {
                const dang = i === chon.tuyen;
                return (
                  <div key={x.id} className="vao-len w-[190px] shrink-0 lg:w-auto" style={{ ["--tre" as string]: 3 + i * 0.7 }}>
                    <button type="button" aria-pressed={dang} onClick={() => moTuyen(i)} className={`the-chan-dung flex w-full flex-col items-center gap-[6px] ${dang ? "dang-chon" : ""}`}>
                      <span className="khung-cd den-roi relative block aspect-[232/309] w-full rounded-[20px] border border-[rgba(239,199,103,0.4)] bg-[rgba(43,4,2,0.45)]">
                        <span aria-hidden className="vien-cd absolute -inset-px rounded-[20px]" style={{ background: VANG }} />
                        <span className="khung-anh absolute inset-[5px] overflow-hidden rounded-[15px]">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={x.anhThe} alt="" className="absolute inset-0 size-full object-cover" />
                        </span>
                        <span className="nhan-cd absolute left-[-6px] top-[17px] whitespace-nowrap rounded-[999px] px-[10px] py-[5px] text-[12px] font-semibold leading-[normal] text-son shadow-[0_6px_14px_rgba(0,0,0,0.25)]" style={{ background: "linear-gradient(180deg, #faeed1, #f4d895)" }}>
                          {x.net}
                        </span>
                      </span>
                      <span className="ten-cd mt-[8px] font-serif text-[24px] font-bold leading-[normal]">{x.ten}</span>
                      <span className="text-[13px] leading-[normal] text-[rgba(247,242,232,0.7)]">{x.nguoi}</span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <p className="text-center text-[14px] leading-[1.6] text-[rgba(247,242,232,0.7)] lg:mt-[26px] lg:leading-[normal]">
            Nhân vật Chèo được xây dựng theo lối <span className="font-semibold text-vang">ước lệ</span>: tính cách rõ ràng, hầu như không đổi. Chọn một tuyến để xem kỹ.
          </p>
        </div>
      </section>

      {/* ================= DẢI TÊN CHẠY ================= */}
      <div aria-hidden className="dai-ten overflow-hidden border-y border-[rgba(239,199,103,0.35)] bg-dem py-[14px]">
        <div className="dai-ten-chay flex w-max text-[13px] font-semibold leading-[16px] tracking-[3.12px] text-vang">
          {Array.from({ length: 8 }, (_, i) => (
            <span key={i} className="shrink-0 whitespace-nowrap pr-[40px]">
              {DAI_TEN.map((x) => (
                <span key={x}>
                  {x} <span className="relative top-[-1px] mx-[4px] inline-block size-[8.5px] rotate-45 bg-vang align-middle" />{" "}
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* ================= TUYẾN ĐANG CHỌN ================= */}
      <section
        ref={bang}
        aria-label={`Nhân vật ${t.ten}`}
        className="overflow-hidden pb-[120px] lg:pb-[200px]"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(120,13,7,0) 88%, #780d07 100%), radial-gradient(71.4% 83.3% at 50% 66.7%, #5a0904 0%, #4a0603 100%)",
        }}
      >
        <div className="khung flex flex-col gap-[36px] pb-[40px] pt-[72px] lg:pt-[140px]">
          <div className="grid items-center gap-[48px] lg:grid-cols-3 lg:gap-[40px]">
            {/* cột chữ */}
            <div data-hien="trai">
              <div key={t.id} className="doi-chang flex flex-col items-start gap-[14px]">
                <p className="text-[13px] font-semibold leading-[normal] tracking-[1.56px] text-vang">
                  TUYẾN {chon.tuyen + 1} / {n}
                </p>
                <h2 className="font-serif text-[44px] font-bold leading-[1.1] text-nhat xl:text-[56px]">Nhân vật {t.ten}</h2>
                <p className="font-serif text-[19px] font-medium italic leading-[1.45] text-vang">{t.dan}</p>
                <span aria-hidden className="vach-ve h-px w-[90px]" style={{ background: "linear-gradient(90deg, #efc767, rgba(239,199,103,0))" }} />
                <p className="text-[16px] leading-[1.7] text-kem">{t.moTa}</p>
                <div className="flex min-h-[54px] flex-wrap items-start gap-[8px] pt-[10px]" role="group" aria-label={`Các kiểu vai ${t.ten}`}>
                  {t.kieu.map((x, i) => {
                    const dang = i === chon.kieu;
                    return (
                      <button
                        key={x.id}
                        type="button"
                        aria-pressed={dang}
                        onClick={() => setChon((c) => ({ ...c, kieu: i }))}
                        className={`nut-kieu rounded-[999px] px-[20px] py-[11px] text-[15px] font-semibold leading-[19px] ${
                          dang ? "dang-chon text-son shadow-[0_6px_18px_rgba(0,0,0,0.25)]" : "border-[1.5px] border-[rgba(233,173,73,0.5)] text-kem"
                        }`}
                        style={dang ? { backgroundImage: VANG } : undefined}
                      >
                        {x.ten}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* cột ảnh */}
            <div data-hien="to">
              <div className="relative flex flex-col items-center gap-[12px]">
                <span key={t.id} aria-hidden className="chu-vien pointer-events-none absolute left-1/2 top-[-84px] whitespace-nowrap font-serif text-[140px] font-bold leading-[normal] lg:top-[-130px] lg:text-[200px]">
                  {t.ten}
                </span>
                <div className="khung-vai den-roi relative h-[500px] w-full max-w-[400px] rounded-[26px] border border-[rgba(239,199,103,0.6)] bg-[rgba(43,4,2,0.4)] lg:max-w-none">
                  <div className="khung-anh absolute inset-[7px] overflow-hidden rounded-[19px]">
                    <div className="absolute inset-0 flex items-center justify-center" style={{ background: "radial-gradient(70% 60% at 50% 42%, #780d07 0%, #2b0402 100%)" }}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src="/chung/trong-dong-tron.png" alt="" aria-hidden loading="lazy" className="trong-dong-xoay w-[86%] opacity-[0.6]" />
                    </div>
                    {TUYEN.flatMap((x) => x.kieu).map((x) =>
                      x.anh ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img key={x.id} src={x.anh} alt={x.id === k.id ? `${x.ten}: ${x.vai}` : ""} aria-hidden={x.id !== k.id} loading="lazy" className={`anh-vai absolute inset-0 size-full object-cover ${x.id === k.id ? "dang-hien" : ""}`} />
                      ) : null,
                    )}
                  </div>
                  <div
                    className="absolute inset-x-[7px] bottom-[7px] rounded-b-[19px] px-[20px] pb-[18px] pt-[60px] text-center"
                    style={{ background: "linear-gradient(180deg, rgba(43,4,2,0) 0%, rgba(43,4,2,0.92) 100%)" }}
                  >
                    <div key={k.id} className="doi-chang flex flex-col items-center gap-[4px]">
                      <p className="font-serif text-[28px] font-bold leading-[normal] text-nhat">{k.ten}</p>
                      <p className="text-[14px] leading-[normal] text-vang">{k.vai}</p>
                    </div>
                  </div>
                </div>
                <p className="w-full text-center text-[12.5px] leading-[1.5] text-[rgba(247,242,232,0.6)]">{k.chuThich}</p>
              </div>
            </div>

            {/* cột chú thích */}
            <div data-hien="phai">
              <div key={k.id} className="flex flex-col gap-[26px]">
                {chuGiai.map((c, i) => (
                  <div key={c.ten} className="chu-giai relative flex flex-col gap-[6px] pl-[22px]" style={{ ["--tre" as string]: i }}>
                    <span aria-hidden className="duong-giai absolute left-[-56px] top-[11px] hidden h-px w-[64px] lg:block" style={{ background: "linear-gradient(90deg, rgba(239,199,103,0), rgba(239,199,103,0.9))" }} />
                    <span aria-hidden className="hat-giai absolute left-[-1px] top-[9px] size-[8px] rotate-45 bg-vang lg:left-[9.66px] lg:top-[1px]" />
                    <h3 className="font-serif text-[20px] font-bold leading-[normal] text-nhat">{c.ten}</h3>
                    <p className="text-[15px] leading-[1.65] text-[rgba(247,242,232,0.88)]">{c.moTa}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* hai ô dưới */}
          <div className="grid gap-[20px] md:grid-cols-2">
            {[
              { ten: "CHIỀU SÂU TÂM LÝ & THÂN PHẬN", moTa: k.tamLy, khoa: k.id },
              { ten: "GƯƠNG MẶT CHUNG CỦA TUYẾN", moTa: t.guongMat, khoa: t.id },
            ].map((o, i) => (
              <div key={o.ten} data-hien style={{ ["--tre" as string]: i }}>
                <div className="the-son-mai relative flex h-full flex-col gap-[6px] rounded-[16px] border border-[rgba(233,173,73,0.5)] py-[20px] pl-[66px] pr-[22px]" style={{ background: NEN_O }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/nhan-vat/icon-mat.svg" alt="" aria-hidden width={30} height={30} className="icon-son-mai absolute left-[17px] top-[19px]" />
                  <p className="text-[13px] font-semibold leading-[normal] tracking-[1.3px] text-vang">{o.ten}</p>
                  <p key={o.khoa} className="doi-chang text-[15.5px] leading-[1.65] text-kem">
                    {o.moTa}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* chuyển tuyến */}
          <div className="flex items-start justify-between text-[15px] font-semibold leading-[normal] text-vang">
            <button type="button" onClick={() => moTuyen(truoc)} className="nut-tuyen lui">
              <span aria-hidden className="mt">←</span> Tuyến {TUYEN[truoc].ten}
            </button>
            <button type="button" onClick={() => moTuyen(sau)} className="nut-tuyen toi">
              Tuyến {TUYEN[sau].ten} <span aria-hidden className="mt">→</span>
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
