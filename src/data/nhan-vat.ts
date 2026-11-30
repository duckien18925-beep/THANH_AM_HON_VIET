/* Nội dung 5 tuyến nhân vật, lấy từ bộ "Prototype/Nhân vật – … – kiểu" trong Figma. */

export type KieuVai = {
  id: string;
  ten: string;
  vai: string;
  /** null = chưa có ảnh, trang hiện khung chờ */
  anh: string | null;
  chuThich: string;
  taoHinh: string;
  /** Hề không có mục này */
  hoaTrang?: string;
  loiDien: string;
  tamLy: string;
};

export type Tuyen = {
  id: string;
  ten: string;
  net: string;
  nguoi: string;
  anhThe: string;
  dan: string;
  moTa: string;
  guongMat: string;
  kieu: KieuVai[];
};

export const TUYEN: Tuyen[] = [
  {
    id: "sinh",
    ten: "Sinh",
    net: "nho nhã · hào hoa",
    nguoi: "chàng thư sinh",
    anhThe: "/nhan-vat/the-sinh.jpg",
    dan: "Từ vẻ thư sinh, nho nhã đến nét tài hoa, đa tình của những chàng trai trong câu chuyện Chèo.",
    moTa: "Trong thế giới Chèo, Sinh thường hiện lên với dáng vẻ của những chàng trai trẻ có học thức, tài năng và phong thái thanh nhã. Đằng sau vẻ ngoài thư sinh ấy là nhiều sắc thái: có người hiền lành, có người tài hoa, cũng có người đa tình và giằng co trong tình yêu. Mỗi kiểu Sinh được khắc hoạ bằng cách hát, nói, ánh mắt và những động tác ước lệ đặc trưng của sân khấu Chèo.",
    guongMat: "Bộ mặt thanh tú, cân đối; sắc mặt trắng hồng hào; trán cao, rộng; lông mày thanh, hơi chếch; mắt to vừa, sáng; mũi cao, thẳng.",
    kieu: [
      {
        id: "sinh-hien",
        ten: "Sinh hiền",
        vai: "Thiện Sĩ (Quan Âm Thị Kính)",
        anh: "/nhan-vat/sinh-hien.jpg",
        chuThich: "Vai Sinh (phải) bên vai Đào · Ảnh: Báo điện tử Tiếng nói Việt Nam",
        taoHinh: "Khuôn mặt thanh tú, sáng và hiền; đường nét mềm mại, tạo cảm giác thư sinh, nhẹ nhàng.",
        hoaTrang: "Bộ mặt đẹp, hiền lành; lông mày hơi ngang; đôi mắt hiền.",
        loiDien: "Động tác chậm rãi, mềm mại; cách nói và biểu cảm thiên về sự hiền lành, điềm đạm.",
        tamLy: "Thường là những chàng trai có học, hiền lành, nhưng đôi khi thiếu sự tinh tế và khả năng nhìn nhận vấn đề.",
      },
      {
        id: "sinh-tai",
        ten: "Sinh tài",
        vai: "Kim Trọng trong các tích chuyển thể từ Truyện Kiều",
        anh: "/nhan-vat/sinh-tai.jpg",
        chuThich: "Kim Trọng và Thuý Kiều trên sân khấu Chèo · Ảnh: tư liệu nhóm sưu tầm",
        taoHinh: "Gương mặt sáng, trẻ trung; ánh mắt linh hoạt, đường nét thanh tú, thể hiện vẻ hào hoa.",
        hoaTrang: "Khuôn mặt hồng hào; lông mày hơi cong; mắt sinh động; môi miệng vừa phải, tươi tắn.",
        loiDien: "Phong thái khoan thai, tự tin; động tác mềm mại, có sự uyển chuyển và nét tài tử.",
        tamLy: "Là hình mẫu chàng trai có học thức, phong nhã, tài hoa và mang vẻ đẹp lãng tử.",
      },
      {
        id: "sinh-dao-hoa",
        ten: "Sinh đào hoa",
        vai: "Kim Nham (Kim Nham)",
        anh: "/nhan-vat/sinh-dao-hoa.jpg",
        chuThich: "Nhân vật Kim Nham · Ảnh: Nhà hát Nghệ thuật truyền thống tỉnh Ninh Bình",
        taoHinh: "Vẫn mang vẻ ngoài thư sinh, đẹp trai nhưng ánh mắt và nét mặt có phần tinh nghịch, đa tình hơn.",
        hoaTrang: "Bộ mặt đẹp; lông mày hơi xếch; miệng hơi rộng; mắt hơi dữ tợn, pha chút phong tình.",
        loiDien: "Cách diễn linh hoạt, ánh mắt có sức biểu cảm; động tác và cách nói nhấn mạnh vẻ hào hoa, phóng túng.",
        tamLy: "Có học thức, tài năng nhưng dễ bị cuốn theo tình cảm và những cám dỗ bên ngoài; thường gắn với những mâu thuẫn trong tình yêu và hôn nhân.",
      },
    ],
  },
  {
    id: "dao",
    ten: "Đào",
    net: "đoan trang · sắc sảo",
    nguoi: "người con gái trẻ",
    anhThe: "/nhan-vat/the-dao.jpg",
    dan: "Từ vẻ đoan trang, giàu đức hạnh của Đào chính đến nét cá tính, sắc sảo và đầy bản năng của Đào lệch.",
    moTa: "Đào là tuyến nhân vật nữ trẻ tuổi, gắn với những câu chuyện về tình yêu, thân phận và khát vọng sống: có người hiền hậu, thuỷ chung nhưng chịu nhiều oan trái; có người mạnh mẽ, táo bạo, dám vượt khỏi khuôn phép. Qua giọng hát, ánh mắt, dáng đi, điệu múa và hoá trang, mỗi nhân vật Đào mang một màu sắc riêng.",
    guongMat: "Đào chính có khuôn mặt phúc hậu, thanh thoát và trong sáng. Đào lệch thì ngược lại về mọi mặt, nên cách hoá trang cũng khác biệt rõ nét.",
    kieu: [
      {
        id: "dao-chinh",
        ten: "Đào chính",
        vai: "Thị Kính, Thị Phương, Tấm, Thuý Kiều",
        anh: "/nhan-vat/dao-chinh.jpg",
        chuThich: "Thị Kính trong bộ áo nâu · Ảnh: Báo Tin tức",
        taoHinh: "Gương mặt thanh thoát, phúc hậu, trong sáng; tạo hình mềm mại và nền nã.",
        hoaTrang: "Thị Kính: lông mày ngang, thanh tú; mắt to, tròn, trong sáng, nhìn thẳng, buồn xa xăm; miệng xinh xinh, môi đầy đặn.",
        loiDien: "Động tác nhẹ nhàng, uyển chuyển; chú trọng ánh mắt, nét mặt và giọng hát để thể hiện nội tâm.",
        tamLy: "Thường là những người phụ nữ đoan trang, nhân hậu, thuỷ chung nhưng phải trải qua nhiều éo le, oan khuất.",
      },
      {
        id: "dao-lech",
        ten: "Đào lệch",
        vai: "Thị Mầu (Quan Âm Thị Kính), Tú Bà (Kiều)",
        anh: "/nhan-vat/dao-lech.jpg",
        chuThich: "Thị Mầu (trái) và Thị Kính (phải) · Ảnh: Báo Lào Cai",
        taoHinh: "Ánh mắt linh hoạt, nét mặt nổi bật; hoá trang và phục trang góp phần thể hiện cá tính riêng.",
        hoaTrang: "Môi mỏng, hơi cong; lông mày cong, tỉa tót; mắt lá răm lúng liếng, tình tứ; mũi cao, sống mũi mảnh.",
        loiDien: "Động tác nhanh, linh hoạt, có phần táo bạo; ánh mắt, nụ cười, dáng đi thường được dùng để bộc lộ tính cách.",
        tamLy: "Là những nhân vật nữ có cá tính mạnh, khác với hình mẫu đoan trang của Đào chính; có thể lẳng lơ, sắc sảo, mạnh mẽ hoặc mang những phẩm chất bị xã hội xưa phê phán.",
      },
    ],
  },
  {
    id: "lao",
    ten: "Lão",
    net: "chất phác · hóm hỉnh",
    nguoi: "ông già trong làng",
    anhThe: "/nhan-vat/the-lao.jpg",
    dan: "Chất phác, hài hước và gần gũi với đời sống dân gian.",
    moTa: "Lão là hình ảnh những người đàn ông lớn tuổi với tính cách đời thường, đôi khi vụng về, đãng trí hay rơi vào những hoàn cảnh tạo nên tiếng cười. Từ Lão say đến Đồ điếc, mỗi hình mẫu có cách thể hiện riêng qua dáng đi, cử chỉ, giọng nói và hoá trang.",
    guongMat: "Râu tóc bạc, khăn quấn đầu, nét mặt hóm hỉnh; Đồ điếc khác ở đôi mắt đục, lờ đờ.",
    kieu: [
      {
        id: "lao-say",
        ten: "Lão say",
        vai: "Ông Mãng (Quan Âm Thị Kính)",
        anh: "/nhan-vat/lao-say.jpg",
        chuThich: "Nhân vật Lão trong vở Chèo · Ảnh: Thông tấn xã Việt Nam",
        taoHinh: "Râu tóc bạc, khăn quấn đầu, áo và quần màu sắc giản dị, thường đi cùng gậy tre.",
        hoaTrang: "Râu tóc bạc phơ, khăn quấn, áo cánh lụa điều, quần lụa mỡ gà; mắt hóm hỉnh; tay chống gậy trúc dài, bước tập tễnh “chân nam đá chân chiêu”.",
        loiDien: "Dáng đi xiêu vẹo, bước chân không vững, động tác phóng đại và hài hước.",
        tamLy: "Người già chất phác, thật thà, gần gũi với đời sống dân gian; thường tạo tiếng cười qua sự vụng về và trạng thái say.",
      },
      {
        id: "do-diec",
        ten: "Đồ điếc",
        vai: "thầy dạy học ở làng quê Việt Nam xưa",
        // Ảnh tạm trong Figma có nhiều chữ Hán nên chưa đăng; có ảnh mới thì điền đường dẫn vào đây.
        anh: null,
        chuThich: "Ảnh vai Đồ điếc đang được bổ sung",
        taoHinh: "Tạo hình tương tự Lão nhưng nhấn mạnh vẻ già nua, đôi mắt đờ đẫn và nét mặt kém minh mẫn.",
        hoaTrang: "Bộ mặt giống Lão say, chỉ khác đôi mắt đục, lờ đờ – dấu hiệu của người không còn minh mẫn như thời trai trẻ.",
        loiDien: "Phản ứng chậm, thường hiểu sai hoặc không nghe được lời người khác, từ đó tạo ra những tình huống hài hước.",
        tamLy: "Một người già yếu, đã rất cao tuổi, thường không nghe rõ, phản ứng chậm và có phần lẫn lộn.",
      },
    ],
  },
  {
    id: "mu",
    ten: "Mụ",
    net: "hiền từ · cay nghiệt",
    nguoi: "người phụ nữ lớn tuổi",
    anhThe: "/nhan-vat/the-mu.jpg",
    dan: "Từ dáng hình hiền hậu, bao dung đến những nét sắc sảo, cay nghiệt và đầy toan tính.",
    moTa: "Mụ là hình ảnh những người phụ nữ đã đi qua nhiều năm tháng: có người là điểm tựa che chở, có người lại là nguồn cơn mâu thuẫn bởi lòng tham và sự ích kỷ. Qua hai hình mẫu Mụ thiện và Mụ ác, Chèo tạo nên những đối lập rõ ràng.",
    guongMat: "Mụ thiện đẹp như bà tiên trong truyện cổ tích; Mụ ác mang bộ mặt xương, nước da xám như màu chì.",
    kieu: [
      {
        id: "mu-thien",
        ten: "Mụ thiện",
        vai: "Già Đa (Tấm Cám)",
        anh: "/nhan-vat/mu-thien.jpg",
        chuThich: "Ảnh vai Mụ thiện đang được bổ sung",
        taoHinh: "Khuôn mặt đầy đặn, phúc hậu; tóc và lông mày bạc, ánh mắt hiền từ.",
        hoaTrang: "Khuôn mặt đầy đặn, phúc hậu, da dẻ hồng hào; đôi mắt hiền từ; tóc và lông mày bạc trắng.",
        loiDien: "Động tác chậm rãi, nhẹ nhàng; cách nói và biểu cảm thể hiện sự bao dung, gần gũi.",
        tamLy: "Những người phụ nữ lớn tuổi hiền từ, giàu lòng thương người, thường giúp đỡ và che chở cho nhân vật khác.",
      },
      {
        id: "mu-ac",
        ten: "Mụ ác",
        vai: "Mẹ Cám, mẹ Kim Nham, Tú Bà",
        anh: "/nhan-vat/mu-ac.jpg",
        chuThich: "Hình ảnh vai Mụ · Ảnh: trang Facebook Chèo “Kéo”",
        taoHinh: "Nét mặt sắc, ánh mắt hẹp hoặc dữ; hoá trang được cách điệu để làm nổi bật vẻ nham hiểm, cay nghiệt.",
        hoaTrang: "Bộ mặt xương, nước da xám xanh màu chì; mắt sâu, khe mắt hẹp dưới đôi lông mày như dấu ngã mọc ngược; miệng rộng, môi dày đỏ thẫm.",
        loiDien: "Động tác dứt khoát, sắc và mạnh; ánh mắt, nét mặt, dáng đi và giọng nói đều được cường điệu để bộc lộ tính cách.",
        tamLy: "Thường cay nghiệt, tham lam, ích kỷ và mưu mô; là nguồn gốc hoặc tác nhân của nhiều xung đột trong câu chuyện.",
      },
    ],
  },
  {
    id: "he",
    ten: "Hề",
    net: "trào lộng",
    nguoi: "người gây cười",
    anhThe: "/nhan-vat/the-he.jpg",
    dan: "Một tiếng cười để mua vui, nhưng cũng là một cách nhìn thẳng vào những điều trái ngang của cuộc đời.",
    moTa: "Hề có thể là người hầu, lính tráng, hoặc những kẻ có địa vị nhưng trở thành đối tượng của tiếng cười. Sau những động tác phóng đại, lời nói dí dỏm và màn đối đáp bất ngờ là cái nhìn tinh nghịch của dân gian, giúp Chèo nói về con người và xã hội một cách gần gũi, sâu sắc.",
    guongMat: "Hề áo ngắn là người bình dân hoạt náo; Hề áo dài (còn gọi là hề tính cách) là người có địa vị nhưng bị dân gian lật tẩy, giễu nhại.",
    kieu: [
      {
        id: "he-ao-ngan",
        ten: "Hề áo ngắn",
        vai: "Lính hầu, đầy tớ, người ở",
        anh: "/nhan-vat/he-ao-ngan.jpg",
        chuThich: "Hề áo ngắn (phải) và Hề áo dài (trái) · Ảnh: Tạp chí điện tử Văn hoá và Phát triển",
        taoHinh: "Trang phục ngắn, gọn; tạo hình đơn giản nhưng dễ nhận biết, hợp với người hầu, lính hoặc người ở.",
        loiDien: "Nhanh nhẹn, hoạt náo, nhiều động tác phóng đại; lời nói dí dỏm, đối đáp nhanh và tạo bất ngờ.",
        tamLy: "Thường là những nhân vật bình dân, hồn nhiên, nhanh nhẹn; qua tiếng cười, họ phản ánh những nghịch lý và thói xấu trong đời sống.",
      },
      {
        id: "he-ao-dai",
        ten: "Hề áo dài",
        vai: "Lý trưởng, thầy cúng, hương chức, người có địa vị",
        anh: "/nhan-vat/he-ao-dai.jpg",
        chuThich: "Hề áo dài (trái) và Hề áo ngắn (phải) · Ảnh: Tạp chí điện tử Văn hoá và Phát triển",
        taoHinh: "Trang phục dài thể hiện vị trí xã hội, nhưng kết hợp với hoá trang, đạo cụ hoặc dáng vẻ gây cười.",
        loiDien: "Động tác cường điệu, dáng điệu khoa trương; lời nói và hành động tạo sự đối lập giữa địa vị bên ngoài và bản chất bên trong.",
        tamLy: "Có địa vị trong xã hội nhưng tính cách lố bịch, tham lam, ngu dốt hoặc đáng cười, nên trở thành đối tượng để dân gian châm biếm.",
      },
    ],
  },
];
