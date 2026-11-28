import type { Metadata } from "next";
import { Be_Vietnam_Pro, Gwendolyn, Playfair_Display } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";
import HieuUngLuot from "@/components/HieuUngLuot";
import ManChieu from "@/components/ManChieu";
import Menu from "@/components/Menu";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin", "vietnamese"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const beVietnam = Be_Vietnam_Pro({
  variable: "--font-be-vietnam",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const gwendolyn = Gwendolyn({
  variable: "--font-gwendolyn",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Bảo tàng số Chèo | Thanh Âm Hồn Việt",
    template: "%s | Bảo tàng số Chèo",
  },
  description:
    "Bảo tàng số Chèo – Thanh Âm Hồn Việt: lịch sử, giá trị văn hoá, nhân vật, trang phục, tác phẩm và âm thanh của sân khấu Chèo.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head>
        {/* Bật hiệu ứng hiện dần ngay từ đầu (khi trình duyệt chạy được JavaScript) để không bị nháy */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "var r=document.documentElement;r.classList.add('co-hieu-ung');if(!matchMedia('(prefers-reduced-motion: reduce)').matches){r.classList.add('co-man-chieu');r.style.setProperty('--mo','2.3s')}",
          }}
        />
      </head>
      <body className={`${playfair.variable} ${beVietnam.variable} ${gwendolyn.variable} antialiased`}>
        <ManChieu />
        <Menu />
        {children}
        <Footer />
        <HieuUngLuot />
      </body>
    </html>
  );
}
