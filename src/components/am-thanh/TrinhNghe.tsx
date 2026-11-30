"use client";

import { useEffect, useRef, useState } from "react";
import { DS_NHOM, LAN_DIEU, NHOM, type MaNhom } from "@/data/am-thanh";

/* Trình nghe làn điệu (Figma 3061:39038 và 6 khung còn lại). 7 khung gộp thành một trang.
   Mở thẳng một bài bằng đường dẫn, ví dụ /am-thanh/lan-dieu#loi-lo.
   Khi bài nào có "banThu" trong src/data/am-thanh.ts thì nút nghe tự chạy được. */

function LoiCa({ loi }: { loi: string }) {
  return (
    <>
      {loi.split("\n").map((dong, i) => (
        <span key={i} className="dong-loi block" style={{ ["--tre" as string]: i }}>
          {dong.split(/(\([^)]*\))/).map((p, j) =>
            p.startsWith("(") ? (
              <span key={j} className="font-medium italic text-[rgba(247,242,232,0.5)]">
                {p}
              </span>
            ) : (
              p
            ),
          )}
        </span>
      ))}
    </>
  );
}

export default function TrinhNghe() {
  const [chon, setChon] = useState(0);
  const [loc, setLoc] = useState<MaNhom | null>(null);
  const [phat, setPhat] = useState(false);
  const [tien, setTien] = useState(0);
  const [bao, setBao] = useState("");
  const am = useRef<HTMLAudioElement>(null);
  const the = useRef<HTMLDivElement>(null);

  const b = LAN_DIEU[chon];
  const nhom = NHOM[b.nhom];
  const ds = LAN_DIEU.map((x, i) => ({ ...x, i })).filter((x) => !loc || x.nhom === loc);

  const datLai = () => {
    am.current?.pause();
    setPhat(false);
    setTien(0);
    setBao("");
  };

  useEffect(() => {
    let hen = 0;
    // màn chiếu mở đầu khoá cuộn trang, nên đợi chiếu cuộn xong rồi mới cuộn tới trình nghe
    const cuonToi = () => {
      if (document.documentElement.classList.contains("co-man-chieu")) hen = window.setTimeout(cuonToi, 150);
      else the.current?.scrollIntoView({ block: "start" });
    };
    const doc = () => {
      const i = LAN_DIEU.findIndex((x) => `#${x.id}` === window.location.hash);
      if (i < 0) return;
      am.current?.pause();
      setPhat(false);
      setTien(0);
      setBao("");
      setLoc(null);
      setChon(i);
      window.clearTimeout(hen);
      hen = window.setTimeout(cuonToi, 200);
    };
    doc();
    window.addEventListener("hashchange", doc);
    return () => {
      window.clearTimeout(hen);
      window.removeEventListener("hashchange", doc);
    };
  }, []);

  const moBai = (i: number) => {
    datLai();
    setChon(i);
    window.history.replaceState(window.history.state, "", `#${LAN_DIEU[i].id}`);
    if (window.innerWidth < 1024) the.current?.scrollIntoView({ block: "start" });
  };

  const buoc = (huong: 1 | -1) => {
    const o = ds.findIndex((x) => x.i === chon);
    moBai(ds[(o + huong + ds.length) % ds.length].i);
  };

  const doiLoc = (n: MaNhom | null) => {
    setLoc(n);
    if (n && LAN_DIEU[chon].nhom !== n) {
      datLai();
      const i = LAN_DIEU.findIndex((x) => x.nhom === n);
      setChon(i);
      window.history.replaceState(window.history.state, "", `#${LAN_DIEU[i].id}`);
    }
  };

  const nghe = async () => {
    if (!b.banThu) {
      setBao("Bản thu đang được bổ sung, mời bạn đọc lời ca trước nhé.");
      return;
    }
    const a = am.current;
    if (!a) return;
    if (!a.paused) {
      a.pause();
      return;
    }
    try {
      await a.play();
    } catch (e) {
      // đổi bài giữa chừng thì trình duyệt tự huỷ lệnh phát, không phải lỗi
      if ((e as Error).name !== "AbortError") setBao("Chưa phát được bản thu này, bạn thử lại sau nhé.");
    }
  };

  const chip = (n: MaNhom | null, ten: string, soBai: number) => {
    const dang = loc === n;
    return (
      <button
        key={ten}
        type="button"
        aria-pressed={dang}
        onClick={() => doiLoc(n)}
        className={`chip-loc flex items-center gap-[6px] whitespace-nowrap rounded-[999px] border-[1.5px] px-[18px] py-[10px] text-[15px] leading-[19px] ${dang ? "border-vang bg-vang text-[#730f08]" : "border-[rgba(233,173,73,0.45)] text-kem"}`}
      >
        <span className="font-semibold">{ten}</span>
        <span className="opacity-70">· {soBai}</span>
      </button>
    );
  };

  return (
    <section className="relative bg-son pb-[72px] pt-[40px] lg:pb-[104px]">
      <div className="khung flex flex-col gap-[28px]">
        <div data-hien className="flex flex-wrap items-center gap-[12px]">
          <p className="w-full text-[13px] font-semibold leading-[normal] tracking-[2.6px] text-vang sm:w-auto">LỌC THEO SẮC THÁI</p>
          {chip(null, "Tất cả", LAN_DIEU.length)}
          {DS_NHOM.map((n) => chip(n, NHOM[n].ten, LAN_DIEU.filter((x) => x.nhom === n).length))}
        </div>

        <div className="flex flex-col gap-[28px] lg:flex-row lg:items-stretch">
          {/* ---- bài đang chọn ---- */}
          <div data-hien="to" className="min-w-0 lg:w-[68.1%] lg:shrink-0">
            <div ref={the} className={`bai-nghe flex h-full scroll-mt-[90px] flex-col overflow-hidden rounded-[20px] border-[1.5px] border-[#e9ad49] bg-tram md:flex-row lg:min-h-[654px] ${phat ? "dang-phat" : ""}`}>
              <div className="flex flex-col md:w-[46.8%] md:shrink-0">
                <div className="khung-anh relative h-[290px] w-full shrink-0 overflow-hidden bg-dem">
                  {LAN_DIEU.map((x, i) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={x.id} src={x.anh} alt={i === chon ? `Minh hoạ ${x.ten}` : ""} aria-hidden={i !== chon} loading="lazy" className={`anh-doi absolute inset-0 size-full object-cover ${i === chon ? "dang-hien" : ""}`} />
                  ))}
                  <span aria-hidden className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(43,4,2,0) 50%, rgba(43,4,2,0.85) 100%)" }} />
                  <div className="absolute left-[20px] top-[222px] flex items-center gap-[12px]">
                    <span aria-hidden className="dia-nho relative flex size-[52px] items-center justify-center rounded-full border-2 border-vang">
                      <span className="block size-[16px] rounded-full bg-vang" />
                    </span>
                    <span aria-hidden className="song-am flex h-[16px] items-end gap-[2px]">
                      {[6, 14, 9, 16].map((h, i) => (
                        <span key={i} className="block w-[3px] rounded-[2px] bg-vang" style={{ height: h, ["--tre" as string]: i }} />
                      ))}
                    </span>
                    <span className="text-[13px] font-semibold leading-[normal] tracking-[2.08px] text-vang">
                      {phat ? "ĐANG PHÁT" : "ĐANG CHỌN"} · {String(chon + 1).padStart(2, "0")}
                    </span>
                  </div>
                  {b.banThu && <span aria-hidden className="absolute bottom-0 left-0 h-[4px] bg-vang" style={{ width: `${tien}%` }} />}
                </div>
                <div className="flex flex-col items-start gap-[14px] px-[20px] pb-[32px] pt-[28px] sm:px-[28px]">
                  <div key={b.id} className="doi-chang flex flex-col items-start gap-[14px]">
                    <span className="rounded-[999px] px-[12px] py-[6px] text-[12px] font-semibold uppercase leading-[normal] tracking-[0.96px] text-dem" style={{ background: nhom.mau }}>
                      {nhom.ten}
                    </span>
                    <h2 className="font-serif text-[34px] font-bold leading-[1.1] text-nhat lg:text-[38px]">{b.ten}</h2>
                    <p className="font-serif text-[18px] font-medium italic leading-[normal] text-vang">{b.sacThai}</p>
                    <p className="text-[15px] leading-[1.7] text-[rgba(247,242,232,0.88)]">{nhom.moTa}</p>
                  </div>
                  <div className="flex items-center gap-[8px]">
                    <button type="button" aria-label="Bài trước" onClick={() => buoc(-1)} className="nut-chang flex size-[48px] items-center justify-center rounded-full border-[1.5px] border-[rgba(233,173,73,0.6)] text-[18px] font-semibold text-vang">
                      ‹
                    </button>
                    <button type="button" onClick={nghe} className="nut-vang-dac h-[48px] min-w-[132px] rounded-[999px] bg-vang px-[16px] text-[14px] font-semibold leading-[normal] text-[#730f08]">
                      {phat ? "TẠM DỪNG" : "BẤM ĐỂ NGHE"}
                    </button>
                    <button type="button" aria-label="Bài tiếp" onClick={() => buoc(1)} className="nut-chang flex size-[48px] items-center justify-center rounded-full border-[1.5px] border-[rgba(233,173,73,0.6)] text-[18px] font-semibold text-vang">
                      ›
                    </button>
                  </div>
                  <p aria-live="polite" className={bao ? "doi-chang text-[14px] leading-[1.5] text-vang" : "hidden"}>
                    {bao}
                  </p>
                </div>
                <audio
                  ref={am}
                  key={b.id}
                  src={b.banThu ?? undefined}
                  preload="none"
                  onPlay={() => setPhat(true)}
                  onPause={() => setPhat(false)}
                  onEnded={() => {
                    setPhat(false);
                    setTien(0);
                  }}
                  onTimeUpdate={(e) => {
                    const a = e.currentTarget;
                    if (a.duration) setTien((a.currentTime / a.duration) * 100);
                  }}
                />
              </div>
              <div className="flex min-w-0 flex-1 flex-col justify-center gap-[14px] border-t border-[rgba(233,173,73,0.3)] p-[20px] sm:p-[28px] md:border-t-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-[13px] font-semibold leading-[normal] tracking-[2.6px] text-vang">LỜI CA</h3>
                  <p className="text-[12px] leading-[normal] text-[rgba(247,242,232,0.6)]">chữ mờ = tiếng đệm, luyến láy</p>
                </div>
                <p key={b.id} className="font-serif text-[17px] text-kem sm:text-[19px]" style={{ lineHeight: b.gian }}>
                  <LoiCa loi={b.loi} />
                </p>
              </div>
            </div>
          </div>

          {/* ---- danh sách ---- */}
          <div data-hien="phai" className="min-w-0 flex-1">
            <div className="flex h-full flex-col gap-[4px] rounded-[20px] border border-[rgba(233,173,73,0.45)] bg-[rgba(43,4,2,0.4)] p-[12px] sm:p-[20px]">
              <div className="flex items-baseline justify-between px-[8px] pb-[12px] pt-[4px]">
                <h3 className="font-serif text-[22px] font-bold leading-[normal] text-nhat">Danh sách làn điệu</h3>
                <p className="text-[13px] leading-[normal] text-[rgba(247,242,232,0.65)]">{ds.length} bài</p>
              </div>
              {ds.map((x, k) => {
                const dang = x.i === chon;
                return (
                  <div key={`${loc}-${x.id}`} className="doi-the" style={{ ["--tre" as string]: k * 0.6 }}>
                    <button type="button" aria-pressed={dang} onClick={() => moBai(x.i)} className={`dong-bai flex w-full items-center gap-[14px] rounded-[12px] border p-[11px] text-left ${dang ? "dang-chon" : ""}`}>
                      <span className={`w-[28px] shrink-0 font-serif text-[16px] font-bold leading-[normal] ${dang ? "text-vang" : "text-[rgba(247,242,232,0.5)]"}`}>{String(x.i + 1).padStart(2, "0")}</span>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={x.anh} alt="" loading="lazy" className="h-[40px] w-[56px] shrink-0 rounded-[6px] object-cover" />
                      <span className="flex min-w-0 flex-1 flex-col gap-[2px]">
                        <span className={`text-[15px] font-semibold leading-[normal] ${dang ? "text-nhat" : "text-kem"}`}>{x.ten}</span>
                        <span className="text-[12px] leading-[normal] text-[rgba(247,242,232,0.65)]">{x.sacThai}</span>
                      </span>
                      <span aria-hidden className="block size-[10px] shrink-0 rounded-full" style={{ background: NHOM[x.nhom].mau }} />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
