"use client";

import Link from "next/link";
import { useState } from "react";
import { THU_TAI, TRANG_PHUC, anhTrangPhuc } from "@/data/trang-phuc";

/* Trang phục/Thẻ bài thử tài (Figma 3034:3840): chọn A/B → thẻ lật ra mặt Đúng (xanh) hoặc Sai (tím);
   "Chơi lại" úp thẻ lại. Điểm đếm ở phía trên. */

type DaChon = "A" | "B" | null;

function Hat({ className }: { className: string }) {
  return <span aria-hidden className={`absolute block size-[9px] rotate-45 bg-vang ${className}`} />;
}

export default function ThuTai() {
  // chọn: giữ đáp án cuối cùng để mặt sau không đổi màu lúc đang úp lại; lật: thẻ nào đang ngửa mặt sau
  const [chon, setChon] = useState<DaChon[]>(() => THU_TAI.map(() => null));
  const [dsLat, setDsLat] = useState<boolean[]>(() => THU_TAI.map(() => false));
  const daTraLoi = dsLat.filter(Boolean).length;
  const dung = chon.filter((c, i) => dsLat[i] && c === THU_TAI[i].dung).length;

  const traLoi = (i: number, v: "A" | "B") => {
    setChon((cu) => cu.map((x, j) => (j === i ? v : x)));
    setDsLat((cu) => cu.map((x, j) => (j === i ? true : x)));
  };
  const choiLai = (i: number) => setDsLat((cu) => cu.map((x, j) => (j === i ? false : x)));

  return (
    <div className="flex flex-col items-center gap-[34px]">
      <div className="flex flex-col items-center gap-[12px] pt-[8px] text-center" data-hien>
        <p className="text-[13px] font-semibold leading-[normal] tracking-[1.56px] text-vang">THỬ TÀI</p>
        <h2 className="chu-anh-kim font-serif text-[34px] font-bold leading-[1.15] lg:text-[48px]">Bảy thẻ bài, bảy tấm áo</h2>
        <p className="text-[15px] leading-[1.5] text-[rgba(247,242,232,0.8)] lg:text-[16px]" aria-live="polite">
          Chọn đáp án trên mỗi thẻ để lật mặt sau. Đúng: <span className="font-semibold text-vang">{dung}</span> / 7 · Đã trả lời: {daTraLoi} / 7
        </p>
      </div>

      <div className="flex max-w-[1232px] flex-wrap justify-center gap-x-[10px] gap-y-[0px]">
        {THU_TAI.map((q, i) => {
          const c = chon[i];
          const lat = dsLat[i];
          const dungKhong = c === q.dung;
          const tp = TRANG_PHUC[i];
          return (
            <div key={i} data-hien="to" style={{ ["--tre" as string]: i % 4 }} className="the-bai-o h-[456px] w-[286px] p-[8px] pt-[13px]">
              <div className={`the-bai relative h-[430px] w-[270px] ${lat ? "da-lat" : ""}`}>
                {/* MẶT TRƯỚC */}
                <div
                  className="mat-truoc absolute inset-0 flex flex-col items-center gap-[16px] rounded-[18px] px-[22px] pb-[22px] pt-[26px]"
                  style={{ background: "linear-gradient(180deg, #8e160c 0%, #780d07 45%, #4a0603 100%)" }}
                  aria-hidden={lat}
                >
                  <span className="pointer-events-none absolute left-[8px] top-[8px] h-[414px] w-[254px] rounded-[12px] border-[1.5px] border-vang" />
                  <span className="pointer-events-none absolute left-[13px] top-[13px] h-[404px] w-[244px] rounded-[9px] border border-[rgba(239,199,103,0.4)]" />
                  <Hat className="left-[4px] top-[4px]" />
                  <Hat className="right-[4px] top-[4px]" />
                  <Hat className="bottom-[4px] left-[4px]" />
                  <Hat className="bottom-[4px] right-[4px]" />
                  <span
                    className="relative flex size-[50px] shrink-0 items-center justify-center rounded-[25px] font-serif text-[19px] font-bold text-son shadow-[0_0_0_4px_#780d07,0_0_0_5px_rgba(239,199,103,0.55)]"
                    style={{ background: "linear-gradient(90deg, #b78c41 0%, #fff0a7 50%, #e9ad49 100%)" }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="relative w-[226px] text-center font-serif text-[19.5px] font-semibold leading-[1.38] text-nhat">{q.cauHoi}</p>
                  <span className="flex-1" />
                  <div className="relative flex w-full flex-col gap-[10px]">
                    {(["A", "B"] as const).map((k) => (
                      <button
                        key={k}
                        type="button"
                        tabIndex={lat ? -1 : 0}
                        onClick={() => traLoi(i, k)}
                        className="lua-chon flex w-full items-center gap-[10px] rounded-[12px] border border-[rgba(239,199,103,0.5)] bg-[rgba(43,4,2,0.5)] px-[12px] py-[11px] text-left"
                      >
                        <span
                          className="flex size-[28px] shrink-0 items-center justify-center rounded-[14px] font-serif text-[15px] font-bold text-son"
                          style={{ background: "linear-gradient(90deg, #b78c41 0%, #fff0a7 50%, #e9ad49 100%)" }}
                        >
                          {k}
                        </span>
                        <span className="flex-1 text-[14.5px] font-semibold leading-[1.35] text-kem">{k === "A" ? q.a : q.b}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* MẶT SAU */}
                <div
                  className={`mat-sau absolute inset-0 flex flex-col overflow-hidden rounded-[18px] border-2 shadow-[0_16px_34px_rgba(0,0,0,0.42)] ${
                    dungKhong ? "border-vang" : "border-[#9c8fc4]"
                  }`}
                  style={{
                    background: dungKhong
                      ? "linear-gradient(180deg, #1e5444 0%, #123a2f 55%, #0b261f 100%)"
                      : "linear-gradient(180deg, #3a3260 0%, #272146 55%, #18142e 100%)",
                  }}
                  aria-hidden={!lat}
                >
                  <div className="relative h-[224px] w-full shrink-0 overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={anhTrangPhuc(i)} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
                    <span
                      className={`absolute left-[12px] top-[12px] flex items-center gap-[6px] rounded-[999px] px-[12px] py-[6px] text-[12.5px] font-semibold tracking-[0.5px] shadow-[0_4px_12px_rgba(0,0,0,0.35)] ${
                        dungKhong ? "text-son" : "bg-[#e6e0f5] text-[#272146]"
                      }`}
                      style={dungKhong ? { background: "linear-gradient(90deg, #b78c41 0%, #fff0a7 50%, #e9ad49 100%)" } : undefined}
                    >
                      <span className={`block size-[7px] rotate-45 ${dungKhong ? "bg-son" : "bg-[#272146]"}`} aria-hidden />
                      {dungKhong ? "Đúng" : "Chưa đúng"}
                    </span>
                  </div>
                  <div className="flex min-h-0 flex-1 flex-col gap-[6px] px-[18px] pb-[18px] pt-[16px]">
                    <p className={`font-serif text-[22px] font-bold leading-[normal] ${dungKhong ? "text-[#ffe08a]" : "text-[#d9d0f2]"}`}>
                      {dungKhong ? "Chính xác!" : "Chưa đúng rồi"}
                    </p>
                    <p className="text-[13.5px] leading-[1.55] text-kem">
                      {dungKhong ? "Chúc mừng bạn đã nhìn áo đoán đúng người." : "Đừng lo, chúc bạn may mắn ở thẻ tiếp theo!"}
                    </p>
                    <p className="flex gap-[6px] pt-[2px] text-[13.5px] leading-[normal]">
                      <span className={dungKhong ? "text-[#ffe08a]" : "text-[#d9d0f2]"}>{dungKhong ? "Đáp án:" : "Đáp án đúng:"}</span>
                      <span className="font-semibold text-nhat">{q.dung === "A" ? q.a : q.b}</span>
                    </p>
                    <p className="text-[12.5px] leading-[1.5] text-[rgba(247,242,232,0.7)]">
                      {tp.ten} · {tp.tuKhoa.join(" · ")}
                    </p>
                    <span className="flex-1" />
                    <div className="flex items-center justify-between text-[13px] font-semibold">
                      <Link href={`/trang-phuc/${tp.slug}`} tabIndex={lat ? 0 : -1} className="text-vang hover:underline">
                        Xem bộ áo →
                      </Link>
                      <button type="button" tabIndex={lat ? 0 : -1} onClick={() => choiLai(i)} className="text-[rgba(247,242,232,0.75)] hover:text-nhat">
                        Chơi lại
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
