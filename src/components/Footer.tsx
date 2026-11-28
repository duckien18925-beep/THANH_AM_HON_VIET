import Link from "next/link";

/* Chân trang theo Figma (FOOTER 3061:6998). Hoạ tiết, logo, chữ thương hiệu là ảnh xuất từ Figma;
   chữ được đặt thêm dưới dạng ẩn cho trình đọc màn hình và công cụ tìm kiếm. */

const THANH_VIEN = ["Đồng Đức Trung Kiên", "Thái Trung Tuấn", "Phạm Uyên Nhi", "Hoàng Ngọc Bích", "Nguyễn Tuyết Mai"];

// Chưa có đường dẫn Facebook của nhóm: điền vào đây khi có.
const FACEBOOK_URL = "";

export default function Footer() {
  return (
    <footer className="mt-[8px] bg-[#7e292c]">
      <div className="relative mx-auto w-full max-w-[1440px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/chung/footer.png" alt="" width={1440} height={370} className="block h-auto w-full select-none" />

        <Link
          href="/"
          aria-label="Về Sảnh chính"
          className="absolute left-[1.81%] top-[17.84%] h-[48.6%] w-[12.5%] rounded-full"
        />
        {FACEBOOK_URL ? (
          <a
            href={FACEBOOK_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="Facebook của dự án"
            className="nut-tron absolute left-[79.24%] top-[33.24%] h-[16.2%] w-[4.17%] rounded-full"
          />
        ) : (
          <span title="Facebook – sắp có" className="absolute left-[79.24%] top-[33.24%] h-[16.2%] w-[4.17%] rounded-full" />
        )}
        <button
          type="button"
          aria-label="Ngôn ngữ"
          className="nut-tron absolute left-[86.32%] top-[33.24%] h-[16.64%] w-[4.28%] rounded-full"
        />

        <div className="sr-only">
          <p>Thanh Âm Hồn Việt – “Từ sân khấu truyền thống đến không gian số”</p>
          <p>Thành viên thực hiện:</p>
          <ul>
            {THANH_VIEN.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <p>© 2026 Dự án Bảo tàng Chèo số “Thanh Âm Hồn Việt”.</p>
        </div>
      </div>
    </footer>
  );
}
