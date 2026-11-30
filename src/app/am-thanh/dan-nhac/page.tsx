import type { Metadata } from "next";
import DocTiep from "@/components/am-thanh/DocTiep";
import SanKhauNhacCu from "@/components/am-thanh/SanKhauNhacCu";

/* Trang DÀN NHẠC (Figma 3061:51978, 53848, 55718, 57588, 59458 – mỗi khung là một nhạc cụ, rộng 1440). */

export const metadata: Metadata = {
  title: "Dàn nhạc Chèo",
  description: "Năm nhạc cụ chính của dàn nhạc Chèo: trống đế, đàn nhị, đàn nguyệt, sáo trúc và thanh la.",
};

export default function DanNhac() {
  return (
    <main className="overflow-x-clip">
      <SanKhauNhacCu />
      <DocTiep
        the={[
          { nhan: "NGHE DÀN NHẠC ĐỆM HÁT", ten: "← Kho tàng làn điệu", moTa: "Bảy làn điệu, ba sắc thái, có lời ca đi kèm.", href: "/am-thanh/lan-dieu" },
          { nhan: "VỀ SẢNH ÂM THANH", ten: "Tiết tấu và nhịp trống →", moTa: "Nghe trống đế dẫn dắt một lớp trò.", href: "/am-thanh#nhip-phach" },
        ]}
      />
    </main>
  );
}
