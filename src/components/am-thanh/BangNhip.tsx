"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { NHIP } from "@/data/am-thanh";

/* Bảng nhịp trống (Figma 2917:1870, 3 kiểu). Bấm "Gõ thử" để nghe tiếng trống MÔ PHỎNG
   do trình duyệt tự tạo (không phải bản thu), các vạch sáng lên theo từng tiếng gõ. */

function goTrong(ctx: AudioContext, manh: number) {
  const t = ctx.currentTime + 0.01;
  // mặt trống: nốt trầm rơi nhanh xuống
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = "sine";
  o.frequency.setValueAtTime(250 + manh * 60, t);
  o.frequency.exponentialRampToValueAtTime(120, t + 0.09);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.25 + manh * 0.55, t + 0.004);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
  o.connect(g).connect(ctx.destination);
  o.start(t);
  o.stop(t + 0.32);
  // tiếng dùi chạm mặt da: một chớp tạp âm ngắn
  const dai = Math.floor(ctx.sampleRate * 0.035);
  const dem = ctx.createBuffer(1, dai, ctx.sampleRate);
  const d = dem.getChannelData(0);
  for (let i = 0; i < dai; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / dai);
  const n = ctx.createBufferSource();
  const loc = ctx.createBiquadFilter();
  const gn = ctx.createGain();
  n.buffer = dem;
  loc.type = "bandpass";
  loc.frequency.value = 1500;
  gn.gain.value = 0.12 + manh * 0.3;
  n.connect(loc).connect(gn).connect(ctx.destination);
  n.start(t);
}

export default function BangNhip() {
  const [kieu, setKieu] = useState(0);
  const [dangGo, setDangGo] = useState(false);
  const [vach, setVach] = useState(-1);
  const am = useRef<AudioContext | null>(null);
  const hen = useRef(0);
  const luot = useRef(0);
  const k = NHIP[kieu];

  const dung = () => {
    luot.current++;
    window.clearTimeout(hen.current);
    setDangGo(false);
    setVach(-1);
  };

  useEffect(
    () => () => {
      window.clearTimeout(hen.current);
      void am.current?.close();
      am.current = null;
    },
    [],
  );

  const go = async () => {
    if (dangGo) return dung();
    const l = ++luot.current;
    setDangGo(true);
    if (!am.current) am.current = new AudioContext();
    const ctx = am.current;
    if (ctx.state === "suspended") await ctx.resume();
    if (l !== luot.current) return;
    const buoc = (i: number) => {
      if (l !== luot.current) return;
      if (i >= k.vach.length) return dung();
      if (k.vach[i] > 0) goTrong(ctx, k.vach[i]);
      setVach(i);
      hen.current = window.setTimeout(() => buoc(i + 1), k.cach(i));
    };
    buoc(0);
  };

  const doiKieu = (i: number) => {
    dung();
    setKieu(i);
  };

  return (
    <div className="khung flex flex-col gap-[40px] lg:flex-row lg:items-center lg:gap-[48px]">
      <div className="flex min-w-0 flex-col items-start gap-[18px] lg:w-[45.2%] lg:shrink-0" data-hien="trai">
        <p className="text-[13px] font-semibold leading-[normal] tracking-[2px] text-vang sm:text-[14px] sm:tracking-[3.36px]">NGÔN NGỮ NHỊP PHÁCH · HƠI THỞ SÂN KHẤU</p>
        <h2 className="font-serif text-[34px] font-bold leading-[1.15] text-nhat xl:text-[46px]">Tiếng trống đế kể chuyện bằng nhịp</h2>
        <p className="text-[16px] leading-[1.75] text-kem lg:text-[17px]">
          Trống đế giữ nhịp, tạo tiết tấu và dẫn dắt diễn biến sân khấu. Nhịp trống hoà cùng lời ca và động tác diễn, làm nên nhịp điệu riêng của mỗi lớp trò. Chọn một kiểu nhịp để xem trống “nói” gì.
        </p>
        <div className="flex w-full flex-col gap-[10px]">
          {NHIP.map((x, i) => {
            const dang = i === kieu;
            return (
              <button
                key={x.ten}
                type="button"
                aria-pressed={dang}
                onClick={() => doiKieu(i)}
                className={`kieu-nhip den-roi flex w-full items-center gap-[16px] rounded-[14px] border-[1.5px] px-[20px] py-[16px] text-left ${dang ? "dang-chon" : ""}`}
              >
                <span aria-hidden className="mx-[2px] block size-[10px] shrink-0 rotate-45 bg-vang hat-nhip" />
                <span className="flex min-w-0 flex-col gap-[2px]">
                  <span className={`font-serif text-[19px] font-bold leading-[normal] ${dang ? "text-nhat" : "text-kem"}`}>{x.ten}</span>
                  <span className="text-[14px] leading-[normal] text-[rgba(247,242,232,0.75)]">{x.goiY}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="min-w-0 flex-1" data-hien="to">
        <div className={`bang-nhip flex flex-col gap-[24px] rounded-[22px] border-[1.5px] border-[#e9ad49] bg-tram p-[20px] sm:p-[36px] ${dangGo ? "dang-go" : ""}`}>
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 key={k.ten} className="doi-chang font-serif text-[26px] font-bold leading-[normal] text-nhat">
              {k.ten}
            </h3>
            <p className="text-[13px] leading-[normal] text-[rgba(247,242,232,0.6)]">Hình minh hoạ – không phải bản ký âm</p>
          </div>
          <div aria-hidden className="flex h-[180px] items-end gap-[5px] border-b-2 border-[rgba(233,173,73,0.5)] px-[6px] sm:gap-[10px]">
            {k.vach.map((h, i) => (
              <span
                key={i}
                className={`vach-nhip min-w-0 flex-1 rounded-t-[6px] ${i === vach ? "dang-go" : ""}`}
                style={{
                  height: h ? `${h * 176}px` : "6px",
                  background: h ? (i >= k.sang ? "#fff0bf" : "#efc767") : "rgba(239,199,103,0.18)",
                  ["--tre" as string]: i,
                }}
              />
            ))}
          </div>
          <div aria-hidden className="flex justify-between text-[12px] leading-[normal] tracking-[1.92px] text-[rgba(247,242,232,0.55)]">
            <span>MỞ LỚP TRÒ</span>
            <span>CAO TRÀO</span>
            <span>KẾT</span>
          </div>
          <p key={k.moTa} className="doi-chang text-[16px] leading-[1.75] text-kem">
            {k.moTa}
          </p>
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-4 sm:my-[-10px]">
            <Link href="/am-thanh/dan-nhac#trong-de" className="lien-ket-chu text-[15px] font-semibold leading-[normal] text-vang">
              Xem trống đế và thanh la trong dàn nhạc ›
            </Link>
            <button type="button" onClick={go} title="Tiếng trống mô phỏng do trình duyệt tạo, không phải bản thu" className="nut-vien flex items-center gap-[8px] rounded-[999px] border-[1.5px] border-vang px-[16px] py-[8px] text-[14px] font-semibold leading-[normal] text-vang">
              <span aria-hidden className={dangGo ? "block size-[9px] bg-vang" : "block border-y-[5px] border-l-[8px] border-y-transparent border-l-vang"} />
              {dangGo ? "Dừng" : "Gõ thử (mô phỏng)"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
