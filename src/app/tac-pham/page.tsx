import type { Metadata } from "next";
import BuiVang from "@/components/BuiVang";
import BonVo from "@/components/tac-pham/BonVo";

/* Trang TÁC PHẨM TIÊU BIỂU (Figma 3061:19790, 21695, 23572, 25448 – mỗi khung là một vở, rộng 1440). */

export const metadata: Metadata = {
  title: "Tác phẩm tiêu biểu",
  description: "Bốn vở Chèo cổ: Quan Âm Thị Kính, Kim Nham, Lưu Bình Dương Lễ, Trương Viên – nhân vật, trang phục, dàn nhạc và trích đoạn kinh điển.",
};

export default function TacPham() {
  return (
    <main className="overflow-x-clip">
      {/* ================= MỞ ĐẦU ================= */}
      <section className="relative overflow-hidden pb-[56px] pt-[56px] lg:pt-[98px]" style={{ background: "radial-gradient(50% 50% at 50% 50%, #a7120a 0%, #780d07 60%)" }}>
        <BuiVang />
        <div className="khung relative flex flex-col items-center gap-[18px] text-center">
          <p className="vao-len text-[12px] font-semibold leading-[normal] tracking-[2px] text-vang sm:text-[14px] sm:tracking-[3.36px]">CÂU CHUYỆN CHÈO · TÁC PHẨM TIÊU BIỂU</p>
          <h1 className="vao-len font-serif text-[40px] font-bold leading-[1.15] text-nhat sm:text-[56px] lg:text-[72px] lg:leading-[normal]" style={{ ["--tre" as string]: 1 }}>
            Bốn vở Chèo, bốn số phận
          </h1>
          <p className="vao-len max-w-[752px] text-[17px] leading-[1.7] text-kem lg:text-[19px]" style={{ ["--tre" as string]: 2 }}>
            Những vở Chèo cổ mẫu mực đã làm nên diện mạo sân khấu Chèo truyền thống Việt Nam – nơi hội tụ những số phận nhân vật kinh điển, những bài học luân lý sâu sắc và đỉnh cao nghệ thuật diễn xướng được bao thế hệ nghệ nhân trao truyền.
          </p>
          <p className="vao-len text-[15px] leading-[normal] text-[rgba(247,242,232,0.8)]" style={{ ["--tre" as string]: 3 }}>
            Chọn một vở để bước vào câu chuyện
          </p>
        </div>
      </section>
      <BonVo />
    </main>
  );
}
