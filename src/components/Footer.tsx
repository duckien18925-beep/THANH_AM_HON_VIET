import Link from "next/link";

/* Chân trang theo Figma (FOOTER 3061:6998), dựng lại bằng HTML để trải tràn hết bề ngang
   và gom nội dung gần nhau hơn. Chữ thương hiệu, quạt, vạch, biểu tượng là ảnh tách từ Figma. */

const THANH_VIEN = [
  ["Đồng Đức Trung Kiên", "Thái Trung Tuấn", "Phạm Uyên Nhi"],
  ["Hoàng Ngọc Bích", "Nguyễn Tuyết Mai"],
];

// Chưa có đường dẫn Facebook của nhóm: điền vào đây khi có.
const FACEBOOK_URL = "";

const DUONG_VANG = "linear-gradient(90deg, rgba(232,198,109,0) 0%, #e8c66d 18%, #fff0a7 50%, #e8c66d 82%, rgba(232,198,109,0) 100%)";

function Vach() {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src="/chung/vach.png" alt="" aria-hidden width={17} height={266} className="hidden h-[266px] w-[17px] shrink-0 lg:block" />
  );
}

function Logo() {
  return (
    <span className="logo-footer relative block size-[110px] shrink-0 rounded-full sm:size-[150px]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/sanh/vong-logo.png" alt="" className="absolute inset-0 size-full" />
      <span className="absolute left-[12.57%] top-[18.45%] h-[66.86%] w-[71.75%] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/sanh/logo-mat.png" alt="" className="absolute left-[-72.46%] top-0 h-full w-[246.67%] max-w-none" />
      </span>
    </span>
  );
}

export default function Footer() {
  return (
    <footer className="relative mt-[8px] overflow-hidden border-t-[3px] border-[#f0e7d8] bg-[#7e292c]">
      <div className="mx-auto flex max-w-[1360px] flex-col items-center gap-10 px-4 pb-[18px] pt-[36px] lg:grid lg:grid-cols-[minmax(0,1fr)_17px_auto_17px_minmax(0,1fr)] lg:items-center lg:gap-x-8 lg:pt-[44px]">
        {/* Thương hiệu */}
        <div className="flex flex-col items-center gap-5 lg:justify-self-end" data-hien>
          <Link href="/" aria-label="Về Sảnh chính" className="flex items-center gap-5">
            <Logo />
            <span className="h-[90px] w-[2px] bg-[#e8c66d] sm:h-[120px]" aria-hidden />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/chung/chu-thuong-hieu.png" alt="Thanh Âm Hồn Việt" width={197} height={115} className="h-[72px] w-auto sm:h-[100px]" />
          </Link>
          <p className="flex items-center gap-3 whitespace-nowrap font-thu-phap text-[20px] font-bold leading-none text-[#f0e7d8] sm:text-[24px] lg:text-[21px]">
            <span className="h-px w-5 bg-[#f0e7d8]" aria-hidden />
            “Từ sân khấu truyền thống đến không gian số”
            <span className="h-px w-5 bg-[#f0e7d8]" aria-hidden />
          </p>
        </div>

        <Vach />

        {/* Thành viên */}
        <div className="relative flex flex-col items-center px-2 py-2" data-hien style={{ ["--tre" as string]: 1 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/chung/trong-dong-tron.png"
            alt=""
            aria-hidden
            className="trong-dong-xoay pointer-events-none absolute left-1/2 top-1/2 size-[326px] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-[0.16]"
          />
          <div className="relative flex w-[min(400px,90vw)] items-end justify-center gap-2">
            <span className="mb-[4px] h-[2px] flex-1" style={{ background: DUONG_VANG }} aria-hidden />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/chung/quat-duoi.png" alt="" aria-hidden width={84} height={42} className="quat h-[42px] w-[84px]" />
            <span className="mb-[4px] h-[2px] flex-1" style={{ background: DUONG_VANG }} aria-hidden />
          </div>
          <p className="relative mt-[22px] bg-gradient-to-b from-[#ffe08a] to-[#e9ad49] bg-clip-text text-[22px] font-bold leading-[normal] text-transparent">
            THÀNH VIÊN THỰC HIỆN:
          </p>
          <div className="relative mt-[10px] flex flex-col gap-[4px] sm:flex-row sm:gap-8">
            {THANH_VIEN.map((cot, i) => (
              <ul key={i} className="flex flex-col gap-[4px]">
                {cot.map((t) => (
                  <li key={t} className="flex items-center gap-[8px] whitespace-nowrap text-[17px] leading-[1.5] text-[#f0e7d8]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/chung/hat.png" alt="" aria-hidden width={14} height={14} className="size-[14px]" />
                    {t}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        <Vach />

        {/* Liên kết */}
        <div className="flex items-center gap-8 lg:justify-self-start" data-hien style={{ ["--tre" as string]: 2 }}>
          {FACEBOOK_URL ? (
            <a href={FACEBOOK_URL} target="_blank" rel="noreferrer" aria-label="Facebook của dự án" className="icon-sang block size-[66px] shrink-0 rounded-full">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/chung/facebook.png" alt="" width={64} height={64} className="block size-[64px] min-w-[64px] max-w-none" />
            </a>
          ) : (
            <span title="Facebook – sắp có" className="icon-sang block size-[66px] shrink-0 rounded-full">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/chung/facebook.png" alt="Facebook (sắp có)" width={64} height={64} className="block size-[64px] min-w-[64px] max-w-none" />
            </span>
          )}
          <button type="button" aria-label="Ngôn ngữ" className="icon-sang block size-[66px] shrink-0 rounded-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/chung/ngon-ngu.png" alt="" width={66} height={66} className="block size-[66px] min-w-[66px] max-w-none" />
          </button>
        </div>
      </div>

      {/* Đường vàng ngang + quạt */}
      <div className="relative flex h-[42px] items-end justify-center" aria-hidden>
        <span className="absolute inset-x-0 bottom-[3px] h-[3px]" style={{ background: "linear-gradient(90deg, #b78c41 0%, #fff0a7 50%, #e9ad49 100%)" }} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/chung/quat-duoi.png" alt="" width={84} height={42} className="quat relative h-[42px] w-[84px]" />
      </div>

      <div className="flex items-center justify-center gap-6 px-4 py-[12px]">
        <span className="hidden h-px w-[150px] sm:block" style={{ background: DUONG_VANG }} aria-hidden />
        <p className="text-center text-[13px] leading-[normal] text-[rgba(240,231,216,0.85)]">© 2026 Dự án Bảo tàng Chèo số “Thanh Âm Hồn Việt”.</p>
        <span className="hidden h-px w-[150px] sm:block" style={{ background: DUONG_VANG }} aria-hidden />
      </div>
      <span className="block h-[3px]" style={{ background: "linear-gradient(90deg, #b78c41 0%, #fff0a7 50%, #e9ad49 100%)" }} aria-hidden />
    </footer>
  );
}
