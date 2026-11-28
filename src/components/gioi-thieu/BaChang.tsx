"use client";

import { useState } from "react";

/* Giới thiệu/Chặng câu chuyện (Figma 3061:61337): rê chuột (hoặc bấm/chạm) vào chặng nào thì chặng đó mở ra. */

type Chang = { so: string; nhan: string; tieuDe: string; noiDung: string; the?: string[] };

const CHANG: Chang[] = [
  {
    so: "01",
    nhan: "TRĂN TRỞ",
    tieuDe: "Chèo vẫn ở đó, nhưng đang xa dần người trẻ",
    noiDung:
      "Chèo vẫn sống trên sân khấu, trong lễ hội làng và là một biểu tượng văn hoá Bắc Bộ. Nhưng với nhiều bạn trẻ, Chèo trở nên xa lạ, vì cách Chèo đến với họ chưa hợp với thói quen của thế hệ mới.",
    the: ["Sân khấu nhà hát", "Lễ hội làng", "Biểu tượng văn hoá Bắc Bộ"],
  },
  {
    so: "02",
    nhan: "NHẬN RA",
    tieuDe: "Phía sau mỗi làn điệu là cả một thế giới",
    noiDung: "Sau mỗi làn điệu, mỗi nhân vật là cả một kho văn hoá đang chờ cách kể mới.",
  },
  {
    so: "03",
    nhan: "BẮT TAY VÀO LÀM",
    tieuDe: "Thanh Âm Hồn Việt ra đời",
    noiDung: "Một website kể Chèo bằng câu chuyện và trải nghiệm, không chỉ là trang thông tin.",
  },
];

const NEN_MO =
  "radial-gradient(50% 50% at 50% 50%, rgba(122,18,8,0.95) 0%, rgba(90,12,5,0.925) 50%, rgba(58,5,2,0.9) 100%)";

export default function BaChang() {
  const [mo, setMo] = useState(0);
  return (
    <div className="relative flex min-w-0 flex-1 flex-col gap-[10px]">
      <span
        aria-hidden
        className="absolute left-[12px] top-[14px] bottom-[14px] w-[1.5px]"
        style={{ background: "linear-gradient(180deg, rgba(239,199,103,0.1) 0%, rgba(239,199,103,0.7) 50%, rgba(239,199,103,0.1) 100%)" }}
      />
      {CHANG.map((c, i) => {
        const dangMo = mo === i;
        return (
          <div
            key={c.so}
            data-hien
            style={{ ["--tre" as string]: i }}
            className="flex items-start"
            onMouseEnter={() => setMo(i)}
            onFocus={() => setMo(i)}
            onClick={() => setMo(i)}
            tabIndex={0}
            aria-expanded={dangMo}
          >
            <div className="relative w-[34px] shrink-0 self-stretch" aria-hidden>
              <span
                className={`absolute left-[9px] top-[19px] size-[14px] rotate-45 border-[1.5px] border-vang transition-[background-color,box-shadow,scale] duration-300 ${
                  dangMo ? "scale-110 bg-vang shadow-[0_0_14px_rgba(239,199,103,0.8)]" : "bg-tram"
                }`}
              />
            </div>
            <div
              className={`chang flex min-w-0 flex-1 flex-col gap-[8px] rounded-[16px] border px-[20px] py-[22px] sm:px-[26px] ${
                dangMo ? "border-[rgba(233,173,73,0.55)] shadow-[0px_18px_40px_rgba(0,0,0,0.25),0_0_36px_rgba(239,199,103,0.14)]" : "border-transparent"
              }`}
              style={{ background: dangMo ? NEN_MO : "transparent" }}
            >
              <p className="flex items-center gap-[10px] whitespace-nowrap leading-[normal] text-vang">
                <span className="font-serif text-[15px] font-bold">{c.so}</span>
                <span className="text-[13px] font-semibold tracking-[1.56px]">{c.nhan}</span>
              </p>
              <h3 className="font-serif text-[22px] font-bold leading-[1.25] text-nhat sm:text-[26px]">{c.tieuDe}</h3>
              <p
                className={`transition-[color,font-size] duration-300 ${
                  dangMo ? "text-[16px] leading-[1.7] text-kem" : "text-[15px] leading-[1.6] text-[rgba(247,242,232,0.72)]"
                }`}
              >
                {c.noiDung}
              </p>
              {c.the && (
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[var(--ease-chuan)] ${
                    dangMo ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="flex flex-wrap gap-[8px] pt-[6px]">
                      {c.the.map((t) => (
                        <span
                          key={t}
                          className="rounded-[999px] border border-[rgba(233,173,73,0.5)] bg-[rgba(43,4,2,0.35)] px-[12px] py-[7px] text-[13.5px] leading-[normal] text-nhat"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
