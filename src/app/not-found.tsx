import Link from "next/link";

export default function DangDung() {
  return (
    <main className="flex min-h-[70dvh] flex-col items-center justify-center gap-6 px-4 py-24 text-center">
      <p className="text-[14px] font-semibold tracking-[3.36px] text-vang">ĐANG DỰNG</p>
      <h1 className="font-serif text-[40px] font-bold leading-tight text-[#ffe3b4] lg:text-[56px]">Gian trưng bày này sắp mở cửa</h1>
      <p className="max-w-[560px] text-[18px] leading-[1.65] text-[rgba(240,231,216,0.88)]">
        Trang đang được dựng theo bản thiết kế. Mời bạn quay lại Sảnh chính để tiếp tục tham quan.
      </p>
      <Link href="/" className="rounded-[999px] border-[1.5px] border-vang px-[28px] py-[14px] font-semibold text-vang">
        Về Sảnh chính &nbsp;→
      </Link>
    </main>
  );
}
