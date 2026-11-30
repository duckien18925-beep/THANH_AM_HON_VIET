/* Nội dung 4 vở Chèo, lấy từ 4 khung "Tác phẩm • 01–04" và bộ "Prototype/Tác phẩm … – chọn nhân vật" trong Figma. */

/** [nhãn, mô tả, nhãn in đậm?] */
export type Dong = [string, string, boolean?];

export type NhanVatVo = {
  id: string;
  /** null = chưa có ảnh phù hợp, trang hiện khung chờ */
  anh: string | null;
  loai: string;
  ten: string;
  net: string;
  moTa: string;
  /** ảnh nằm giữa cột thay vì sát mép trên */
  giua?: boolean;
  ghiChu?: string;
  trangPhuc: { ten?: string; dong: Dong[] }[];
};

export type Vo = {
  id: string;
  ten: string;
  chuDe: string;
  cauHoi: string;
  gioiThieu: string;
  /** chiều cao tối thiểu của bảng nhân vật ở màn rộng (theo Figma) */
  cao: number;
  nhanVat: NhanVatVo[];
  danNhac: { moDau: string; nhacCu: { ten: string; anh: string; moTa: string }[] };
  trichDoan: { ten: string; moTa: string }[];
};

const AO = "Áo quần, màu sắc";
const PK = "Phụ kiện, đạo cụ";
const TD = "Tác dụng sân khấu";
const CC = "Cử chỉ";
const GN = "Giọng nói, hát";
const GT = "Giá trị nhân vật";

export const VO: Vo[] = [
  {
    id: "quan-am-thi-kinh",
    ten: "Quan Âm Thị Kính",
    chuDe: "NỖI OAN VÀ ĐỨC NHẪN",
    cauHoi: "Vì sao “oan Thị Kính” trở thành câu cửa miệng của người Việt?",
    gioiThieu: "Vở Chèo quy tụ bốn tuyến nhân vật chuẩn mực của sân khấu Chèo: người đào thương nhẫn nhục, cô đào lẳng dám yêu, viên chức sắc hách dịch và người đàn bà bình dân tinh quái.",
    cao: 478,
    nhanVat: [
      {
        id: "thi-kinh",
        anh: "thi-kinh",
        loai: "Đào thương",
        ten: "Thị Kính",
        net: "Đức hy sinh, nhẫn nhục, lòng vị tha.",
        moTa: "Đại diện cho đức hy sinh, nhẫn nhục, lòng vị tha của người phụ nữ truyền thống. Giọng hát trầm buồn, khoan thai, nhiều điệu than vãn nghẹn ngào như Hát sử sầu, Hát thảm.",
        trangPhuc: [
          { ten: "Lúc ở nhà", dong: [[AO, "Áo tứ thân mộc mạc, vạt buông, yếm kín cổ; gam màu tối (nâu, đen, chàm)."], [PK, "Khăn mỏ quạ quấn gọn."], [TD, "Thể hiện sự đoan trang, số phận lam lũ, cam chịu."]] },
          { ten: "Tiểu Kính Tâm (khi đi tu)", dong: [[AO, "Áo nâu sồng, cà sa lam hoặc nâu sẫm."], [PK, "Nón tụng, tràng hạt, chuông mõ."], [TD, "Ước lệ hoá diện mạo nhà tu hành thanh tịnh."]] },
        ],
      },
      {
        id: "thi-mau",
        anh: "thi-mau",
        loai: "Đào lẳng",
        ten: "Thị Mầu",
        net: "Khát khao yêu đương, đạp đổ định kiến.",
        moTa: "Đại diện cho sự bứt phá, khát khao yêu đương mãnh liệt, dám đạp đổ định kiến môn đăng hộ đối và lễ giáo phong kiến.",
        giua: true,
        trangPhuc: [
          {
            ten: "Trang phục",
            dong: [
              ["Quần áo", "Áo tứ thân cách điệu với gam màu rực rỡ (đỏ, hồng, hoa đào), kết hợp yếm thắm khoét sâu.", true],
              ["Phụ kiện", "Quạt giấy nhiều màu sắc.", true],
              [CC, "Ánh mắt liếc tình, nụ cười lúng liếng, dáng điệu đỏng đảnh, bước chân nhí nhảnh, linh hoạt.", true],
              [GN, "Giọng nói đỏng đảnh, nũng nịu; giọng hát luyến láy linh hoạt, mang sắc thái vui tươi, tinh nghịch và giàu biểu cảm.", true],
              [GT, "Thị Mầu đại diện cho khát vọng yêu đương tự do, sự chủ động trong tình cảm và tinh thần vượt khỏi những khuôn phép lễ giáo phong kiến. Nhân vật vừa mang đến tiếng cười sân khấu, vừa gợi mở góc nhìn về khát vọng sống và hạnh phúc của người phụ nữ trong xã hội xưa.", true],
            ],
          },
        ],
      },
      {
        id: "xa-truong",
        anh: "xa-truong",
        loai: "Vai chức sắc làng",
        ten: "Xã trưởng",
        net: "Hách dịch, tham lam mà luôn đạo mạo.",
        moTa: "Bộ mặt chức dịch làng xã thời phong kiến: hách dịch, ngu dốt, tham lam nhưng lúc nào cũng lên mặt đạo mạo.",
        giua: true,
        trangPhuc: [
          {
            ten: "Trang phục",
            dong: [
              [AO, "Áo the đen, khăn xếp, quần trắng – trang phục chức sắc nông thôn.", true],
              [PK, "Quạt phe phẩy, tẩu thuốc hoặc ba toong.", true],
              [CC, "Dáng đi nghênh ngang, điệu bộ khoa trương, thường chống nạnh, vênh mặt, chỉ trỏ, ra vẻ bề trên.", true],
              [GN, "Giọng nói hách dịch, lên giọng ra lệnh, đôi khi ngọng nghịu hoặc khoa trương; lối nói nhấn nhá, thể hiện sự tự mãn và thiếu hiểu biết.", true],
              [GT, "Đại diện cho tầng lớp chức dịch làng xã phong kiến với bản tính tham lam, hách dịch và ngu dốt. Nhân vật tạo tiếng cười trào phúng, phê phán thói lạm quyền và sự giả dối của tầng lớp thống trị ở nông thôn.", true],
            ],
          },
        ],
      },
      {
        id: "me-dop",
        anh: "me-dop",
        loai: "Hề áo ngắn",
        ten: "Mẹ Đốp",
        net: "Vợ anh mõ, sắc sảo và tinh quái.",
        moTa: "Vợ anh mõ làng, xuất thân dưới đáy xã hội nhưng sắc sảo, thông minh. Mẹ Đốp dùng lối nói nước đôi, châm biếm để hạ bệ uy thế của Xã trưởng ngay giữa chốn công quyền.",
        giua: true,
        trangPhuc: [
          {
            ten: "Trang phục",
            dong: [
              [AO, "Áo cánh nâu cũ, có miếng vá; váy đụp cộc thắt dây lưng xanh."],
              [PK, "Mõ tre, dùi mõ, nón mê rách."],
              [CC, "Điệu bộ nhanh nhẹn, linh hoạt; ánh mắt sắc sảo, dáng đứng tự tin, động tác tay chân sinh động."],
              [GN, "Giọng nói đanh, rõ, nhanh và sắc sảo; lối nói ví von, nước đôi, chơi chữ và châm biếm, tạo nên những màn đối đáp hài hước.", true],
              [GT, "Đại diện cho người phụ nữ bình dân thông minh, sắc sảo và giàu tinh thần phản biện. Thông qua tiếng cười châm biếm, Mẹ Đốp thể hiện tiếng nói của người lao động, góp phần lật tẩy thói hách dịch và uy quyền giả tạo của tầng lớp chức dịch phong kiến.", true],
            ],
          },
        ],
      },
    ],
    danNhac: {
      moDau: "Dàn nhạc tạo nhịp cho hành động, nâng đỡ câu hát và đệm cho các làn điệu. Bộ gõ giữ nhịp và hiệu lệnh sân khấu; bộ dây và hơi nâng đỡ giai điệu, bộc lộ tâm trạng.",
      nhacCu: [
        { ten: "Trống đế", anh: "trong-de", moTa: "Nhỏ nhưng quyền lực nhất dàn nhạc, do nhạc trưởng giữ. Gõ nhịp ngắt, điểm xuyết từng câu hát, bắt nhịp ngưng và chuyển đoạn." },
        { ten: "Trống cơm", anh: "trong-com", moTa: "Cùng trống cái đánh nhịp dồn, tạo không khí hội làng hoặc căng thẳng khi mở đầu tích trò." },
        { ten: "Thanh la, não bạt", anh: "thanh-la", moTa: "Âm sắc kim khí chói lọi, dồn dập trong cảnh tra khảo, phạt vạ hay cảnh huyên náo ở đình làng." },
        { ten: "Đàn nhị", anh: "dan-nhi", moTa: "Dẫn giai điệu chính; tiếng nhị nỉ non đẩy nỗi oan của Thị Kính lên đỉnh điểm trong Hát sử, Hát thảm." },
        { ten: "Đàn nguyệt", anh: "dan-nguyet", moTa: "Cùng đàn tam đi đệm, tỉa hạt âm thanh theo giọng đào kép, giữ hoà thanh cho toàn vở." },
        { ten: "Sáo trúc", anh: "sao-truc", moTa: "Gợi không gian tĩnh mịch nơi cửa chùa, đối lập với cõi thế tục." },
      ],
    },
    trichDoan: [
      { ten: "Thị Kính mắc oan", moTa: "Thiện Sĩ ngủ gật bên bàn học, Thị Kính thấy sợi râu mọc ngược bèn cầm dao toan cắt. Sùng bà bắt gặp, lu loa đổ cho nàng mưu sát chồng rồi đuổi ra khỏi nhà." },
      { ten: "Thị Mầu lên chùa", moTa: "Trích đoạn mẫu mực về hát, múa và biểu cảm Chèo. Thị Mầu lấy cớ dâng hương để trêu ghẹo chú tiểu Kính Tâm, phô diễn trọn kỹ thuật “đá lông nheo”, múa quạt của đào lẳng." },
      { ten: "Xã trưởng – Mẹ Đốp", moTa: "Cảnh đình làng xử tội Thị Mầu chửa hoang. Màn đối đáp châm biếm bóc trần sự tha hoá của chức dịch, đối lập với tiếng cười tự do của người nông dân." },
    ],
  },
  {
    id: "kim-nham",
    ten: "Kim Nham",
    chuDe: "KHÁT VỌNG VÀ BI KỊCH",
    cauHoi: "Súy Vân giả dại – điên thật, hay một lời kêu cứu?",
    gioiThieu: "Đỉnh cao về nghệ thuật lột tả xung đột tâm lý trong Chèo cổ. Nhân vật không chia rạch ròi thiện – ác, mà giằng xé giữa bổn phận đạo đức và khát vọng hạnh phúc của con người.",
    cao: 509,
    nhanVat: [
      {
        id: "suy-van",
        anh: "suy-van",
        loai: "Đào pha",
        ten: "Súy Vân",
        net: "Nết na mà khát khao hạnh phúc đời thường.",
        moTa: "Súy Vân đại diện cho bi kịch của người phụ nữ bị giằng xé giữa bổn phận hôn nhân và khát vọng hạnh phúc cá nhân. Nhân vật không hoàn toàn đáng trách hay đáng thương mà gợi lên những mâu thuẫn sâu sắc trong thân phận người phụ nữ dưới chế độ phong kiến.",
        trangPhuc: [
          { ten: "Khi làm vợ", dong: [[AO, "Áo tứ thân gọn gàng, yếm kín, màu nhã nhặn (nâu, gụ)."], [PK, "Khăn vuông thắt mỏ quạ."], [TD, "Hình ảnh người phụ nữ gia giáo, đoan trang, chờ chồng."]] },
          { ten: "Khi giả dại", dong: [[AO, "Áo tứ thân xộc xệch, vạt buông thả, yếm đỏ lộ ra ngoài."], [PK, "Tóc xoã bù xù, cành xoan hoặc cành đa, dải thắt lưng xốc xếch."], [TD, "Khắc hoạ trạng thái nửa mê nửa tỉnh, rũ bỏ mọi khuôn phép."]] },
        ],
      },
      {
        id: "kim-nham-nv",
        anh: "kim-nham",
        loai: "Kép chính",
        ten: "Kim Nham",
        net: "Thư sinh nho nhã, trọng đạo nghĩa.",
        moTa: "Mẫu hình thư sinh hàn vi nho nhã, hiếu học, trọng danh dự. Dù bị vợ phụ bạc, Kim Nham vẫn mời thầy chạy chữa và để lại nén bạc cứu giúp vợ cũ khi nàng ăn xin.",
        giua: true,
        trangPhuc: [
          {
            ten: "Trang phục",
            dong: [
              [AO, "Áo dài thụng the xanh hoặc the đen, khăn xếp đen; khi đỗ quan mặc áo thụng gấm.", true],
              [PK, "Cuốn thư, tráp sách, ô lục soạn.", true],
              [CC, "Dáng đi đứng khoan thai, lễ độ; động tác chừng mực, ánh mắt điềm đạm, thể hiện phong thái nho nhã và sự nghiêm túc.", true],
              [GN, "Giọng nói từ tốn, rõ ràng, chuẩn mực; giọng hát mềm mại, điềm đạm, thiên về thể hiện sự chân thành, tình cảm và nỗi buồn nội tâm.", true],
              [TD, "Kim Nham đại diện cho mẫu hình nhà nho trọng đạo đức, lễ nghĩa và lòng nhân hậu. Dù bị phụ bạc, chàng vẫn giữ được sự bao dung, không oán hận và sẵn lòng cứu giúp người vợ cũ trong cảnh khốn cùng.", true],
            ],
          },
        ],
      },
      {
        id: "tran-phuong",
        anh: "tran-phuong",
        loai: "Kép phong tình",
        ten: "Trần Phương",
        net: "Công tử trăng hoa, lừa phỉnh rồi bỏ rơi.",
        moTa: "Gã nhà giàu trăng hoa vùng Đông Ngàn. Hắn dùng lời ngon ngọt dụ Súy Vân giả điên để bỏ chồng, rồi phụ tình khi nàng mắc kẹt trong bi kịch.",
        giua: true,
        trangPhuc: [
          {
            ten: "Trang phục",
            dong: [
              [AO, "Áo the màu bóng bẩy, khăn gấm sặc sỡ.", true],
              [PK, "Quạt giấy phe phẩy, túi gấm đeo hông.", true],
              [CC, "Dáng điệu tự tin, có phần ngạo nghễ; ánh mắt đưa đẩy, nụ cười ve vãn, động tác khoa trương khi tán tỉnh và dụ dỗ Súy Vân.", true],
              [GN, "Giọng nói ngọt ngào, ve vãn khi dụ dỗ, thường nhấn nhá, đưa đẩy để lấy lòng người khác. Khi bộc lộ bản chất, giọng điệu trở nên lạnh lùng, thiếu trách nhiệm.", true],
              [TD, "Trần Phương đại diện cho kiểu đàn ông trăng hoa, ích kỷ và thiếu trách nhiệm trong tình cảm. Nhân vật góp phần đẩy xung đột kịch lên cao, phơi bày sự giả dối trong những lời hứa hẹn tình yêu và là nguyên nhân trực tiếp dẫn đến bi kịch của Súy Vân.", true],
            ],
          },
        ],
      },
      {
        id: "phu-thuy",
        anh: "phu-thuy",
        loai: "Hề",
        ten: "Thầy phù thủy",
        net: "Tiếng cười vạch trần mê tín, bịp bợm.",
        moTa: "Xuất hiện khi Kim Nham mời thầy về cúng trừ tà cho Súy Vân. Tiếng cười dân gian vạch trần thói mê tín và sự bịp bợm của thầy cúng xưa.",
        giua: true,
        trangPhuc: [
          {
            ten: "Trang phục",
            dong: [
              [AO, "Áo tràng đỏ hoặc vàng vẽ bùa chú kỳ dị, dải băng buộc đầu.", true],
              [PK, "Kiếm gỗ trừ tà, chuông rung, lệnh bài cúng.", true],
              [CC, "Điệu bộ khoa trương, múa may, vung tay, lắc lư và thực hiện những động tác trừ tà có phần kỳ quặc.", true],
              [GN, "Giọng nói lúc trầm bổng, lúc the thé, thường cố tình nhấn nhá, ngân nga theo kiểu thần bí. Lối nói khoa trương, kết hợp những câu khấn vái và âm điệu giả phép thuật tạo hiệu ứng hài hước.", true],
              [TD, "Thầy cúng thuộc tuyến nhân vật gây cười, góp phần tạo màu sắc trào phúng cho vở diễn. Thông qua hình tượng này, Chèo dân gian châm biếm thói mê tín, lợi dụng tín ngưỡng để trục lợi và sự thiếu hiểu biết trong đời sống xã hội xưa.", true],
            ],
          },
        ],
      },
    ],
    danNhac: {
      moDau: "Dàn nhạc là công cụ chính khắc hoạ tâm lý giằng xé cực độ giữa “tỉnh” và “dại” của Súy Vân.",
      nhacCu: [
        { ten: "Trống đế", anh: "trong-de", moTa: "Lúc khoan thai nhát gừng khi Súy Vân dằn vặt, lúc gõ dồn như nhịp tim hoảng loạn và bước chân chạy cuồng dại trên chiếu." },
        { ten: "Đàn nhị", anh: "dan-nhi", moTa: "Âm sắc nghẹn ngào, linh hồn của các điệu ai oán như Hát quá giang, Vỉa than." },
        { ten: "Thanh la, não bạt, mõ", anh: "thanh-la", moTa: "Thúc giục, chao đảo khi Súy Vân quay cuồng; mõ tre điểm nhịp cho những câu Hát ngược phi lý." },
        { ten: "Sáo trúc", anh: "sao-truc", moTa: "Vút cao khi Súy Vân chìm vào giấc mơ gia đình bình dị qua điệu Con gà rừng, trước khi vỡ mộng." },
      ],
    },
    trichDoan: [
      { ten: "Súy Vân giả dại", moTa: "Trích đoạn đắt giá nhất, bài thi tốt nghiệp kinh điển của diễn viên Chèo: hát nói lệch, vỉa than, hát ngược; múa quay tơ, dệt cửi; cười man dại rồi khóc nghẹn ngào." },
      { ten: "Phù thủy sợ ma", moTa: "Thầy phù thủy niệm chú, múa kiếm oai phong, nhưng hễ nghe tiếng động lạ là run rẩy chui gầm bàn – tiếng cười giễu thói giả tạo chốn thôn quê." },
      { ten: "Nắm cơm nén bạc", moTa: "Kim Nham đỗ đạt vinh quy, gặp vợ cũ rách rưới ăn xin. Nén bạc giấu trong nắm cơm khiến nàng nhận ra tấm lòng bao dung của người chồng mình đã phụ." },
    ],
  },
  {
    id: "luu-binh-duong-le",
    ten: "Lưu Bình Dương Lễ",
    chuDe: "CHỮ NGHĨA, CHỮ TÌNH",
    cauHoi: "Ai lại để vợ mình đi nuôi bạn ăn học suốt ba năm?",
    gioiThieu: "Tác phẩm tôn vinh nghĩa bằng hữu và đức hy sinh, thuỷ chung của người phụ nữ. Khác với bi kịch đẫm lệ của Quan Âm Thị Kính, vở thiên về kịch tính tâm lý, sự nhẫn nhịn và cái kết đoàn viên.",
    cao: 578,
    nhanVat: [
      {
        id: "chau-long",
        anh: "chau-long",
        loai: "Đào thương",
        ten: "Châu Long",
        net: "Hiền thục, thuỷ chung, giàu đức hy sinh.",
        moTa: "Nhận lời chồng đi nuôi bạn của chồng ăn học, nàng giữ trọn chữ trinh, chịu điều tiếng thế gian nhưng một lòng vì nghĩa lớn.",
        trangPhuc: [{ ten: "Khi đi nuôi bạn", dong: [[AO, "Áo tứ thân nền nã (gụ, nâu nhạt, xanh lục lam), yếm trắng hoặc ngà kín đáo."], [PK, "Nón quai thao, thúng khâu, quang gánh."], [TD, "Thể hiện sự thanh cao, tần tảo mà đoan chính."]] }],
      },
      {
        id: "duong-le",
        anh: "duong-le",
        loai: "Kép chính",
        ten: "Dương Lễ",
        net: "Tri thức thành đạt, mưu kế khích tướng.",
        moTa: "Người tri thức thành đạt, mẫu mực. Đãi Lưu Bình “cơm hẩm, cà thâm” là mưu kế khích tướng; sau vẻ mặt sắt đá là sự thấu hiểu tột cùng với bạn.",
        giua: true,
        trangPhuc: [
          {
            ten: "Khi làm quan",
            dong: [
              [AO, "Áo thụng gấm đỏ hoặc tía, đai ngọc, mũ cánh chuồn, hia đen.", true],
              [PK, "Quạt ngà, tráp ấn tín.", true],
              [CC, "Dáng đứng nghiêm nghị, điệu bộ chững chạc, ánh mắt điềm tĩnh; cử chỉ dứt khoát, đôi khi lạnh lùng khi đối diện với Lưu Bình.", true],
              [GN, "Giọng nói đĩnh đạc, rõ ràng, có phần nghiêm khắc; lối hát điềm tĩnh, chắc nhịp, thể hiện phong thái của người có học thức và địa vị.", true],
              [TD, "Dương Lễ đại diện cho tình bằng hữu cao đẹp, trọng nghĩa hơn tình cảm nhất thời. Nhân vật thể hiện quan niệm dùng sự nghiêm khắc để cảm hóa, giúp đỡ bạn bè vượt qua sự yếu kém và hướng đến giá trị tri thức.", true],
            ],
          },
        ],
      },
      {
        id: "luu-binh",
        anh: "luu-binh",
        loai: "Kép pha",
        ten: "Lưu Bình",
        net: "Ham chơi, bốc đồng rồi thức tỉnh.",
        moTa: "Khởi đầu là học trò ỷ lại của cải, ham chơi, bốc đồng. Bị bạn khinh rẻ thì uất nghẹn, nhưng nhờ Châu Long cảm hoá mà thức tỉnh, đỗ đạt vinh quy.",
        giua: true,
        trangPhuc: [
          { ten: "Khi sa cơ", dong: [[AO, "Áo dài the đen sờn rách, khăn quấn lộn xộn, vạt áo buộc túm."], [PK, "Túi vải rách, tráp bút nghiên tàn tạ."], [TD, "Lột tả thân phận bần hàn, thất thế, uất ức."]] },
          {
            ten: "Khi đỗ Trạng",
            dong: [
              [AO, "Áo gấm thêu rồng phượng, mũ Trạng nguyên cài hoa bạc, hia đỏ."],
              [PK, "Cờ, biển vinh quy."],
              [TD, "Lưu Bình đại diện cho quá trình thức tỉnh và hoàn thiện bản thân. Nhân vật gửi gắm thông điệp về ý chí học tập, tinh thần vượt khó và khả năng thay đổi con người nhờ sự giúp đỡ, cảm hóa đúng cách."],
            ],
          },
        ],
      },
      {
        id: "he-theo-hau",
        anh: "he",
        loai: "Hề áo ngắn",
        ten: "Hề theo hầu",
        net: "Hóm hỉnh, làm dịu không khí căng thẳng.",
        moTa: "Người hầu thuộc tuyến nhân vật gây cười, đại diện cho tiếng nói bình dân trong sân khấu Chèo. Nhân vật góp phần tạo sự cân bằng giữa những xung đột tâm lý và truyền tải câu chuyện bằng góc nhìn hài hước, gần gũi.",
        ghiChu: "Tư liệu về trang phục nhân vật này đang được bổ sung.",
        trangPhuc: [
          {
            dong: [
              [AO, "Trang phục người hầu dân gian giản dị, thường là áo ngắn, quần rộng, sử dụng gam màu mộc mạc."],
              [PK, "Khăn vấn, khăn đội đầu hoặc các vật dụng sinh hoạt thường ngày."],
              [CC, "Điệu bộ nhanh nhẹn, linh hoạt, dáng điệu có phần khúm núm nhưng hoạt bát; thường sử dụng động tác phóng đại để tạo tiếng cười."],
              [GN, "Giọng nói tự nhiên, hoạt bát, đôi khi láu lỉnh; lối nói dí dỏm, ví von, đối đáp nhanh nhạy, tạo tiếng cười gần gũi.", true],
              [TD, "Tạo không khí vui nhộn, giảm bớt sự căng thẳng trong các tình huống kịch tính và làm nổi bật màu sắc hài hước dân gian.", true],
            ],
          },
        ],
      },
    ],
    danNhac: {
      moDau: "Âm nhạc trang nhã, giàu chất thơ trữ tình, chuyển biến linh hoạt theo diễn biến tâm lý.",
      nhacCu: [
        { ten: "Trống đế", anh: "trong-de", moTa: "Ngắt quãng, dứt khoát trong màn “cơm hẩm cà thâm”; rồi nhẹ nhàng đệm bước chân dệt vải của Châu Long." },
        { ten: "Đàn nguyệt", anh: "dan-nguyet", moTa: "Âm sắc đanh, vang hợp phong thái đĩnh đạc của Dương Lễ trong các màn đàm đạo." },
        { ten: "Đàn nhị", anh: "dan-nhi", moTa: "Đẩy cảm xúc nghẹn ngào khi Lưu Bình tủi phận, hay lúc Châu Long dằn lòng giữ danh tiết." },
        { ten: "Sáo trúc", anh: "sao-truc", moTa: "Mênh mang, thanh thoát, nâng giọng hát dịu dàng của Châu Long khi thức khuya dệt cửi." },
      ],
    },
    trichDoan: [
      { ten: "Cơm hẩm, cà thâm", moTa: "Lưu Bình sa cơ tìm đến Dương Lễ, chỉ nhận một bát cơm hẩm, đĩa cà thâm và dăm hào bạc vụn – châm ngòi cho quyết tâm phục thù bằng khoa cử." },
      { ten: "Tiễn Lưu Bình đi thi", moTa: "Châu Long chuẩn bị hành trang, dặn dò bằng những làn điệu da diết; tình cảm đã sâu nhưng nàng vẫn giữ trọn bổn phận." },
      { ten: "Ba mặt một lời", moTa: "Lưu Bình đỗ Trạng, định trả thù Dương Lễ. Rèm buông xuống, Dương Lễ xuất hiện cùng Châu Long – mọi uẩn khúc được sáng tỏ." },
    ],
  },
  {
    id: "truong-vien",
    ten: "Trương Viên",
    chuDe: "CHỮ HIẾU",
    cauHoi: "Người con dâu sẵn lòng dâng cả đôi mắt để cứu mẹ chồng.",
    gioiThieu: "Còn gọi là Trương Viên cứu mẹ – vở Chèo cổ mẫu mực về chữ Hiếu và sự nhẫn nại phi thường của người phụ nữ giữa loạn lạc, đan xen bi kịch hiện thực với màu sắc cổ tích kỳ ảo.",
    cao: 455,
    nhanVat: [
      {
        id: "thi-phuong",
        // Ảnh trong Figma có phông mây xoắn nên tạm dùng ảnh cửa vở "Trương Viên".
        anh: "thi-phuong",
        loai: "Đào thương",
        ten: "Thị Phương",
        net: "Hiện thân của chữ Hiếu và chữ Nghĩa.",
        moTa: "Chồng tòng quân, nàng dắt mẹ chồng mù loà chạy loạn, chịu mọi cơ hàn và sẵn sàng hy sinh cả thân thể để cứu mẹ. Giọng hát thuộc hệ làn điệu bi ai bậc nhất của Chèo.",
        trangPhuc: [{ ten: "Khi chạy nạn", dong: [[AO, "Áo tứ thân rách, chắp vá nhiều mảnh nâu, xám; yếm đứt dải."], [PK, "Gậy dẫn đường, đòn gánh gãy, dải vải trắng bịt mắt."], [TD, "Khắc hoạ nỗi thống khổ cùng cực và sự hy sinh đến kiệt cùng."]] }],
      },
      {
        id: "truong-mau",
        anh: "truong-mau",
        loai: "Mụ thiện",
        ten: "Trương mẫu",
        net: "Người mẹ già phúc hậu, thương con dâu.",
        moTa: "Mẹ của Trương Viên, phúc hậu, yêu con dâu như con đẻ nhưng bất lực trước tai ương; nỗi đau mất thị lực làm bật lên tình mẹ chồng – nàng dâu.",
        trangPhuc: [
          {
            ten: "Trang phục",
            dong: [
              [AO, "Áo dài nâu sẫm, khăn vuông vấn trùm tai.", true],
              [PK, "Gậy trúc, dải khăn bịt mắt.", true],
              [CC, "Dáng đi chậm chạp, lần tìm, phụ thuộc vào con dâu; cử chỉ âu yếm, trìu mến khi nhắc đến con trai và con dâu.", true],
              [GN, "Giọng nói chậm rãi, hiền từ; giọng hát trầm buồn, giàu tình cảm, thể hiện nỗi đau, sự lo lắng và tình thương dành cho con.", true],
              [TD, "Mẹ Trương Viên thể hiện hình ảnh người mẹ già nhân hậu, đồng thời làm nổi bật mối quan hệ mẹ chồng – nàng dâu giàu tình nghĩa. Qua nhân vật, chữ hiếu được mở rộng thành sự yêu thương và gắn bó giữa những người trong gia đình.", true],
            ],
          },
        ],
      },
      {
        id: "truong-vien-nv",
        anh: "truong-vien",
        loai: "Kép chính",
        ten: "Trương Viên",
        net: "Học trò hiếu thảo, tòng quân lập công.",
        moTa: "Trương Viên đại diện cho hình tượng người con hiếu thảo, có chí lập thân nhưng không quên cội nguồn. Dù được phong quan, điều chàng mong muốn nhất vẫn là trở về tìm mẹ già và người vợ đã cùng mẹ vượt qua loạn lạc.",
        trangPhuc: [
          { ten: "Khi đi lính", dong: [[AO, "Áo nẹp ngắn bó chẽn màu chàm hoặc đỏ, quần túm gấu."], [PK, "Mác dài, cung tên hoặc đao."], [TD, "Ước lệ hoá người lính nơi biên ải."]] },
          { ten: "Khi thành quan", dong: [[AO, "Áo thụng gấm xanh hoặc đỏ, đai ngọc, mũ cánh chuồn."], [PK, "Cờ lệnh, tráp ngọc."], [TD, "Đối lập sắc nét với cảnh rách rưới của mẹ và vợ."]] },
        ],
      },
      {
        id: "quy-than",
        // Ảnh trong Figma giống tuồng Trung Hoa nên chưa đăng; có ảnh mới thì điền tên ảnh vào đây.
        anh: null,
        loai: "Vai thần linh",
        ten: "Quỷ thần",
        net: "Thử thách lòng hiếu thảo của con người.",
        moTa: "Nhân vật kỳ ảo đại diện cho yếu tố thiện – nhân quả – sự cứu rỗi trong tư duy dân gian. Đây là chiếc cầu nối giữa hiện thực và thế giới thần kỳ, giúp câu chuyện đi đến kết thúc có hậu và củng cố niềm tin vào những giá trị tốt đẹp.",
        trangPhuc: [
          {
            ten: "Trang phục",
            dong: [
              [AO, "Áo tràng rộng đen hoặc xanh lục, mặt vẽ vằn vện."],
              [PK, "Trượng thần, dải cờ thần."],
              [TD, "Ước lệ hoá sự hung hãn, kỳ dị chốn rừng thiêng."],
              // Hai dòng dưới đang nói về Thị Phương (giữ đúng theo Figma, chờ nhóm xác nhận).
              [GN, "Giọng hát da diết, đau thương, giàu sức biểu cảm; những đoạn hát bi ai làm nổi bật nỗi đau, sự tuyệt vọng nhưng vẫn ẩn chứa nghị lực của nhân vật.", true],
              [TD, "Thị Phương đại diện cho vẻ đẹp của người phụ nữ Việt Nam giàu lòng hiếu nghĩa, thủy chung và đức hy sinh. Nhân vật đặc biệt nổi bật với khả năng chịu đựng nghịch cảnh để bảo vệ người thân.", true],
            ],
          },
        ],
      },
    ],
    danNhac: {
      moDau: "Âm nhạc nặng tính bi ai trần thuật, khai thác triệt để sức gợi cảm của các làn điệu ai oán.",
      nhacCu: [
        { ten: "Đàn nhị", anh: "dan-nhi", moTa: "Then chốt xuyên suốt các cảnh chạy nạn, rền rĩ theo Hát thảm, Khóc than, Sử sầu." },
        { ten: "Trống đế", anh: "trong-de", moTa: "Ngắt đứt quãng như bước chân run rẩy của mẹ mù và con dâu; dồn dập khi quỷ thần đòi mắt." },
        { ten: "Thanh la, mõ tre", anh: "thanh-la", moTa: "Mô phỏng tiếng bước chân lần mò đêm tối nơi rừng sâu, khắc hoạ sự cô độc." },
        { ten: "Trống cơm, đàn nguyệt", anh: "trong-com", moTa: "Nhẹ nhàng nâng đỡ những đoạn đối thoại chan chứa ân tình giữa mẹ chồng và con dâu." },
      ],
    },
    trichDoan: [
      { ten: "Dắt mẹ chạy loạn", moTa: "Thị Phương dắt mẹ chồng mù loà băng rừng vượt suối – bài diễn mẫu mực về tả không gian bằng hình thể, không cần cảnh trí thật." },
      { ten: "Dâng mắt cứu mẹ", moTa: "Quỷ thần đòi đôi mắt người sống mới chỉ đường và cho thuốc cứu mẹ; Thị Phương không ngần ngại dâng nạp. Đỉnh cao bi tráng của vở." },
      { ten: "Hát xẩm đoàn viên", moTa: "Trương Viên vinh quy, nghe hai người mù hát xẩm kể chính câu chuyện nhà mình và nhận ra mẹ, vợ. Đôi mắt được hoàn lại, gia đình đoàn tụ." },
    ],
  },
];
