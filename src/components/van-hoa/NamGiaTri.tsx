"use client";

import { useState } from "react";

/* Năm giá trị cốt lõi (Figma: Prototype/Giá trị văn hoá – chọn giá trị 3103:6915):
   bấm (hoặc rê chuột) một mục bên trái để đổi bảng chi tiết bên phải. */

type GiaTri = {
  nhom: string;
  ten: string;
  noiDung: string;
  viDu: string;
  anh: string;
  cat?: React.CSSProperties; // cách cắt ảnh như Figma; không có thì phủ kín
};

const GIA_TRI: GiaTri[] = [
  {
    nhom: "CỘNG ĐỒNG",
    ten: "Tính cộng đồng và tinh thần dân chủ làng xã",
    noiDung:
      "Chèo sinh ra từ làng quê, do chính người nông dân sáng tạo để phục vụ cộng đồng của mình. Không gian diễn là sân đình – trung tâm sinh hoạt tín ngưỡng và hành chính của làng. Trên manh chiếu mộc mạc, ranh giới giữa người diễn và người xem bị xoá nhoà: khán giả tham gia bằng tiếng đế đối đáp, tiếng trống chầu tán thưởng hay chê bai, biến mỗi đêm Chèo thành ngày hội tình làng nghĩa xóm.",
    viDu: "Chiếu Chèo trải giữa sân đình, khán giả ngồi vây quanh như sân khấu 360°.",
    anh: "/van-hoa/gt1.jpg",
    cat: { height: "100%", left: "-13.59%", top: "0.08%", width: "227.65%" },
  },
  {
    nhom: "ĐẠO LÝ",
    ten: "Đạo lý nhân sinh và niềm tin vào luật nhân quả",
    noiDung:
      "Mỗi tích Chèo cổ là một bài học đạo đức bình dị mà sâu sắc. Thấm đượm triết lý “ở hiền gặp lành, ác giả ác báo”, Chèo luôn đứng về phía người yếu thế và cái thiện, răn dạy con người giữ trọn đạo hiếu, tình nghĩa vợ chồng, lòng vị tha và tình bạn chân thành.",
    viDu: "Nỗi oan của Thị Kính, tấm lòng hiếu thảo của Thị Phương, tình bạn Lưu Bình – Dương Lễ.",
    anh: "/van-hoa/gt2.jpg",
  },
  {
    nhom: "TIẾNG CƯỜI",
    ten: "Tiếng cười trào lộng và tiếng nói phản biện xã hội",
    noiDung:
      "Qua các vai Hề, Chèo sở hữu một thứ vũ khí trào phúng sắc bén. Bằng lối diễn dí dỏm và ngôn từ dân gian mộc mạc, Hề vạch trần thói đạo đức giả, lòng tham của cường hào, quan lại, thầy bói rởm. Tiếng cười vừa giải toả nhọc nhằn đời nông nghiệp, vừa là cách đấu tranh ôn hoà mà bản lĩnh của người bình dân.",
    viDu: "Mẹ Đốp đối đáp nước đôi, hạ bệ uy thế của Xã trưởng ngay giữa sân đình.",
    anh: "/van-hoa/gt3.jpg",
    cat: { height: "100%", left: "-39.44%", top: 0, width: "202.94%" },
  },
  {
    nhom: "TỰ DO",
    ten: "Khát vọng tự do và tinh thần nhân văn cởi mở",
    noiDung:
      "Bên cạnh khuôn phép đạo đức, Chèo còn gửi gắm khát khao thầm kín về tình yêu và quyền được sống tự do. Chèo không tuyệt đối hoá sự trừng phạt, mà nhìn những rung cảm tự nhiên của con người bằng con mắt bao dung, khẳng định quyền được mưu cầu hạnh phúc.",
    viDu: "Thị Mầu táo bạo bày tỏ tình cảm, phá vỡ rào cản lễ giáo hà khắc.",
    anh: "/van-hoa/gt4.jpg",
  },
  {
    nhom: "NGÔN NGỮ",
    ten: "Bảo lưu ký ức và bản sắc ngôn ngữ dân tộc",
    noiDung:
      "Chèo lưu giữ vẻ đẹp tiếng Việt qua thơ ca, ca dao, tục ngữ và truyện thơ Nôm. Cách gieo vần, luyến láy, nhả chữ cùng hệ thống làn điệu cổ phong phú phản ánh sự tinh tế của tâm hồn Việt, trở thành sợi dây nối quá khứ với đời sống văn hoá hôm nay.",
    viDu: "Các làn điệu như lả, sắp, đào liễu, vãn được trao truyền qua nhiều thế hệ nghệ nhân.",
    anh: "/van-hoa/gt5.jpg",
  },
];

export default function NamGiaTri() {
  const [chon, setChon] = useState(0);
  const g = GIA_TRI[chon];
  return (
    <div className="flex flex-col gap-[24px] lg:flex-row lg:items-start lg:gap-[32px]">
      <div className="flex flex-col gap-[10px] lg:w-[380px] lg:shrink-0" role="tablist" aria-label="Năm giá trị cốt lõi">
        {GIA_TRI.map((x, i) => {
          const dang = i === chon;
          return (
            <div key={x.nhom} data-hien="trai" style={{ ["--tre" as string]: i }} className="flex flex-col">
            <button
              type="button"
              role="tab"
              aria-selected={dang}
              onClick={() => setChon(i)}
              onMouseEnter={() => setChon(i)}
              className={`muc-gia-tri flex items-center gap-[16px] rounded-[14px] border-[1.5px] px-[20px] py-[18px] text-left ${
                dang ? "dang-chon border-vang bg-son" : "border-[rgba(239,199,103,0.35)] bg-[rgba(43,4,2,0.35)]"
              }`}
            >
              <span aria-hidden className={`block size-[10px] shrink-0 rotate-45 transition-colors duration-300 ${dang ? "bg-vang" : "bg-[rgba(239,199,103,0.4)]"}`} />
              <span className="flex min-w-0 flex-1 flex-col gap-[4px]">
                <span className="text-[12px] font-semibold leading-[normal] tracking-[2.16px] text-vang">{x.nhom}</span>
                <span className={`font-serif text-[19px] font-bold leading-[1.3] transition-colors duration-300 ${dang ? "text-nhat" : "text-kem"}`}>{x.ten}</span>
              </span>
            </button>
            </div>
          );
        })}
      </div>

      <div
        role="tabpanel"
        aria-live="polite"
        data-hien="phai"
        className="bang-gia-tri flex min-w-0 flex-1 flex-col overflow-hidden rounded-[18px] border-[1.5px] border-[#e9ad49] bg-son md:flex-row"
      >
        <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden md:aspect-auto md:w-[340px] md:self-stretch">
          {GIA_TRI.map((x, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={x.anh}
              src={x.anh}
              alt={i === chon ? x.ten : ""}
              aria-hidden={i !== chon}
              loading={i === 0 ? "eager" : "lazy"}
              className={`anh-gia-tri absolute max-w-none ${x.cat ? "" : "inset-0 size-full object-cover"} ${i === chon ? "dang-hien" : ""}`}
              style={x.cat}
            />
          ))}
        </div>
        <div key={chon} className="doi-chang flex min-w-0 flex-1 flex-col gap-[16px] p-[24px] sm:p-[36px]">
          <p className="text-[13px] font-semibold leading-[normal] tracking-[2.6px] text-vang">{g.nhom}</p>
          <h3 className="font-serif text-[26px] font-bold leading-[1.2] text-nhat sm:text-[30px]">{g.ten}</h3>
          <p className="text-[16px] leading-[1.75] text-kem">{g.noiDung}</p>
          <div className="flex flex-col gap-[4px] border-t border-[rgba(233,173,73,0.4)] pt-[14px]">
            <p className="text-[12px] font-semibold leading-[normal] tracking-[2.16px] text-vang">VÍ DỤ TRÊN CHIẾU CHÈO</p>
            <p className="text-[15px] leading-[1.65] text-[rgba(247,242,232,0.9)]">{g.viDu}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
