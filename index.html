const { createApp } = Vue;

const SECRET_ADMIN = {
  name: 'Kiên Khánh Duy',
  username: 'khanhduyadmin',
  email: 'khanhduytv3011@gmail.com',
  phone: '0348914077',
  address: 'Khu vực ĐBSCL - Vĩnh Long',
  password: '11111111',
  role: 'admin',
  locked: false
};

const PAYMENT_CHECK_API = 'https://script.google.com/macros/s/AKfycbwk6PpjHlxIcgnV6MLY6h0rHBKJleGO0gKLniFb06qWrMIXstuj_3l3i-kwSRlIy8DvTA/exec';

let dashboardCategoryChart = null;
let dashboardSupplierChart = null;
let speechRecognitionInstance = null;

const DEFAULT_SUPPLIERS = [
  { id: 'NCC01', name: 'HTX Nông Sản Xanh Trà Vinh', phone: '02943855123', location: 'Châu Thành - Trà Vinh', mainCrop: 'Dưa hấu lưới, Đậu bắp hữu cơ, Cốm dẹp' },
  { id: 'NCC02', name: 'Nhà Vườn Sinh Thái Vĩnh Long', phone: '02703822456', location: 'Bình Minh - Vĩnh Long', mainCrop: 'Thanh trà ngọt, Nhãn Ido, Khoai lang mật' },
  { id: 'NCC03', name: 'Nông Trại Cầu Đất Đà Lạt', phone: '02633888999', location: 'Đà Lạt - Lâm Đồng', mainCrop: 'Dâu tây, Cải bó xôi, Măng tây, Nấm đùi gà' },
  { id: 'NCC04', name: 'HTX Trái Cây Đặc Sản Cái Mơn', phone: '02753777111', location: 'Chợ Lách - Bến Tre', mainCrop: 'Bưởi da xanh, Măng cụt, Chôm chôm nhãn' },
  { id: 'NCC05', name: 'HTX Nông Sản Sen Hồng Đồng Tháp', phone: '02773866222', location: 'Lai Vung - Đồng Tháp', mainCrop: 'Quýt hồng, Bông điên điển, Hạt sen sấy' },
  { id: 'NCC06', name: 'Vựa Đặc Sản Tiền Giang & Sóc Trăng', phone: '02733899555', location: 'Châu Thành - Tiền Giang', mainCrop: 'Vú sữa Lò Rèn, Xoài Cát, Gạo ST25' }
];

const DEFAULT_LOGS = [
  {
    id: 'PK88201', time: '10/11/2026, 07:00:00', type: 'IMPORT',
    productName: 'Dưa Hấu Lưới Hoàng Kim', unit: 'kg', qtyChange: 50, newStock: 45,
    totalCost: 1500000, supplier: 'HTX Nông Sản Xanh Trà Vinh',
    note: 'Nhập lô dưa lưới VietGAP thu hoạch sáng sớm', actor: 'Kiên Khánh Duy'
  },
  {
    id: 'PK88202', time: '11/11/2026, 07:30:00', type: 'IMPORT',
    productName: 'Thanh Trà Ngọt Vĩnh Long', unit: 'kg', qtyChange: 45, newStock: 40,
    totalCost: 1575000, supplier: 'Nhà Vườn Sinh Thái Vĩnh Long',
    note: 'Nhập thanh trà chín cây đầu mùa', actor: 'Kiên Khánh Duy'
  }
];

const RECIPE_LIBRARY = [
  {
    id: 'canh-chua',
    name: 'Canh chua miền Tây thanh mát',
    group: 'Canh & Lẩu',
    tag: 'Đặc sản ĐBSCL • Chua ngọt dịu nhẹ',
    prepTime: '20 phút',
    icon: 'fa-bowl-food',
    aliases: ['canh chua', 'canh bong dien dien', 'canh dau bap', 'canh ca loc', 'canh mien tay'],
    desc: 'Vị chua dịu hòa quyện cùng rau xanh tươi hái sáng sớm và nấm ngọt thanh chuẩn vị cơm nhà miền Tây.',
    tip: 'Thả bông điên điển hoặc rau thơm vào sau cùng khi nước vừa tắt bếp để giữ trọn độ giòn và màu sắc tươi đẹp.',
    slots: [
      { role: 'Rau chủ lực', keywords: ['bông điên điển', 'đậu bắp', 'rau muống', 'cà chua'], fallbackCategory: 'Rau củ', baseQty: 1 },
      { role: 'Rau gia vị / kèm', keywords: ['bạc hà', 'cà chua', 'rau', 'cải', 'khổ qua'], fallbackCategory: 'Rau củ', baseQty: 1 },
      { role: 'Nấm ngọt nước', keywords: ['nấm rơm', 'nấm bào ngư', 'nấm kim châm', 'nấm'], fallbackCategory: 'Nấm tươi', baseQty: 1 },
      { role: 'Trái cây tráng miệng', keywords: ['thanh trà', 'cam', 'bưởi', 'xoài'], fallbackCategory: 'Trái cây', baseQty: 1 }
    ]
  },
  {
    id: 'lau-nam',
    name: 'Lẩu nấm tươi thập cẩm chay/mặn',
    group: 'Canh & Lẩu',
    tag: 'Thanh đạm • Ngọt nước tự nhiên',
    prepTime: '25 phút',
    icon: 'fa-fire-burner',
    aliases: ['lau nam', 'lau chay', 'lau thap cam', 'lau rau nam'],
    desc: 'Nồi lẩu ngọt tự nhiên từ nhiều loại nấm tươi Đà Lạt kết hợp rau xanh hữu cơ giòn ngọt, giàu đạm thực vật.',
    tip: 'Chỉ rửa nấm nhanh qua nước muối loãng 30 giây và xé dọc bằng tay để nấm không bị nhũn khi nhúng lẩu.',
    slots: [
      { role: 'Nấm thân giòn', keywords: ['nấm đùi gà', 'nấm bào ngư', 'nấm hương'], fallbackCategory: 'Nấm tươi', baseQty: 1 },
      { role: 'Nấm sợi ngọt', keywords: ['nấm kim châm', 'nấm mối', 'nấm rơm', 'nấm'], fallbackCategory: 'Nấm tươi', baseQty: 1 },
      { role: 'Rau nhúng lẩu', keywords: ['cải bó xôi', 'cải ngọt', 'măng tây', 'rau muống'], fallbackCategory: 'Rau củ', baseQty: 1 },
      { role: 'Rau củ hầm nước dùng', keywords: ['khoai lang', 'cà rốt', 'bí đỏ', 'bắp'], fallbackCategory: 'Rau củ', baseQty: 1 }
    ]
  },
  {
    id: 'canh-rau-cu-ham',
    name: 'Canh rau củ hầm ngọt thanh',
    group: 'Canh & Lẩu',
    tag: 'Bổ dưỡng • Tốt cho cả gia đình',
    prepTime: '30 phút',
    icon: 'fa-bowl-rice',
    aliases: ['canh ham', 'canh bi do', 'canh khoai', 'canh rau cu', 'sup rau cu', 'canh ca rot'],
    desc: 'Nước dùng trong ngọt tự nhiên từ rau củ quả tươi Đà Lạt và miền Tây hầm mềm cùng nấm tươi.',
    tip: 'Cho các loại củ cứng như cà rốt, khoai lang vào hầm trước 15 phút rồi mới thả nấm và rau xanh.',
    slots: [
      { role: 'Củ tạo vị ngọt', keywords: ['cà rốt', 'bí đỏ', 'khoai lang', 'bắp'], fallbackCategory: 'Rau củ', baseQty: 1 },
      { role: 'Củ/rau hầm kèm', keywords: ['khoai lang', 'bông cải', 'đậu bắp', 'bí'], fallbackCategory: 'Rau củ', baseQty: 1 },
      { role: 'Nấm tăng vị umami', keywords: ['nấm hương', 'nấm đông cô', 'nấm đùi gà', 'nấm rơm'], fallbackCategory: 'Nấm tươi', baseQty: 1 }
    ]
  },
  {
    id: 'lau-chua-cay-mien-tay',
    name: 'Lẩu mắm / Lẩu thái rau đồng miền Tây',
    group: 'Canh & Lẩu',
    tag: 'Đậm đà • Đủ rổ rau đồng',
    prepTime: '30 phút',
    icon: 'fa-pepper-hot',
    aliases: ['lau mam', 'lau thai', 'lau hai san', 'lau ca', 'rau nhung lau'],
    desc: 'Rổ rau đồng chuẩn vị miền Tây ăn kèm nấm tươi giòn sần sật, kết hợp trái cây thanh mát giải nhiệt sau bữa.',
    tip: 'Rửa rau nhúng lẩu thật ráo nước và chỉ nhúng chín tới để giữ độ giòn ngọt đặc trưng.',
    slots: [
      { role: 'Rau đồng chủ lực', keywords: ['bông điên điển', 'rau muống', 'cải ngọt', 'đậu bắp'], fallbackCategory: 'Rau củ', baseQty: 1 },
      { role: 'Rau xanh nhúng kèm', keywords: ['cải bó xôi', 'khổ qua', 'măng tây', 'rau'], fallbackCategory: 'Rau củ', baseQty: 1 },
      { role: 'Nấm nhúng lẩu', keywords: ['nấm kim châm', 'nấm bào ngư', 'nấm rơm'], fallbackCategory: 'Nấm tươi', baseQty: 1 },
      { role: 'Tráng miệng giải ngấy', keywords: ['dưa hấu', 'bưởi', 'cam sành', 'quýt'], fallbackCategory: 'Trái cây', baseQty: 1 }
    ]
  },
  {
    id: 'nam-xao-bo-toi',
    name: 'Nấm đùi gà xào bơ tỏi & Măng tây',
    group: 'Xào & Kho',
    tag: 'Thơm lừng • Giòn sần sật',
    prepTime: '15 phút',
    icon: 'fa-utensils',
    aliases: ['nam xao', 'mang tay xao', 'nam dui ga xao', 'xao bo toi', 'xao toi'],
    desc: 'Nấm đùi gà cắt lát áp chảo thơm lừng kết hợp măng tây xanh giòn ngọt và cà rốt bắt mắt.',
    tip: 'Xào nấm trên lửa lớn và đảo nhanh tay để nấm xém cạnh thơm mà không bị ra nước.',
    slots: [
      { role: 'Nấm chính', keywords: ['nấm đùi gà', 'nấm bào ngư', 'nấm hương', 'nấm'], fallbackCategory: 'Nấm tươi', baseQty: 1 },
      { role: 'Rau xanh giòn', keywords: ['măng tây', 'cải bó xôi', 'đậu bắp', 'bông cải'], fallbackCategory: 'Rau củ', baseQty: 1 },
      { role: 'Củ tạo màu', keywords: ['cà rốt', 'cà chua', 'ớt chuông', 'hành'], fallbackCategory: 'Rau củ', baseQty: 1 }
    ]
  },
  {
    id: 'nam-kho-tieu',
    name: 'Nấm rơm kho tiêu xanh đậm vị',
    group: 'Xào & Kho',
    tag: 'Đưa cơm • Chay mặn đều ngon',
    prepTime: '20 phút',
    icon: 'fa-kitchen-set',
    aliases: ['nam kho', 'kho tieu', 'nam rom kho', 'mon kho', 'do kho chay'],
    desc: 'Nấm rơm búp tròn kho keo dậy mùi tiêu thơm nồng, ăn kèm rau củ luộc xanh mướt và cơm gạo ST25.',
    tip: 'Chẻ đôi nấm rơm lớn, ướp nước tương và tiêu khoảng 10 phút trước khi kho lửa nhỏ cho thật thấm.',
    slots: [
      { role: 'Nấm kho chính', keywords: ['nấm rơm', 'nấm đùi gà', 'nấm bào ngư', 'nấm'], fallbackCategory: 'Nấm tươi', baseQty: 1 },
      { role: 'Rau ăn kèm', keywords: ['đậu bắp', 'cải ngọt', 'dưa leo', 'rau muống'], fallbackCategory: 'Rau củ', baseQty: 1 },
      { role: 'Gạo nấu cơm kèm', keywords: ['gạo st25', 'gạo lứt', 'gạo'], fallbackCategory: 'Nông sản khô', baseQty: 1 }
    ]
  },
  {
    id: 'rau-cu-xao-thap-cam',
    name: 'Rau củ ngũ sắc xào dầu hào',
    group: 'Xào & Kho',
    tag: 'Giàu chất xơ • Nhanh gọn 15p',
    prepTime: '15 phút',
    icon: 'fa-carrot',
    aliases: ['rau xao', 'rau cu xao', 'xao thap cam', 'xao dau hao', 'cai xao'],
    desc: 'Sự kết hợp đủ 5 màu rau củ tươi Đà Lạt và nấm tươi tạo món xào thanh ngọt, giữ trọn vitamin tự nhiên.',
    tip: 'Chần sơ cà rốt, bông cải hoặc đậu bắp 1 phút rồi ngâm nước lạnh trước khi xào giúp rau bóng xanh giòn.',
    slots: [
      { role: 'Rau lá xanh', keywords: ['cải bó xôi', 'cải ngọt', 'bông cải', 'măng tây'], fallbackCategory: 'Rau củ', baseQty: 1 },
      { role: 'Củ giòn ngọt', keywords: ['cà rốt', 'đậu bắp', 'cà chua', 'dưa leo'], fallbackCategory: 'Rau củ', baseQty: 1 },
      { role: 'Nấm xào kèm', keywords: ['nấm hương', 'nấm đùi gà', 'nấm kim châm', 'nấm'], fallbackCategory: 'Nấm tươi', baseQty: 1 }
    ]
  },
  {
    id: 'rau-cu-luoc-kho-quet',
    name: 'Rau củ luộc chấm kho quẹt miền Tây',
    group: 'Xào & Kho',
    tag: 'Dân dã • Thanh lọc cơ thể',
    prepTime: '15 phút',
    icon: 'fa-plate-wheat',
    aliases: ['kho quet', 'rau luoc', 'dau bap luoc', 'rau cu luoc', 'com dan da'],
    desc: 'Mẹt rau củ luộc xanh mướt gồm đậu bắp, cải xanh, cà rốt chấm kho quẹt đậm đà chuẩn cơm quê Nam Bộ.',
    tip: 'Thêm 1/2 muỗng muối và vài giọt dầu ăn vào nồi nước sôi khi luộc giúp rau củ giữ màu xanh đẹp mắt.',
    slots: [
      { role: 'Rau luộc chính', keywords: ['đậu bắp', 'cải ngọt', 'bông cải', 'rau muống'], fallbackCategory: 'Rau củ', baseQty: 1 },
      { role: 'Củ quả luộc', keywords: ['cà rốt', 'bí đỏ', 'khoai lang', 'khổ qua'], fallbackCategory: 'Rau củ', baseQty: 1 },
      { role: 'Trái cây tráng miệng', keywords: ['xoài', 'quýt', 'nhãn', 'dưa hấu'], fallbackCategory: 'Trái cây', baseQty: 1 }
    ]
  },
  {
    id: 'goi-buoi',
    name: 'Gỏi bưởi da xanh & rau thơm chua ngọt',
    group: 'Gỏi & Salad',
    tag: 'Khai vị giòn ngon • Ít calo',
    prepTime: '15 phút',
    icon: 'fa-leaf',
    aliases: ['goi buoi', 'nom buoi', 'goi mien tay', 'goi tom thit', 'khai vi'],
    desc: 'Tép bưởi da xanh Bến Tre mọng nước kết hợp rau củ giòn và hạt nông sản bùi béo giúp giải ngấy cực đỉnh.',
    tip: 'Tách tép bưởi nhẹ tay để không vỡ múi, trộn nước mắm chua ngọt ngay trước khi dọn lên bàn ăn.',
    slots: [
      { role: 'Trái cây chính', keywords: ['bưởi da xanh', 'bưởi', 'thanh trà', 'xoài'], fallbackCategory: 'Trái cây', baseQty: 1 },
      { role: 'Rau củ giòn', keywords: ['cà rốt', 'dưa leo', 'rau thơm', 'xà lách'], fallbackCategory: 'Rau củ', baseQty: 1 },
      { role: 'Hạt rắc bùi béo', keywords: ['hạt sen', 'đậu phộng', 'hạt điều', 'mè'], fallbackCategory: 'Nông sản khô', baseQty: 1 }
    ]
  },
  {
    id: 'goi-xoai-gion',
    name: 'Gỏi xoài giòn chua ngọt & hạt bùi',
    group: 'Gỏi & Salad',
    tag: 'Kích thích vị giác • Dễ làm',
    prepTime: '15 phút',
    icon: 'fa-lemon',
    aliases: ['goi xoai', 'nom xoai', 'xoai tron', 'goi chua ngot'],
    desc: 'Xoài miền Tây bào sợi giòn thơm trộn cùng cà rốt, rau thơm và hạt rang bùi thơm hấp dẫn.',
    tip: 'Ngâm xoài bào sợi trong nước đá lạnh 5 phút rồi vắt ráo để sợi xoài giữ độ giòn lâu.',
    slots: [
      { role: 'Xoài chủ lực', keywords: ['xoài', 'thanh trà', 'bưởi'], fallbackCategory: 'Trái cây', baseQty: 1 },
      { role: 'Rau củ trộn gỏi', keywords: ['cà rốt', 'dưa leo', 'cà chua', 'rau'], fallbackCategory: 'Rau củ', baseQty: 1 },
      { role: 'Hạt ăn kèm', keywords: ['hạt điều', 'đậu phộng', 'hạt sen'], fallbackCategory: 'Nông sản khô', baseQty: 1 }
    ]
  },
  {
    id: 'salad-huu-co',
    name: 'Salad rau hữu cơ Đà Lạt & Trái cây tươi',
    group: 'Gỏi & Salad',
    tag: 'Eat Clean • Giữ dáng đẹp da',
    prepTime: '10 phút',
    icon: 'fa-seedling',
    aliases: ['salad', 'eat clean', 'giam can', 'rau tron', 'salad trai cay'],
    desc: 'Đĩa salad tươi rói kết hợp rau hữu cơ giòn ngọt, trái cây mọng nước và hạt dinh dưỡng chuẩn Eat Clean.',
    tip: 'Trộn dầu ô liu/mè rang trước khi ăn 2 phút để lá rau luôn tươi giòn, không bị xẹp.',
    slots: [
      { role: 'Rau trộn chính', keywords: ['cải bó xôi', 'xà lách', 'cà chua', 'dưa leo'], fallbackCategory: 'Rau củ', baseQty: 1 },
      { role: 'Trái cây trộn salad', keywords: ['dâu tây', 'bưởi', 'dưa lưới', 'cam'], fallbackCategory: 'Trái cây', baseQty: 1 },
      { role: 'Hạt dinh dưỡng', keywords: ['hạt sen', 'hạt điều', 'đậu', 'gạo lứt'], fallbackCategory: 'Nông sản khô', baseQty: 1 }
    ]
  },
  {
    id: 'com-thuc-duong',
    name: 'Mâm cơm thực dưỡng Gạo ST25 & Rau củ',
    group: 'Cơm & Thực dưỡng',
    tag: 'Cân bằng dinh dưỡng • Cả nhà mê',
    prepTime: '35 phút',
    icon: 'fa-wheat-awn',
    aliases: ['com nha', 'com thuc duong', 'gao st25', 'com gia dinh', 'com chay'],
    desc: 'Cơm dẻo thơm từ gạo đặc sản Sóc Trăng ăn kèm rau củ luộc xanh mướt, nấm xào và trái cây giàu Vitamin C.',
    tip: 'Vo gạo nhẹ tay 1–2 lần nước để giữ trọn lớp cám giàu Vitamin B1 và hương thơm lá dứa tự nhiên.',
    slots: [
      { role: 'Tinh bột chuẩn sạch', keywords: ['gạo st25', 'gạo lứt', 'gạo', 'cốm'], fallbackCategory: 'Nông sản khô', baseQty: 1 },
      { role: 'Rau xanh luộc/xào', keywords: ['măng tây', 'đậu bắp', 'cải bó xôi', 'bông cải'], fallbackCategory: 'Rau củ', baseQty: 1 },
      { role: 'Món mặn từ nấm', keywords: ['nấm đùi gà', 'nấm rơm', 'nấm'], fallbackCategory: 'Nấm tươi', baseQty: 1 },
      { role: 'Tráng miệng sau bữa', keywords: ['dưa hấu', 'nhãn', 'quýt', 'vú sữa'], fallbackCategory: 'Trái cây', baseQty: 1 }
    ]
  },
  {
    id: 'chao-nam-hat-sen',
    name: 'Cháo nấm hạt sen giải cảm bổ dưỡng',
    group: 'Cơm & Thực dưỡng',
    tag: 'Dễ tiêu hóa • Ấm bụng nhẹ nhàng',
    prepTime: '35 phút',
    icon: 'fa-mug-hot',
    aliases: ['chao nam', 'chao hat sen', 'chao chay', 'chao dinh duong', 'chao'],
    desc: 'Nồi cháo sánh mịn nấu từ gạo ngon, hạt sen bùi thơm và nấm tươi ngọt thanh rất tốt cho người lớn tuổi & trẻ nhỏ.',
    tip: 'Rang sơ gạo trước khi nấu giúp hạt cháo nở bung đều, thơm bùi và không bị vữa.',
    slots: [
      { role: 'Gạo nấu cháo', keywords: ['gạo st25', 'gạo lứt', 'gạo'], fallbackCategory: 'Nông sản khô', baseQty: 1 },
      { role: 'Hạt sen bùi ngọt', keywords: ['hạt sen', 'đậu xanh', 'cốm'], fallbackCategory: 'Nông sản khô', baseQty: 1 },
      { role: 'Nấm ngọt cháo', keywords: ['nấm rơm', 'nấm hương', 'nấm bào ngư', 'nấm'], fallbackCategory: 'Nấm tươi', baseQty: 1 },
      { role: 'Củ bổ trợ', keywords: ['cà rốt', 'bí đỏ', 'khoai lang'], fallbackCategory: 'Rau củ', baseQty: 1 }
    ]
  },
  {
    id: 'che-hat-sen-duong-nhan',
    name: 'Chè hạt sen cốm dẹp & Dừa sáp mát lạnh',
    group: 'Chè & Đồ uống',
    tag: 'Tráng miệng đặc sản Trà Vinh',
    prepTime: '30 phút',
    icon: 'fa-ice-cream',
    aliases: ['che', 'che hat sen', 'che duong nhan', 'che com dep', 'dua sap dam', 'trang mieng'],
    desc: 'Món chè thanh mát mang đậm hương vị phù sa với hạt sen bùi, cốm dẹp dẻo thơm và đặc sản dừa sáp béo ngậy.',
    tip: 'Nấu chín mềm hạt sen trước khi cho đường phèn vào để hạt sen bở tơi mà không bị sượng.',
    slots: [
      { role: 'Hạt sen / Đậu', keywords: ['hạt sen', 'đậu xanh', 'đậu'], fallbackCategory: 'Nông sản khô', baseQty: 1 },
      { role: 'Cốm dẹp đặc sản', keywords: ['cốm dẹp', 'cốm', 'gạo'], fallbackCategory: 'Nông sản khô', baseQty: 1 },
      { role: 'Trái cây ăn kèm chè', keywords: ['dừa sáp', 'nhãn', 'vú sữa', 'xoài'], fallbackCategory: 'Trái cây', baseQty: 1 }
    ]
  },
  {
    id: 'detox-trai-cay',
    name: 'Tiệc Trái cây & Sinh tố Detox giải nhiệt',
    group: 'Chè & Đồ uống',
    tag: 'Đẹp da giữ dáng • Giàu Vitamin C',
    prepTime: '10 phút',
    icon: 'fa-martini-glass-citrus',
    aliases: ['sinh to', 'nuoc ep', 'detox', 'tra trai cay', 'trai cay dam', 'giai nhiet'],
    desc: 'Tuyển chọn các loại trái cây mọng nước chuẩn VietGAP giàu chất chống oxy hóa, thích hợp làm sinh tố hoặc ép lạnh.',
    tip: 'Ướp lạnh trái cây khoảng 1–2 tiếng trước khi ép giúp giữ vị ngọt thanh tự nhiên mà không cần thêm đường.',
    slots: [
      { role: 'Trái cây mọng nước', keywords: ['dưa hấu', 'dưa lưới', 'cam sành', 'quýt'], fallbackCategory: 'Trái cây', baseQty: 1 },
      { role: 'Trái cây giàu Vitamin C', keywords: ['dâu tây', 'xoài', 'măng cụt', 'chôm chôm'], fallbackCategory: 'Trái cây', baseQty: 1 },
      { role: 'Rau xanh Detox', keywords: ['cải bó xôi', 'cần tây', 'dưa leo', 'cà rốt'], fallbackCategory: 'Rau củ', baseQty: 1 }
    ]
  }
];

const CUSTOM_DISH_STYLES = [
  {
    match: /\b(lau|nhung)\b/,
    tag: 'Món Lẩu nóng hổi',
    prepTime: '25–30 phút',
    icon: 'fa-fire-burner',
    tip: 'Hầm các loại củ trước 15 phút để nước lẩu ngọt thanh tự nhiên, rửa nấm nhanh và nhúng rau xanh sau cùng.',
    slots: [
      { role: 'Rau nhúng lẩu', keywords: ['bông điên điển', 'cải bó xôi', 'cải ngọt', 'rau muống', 'măng tây'], fallbackCategory: 'Rau củ', baseQty: 1 },
      { role: 'Nấm ngọt nước', keywords: ['nấm kim châm', 'nấm đùi gà', 'nấm bào ngư', 'nấm rơm'], fallbackCategory: 'Nấm tươi', baseQty: 1 },
      { role: 'Củ hầm nước dùng', keywords: ['cà rốt', 'khoai lang', 'bí đỏ', 'đậu bắp'], fallbackCategory: 'Rau củ', baseQty: 1 },
      { role: 'Tráng miệng mát', keywords: ['dưa hấu', 'bưởi', 'cam sành', 'quýt'], fallbackCategory: 'Trái cây', baseQty: 1 }
    ]
  },
  {
    match: /\b(canh|sup|ham|tiem)\b/,
    tag: 'Món Canh / Súp bổ dưỡng',
    prepTime: '20–30 phút',
    icon: 'fa-bowl-food',
    tip: 'Nêm gia vị nhẹ tay và thả rau xanh, nấm vào gần cuối để nước canh trong ngọt, giữ trọn vitamin.',
    slots: [
      { role: 'Rau củ nấu canh', keywords: ['đậu bắp', 'bông điên điển', 'cà rốt', 'bí đỏ', 'cải ngọt'], fallbackCategory: 'Rau củ', baseQty: 1 },
      { role: 'Nấm tạo ngọt tự nhiên', keywords: ['nấm rơm', 'nấm hương', 'nấm bào ngư', 'nấm đùi gà'], fallbackCategory: 'Nấm tươi', baseQty: 1 },
      { role: 'Rau gia vị kèm', keywords: ['cà chua', 'rau muống', 'cải bó xôi', 'khoai lang'], fallbackCategory: 'Rau củ', baseQty: 1 }
    ]
  },
  {
    match: /\b(xao|ap chao|sot)\b/,
    tag: 'Món Xào thơm giòn',
    prepTime: '15 phút',
    icon: 'fa-utensils',
    tip: 'Xào nhanh trên lửa lớn để rau củ và nấm chín giòn, giữ được màu xanh tự nhiên và không bị ra nước.',
    slots: [
      { role: 'Rau xanh xào giòn', keywords: ['măng tây', 'cải bó xôi', 'đậu bắp', 'rau muống', 'cải ngọt'], fallbackCategory: 'Rau củ', baseQty: 1 },
      { role: 'Nấm xào đậm vị', keywords: ['nấm đùi gà', 'nấm bào ngư', 'nấm hương', 'nấm rơm'], fallbackCategory: 'Nấm tươi', baseQty: 1 },
      { role: 'Củ tạo màu & ngọt', keywords: ['cà rốt', 'cà chua', 'bắp'], fallbackCategory: 'Rau củ', baseQty: 1 }
    ]
  },
  {
    match: /\b(kho|rim|om|nuong|chien)\b/,
    tag: 'Món Kho / Nướng đưa cơm',
    prepTime: '25 phút',
    icon: 'fa-kitchen-set',
    tip: 'Ướp nguyên liệu 10–15 phút trước khi chế biến, ăn kèm rau xanh hoặc dưa leo để cân bằng vị giác.',
    slots: [
      { role: 'Nguyên liệu chính', keywords: ['nấm rơm', 'nấm đùi gà', 'khoai lang', 'đậu bắp'], fallbackCategory: 'Nấm tươi', baseQty: 1 },
      { role: 'Rau củ ăn kèm', keywords: ['đậu bắp', 'dưa leo', 'cải ngọt', 'cà chua'], fallbackCategory: 'Rau củ', baseQty: 1 },
      { role: 'Gạo ngon ăn kèm', keywords: ['gạo st25', 'gạo lứt', 'gạo'], fallbackCategory: 'Nông sản khô', baseQty: 1 }
    ]
  },
  {
    match: /\b(goi|nom|salad|tron)\b/,
    tag: 'Món Gỏi / Salad thanh mát',
    prepTime: '15 phút',
    icon: 'fa-leaf',
    tip: 'Ngâm sơ rau củ với nước đá lạnh 5 phút rồi vắt ráo trước khi trộn nước sốt để món giòn lâu.',
    slots: [
      { role: 'Trái cây / Rau chính', keywords: ['bưởi da xanh', 'xoài', 'thanh trà', 'cải bó xôi'], fallbackCategory: 'Trái cây', baseQty: 1 },
      { role: 'Rau củ giòn trộn kèm', keywords: ['cà rốt', 'dưa leo', 'cà chua', 'rau'], fallbackCategory: 'Rau củ', baseQty: 1 },
      { role: 'Hạt rắc thơm bùi', keywords: ['hạt sen', 'hạt điều', 'đậu phộng'], fallbackCategory: 'Nông sản khô', baseQty: 1 }
    ]
  },
  {
    match: /\b(che|sua hat|banh|xoi|kem|dam|yaourt)\b/,
    tag: 'Món Chè / Tráng miệng',
    prepTime: '25 phút',
    icon: 'fa-ice-cream',
    tip: 'Nấu mềm hạt và ngũ cốc trước khi thêm vị ngọt, kết hợp trái cây chín tự nhiên để thơm béo thanh tao.',
    slots: [
      { role: 'Hạt & Ngũ cốc sạch', keywords: ['hạt sen', 'cốm dẹp', 'đậu xanh', 'gạo lứt'], fallbackCategory: 'Nông sản khô', baseQty: 1 },
      { role: 'Trái cây ăn kèm', keywords: ['dừa sáp', 'nhãn', 'xoài', 'vú sữa', 'dâu tây'], fallbackCategory: 'Trái cây', baseQty: 1 },
      { role: 'Trái cây bổ sung', keywords: ['dưa lưới', 'măng cụt', 'bưởi', 'thanh trà'], fallbackCategory: 'Trái cây', baseQty: 1 }
    ]
  },
  {
    match: /\b(sinh to|nuoc ep|ep|tra|detox|smoothie|uong|giai khat)\b/,
    tag: 'Thức uống / Detox tươi sạch',
    prepTime: '10 phút',
    icon: 'fa-martini-glass-citrus',
    tip: 'Ướp mát trái cây trước khi xay hoặc ép giúp thức uống ngọt thanh tự nhiên, hạn chế dùng đường tinh luyện.',
    slots: [
      { role: 'Trái cây mọng nước', keywords: ['cam sành', 'dưa hấu', 'dưa lưới', 'quýt'], fallbackCategory: 'Trái cây', baseQty: 1 },
      { role: 'Trái cây tạo vị', keywords: ['dâu tây', 'xoài', 'vú sữa', 'dừa sáp'], fallbackCategory: 'Trái cây', baseQty: 1 },
      { role: 'Rau củ Detox', keywords: ['cà rốt', 'cải bó xôi', 'dưa leo'], fallbackCategory: 'Rau củ', baseQty: 1 }
    ]
  },
  {
    match: /\b(com|chao|bun|pho|mi|hu tieu|mien)\b/,
    tag: 'Món Chính no bụng & Đủ chất',
    prepTime: '30 phút',
    icon: 'fa-wheat-awn',
    tip: 'Kết hợp tinh bột sạch với nấm tươi và rau củ xanh giúp bữa ăn đủ chất xơ, vitamin và đạm thực vật.',
    slots: [
      { role: 'Gạo / Nông sản khô', keywords: ['gạo st25', 'gạo lứt', 'hạt sen', 'cốm'], fallbackCategory: 'Nông sản khô', baseQty: 1 },
      { role: 'Nấm tươi nấu kèm', keywords: ['nấm rơm', 'nấm đùi gà', 'nấm bào ngư', 'nấm hương'], fallbackCategory: 'Nấm tươi', baseQty: 1 },
      { role: 'Rau xanh ăn kèm', keywords: ['cải bó xôi', 'đậu bắp', 'măng tây', 'cà rốt'], fallbackCategory: 'Rau củ', baseQty: 1 },
      { role: 'Trái cây tráng miệng', keywords: ['cam sành', 'dưa hấu', 'nhãn', 'quýt'], fallbackCategory: 'Trái cây', baseQty: 1 }
    ]
  }
];

const SEASONAL_GUIDE = [
  { month: 1, title: 'Chính vụ Tết Nguyên Đán', badge: 'Rộ nhất năm', highlight: ['quýt hồng', 'bưởi', 'dưa hấu', 'vú sữa'], upcoming: ['xoài', 'thanh trà', 'dâu tây'], tip: 'Tháng 1 là cao điểm Quýt hồng Lai Vung, Dưa hấu lưới và Bưởi da xanh ngọt đậm — rất hợp chưng Tết và biếu tặng.' },
  { month: 2, title: 'Mùa nắng ngọt đầu xuân', badge: 'Ngọt thanh', highlight: ['vú sữa', 'dâu tây', 'dưa lưới', 'cam sành'], upcoming: ['xoài cát', 'thanh trà', 'nhãn'], tip: 'Dâu tây Đà Lạt và Vú sữa Lò Rèn đạt độ đường cao nhất nhờ biên độ nhiệt ngày đêm rõ rệt.' },
  { month: 3, title: 'Đầu mùa Xoài & Thanh Trà', badge: 'Đặc sản hiếm', highlight: ['thanh trà', 'xoài', 'dưa hấu', 'khoai lang'], upcoming: ['măng cụt', 'chôm chôm', 'sầu riêng'], tip: 'Thanh Trà ngọt Bình Minh (Vĩnh Long) chỉ rộ ngắn trong năm — nên chọn quả chín vàng đều, vỏ căng bóng.' },
  { month: 4, title: 'Mùa Xoài Cát & Dưa nắng', badge: 'Chín cây', highlight: ['xoài', 'thanh trà', 'dưa hấu', 'đậu bắp'], upcoming: ['măng cụt', 'chôm chôm', 'nhãn'], tip: 'Nắng tháng 4 giúp các loại trái cây vỏ mỏng lên vị ngọt sắc; bảo quản ngăn mát sẽ giữ giòn lâu gấp đôi.' },
  { month: 5, title: 'Mở màn mùa trái cây hè ĐBSCL', badge: 'Đầu vụ hè', highlight: ['măng cụt', 'chôm chôm', 'xoài', 'dưa lưới'], upcoming: ['nhãn', 'sầu riêng', 'bưởi'], tip: 'Măng cụt Cái Mơn và Chôm chôm nhãn bắt đầu vào rộ — chọn trái măng cụt có cuống xanh tươi và ấn nhẹ hơi mềm tay.' },
  { month: 6, title: 'Cao điểm Trái cây miệt vườn', badge: 'Rộ nhất hè', highlight: ['măng cụt', 'chôm chôm', 'nhãn', 'sầu riêng'], upcoming: ['bưởi', 'cam sành', 'nấm rơm'], tip: 'Tháng 6 là "thiên đường trái cây" miền Tây, giá tại vườn tốt nhất năm và nguồn hàng thu hoạch mới mỗi sáng.' },
  { month: 7, title: 'Mùa Nhãn Ido & Nấm tươi', badge: 'Mưa đầu mùa', highlight: ['nhãn', 'nấm rơm', 'nấm bào ngư', 'măng tây'], upcoming: ['bưởi da xanh', 'bông điên điển', 'gạo'], tip: 'Những cơn mưa đầu mùa giúp nấm tươi và rau ăn lá phát triển rất mập, ngọt tự nhiên và ít xơ.' },
  { month: 8, title: 'Rau củ hữu cơ & Hạt sen', badge: 'Thanh mát', highlight: ['hạt sen', 'bưởi', 'cải bó xôi', 'nấm đùi gà'], upcoming: ['bông điên điển', 'cốm dẹp', 'cam'], tip: 'Hạt sen Đồng Tháp vào độ chắc bùi; rất hợp nấu chè dưỡng nhan hoặc làm sữa hạt bổ dưỡng.' },
  { month: 9, title: 'Mùa nước nổi miền Tây', badge: 'Mùa đặc sản', highlight: ['bông điên điển', 'nấm', 'đậu bắp', 'rau'], upcoming: ['cốm dẹp', 'gạo st25', 'cam sành'], tip: 'Bông điên điển vàng rực mùa nước nổi nấu canh chua hay nhúng lẩu đều giòn ngọt khó cưỡng.' },
  { month: 10, title: 'Mùa Cốm dẹp & Gạo mới Trà Vinh', badge: 'Lễ hội Ok Om Bok', highlight: ['cốm dẹp', 'gạo', 'dừa sáp', 'cam sành'], upcoming: ['bưởi', 'quýt', 'khoai lang'], tip: 'Tháng 10 âm dương giao mùa là thời điểm Cốm dẹp nếp mới Trà Vinh và Gạo ST25 vụ mới thơm dẻo nhất.' },
  { month: 11, title: 'Mùa Khoai lang mật & Cam sành', badge: 'Vụ Đông Xuân', highlight: ['khoai lang', 'cam sành', 'nấm đùi gà', 'cải'], upcoming: ['vú sữa', 'quýt hồng', 'dưa hấu'], tip: 'Khoai lang mật Bình Tân để héo nhẹ 3–5 ngày trước khi nướng sẽ tươm mật ngọt lịm.' },
  { month: 12, title: 'Mùa gió chướng — Đặc sản cuối năm', badge: 'Đang chính vụ', highlight: ['bưởi', 'vú sữa', 'quýt', 'dưa hấu', 'gạo st25'], upcoming: ['dâu tây', 'thanh trà', 'xoài'], tip: 'Tháng 12 tiết trời se lạnh rất hợp thưởng thức Bưởi da xanh, Quýt hồng, Nấm tươi Đà Lạt và Gạo ST25 mùa mới.' }
];

const VOUCHER_REWARDS = [
  { type: 'fixed', value: 15000, minOrder: 100000, label: 'Giảm 15.000đ cho đơn từ 100K' },
  { type: 'percent', value: 10, maxDiscount: 30000, minOrder: 150000, label: 'Giảm 10% (tối đa 30K) cho đơn từ 150K' },
  { type: 'fixed', value: 25000, minOrder: 200000, label: 'Giảm 25.000đ cho đơn từ 200K' }
];

function safeReadStorage(storage, key, fallback) {
  try {
    const raw = storage.getItem(key);
    if (raw === null || raw === undefined) return fallback;
    return JSON.parse(raw);
  } catch (e) {
    return fallback;
  }
}

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function stripPunctuation(str) {
  return String(str || '')
    .replace(/[.,!?;:'"“”‘’()[\]{}…/\\|<>~`@#$%^&*_=+]+/g, ' ')
    .replace(/\b([a-zA-Z]{1,3})\s+(\d{1,3})\b/g, '$1$2')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeVietnameseBase(str) {
  return stripPunctuation(str).toLowerCase().normalize('NFC').trim();
}

function normalizeSearchText(str) {
  return stripPunctuation(str)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .trim();
}

function hasVietnameseAccents(str) {
  const base = normalizeVietnameseBase(str);
  return normalizeSearchText(base) !== base;
}

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function matchVietnameseField(fieldText, rawQuery, ignoreAccents = false) {
  const baseQuery = ignoreAccents ? normalizeSearchText(rawQuery) : normalizeVietnameseBase(rawQuery);
  if (!baseQuery) return 0;

  const baseText = normalizeVietnameseBase(fieldText);
  if (!baseText) return 0;
  const plainText = normalizeSearchText(fieldText);

  const tokens = baseQuery.split(/\s+/).filter(Boolean);
  for (let i = 0; i < tokens.length; i++) {
    const rawTok = tokens[i];
    const tokHasAccent = !ignoreAccents && hasVietnameseAccents(rawTok);
    const targetText = tokHasAccent ? baseText : plainText;
    const tok = tokHasAccent ? rawTok : normalizeSearchText(rawTok);
    const regex = new RegExp('(?:^|[\\s,./()\\-+])' + escapeRegExp(tok));
    if (!regex.test(targetText)) return 0;
  }

  const queryHasAccent = !ignoreAccents && hasVietnameseAccents(baseQuery);
  const fullTarget = queryHasAccent ? baseText : plainText;
  const fullQuery = queryHasAccent ? baseQuery : normalizeSearchText(baseQuery);

  if (fullTarget.startsWith(fullQuery)) return 3;
  if (new RegExp('(?:^|[\\s,./()\\-+])' + escapeRegExp(fullQuery)).test(fullTarget)) return 2;
  return 1;
}

function getProductSearchScore(item, rawQuery, ignoreAccents = false) {
  const q = ignoreAccents ? normalizeSearchText(rawQuery) : normalizeVietnameseBase(rawQuery);
  if (!q) return 0;

  const nameScore = matchVietnameseField(item.name, q, ignoreAccents);
  const originScore = matchVietnameseField(item.origin, q, ignoreAccents);
  const catScore = matchVietnameseField(item.category, q, ignoreAccents);
  const badgeScore = matchVietnameseField(item.badge, q, ignoreAccents);
  const supplierScore = matchVietnameseField(item.supplier, q, ignoreAccents);
  const descScore = matchVietnameseField(item.description, q, ignoreAccents);

  const metaScore = Math.max(originScore, catScore, badgeScore);
  if (nameScore > 0 || metaScore > 0 || supplierScore > 0 || descScore > 0) {
    return nameScore * 10 + metaScore * 3 + supplierScore + descScore;
  }

  const combined = `${item.name || ''} ${item.origin || ''} ${item.category || ''} ${item.badge || ''} ${item.supplier || ''} ${item.description || ''}`;
  return matchVietnameseField(combined, q, ignoreAccents) > 0 ? 1 : 0;
}

function extractVoiceSearchKeyword(rawText) {
  let cleaned = stripPunctuation(rawText);
  if (!cleaned) return '';

  const prefixRegex = /^(?:xin\s+chào|chào\s+bạn|ơi|này|hãy|vui\s+lòng|giúp\s+(?:tôi|mình)|cho\s+(?:tôi|mình)|tôi\s+muốn|mình\s+muốn|em\s+muốn|cần|tìm\s+kiếm|tìm|kiếm|xem|hiển\s+thị|mở|lọc|đưa\s+ra|liệt\s+kê|có\s+bán|bán|mua|đặt|lấy|tất\s+cả|toàn\s+bộ|những|các|mấy|vài|một\s+số|danh\s+mục|nhóm|sản\s+phẩm|mặt\s+hàng|các\s+loại|những\s+loại|loại)\s+/i;
  for (let pass = 0; pass < 5; pass++) {
    const next = cleaned.replace(prefixRegex, '').trim();
    if (next === cleaned || !next) break;
    cleaned = next;
  }

  cleaned = cleaned
    .replace(/^(?:trái|quả|củ)\s+(?=(?:nấm|cam|xoài|bưởi|dừa|dâu|nhãn|thanh\s+trà|vú\s+sữa|măng|quýt|dưa|khoai|cà\s+rốt|cà\s+chua))/i, '')
    .replace(/\s+(?:nào\s+không|không\s+ạ|không|nào|với\s+ạ|với|nhé|nha|ạ|đi|giúp\s+tôi|giúp\s+mình|cho\s+tôi|cho\s+mình|vào\s+giỏ(?:\s+hàng)?)$/gi, '')
    .replace(/\s+/g, ' ')
    .trim();

  const normClean = normalizeSearchText(cleaned);
  if (normClean === 'do kho' || normClean === 'hang kho' || normClean === 'kho') return 'Nông sản khô';
  if (normClean === 'hoa qua' || normClean === 'trai cay tuoi') return 'Trái cây';
  if (normClean === 'cu qua' || normClean === 'rau xanh' || normClean === 'rau cu qua') return 'Rau củ';
  if (normClean === 'nam tuoi' || normClean === 'cac loai nam' || normClean === 'nam') return 'Nấm';

  return cleaned || stripPunctuation(rawText);
}

function escapeXmlValue(val) {
  return String(val === null || val === undefined ? '' : val)
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function getExcelColLetter(idx) {
  let res = '';
  let n = idx + 1;
  while (n > 0) {
    const rem = (n - 1) % 26;
    res = String.fromCharCode(65 + rem) + res;
    n = Math.floor((n - 1) / 26);
  }
  return res;
}

function createStoredZipBytes(entries) {
  const encoder = new TextEncoder();
  const crcTable = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    }
    crcTable[n] = c >>> 0;
  }

  const calcCrc32 = (bytes) => {
    let crc = 0xffffffff;
    for (let i = 0; i < bytes.length; i++) {
      crc = crcTable[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
    }
    return (crc ^ 0xffffffff) >>> 0;
  };

  const now = new Date();
  const dosTime = ((now.getHours() & 0x1f) << 11) | ((now.getMinutes() & 0x3f) << 5) | ((now.getSeconds() >> 1) & 0x1f);
  const dosDate = (((Math.max(1980, now.getFullYear()) - 1980) & 0x7f) << 9) | (((now.getMonth() + 1) & 0x0f) << 5) | (now.getDate() & 0x1f);

  const localChunks = [];
  const centralChunks = [];
  let offset = 0;

  entries.forEach(({ name, content }) => {
    const nameBytes = encoder.encode(name);
    const dataBytes = encoder.encode(content);
    const crc = calcCrc32(dataBytes);
    const size = dataBytes.length;

    const localHeader = new Uint8Array(30 + nameBytes.length);
    const lv = new DataView(localHeader.buffer);
    lv.setUint32(0, 0x04034b50, true);
    lv.setUint16(4, 20, true);
    lv.setUint16(6, 0x0800, true);
    lv.setUint16(8, 0, true);
    lv.setUint16(10, dosTime, true);
    lv.setUint16(12, dosDate, true);
    lv.setUint32(14, crc, true);
    lv.setUint32(18, size, true);
    lv.setUint32(22, size, true);
    lv.setUint16(26, nameBytes.length, true);
    lv.setUint16(28, 0, true);
    localHeader.set(nameBytes, 30);

    localChunks.push(localHeader, dataBytes);

    const centralHeader = new Uint8Array(46 + nameBytes.length);
    const cv = new DataView(centralHeader.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint16(8, 0x0800, true);
    cv.setUint16(10, 0, true);
    cv.setUint16(12, dosTime, true);
    cv.setUint16(14, dosDate, true);
    cv.setUint32(16, crc, true);
    cv.setUint32(20, size, true);
    cv.setUint32(24, size, true);
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint16(30, 0, true);
    cv.setUint16(32, 0, true);
    cv.setUint16(34, 0, true);
    cv.setUint16(36, 0, true);
    cv.setUint32(38, 0, true);
    cv.setUint32(42, offset, true);
    centralHeader.set(nameBytes, 46);

    centralChunks.push(centralHeader);
    offset += localHeader.length + size;
  });

  const centralSize = centralChunks.reduce((s, c) => s + c.length, 0);
  const eocd = new Uint8Array(22);
  const ev = new DataView(eocd.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(4, 0, true);
  ev.setUint16(6, 0, true);
  ev.setUint16(8, entries.length, true);
  ev.setUint16(10, entries.length, true);
  ev.setUint32(12, centralSize, true);
  ev.setUint32(16, offset, true);
  ev.setUint16(20, 0, true);

  const totalLength = offset + centralSize + eocd.length;
  const result = new Uint8Array(totalLength);
  let pos = 0;
  localChunks.forEach(c => { result.set(c, pos); pos += c.length; });
  centralChunks.forEach(c => { result.set(c, pos); pos += c.length; });
  result.set(eocd, pos);
  return result;
}

function buildStyledXlsxBlob({ sheetName, title, subtitle, headers, colWidths, rowsXml, merges, lastRow }) {
  const lastCol = getExcelColLetter(headers.length - 1);
  const safeSheetName = escapeXmlValue(sheetName.slice(0, 31));

  let titleCells = `<c r="A1" s="1" t="inlineStr"><is><t xml:space="preserve">${escapeXmlValue(title)}</t></is></c>`;
  let subCells = `<c r="A2" s="2" t="inlineStr"><is><t xml:space="preserve">${escapeXmlValue(subtitle)}</t></is></c>`;
  for (let c = 1; c < headers.length; c++) {
    const col = getExcelColLetter(c);
    titleCells += `<c r="${col}1" s="1"/>`;
    subCells += `<c r="${col}2" s="2"/>`;
  }

  const headerCells = headers.map((h, i) =>
    `<c r="${getExcelColLetter(i)}4" s="3" t="inlineStr"><is><t xml:space="preserve">${escapeXmlValue(h)}</t></is></c>`
  ).join('');

  const topRowsXml =
    `<row r="1" ht="34" customHeight="1">${titleCells}</row>` +
    `<row r="2" ht="22" customHeight="1">${subCells}</row>` +
    `<row r="3" ht="8" customHeight="1"/>` +
    `<row r="4" ht="28" customHeight="1">${headerCells}</row>`;

  const colsXml = colWidths.map((w, i) =>
    `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`
  ).join('');

  const allMerges = [`A1:${lastCol}1`, `A2:${lastCol}2`, ...merges];
  const mergeXml = `<mergeCells count="${allMerges.length}">${allMerges.map(m => `<mergeCell ref="${m}"/>`).join('')}</mergeCells>`;

  const stylesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <numFmts count="2">
    <numFmt numFmtId="164" formatCode="#,##0&quot; đ&quot;"/>
    <numFmt numFmtId="165" formatCode="#,##0"/>
  </numFmts>
  <fonts count="10">
    <font><sz val="11"/><color rgb="FF16241A"/><name val="Calibri"/></font>
    <font><b/><sz val="14"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font>
    <font><i/><sz val="10"/><color rgb="FF1B5E20"/><name val="Calibri"/></font>
    <font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font>
    <font><b/><sz val="11"/><color rgb="FF14532D"/><name val="Calibri"/></font>
    <font><b/><sz val="11"/><color rgb="FFB91C1C"/><name val="Calibri"/></font>
    <font><b/><sz val="11"/><color rgb="FFB45309"/><name val="Calibri"/></font>
    <font><b/><sz val="11"/><color rgb="FF1D4ED8"/><name val="Calibri"/></font>
    <font><b/><sz val="11"/><color rgb="FF15803D"/><name val="Calibri"/></font>
    <font><b/><sz val="11"/><color rgb="FF16241A"/><name val="Calibri"/></font>
  </fonts>
  <fills count="10">
    <fill><patternFill patternType="none"/></fill>
    <fill><patternFill patternType="gray125"/></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FF1B5E20"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFE8F5E9"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FF2E7D32"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFF4FBF5"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFDCFCE7"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFFEE2E2"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFFEF3C7"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFDBEAFE"/><bgColor indexed="64"/></patternFill></fill>
  </fills>
  <borders count="4">
    <border><left/><right/><top/><bottom/><diagonal/></border>
    <border>
      <left style="thin"><color rgb="FFCBD5E1"/></left>
      <right style="thin"><color rgb="FFCBD5E1"/></right>
      <top style="thin"><color rgb="FFCBD5E1"/></top>
      <bottom style="thin"><color rgb="FFCBD5E1"/></bottom>
      <diagonal/>
    </border>
    <border>
      <left style="thin"><color rgb="FFA5D6A7"/></left>
      <right style="thin"><color rgb="FFA5D6A7"/></right>
      <top style="thin"><color rgb="FF1B5E20"/></top>
      <bottom style="medium"><color rgb="FF1B5E20"/></bottom>
      <diagonal/>
    </border>
    <border>
      <left style="thin"><color rgb="FF86EFAC"/></left>
      <right style="thin"><color rgb="FF86EFAC"/></right>
      <top style="medium"><color rgb="FF1B5E20"/></top>
      <bottom style="double"><color rgb="FF1B5E20"/></bottom>
      <diagonal/>
    </border>
  </borders>
  <cellStyleXfs count="1">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0"/>
  </cellStyleXfs>
  <cellXfs count="21">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>
    <xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="2" fillId="3" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="3" fillId="4" borderId="2" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="0" fillId="5" borderId="1" xfId="0" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="0" fillId="5" borderId="1" xfId="0" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="164" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
    <xf numFmtId="164" fontId="0" fillId="5" borderId="1" xfId="0" applyNumberFormat="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
    <xf numFmtId="165" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
    <xf numFmtId="165" fontId="0" fillId="5" borderId="1" xfId="0" applyNumberFormat="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
    <xf numFmtId="165" fontId="5" fillId="7" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
    <xf numFmtId="165" fontId="6" fillId="8" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
    <xf numFmtId="0" fontId="8" fillId="6" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
    <xf numFmtId="0" fontId="5" fillId="7" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
    <xf numFmtId="0" fontId="6" fillId="8" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
    <xf numFmtId="0" fontId="7" fillId="9" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
    <xf numFmtId="0" fontId="4" fillId="6" borderId="3" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
    <xf numFmtId="164" fontId="4" fillId="6" borderId="3" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
    <xf numFmtId="165" fontId="4" fillId="6" borderId="3" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
  </cellXfs>
  <cellStyles count="1">
    <cellStyle name="Normal" xfId="0" builtinId="0"/>
  </cellStyles>
</styleSheet>`;

  const sheetXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <dimension ref="A1:${lastCol}${lastRow}"/>
  <sheetViews>
    <sheetView workbookViewId="0">
      <pane ySplit="4" topLeftCell="A5" activePane="bottomLeft" state="frozen"/>
    </sheetView>
  </sheetViews>
  <sheetFormatPr defaultRowHeight="22"/>
  <cols>${colsXml}</cols>
  <sheetData>${topRowsXml}${rowsXml}</sheetData>
  ${mergeXml}
</worksheet>`;

  const contentTypesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
  <Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>
</Types>`;

  const relsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>`;

  const workbookXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheets>
    <sheet name="${safeSheetName}" sheetId="1" r:id="rId1"/>
  </sheets>
</workbook>`;

  const wbRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`;

  const zipBytes = createStoredZipBytes([
    { name: '[Content_Types].xml', content: contentTypesXml },
    { name: '_rels/.rels', content: relsXml },
    { name: 'xl/workbook.xml', content: workbookXml },
    { name: 'xl/_rels/workbook.xml.rels', content: wbRelsXml },
    { name: 'xl/styles.xml', content: stylesXml },
    { name: 'xl/worksheets/sheet1.xml', content: sheetXml }
  ]);

  return new Blob([zipBytes], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
  });
}

function downloadBlobFile(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

createApp({
  data() {
    const savedSessionUser = safeReadStorage(sessionStorage, 'currentUser_huongsac', null);
    const savedViewMode = sessionStorage.getItem('viewMode_huongsac');
    const savedAdminTab = sessionStorage.getItem('adminTab_huongsac');
    const savedActiveNav = sessionStorage.getItem('activeNav_huongsac');
    const isSessionAdmin = Boolean(savedSessionUser && savedSessionUser.role === 'admin');

    return {
      viewMode: isSessionAdmin ? (savedViewMode || 'admin') : 'store',
      activeNav: savedActiveNav || 'home',
      allProducts: [],
      categories: ['Tất cả', 'Trái cây', 'Rau củ', 'Nông sản khô', 'Nấm tươi'],
      selectedCategory: 'Tất cả',
      priceFilter: 'all',
      searchKeyword: '',
      searchDropdownOpen: false,
      sortBy: 'default',
      cart: isSessionAdmin ? [] : safeReadStorage(localStorage, 'cart_huongsac', []),
      selectedProduct: null,
      detailQuantity: 1,
      detailTab: 'passport',
      flashSaleDiscount: 25,
      flashSaleDuration: 600,
      flashSaleRemaining: 600,
      flashSaleRound: 1,
      flashSaleIds: [1, 10, 24, 27],
      timerInterval: null,
      selectedBudget: 150000,
      budgetOptions: [
        { limit: 100000, label: 'Bữa ăn 1 - 2 người' },
        { limit: 150000, label: 'Gia đình 3 - 4 người (Freeship)' },
        { limit: 300000, label: 'Đầy đủ cả tuần (+Tặng quà)' }
      ],
      budgetCombo: [],
      realOrderNotificationVisible: false,
      latestRealOrderAlert: null,
      contactMessages: safeReadStorage(localStorage, 'messages_huongsac', []),
      contactForm: { name: '', contact: '', message: '' },
      reviews: [],
      reviewForm: { reviewerName: '', rating: 5, comment: '' },
      users: [],
      currentUser: savedSessionUser,
      authTab: 'login',
      authError: '',
      showPassword: false,
      loginForm: { username: '', password: '' },
      registerForm: { name: '', username: '', phone: '', email: '', address: '', password: '', confirmPassword: '' },
      profileForm: { name: '', phone: '', email: '', address: '', newPassword: '' },
      suppliers: [],
      supplierForm: { name: '', phone: '', location: '', mainCrop: '' },
      supplyLogs: [],
      supplyForm: { mode: 'IMPORT', productId: 1, supplier: 'HTX Nông Sản Xanh Trà Vinh', quantity: 25, importCost: 28000, note: '' },
      orders: [],
      adminTab: savedAdminTab || 'dashboard',
      adminSearch: '',
      adminCategoryFilter: 'Tất cả',
      stockFilter: 'all',
      showProductForm: false,
      isEditingProduct: false,
      productForm: {
        id: null, name: '', category: 'Trái cây', supplier: 'HTX Nông Sản Xanh Trà Vinh',
        costPrice: 20000, price: 30000, unit: 'kg', stock: 50, origin: '', badge: 'VietGAP', image: '', description: '', storage: ''
      },
      printData: null,
      checkoutForm: { name: '', phone: '', address: '', payment: 'COD', note: '' },
      qrPaymentStatus: 'idle',
      qrTransferCode: '',
      qrPollInterval: null,
      qrPollInFlight: false,
      toastMessage: '',
      dashboardGreeting: 'Xin chào',
      dashboardClock: '',
      topProductMode: 'sold',

      // Feature 2: Voice Shopping Assistant
      voiceSupported: Boolean(window.SpeechRecognition || window.webkitSpeechRecognition),
      voiceListening: false,
      voiceCommandHandled: false,
      voiceTranscript: '',
      voiceFeedback: 'Bấm biểu tượng micro và nói tên nông sản (ví dụ: "Nấm") hoặc lệnh mua hàng.',
      voiceSpeakEnabled: true,
      voiceSampleCommands: [
        'Nấm',
        'Tìm dừa sáp Trà Vinh',
        'Thêm 2 ký cam sành vào giỏ',
        'Đi chợ 150 ngàn',
        'Hôm nay ăn gì',
        'Mở vườn phù sa'
      ],

      // Feature 3: Recipe-to-Cart (Expanded + Custom Dish Suggester)
      recipes: RECIPE_LIBRARY,
      recipeGroups: ['Tất cả', 'Canh & Lẩu', 'Xào & Kho', 'Gỏi & Salad', 'Cơm & Thực dưỡng', 'Chè & Đồ uống'],
      selectedRecipeGroup: 'Tất cả',
      recipeSearchInput: '',
      customDishQuery: '',
      recipeVariantSeed: 0,
      recipeQuickPrompts: ['Canh khổ qua nấm', 'Sinh tố dâu xoài', 'Nấm xào tỏi', 'Chè dừa sáp hạt sen', 'Lẩu thái rau đồng', 'Cơm chiên rau củ'],
      selectedRecipeId: 'canh-chua',
      recipeServings: 4,
      excludedRecipeProductIds: [],
      customRecipeQtys: {},

      // Feature 4: Virtual Garden & Vouchers
      gardenState: {
        plantType: 'dua-sap',
        waterDrops: 40,
        growth: 20,
        lastCheckInDate: '',
        harvestCount: 0,
        vouchers: []
      },
      isWateringAnim: false,
      voucherInput: '',
      appliedVoucherCode: '',

      // Feature 5: Seasonal Calendar & Smart Comparison
      seasonalGuide: SEASONAL_GUIDE,
      selectedSeasonMonth: new Date().getMonth() + 1,
      compareIds: []
    };
  },
  watch: {
    viewMode(val) {
      sessionStorage.setItem('viewMode_huongsac', val);
      if (val === 'admin' && this.adminTab === 'dashboard') {
        this.renderDashboardCharts();
      }
    },
    adminTab(val) {
      sessionStorage.setItem('adminTab_huongsac', val);
      if (val === 'dashboard') {
        this.renderDashboardCharts();
      }
    },
    'allProducts.length'() {
      this.renderDashboardCharts();
    },
    totalInventoryValue() {
      this.renderDashboardCharts();
    },
    activeNav(val) {
      sessionStorage.setItem('activeNav_huongsac', val);
    },
    finalCheckoutPrice() {
      if (this.checkoutForm.payment === 'BANK' && this.cart.length > 0) {
        this.startQrAutoCheck();
      } else {
        this.resetQrPaymentStatus();
      }
    },
    'checkoutForm.payment'(val) {
      if (val === 'BANK' && this.cart.length > 0) {
        this.startQrAutoCheck();
      } else {
        this.resetQrPaymentStatus();
      }
    }
  },
  computed: {
    isAdmin() {
      return Boolean(this.currentUser && this.currentUser.role === 'admin');
    },
    unreadMessagesCount() {
      return this.contactMessages.filter(m => m.status === 'Chưa đọc').length;
    },
    searchMatches() {
      const rawKw = this.searchKeyword.trim();
      if (!rawKw) return [];

      let ignoreAccents = false;
      if (!this.allProducts.some(item => getProductSearchScore(item, rawKw, false) > 0)) {
        ignoreAccents = true;
      }

      const scored = [];
      this.allProducts.forEach(item => {
        const score = getProductSearchScore(item, rawKw, ignoreAccents);
        if (score > 0) scored.push({ item, score });
      });

      scored.sort((a, b) => {
        if (b.score !== a.score) return b.score - a.score;
        const aStock = a.item.stock > 0 ? 1 : 0;
        const bStock = b.item.stock > 0 ? 1 : 0;
        return bStock - aStock;
      });

      return scored.map(entry => entry.item);
    },
    searchSuggestions() {
      return this.searchMatches.slice(0, 6);
    },
    filteredProducts() {
      const rawKw = this.searchKeyword.trim();
      let ignoreAccents = false;
      if (rawKw && !this.allProducts.some(item => getProductSearchScore(item, rawKw, false) > 0)) {
        ignoreAccents = true;
      }

      let result = this.allProducts.filter(item => {
        let matchCategory = (this.selectedCategory === 'Tất cả') || (item.category === this.selectedCategory);
        let matchKeyword = !rawKw || getProductSearchScore(item, rawKw, ignoreAccents) > 0;
        let effPrice = this.getEffectivePrice(item);
        let matchPrice = true;
        if (this.priceFilter === 'under30') matchPrice = effPrice < 30000;
        else if (this.priceFilter === '30to60') matchPrice = effPrice >= 30000 && effPrice <= 60000;
        else if (this.priceFilter === 'over60') matchPrice = effPrice > 60000;

        return matchCategory && matchKeyword && matchPrice;
      });

      if (this.sortBy === 'price-asc') result.sort((a, b) => this.getEffectivePrice(a) - this.getEffectivePrice(b));
      else if (this.sortBy === 'price-desc') result.sort((a, b) => this.getEffectivePrice(b) - this.getEffectivePrice(a));
      else if (this.sortBy === 'stock-desc') result.sort((a, b) => b.stock - a.stock);
      else if (rawKw) result.sort((a, b) => getProductSearchScore(b, rawKw, ignoreAccents) - getProductSearchScore(a, rawKw, ignoreAccents));

      return result;
    },
    flashSaleProducts() {
      return this.allProducts.filter(p => this.flashSaleIds.includes(p.id));
    },
    formattedCountdown() {
      const hrs = String(Math.floor(this.flashSaleRemaining / 3600)).padStart(2, '0');
      const mins = String(Math.floor((this.flashSaleRemaining % 3600) / 60)).padStart(2, '0');
      const secs = String(this.flashSaleRemaining % 60).padStart(2, '0');
      return { hours: hrs, minutes: mins, seconds: secs };
    },
    flashSaleTimePercent() {
      return Math.round((this.flashSaleRemaining / this.flashSaleDuration) * 100);
    },
    budgetComboTotal() {
      return this.budgetCombo.reduce((sum, item) => sum + this.getEffectivePrice(item), 0);
    },
    cartNutritionSummary() {
      let totalKcal = 0;
      let vitaminSet = new Set();
      this.cart.forEach(item => {
        const p = this.allProducts.find(prod => prod.id === item.id) || item;
        const info = this.getNutritionInfo(p);
        totalKcal += info.kcal * item.quantity;
        vitaminSet.add(info.vitamin);
      });
      const servings = Math.max(1, Math.round(totalKcal / 450));
      return {
        totalKcal: totalKcal.toLocaleString('vi-VN'),
        servings: servings,
        vitamins: Array.from(vitaminSet).slice(0, 3).join(', ') || 'Chất xơ & Khoáng chất'
      };
    },
    totalCartItems() {
      return this.cart.reduce((sum, item) => sum + item.quantity, 0);
    },
    totalCartPrice() {
      return this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    },
    shippingFee() {
      if (this.cart.length === 0 || this.totalCartPrice >= 150000) return 0;
      return 15000;
    },
    availableVouchers() {
      return (this.gardenState.vouchers || []).filter(v => !v.used);
    },
    appliedVoucher() {
      if (!this.appliedVoucherCode) return null;
      return this.availableVouchers.find(v => v.code === this.appliedVoucherCode) || null;
    },
    voucherDiscount() {
      const v = this.appliedVoucher;
      if (!v || this.totalCartPrice < v.minOrder) return 0;
      if (v.type === 'percent') {
        const raw = Math.round((this.totalCartPrice * v.value) / 100);
        return Math.min(raw, v.maxDiscount || raw);
      }
      return Math.min(v.value, this.totalCartPrice);
    },
    finalCheckoutPrice() {
      return Math.max(0, this.totalCartPrice + this.shippingFee - this.voucherDiscount);
    },
    isPaymentApiConfigured() {
      return Boolean(
        PAYMENT_CHECK_API &&
        /^https:\/\/script\.google\.com\/macros\/s\/.+\/exec/.test(PAYMENT_CHECK_API.trim())
      );
    },
    bankQrUrl() {
      const amount = this.finalCheckoutPrice;
      const info = encodeURIComponent(this.qrTransferCode || 'HUONGSAC');
      return `https://img.vietqr.io/image/STB-070348914077-compact2.png?amount=${amount}&addInfo=${info}&accountName=KIEN%20KHANH%20DUY`;
    },
    adminFilteredProducts() {
      let kw = this.adminSearch.toLowerCase().trim();
      return this.allProducts.filter(p => {
        let matchKw = !kw || p.name.toLowerCase().includes(kw) || p.origin.toLowerCase().includes(kw) || (p.supplier && p.supplier.toLowerCase().includes(kw));
        let matchCat = (this.adminCategoryFilter === 'Tất cả') || (p.category === this.adminCategoryFilter);
        let matchStock = true;
        if (this.stockFilter === 'ok') matchStock = p.stock > 10;
        else if (this.stockFilter === 'low') matchStock = p.stock > 0 && p.stock <= 10;
        else if (this.stockFilter === 'out') matchStock = p.stock <= 0;
        return matchKw && matchCat && matchStock;
      });
    },
    lowStockProducts() {
      return this.allProducts.filter(item => item.stock <= 10);
    },
    totalInventoryCount() {
      return this.allProducts.reduce((sum, item) => sum + (Number(item.stock) || 0), 0);
    },
    totalInventoryValue() {
      return this.allProducts.reduce((sum, item) => sum + ((Number(item.stock) || 0) * item.price), 0);
    },
    totalInventoryCost() {
      return this.allProducts.reduce((sum, item) => sum + ((Number(item.stock) || 0) * (item.costPrice || Math.round(item.price * 0.7))), 0);
    },
    lowStockCount() {
      return this.allProducts.filter(item => item.stock <= 10).length;
    },
    outOfStockCount() {
      return this.allProducts.filter(item => item.stock <= 0).length;
    },
    pendingOrdersCount() {
      return this.orders.filter(o => o.status === 'Chờ xử lý').length;
    },
    totalRevenue() {
      return this.orders.filter(o => o.status !== 'Đã hủy').reduce((sum, o) => sum + o.total, 0);
    },
    estimatedProfit() {
      return Math.round(this.totalRevenue * 0.3);
    },
    userOrders() {
      if (!this.currentUser) return [];
      return this.orders.filter(o => o.userId === this.currentUser.username);
    },
    categoryStats() {
      const cats = ['Trái cây', 'Rau củ', 'Nông sản khô', 'Nấm tươi'];
      const totalStock = this.totalInventoryCount || 1;
      return cats.map(c => {
        const items = this.allProducts.filter(p => p.category === c);
        const stock = items.reduce((s, i) => s + (Number(i.stock) || 0), 0);
        const value = items.reduce((s, i) => s + ((Number(i.stock) || 0) * i.price), 0);
        return {
          category: c,
          count: items.length,
          stock: stock,
          value: value,
          percent: Math.round((stock / totalStock) * 100)
        };
      });
    },
    avgOrderValue() {
      const valid = this.orders.filter(o => o.status !== 'Đã hủy');
      if (valid.length === 0) return 0;
      return Math.round(this.totalRevenue / valid.length);
    },
    profitMarginPercent() {
      if (!this.totalInventoryValue) return 0;
      return Math.round(((this.totalInventoryValue - this.totalInventoryCost) / this.totalInventoryValue) * 100);
    },
    orderStatusStats() {
      return {
        pending: this.orders.filter(o => o.status === 'Chờ xử lý').length,
        processing: this.orders.filter(o => o.status === 'Đang đóng gói' || o.status === 'Đang giao').length,
        completed: this.orders.filter(o => o.status === 'Hoàn thành').length,
        cancelled: this.orders.filter(o => o.status === 'Đã hủy').length
      };
    },
    paymentMethodStats() {
      const valid = this.orders.filter(o => o.status !== 'Đã hủy');
      const bankCount = valid.filter(o => o.customer && o.customer.payment === 'BANK').length;
      const codCount = valid.length - bankCount;
      const total = valid.length || 1;
      return {
        bankCount,
        codCount,
        bankPercent: valid.length ? Math.round((bankCount / total) * 100) : 0,
        codPercent: valid.length ? Math.round((codCount / total) * 100) : 0
      };
    },
    supplierValueStats() {
      const map = {};
      this.allProducts.forEach(p => {
        const sup = p.supplier || 'Khác';
        if (!map[sup]) map[sup] = { name: sup, count: 0, stock: 0, value: 0 };
        map[sup].count += 1;
        map[sup].stock += Number(p.stock) || 0;
        map[sup].value += (Number(p.stock) || 0) * (Number(p.price) || 0);
      });
      return Object.values(map).sort((a, b) => b.value - a.value).slice(0, 6);
    },
    topProductsList() {
      if (this.topProductMode === 'sold') {
        const soldMap = {};
        this.orders.filter(o => o.status !== 'Đã hủy').forEach(o => {
          (o.items || []).forEach(it => {
            if (!soldMap[it.id]) {
              const p = this.allProducts.find(x => x.id === it.id) || it;
              soldMap[it.id] = {
                id: it.id,
                name: it.name,
                image: p.image || it.image,
                origin: p.origin || 'ĐBSCL',
                unit: it.unit || p.unit || 'kg',
                qty: 0,
                amount: 0
              };
            }
            soldMap[it.id].qty += Number(it.quantity) || 0;
            soldMap[it.id].amount += (Number(it.price) || 0) * (Number(it.quantity) || 0);
          });
        });
        const list = Object.values(soldMap).sort((a, b) => b.amount - a.amount).slice(0, 5);
        if (list.length > 0) return list;
      }
      return [...this.allProducts]
        .map(p => ({
          id: p.id,
          name: p.name,
          image: p.image,
          origin: p.origin,
          unit: p.unit,
          qty: Number(p.stock) || 0,
          amount: (Number(p.stock) || 0) * (Number(p.price) || 0)
        }))
        .sort((a, b) => b.amount - a.amount)
        .slice(0, 5);
    },

    // Feature 3: Recipe-to-Cart computed (with smart dynamic dish-to-ingredients engine)
    filteredRecipes() {
      const raw = this.recipeSearchInput.trim();
      const normQ = normalizeSearchText(raw);
      return this.recipes.filter(r => {
        const matchGroup = this.selectedRecipeGroup === 'Tất cả' || r.group === this.selectedRecipeGroup;
        if (!normQ) return matchGroup;
        const haystack = normalizeSearchText(
          `${r.name} ${r.group} ${r.tag} ${r.desc} ${(r.aliases || []).join(' ')} ${(r.slots || []).map(s => s.keywords.join(' ')).join(' ')}`
        );
        const tokens = normQ.split(/\s+/).filter(t => t.length >= 2);
        const matchQuery = haystack.includes(normQ) || (tokens.length > 0 && tokens.every(t => haystack.includes(t)));
        return matchGroup && matchQuery;
      });
    },
    customGeneratedRecipe() {
      const dishName = stripPunctuation(this.customDishQuery);
      if (!dishName) return null;

      const normDish = normalizeSearchText(dishName);
      const matchedStyle = CUSTOM_DISH_STYLES.find(st => st.match.test(normDish)) || {
        tag: 'Gợi ý thông minh theo món bạn nhập',
        prepTime: '20–25 phút',
        icon: 'fa-wand-magic-sparkles',
        tip: 'Sơ chế nguyên liệu tươi sạch ngay trước khi nấu và điều chỉnh gia vị vừa miệng cho gia đình.',
        slots: [
          { role: 'Rau củ tươi chính', keywords: ['cải bó xôi', 'đậu bắp', 'cà rốt', 'măng tây'], fallbackCategory: 'Rau củ', baseQty: 1 },
          { role: 'Nấm tươi tăng vị ngọt', keywords: ['nấm đùi gà', 'nấm rơm', 'nấm bào ngư', 'nấm hương'], fallbackCategory: 'Nấm tươi', baseQty: 1 },
          { role: 'Nông sản khô / tinh bột', keywords: ['gạo st25', 'hạt sen', 'cốm dẹp'], fallbackCategory: 'Nông sản khô', baseQty: 1 },
          { role: 'Trái cây tráng miệng', keywords: ['cam sành', 'bưởi da xanh', 'dưa hấu', 'xoài'], fallbackCategory: 'Trái cây', baseQty: 1 }
        ]
      };

      // Extract directly mentioned ingredients from the typed dish name (e.g., "Canh khổ qua nấm rơm" -> Khổ qua, Nấm rơm)
      const directSlots = [];
      const stopWords = new Set(['mon', 'canh', 'lau', 'xao', 'kho', 'chien', 'nuong', 'hap', 'luoc', 'goi', 'nom', 'salad', 'tron', 'che', 'sinh', 'to', 'nuoc', 'ep', 'tra', 'com', 'chao', 'bun', 'pho', 'mi', 'sup', 'ham', 'chay', 'man', 'ngon', 'tuoi', 'ngot', 'chua', 'cay', 'thanh', 'mat', 'mien', 'tay', 'da', 'lat', 'cho', 'nguoi', 'nau', 'lam', 'voi', 'va', 'cua', 'sot', 'bo', 'toi', 'tieu', 'gion', 'dam', 'vi', 'thap', 'cam', 'an', 'gi']);
      const words = normDish.split(/\s+/).filter(w => w.length >= 2 && !stopWords.has(w));
      const directMatchedIds = new Set();

      // Match multi-word phrases first (e.g. "bông điên điển", "dừa sáp", "gạo st25", "nấm đùi gà", "bưởi da xanh")
      const candidatePhrases = [];
      for (let len = Math.min(3, words.length); len >= 1; len--) {
        for (let i = 0; i <= words.length - len; i++) {
          candidatePhrases.push(words.slice(i, i + len).join(' '));
        }
      }

      candidatePhrases.forEach(phrase => {
        if (directSlots.length >= 3) return;
        const found = this.allProducts
          .filter(p => !directMatchedIds.has(p.id) && (
            matchVietnameseField(p.name, phrase, true) > 0 ||
            matchVietnameseField(p.category, phrase, true) > 0
          ))
          .sort((a, b) => {
            const sa = matchVietnameseField(a.name, phrase, true);
            const sb = matchVietnameseField(b.name, phrase, true);
            if (sb !== sa) return sb - sa;
            return (b.stock > 0 ? 1 : 0) - (a.stock > 0 ? 1 : 0);
          });
        if (found.length > 0) {
          const picked = found[this.recipeVariantSeed % Math.min(found.length, 3)];
          directMatchedIds.add(picked.id);
          directSlots.push({
            role: 'Khớp trực tiếp tên món',
            directProductId: picked.id,
            keywords: [phrase],
            fallbackCategory: picked.category,
            baseQty: 1
          });
        }
      });

      const mergedSlots = [...directSlots, ...matchedStyle.slots].slice(0, 4);

      return {
        id: 'custom-dish',
        isCustom: true,
        name: `Gợi ý nguyên liệu cho món "${dishName}"`,
        group: 'Món bạn nhập',
        tag: matchedStyle.tag,
        prepTime: matchedStyle.prepTime,
        icon: matchedStyle.icon,
        desc: directSlots.length > 0
          ? `Hệ thống đã nhận diện ${directSlots.length} nông sản chính trong tên món "${dishName}" và tự động ghép thêm nguyên liệu bổ trợ từ kho tươi sạch.`
          : `Hệ thống tự động phối bộ nguyên liệu nông sản phù hợp nhất với kiểu món "${dishName}" dựa trên tồn kho hiện có.`,
        tip: matchedStyle.tip,
        slots: mergedSlots
      };
    },
    currentRecipe() {
      if (this.customGeneratedRecipe) return this.customGeneratedRecipe;
      return this.recipes.find(r => r.id === this.selectedRecipeId) || this.recipes[0];
    },
    currentRecipeIngredients() {
      if (!this.currentRecipe || this.allProducts.length === 0) return [];
      const usedIds = new Set();
      const mult = this.recipeServings / 2;
      const seed = this.recipeVariantSeed;

      return this.currentRecipe.slots.map((slot, idx) => {
        let matched = null;
        if (slot.directProductId) {
          const exact = this.allProducts.find(p => p.id === slot.directProductId && !usedIds.has(p.id));
          if (exact) matched = exact;
        }
        if (!matched) {
          for (const kw of slot.keywords) {
            const candidates = this.allProducts
              .filter(p => !usedIds.has(p.id) && getProductSearchScore(p, kw, true) > 0)
              .sort((a, b) => (b.stock > 0 ? 1 : 0) - (a.stock > 0 ? 1 : 0));
            if (candidates.length > 0) {
              const pickIdx = seed > 0 ? (seed + idx) % Math.min(candidates.length, 4) : 0;
              matched = candidates[pickIdx];
              break;
            }
          }
        }
        if (!matched) {
          const fallbackPool = this.allProducts
            .filter(p => !usedIds.has(p.id) && p.category === slot.fallbackCategory)
            .sort((a, b) => (b.stock > 0 ? 1 : 0) - (a.stock > 0 ? 1 : 0));
          if (fallbackPool.length > 0) {
            const pickIdx = seed > 0 ? (seed + idx) % Math.min(fallbackPool.length, 5) : 0;
            matched = fallbackPool[pickIdx];
          } else {
            matched = this.allProducts.find(p => !usedIds.has(p.id));
          }
        }
        if (!matched) return null;
        usedIds.add(matched.id);

        const defaultQty = Math.max(1, Math.min(matched.stock > 0 ? matched.stock : 1, Math.ceil(slot.baseQty * mult)));
        const customOverride = this.customRecipeQtys[matched.id];
        const qty = customOverride !== undefined
          ? Math.max(1, Math.min(matched.stock > 0 ? matched.stock : 1, customOverride))
          : defaultQty;
        const unitPrice = this.getEffectivePrice(matched);
        const info = this.getNutritionInfo(matched);
        const included = !this.excludedRecipeProductIds.includes(matched.id) && matched.stock > 0;

        return {
          key: `${this.currentRecipe.id}-${seed}-${idx}-${matched.id}`,
          role: slot.role,
          product: matched,
          qty,
          unitPrice,
          subtotal: unitPrice * qty,
          kcal: info.kcal * qty,
          included
        };
      }).filter(Boolean);
    },
    currentRecipeSummary() {
      const chosen = this.currentRecipeIngredients.filter(i => i.included);
      return {
        selectedCount: chosen.length,
        totalPrice: chosen.reduce((s, i) => s + i.subtotal, 0),
        totalKcal: chosen.reduce((s, i) => s + i.kcal, 0)
      };
    },

    // Feature 4: Virtual Garden computed
    gardenStage() {
      const g = Number(this.gardenState.growth) || 0;
      if (g >= 100) return { level: 4, title: 'Kết trái sai quả — Thu hoạch ngay!', desc: 'Cây đã chín rộ! Bấm Thu hoạch để nhận ngay mã Voucher giảm giá thật.' };
      if (g >= 60) return { level: 3, title: 'Trổ hoa thơm ngát', desc: 'Cây đang ra hoa rực rỡ, chỉ cần tưới thêm vài lần nữa là kết trái.' };
      if (g >= 25) return { level: 2, title: 'Cây non vươn lá xanh', desc: 'Rễ đã bám chặt đất phù sa, tán lá đang lớn nhanh mỗi ngày.' };
      return { level: 1, title: 'Hạt mầm đất phù sa', desc: 'Hãy tưới Giọt nước phù sa để hạt mầm nảy chồi vươn cao.' };
    },
    canDailyCheckIn() {
      const today = new Date().toISOString().slice(0, 10);
      return this.gardenState.lastCheckInDate !== today;
    },

    // Feature 5: Seasonal Calendar & Product Comparison computed
    currentSeasonInfo() {
      return this.seasonalGuide.find(s => s.month === this.selectedSeasonMonth) || this.seasonalGuide[0];
    },
    peakSeasonProducts() {
      if (this.allProducts.length === 0) return [];
      const info = this.currentSeasonInfo;
      const picked = [];
      const seen = new Set();

      info.highlight.forEach(kw => {
        this.allProducts.forEach(p => {
          if (!seen.has(p.id) && getProductSearchScore(p, kw) > 0) {
            seen.add(p.id);
            picked.push(p);
          }
        });
      });

      if (picked.length < 4) {
        const offset = (this.selectedSeasonMonth * 5) % Math.max(1, this.allProducts.length);
        const rotated = [...this.allProducts.slice(offset), ...this.allProducts.slice(0, offset)];
        for (const p of rotated) {
          if (picked.length >= 4) break;
          if (!seen.has(p.id) && p.stock > 0) {
            seen.add(p.id);
            picked.push(p);
          }
        }
      }
      return picked.slice(0, 4);
    },
    upcomingSeasonProducts() {
      if (this.allProducts.length === 0) return [];
      const info = this.currentSeasonInfo;
      const peakIds = new Set(this.peakSeasonProducts.map(p => p.id));
      const picked = [];
      const seen = new Set();

      info.upcoming.forEach(kw => {
        this.allProducts.forEach(p => {
          if (!peakIds.has(p.id) && !seen.has(p.id) && getProductSearchScore(p, kw) > 0) {
            seen.add(p.id);
            picked.push(p);
          }
        });
      });

      if (picked.length < 3) {
        for (const p of this.allProducts) {
          if (picked.length >= 3) break;
          if (!peakIds.has(p.id) && !seen.has(p.id) && p.stock > 0) {
            seen.add(p.id);
            picked.push(p);
          }
        }
      }
      return picked.slice(0, 3);
    },
    compareProducts() {
      return this.compareIds
        .map(id => this.allProducts.find(p => p.id === id))
        .filter(Boolean);
    },
    lowestComparePrice() {
      if (this.compareProducts.length < 2) return null;
      return Math.min(...this.compareProducts.map(p => this.getEffectivePrice(p)));
    },
    highestCompareRating() {
      if (this.compareProducts.length < 2) return null;
      return Math.max(...this.compareProducts.map(p => Number(this.getAverageRating(p.id))));
    }
  },
  methods: {
    onSearchInput(event) {
      if (event && event.target) {
        this.searchKeyword = event.target.value;
      }
      this.searchDropdownOpen = this.searchKeyword.trim().length > 0;
    },
    onSearchFocus() {
      if (this.searchKeyword.trim().length > 0) {
        this.searchDropdownOpen = true;
      }
    },
    clearSearch() {
      this.searchKeyword = '';
      this.searchDropdownOpen = false;
    },
    selectSuggestionProduct(product) {
      this.searchDropdownOpen = false;
      this.openProductDetail(product);
    },
    goToSearchResults() {
      this.searchDropdownOpen = false;
      if (this.searchKeyword.trim()) {
        this.selectedCategory = 'Tất cả';
        this.priceFilter = 'all';
      }
      this.navigateTo('products', 'danh-muc-nong-san');
    },
    quickTagSearch(tag) {
      this.searchKeyword = tag;
      this.selectedCategory = 'Tất cả';
      this.priceFilter = 'all';
      this.searchDropdownOpen = false;
      this.navigateTo('products', 'danh-muc-nong-san');
    },
    setupSearchOutsideClick() {
      document.addEventListener('click', (e) => {
        const wrapper = document.getElementById('heroSearchWrapper');
        if (wrapper && !wrapper.contains(e.target)) {
          this.searchDropdownOpen = false;
        }
      });
    },
    navigateTo(tab, sectionId = null) {
      this.viewMode = 'store';
      this.activeNav = tab;

      const navCollapse = document.getElementById('navbarNav') || document.querySelector('.navbar-collapse.show');
      if (navCollapse && navCollapse.classList.contains('show') && window.bootstrap) {
        const bsCollapse = bootstrap.Collapse.getInstance(navCollapse) || new bootstrap.Collapse(navCollapse, { toggle: false });
        bsCollapse.hide();
      }

      this.$nextTick(() => {
        if (tab === 'about' || tab === 'home' || !sectionId) {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
        const target = document.getElementById(sectionId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    },
    initSystemData() {
      const isFakeSampleUser = (u) => Boolean(
        u &&
        u.role !== 'admin' &&
        u.password === 'User@123' &&
        (
          /^09(1234510[1-5]|391122(0[6-9]|1[0-2]))$/.test(String(u.phone || '')) ||
          (u.phone === '0900000000' && u.address === 'Khách hàng đánh giá trên web')
        )
      );
      const shouldCleanFakeSamples = !localStorage.getItem('cleanedAllFakeData_v3_huongsac');

      let savedUsers = safeReadStorage(localStorage, 'users_huongsac', null);
      if (!Array.isArray(savedUsers) || savedUsers.length === 0) {
        savedUsers = [deepClone(SECRET_ADMIN)];
        localStorage.setItem('users_huongsac', JSON.stringify(savedUsers));
      } else {
        let usersChanged = false;
        if (shouldCleanFakeSamples) {
          const filteredUsers = savedUsers.filter(u => !isFakeSampleUser(u));
          if (filteredUsers.length !== savedUsers.length) {
            savedUsers = filteredUsers;
            usersChanged = true;
          }
        }
        const adminIdx = savedUsers.findIndex(u => u.username === SECRET_ADMIN.username);
        if (adminIdx === -1) {
          savedUsers.unshift(deepClone(SECRET_ADMIN));
          usersChanged = true;
        }
        if (usersChanged) {
          localStorage.setItem('users_huongsac', JSON.stringify(savedUsers));
        }
      }
      this.users = savedUsers;

      const savedSessionUser = safeReadStorage(sessionStorage, 'currentUser_huongsac', null);
      if (savedSessionUser) {
        const freshUser = this.users.find(u => u.username.toLowerCase() === savedSessionUser.username.toLowerCase());
        if (!freshUser || freshUser.locked) {
          this.currentUser = null;
          this.viewMode = 'store';
          sessionStorage.removeItem('currentUser_huongsac');
          sessionStorage.removeItem('viewMode_huongsac');
        } else {
          this.currentUser = { ...freshUser };
          sessionStorage.setItem('currentUser_huongsac', JSON.stringify(this.currentUser));
        }
      }

      if (this.isAdmin) {
        this.cart = [];
      } else {
        this.cart = safeReadStorage(localStorage, 'cart_huongsac', []);
      }

      let savedSuppliers = safeReadStorage(localStorage, 'suppliers_huongsac', null);
      const deletedSupplierIds = safeReadStorage(localStorage, 'deletedSupplierIds_huongsac', []);
      if (!Array.isArray(savedSuppliers)) {
        savedSuppliers = deepClone(DEFAULT_SUPPLIERS);
        localStorage.setItem('suppliers_huongsac', JSON.stringify(savedSuppliers));
      } else {
        let supUpdated = false;
        DEFAULT_SUPPLIERS.forEach(defSup => {
          if (!savedSuppliers.some(s => s.id === defSup.id) && !deletedSupplierIds.includes(defSup.id)) {
            savedSuppliers.push(deepClone(defSup));
            supUpdated = true;
          }
        });
        if (supUpdated) localStorage.setItem('suppliers_huongsac', JSON.stringify(savedSuppliers));
      }
      this.suppliers = savedSuppliers;

      let savedLogs = safeReadStorage(localStorage, 'supplyLogs_huongsac', null);
      if (!Array.isArray(savedLogs)) {
        savedLogs = deepClone(DEFAULT_LOGS);
        localStorage.setItem('supplyLogs_huongsac', JSON.stringify(savedLogs));
      } else if (shouldCleanFakeSamples) {
        const filteredLogs = savedLogs.filter(l => l && l.id !== 'PK88205' && l.id !== 'PK88206');
        if (filteredLogs.length !== savedLogs.length) {
          savedLogs = filteredLogs;
          localStorage.setItem('supplyLogs_huongsac', JSON.stringify(savedLogs));
        }
      }
      this.supplyLogs = savedLogs;

      let savedOrders = safeReadStorage(localStorage, 'orders_huongsac', null);
      if (!Array.isArray(savedOrders)) {
        savedOrders = [];
        localStorage.setItem('orders_huongsac', JSON.stringify(savedOrders));
      } else if (shouldCleanFakeSamples) {
        const filteredOrders = savedOrders.filter(o => o && !/^DH1001(0[1-9]|1[0-2])$/.test(String(o.id || '')));
        if (filteredOrders.length !== savedOrders.length) {
          savedOrders = filteredOrders;
          localStorage.setItem('orders_huongsac', JSON.stringify(savedOrders));
        }
      }
      this.orders = savedOrders;

      let savedReviews = safeReadStorage(localStorage, 'reviews_huongsac', null);
      if (!Array.isArray(savedReviews)) {
        savedReviews = [];
        localStorage.setItem('reviews_huongsac', JSON.stringify(savedReviews));
      } else if (shouldCleanFakeSamples) {
        const filteredReviews = savedReviews.filter(r => !(Number(r.id) >= 101 && Number(r.id) <= 112));
        if (filteredReviews.length !== savedReviews.length) {
          savedReviews = filteredReviews;
          localStorage.setItem('reviews_huongsac', JSON.stringify(savedReviews));
        }
      }
      if (shouldCleanFakeSamples) {
        localStorage.setItem('cleanedAllFakeData_v3_huongsac', '1');
      }
      this.reviews = savedReviews;

      let savedMessages = safeReadStorage(localStorage, 'messages_huongsac', null);
      if (!Array.isArray(savedMessages)) {
        savedMessages = [];
        localStorage.setItem('messages_huongsac', JSON.stringify(savedMessages));
      }
      this.contactMessages = savedMessages;

      this.loadGardenState();
      if (this.currentUser && !this.isAdmin) this.prefillCheckout();
    },
    setupCrossTabSync() {
      window.addEventListener('storage', (e) => {
        if (!e.key || e.newValue === null) return;
        try {
          const parsed = JSON.parse(e.newValue);
          if (e.key === 'products_huongsac' && Array.isArray(parsed)) {
            this.allProducts = parsed;
            if (this.budgetCombo.length === 0) this.generateBudgetCombo();
            this.renderDashboardCharts();
          } else if (e.key === 'orders_huongsac' && Array.isArray(parsed)) {
            this.orders = parsed;
            this.renderDashboardCharts();
          } else if (e.key === 'supplyLogs_huongsac' && Array.isArray(parsed)) {
            this.supplyLogs = parsed;
          } else if (e.key === 'messages_huongsac' && Array.isArray(parsed)) {
            this.contactMessages = parsed;
          } else if (e.key === 'reviews_huongsac' && Array.isArray(parsed)) {
            this.reviews = parsed;
          } else if (e.key === 'suppliers_huongsac' && Array.isArray(parsed)) {
            this.suppliers = parsed;
          } else if (e.key === 'users_huongsac' && Array.isArray(parsed)) {
            this.users = parsed;
            if (this.currentUser) {
              const updated = parsed.find(u => u.username.toLowerCase() === this.currentUser.username.toLowerCase());
              if (!updated || updated.locked) {
                this.currentUser = null;
                this.viewMode = 'store';
                sessionStorage.removeItem('currentUser_huongsac');
                sessionStorage.removeItem('viewMode_huongsac');
                this.showToast('Tài khoản của bạn đã thay đổi trạng thái từ Quản trị viên!');
              } else {
                this.currentUser = { ...updated };
                sessionStorage.setItem('currentUser_huongsac', JSON.stringify(this.currentUser));
              }
            }
          } else if (e.key === 'cart_huongsac' && Array.isArray(parsed) && !this.isAdmin) {
            this.cart = parsed;
          } else if (e.key === 'flashSaleState_huongsac' && parsed && Array.isArray(parsed.ids)) {
            const now = Math.floor(Date.now() / 1000);
            this.flashSaleIds = parsed.ids;
            this.flashSaleRound = parsed.round || 1;
            this.flashSaleRemaining = Math.max(1, (parsed.endTime || now) - now);
          } else if (e.key === this.getGardenStorageKey() && parsed) {
            this.gardenState = parsed;
          }
        } catch (err) {
          console.warn('Lỗi đồng bộ giữa các tab:', err);
        }
      });
    },
    loadProducts() {
      const savedProducts = safeReadStorage(localStorage, 'products_huongsac', null);
      if (Array.isArray(savedProducts) && savedProducts.length > 0) {
        this.allProducts = savedProducts;
        this.generateBudgetCombo();
      }
      this.fetchFromJsonFile(true);
    },
    normalizeProductItem(item) {
      const price = Number(item.price) || 0;
      const origin = item.origin || 'Vĩnh Long';
      return {
        ...item,
        id: Number(item.id),
        price: price,
        category: item.category === 'Rau c cú' ? 'Rau củ' : (item.category || 'Trái cây'),
        stock: item.stock !== undefined ? Number(item.stock) : 40,
        costPrice: item.costPrice ? Number(item.costPrice) : Math.round(price * 0.7),
        supplier: item.supplier || this.guessSupplier(origin),
        origin: origin,
        badge: item.badge || 'VietGAP'
      };
    },
    async fetchFromJsonFile(mergeWithExisting = false) {
      const cacheBuster = `?v=${Date.now()}`;
      const paths = [
        'json/products.json',
        './json/products.json',
        'data/products.json',
        './data/products.json',
        'dataj/products.json',
        'products.json'
      ];
      for (const path of paths) {
        try {
          const res = await fetch(path + cacheBuster, { cache: 'no-store' });
          if (!res.ok) continue;
          const rawText = await res.text();
          const cleanText = rawText.replace(/^\uFEFF/, '').replace(/\u00A0/g, ' ').trim();
          let data;
          try {
            data = JSON.parse(cleanText);
          } catch (parseErr) {
            const fixedText = cleanText.replace(/,\s*([}\]])/g, '$1');
            data = JSON.parse(fixedText);
          }

          if (Array.isArray(data) && data.length > 0) {
            const seenIds = new Set();
            const normalizedJson = [];
            data.forEach(rawItem => {
              const item = this.normalizeProductItem(rawItem);
              if (!isNaN(item.id) && !seenIds.has(item.id)) {
                seenIds.add(item.id);
                normalizedJson.push(item);
              }
            });

            if (mergeWithExisting) {
              const savedProducts = safeReadStorage(localStorage, 'products_huongsac', []);
              const deletedIds = safeReadStorage(localStorage, 'deletedProductIds_huongsac', []);

              if (Array.isArray(savedProducts) && savedProducts.length > 0) {
                const savedMap = new Map(savedProducts.map(p => [Number(p.id), p]));
                const merged = [];

                savedProducts.forEach(p => {
                  if (p.createdByAdmin && !seenIds.has(Number(p.id))) {
                    merged.push(p);
                  }
                });

                normalizedJson.forEach(jsonItem => {
                  if (deletedIds.includes(jsonItem.id)) return;
                  const existing = savedMap.get(jsonItem.id);
                  if (existing) {
                    if (existing.editedByAdmin) {
                      merged.push(existing);
                    } else {
                      merged.push({
                        ...jsonItem,
                        stock: existing.stock !== undefined ? Number(existing.stock) : jsonItem.stock,
                        costPrice: existing.costPrice || jsonItem.costPrice,
                        supplier: existing.supplier || jsonItem.supplier
                      });
                    }
                  } else {
                    merged.push(jsonItem);
                  }
                });

                this.allProducts = merged;
              } else {
                this.allProducts = normalizedJson;
              }
            } else {
              this.allProducts = normalizedJson;
            }

            this.saveProductsToStorage();
            this.generateBudgetCombo();
            this.renderDashboardCharts();
            if (!this.isAdmin) this.syncCartPricesWithSale();
            return;
          }
        } catch (err) {
          console.warn('Thử đường dẫn tiếp theo:', path, err.message);
        }
      }
    },
    guessSupplier(origin) {
      const o = (origin || '').toLowerCase();
      if (o.includes('trà vinh') || o.includes('cầu kè') || o.includes('cầu ngang')) return 'HTX Nông Sản Xanh Trà Vinh';
      if (o.includes('vĩnh long') || o.includes('bình minh') || o.includes('tam bình')) return 'Nhà Vườn Sinh Thái Vĩnh Long';
      if (o.includes('đà lạt') || o.includes('lâm đồng')) return 'Nông Trại Cầu Đất Đà Lạt';
      if (o.includes('đồng tháp') || o.includes('lai vung') || o.includes('cao lãnh')) return 'HTX Nông Sản Sen Hồng Đồng Tháp';
      if (o.includes('tiền giang') || o.includes('sóc trăng') || o.includes('cần thơ') || o.includes('hòa lộc')) return 'Vựa Đặc Sản Tiền Giang & Sóc Trăng';
      return 'HTX Trái Cây Đặc Sản Cái Mơn';
    },
    saveProductsToStorage() {
      localStorage.setItem('products_huongsac', JSON.stringify(this.allProducts));
    },
    startFlashSaleTimer() {
      const savedState = safeReadStorage(localStorage, 'flashSaleState_huongsac', null);
      const now = Math.floor(Date.now() / 1000);

      if (savedState && savedState.endTime > now && savedState.ids && savedState.ids.length === 4) {
        this.flashSaleIds = savedState.ids;
        this.flashSaleRound = savedState.round || 1;
        this.flashSaleRemaining = savedState.endTime - now;
      } else {
        this.saveFlashSaleState();
      }

      if (this.timerInterval) clearInterval(this.timerInterval);
      this.timerInterval = setInterval(() => {
        if (this.flashSaleRemaining > 1) {
          this.flashSaleRemaining--;
        } else {
          this.autoRotateFlashSale();
        }
      }, 1000);
    },
    autoRotateFlashSale() {
      const latestState = safeReadStorage(localStorage, 'flashSaleState_huongsac', null);
      const now = Math.floor(Date.now() / 1000);
      if (latestState && latestState.endTime > now + 5 && Array.isArray(latestState.ids)) {
        this.flashSaleIds = latestState.ids;
        this.flashSaleRound = latestState.round || this.flashSaleRound;
        this.flashSaleRemaining = latestState.endTime - now;
        if (!this.isAdmin) this.syncCartPricesWithSale();
        return;
      }

      const available = this.allProducts.filter(p => p.stock > 0 && !this.flashSaleIds.includes(p.id));
      const pool = available.length >= 4 ? available : this.allProducts.filter(p => p.stock > 0);
      if (pool.length >= 4) {
        const shuffled = [...pool].sort(() => 0.5 - Math.random());
        this.flashSaleIds = shuffled.slice(0, 4).map(p => p.id);
      }
      this.flashSaleRemaining = this.flashSaleDuration;
      this.flashSaleRound++;
      this.saveFlashSaleState();
      if (!this.isAdmin) this.syncCartPricesWithSale();
      this.showToast(`Đã hết phiên Sale cũ! Hệ thống tự động mở Phiên Sale #${this.flashSaleRound} với 4 nông sản mới!`);
    },
    saveFlashSaleState() {
      const endTime = Math.floor(Date.now() / 1000) + this.flashSaleRemaining;
      localStorage.setItem('flashSaleState_huongsac', JSON.stringify({
        ids: this.flashSaleIds,
        round: this.flashSaleRound,
        endTime: endTime
      }));
    },
    syncCartPricesWithSale() {
      if (this.isAdmin) return;
      this.cart.forEach(cartItem => {
        const prod = this.allProducts.find(p => p.id === cartItem.id);
        if (prod) {
          cartItem.price = this.getEffectivePrice(prod);
          cartItem.isSale = this.isProductOnSale(prod.id);
        }
      });
      this.saveCart();
    },
    isProductOnSale(productId) {
      return this.flashSaleIds.includes(productId);
    },
    getEffectivePrice(product) {
      if (!product) return 0;
      if (this.isProductOnSale(product.id)) {
        return Math.round((product.price * (100 - this.flashSaleDiscount)) / 1000) * 10;
      }
      return product.price;
    },
    selectBudgetTier(limit) {
      this.selectedBudget = limit;
      this.generateBudgetCombo();
    },
    shuffleBudgetCombo() {
      this.generateBudgetCombo();
      this.showToast('Đã phối lại thực đơn đi chợ mới theo ngân sách!');
    },
    generateBudgetCombo() {
      const inStock = this.allProducts.filter(p => p.stock > 0);
      if (inStock.length === 0) return;

      const veggies = inStock.filter(p => p.category === 'Rau củ').sort(() => 0.5 - Math.random());
      const mushrooms = inStock.filter(p => p.category === 'Nấm tươi').sort(() => 0.5 - Math.random());
      const fruits = inStock.filter(p => p.category === 'Trái cây').sort(() => 0.5 - Math.random());
      const dry = inStock.filter(p => p.category === 'Nông sản khô').sort(() => 0.5 - Math.random());

      let picked = [];
      let runningTotal = 0;

      const tryPick = (list) => {
        for (let item of list) {
          const price = this.getEffectivePrice(item);
          if (!picked.some(p => p.id === item.id) && (runningTotal + price <= this.selectedBudget)) {
            picked.push(item);
            runningTotal += price;
            return true;
          }
        }
        return false;
      };

      tryPick(veggies);
      tryPick(mushrooms);
      tryPick(fruits);
      if (this.selectedBudget >= 150000) tryPick(veggies);
      if (this.selectedBudget >= 250000) tryPick(dry);

      const remainingPool = [...inStock].sort(() => 0.5 - Math.random());
      for (let item of remainingPool) {
        if (picked.length >= 6) break;
        const price = this.getEffectivePrice(item);
        if (!picked.some(p => p.id === item.id) && (runningTotal + price <= this.selectedBudget)) {
          picked.push(item);
          runningTotal += price;
        }
      }

      this.budgetCombo = picked;
    },
    addBudgetComboToCart() {
      if (this.isAdmin) {
        this.showToast('Tài khoản Admin chỉ dùng để quản lý hệ thống, không thể mua hàng!');
        return;
      }
      if (this.budgetCombo.length === 0) return;
      this.budgetCombo.forEach(item => {
        this.addToCart(item, 1, true);
      });
      this.showToast(`Đã thêm trọn bộ ${this.budgetCombo.length} món từ Trợ lý Đi chợ vào giỏ hàng!`);
    },

    // ===== FEATURE 2: VOICE SHOPPING ASSISTANT =====
    openVoiceModal() {
      const el = document.getElementById('voiceAssistantModal');
      if (el && window.bootstrap) {
        bootstrap.Modal.getOrCreateInstance(el).show();
      }
    },
    toggleVoiceAssistant(openModal = false) {
      if (openModal) this.openVoiceModal();
      if (this.voiceListening) {
        this.stopVoiceListening();
      } else {
        this.startVoiceListening();
      }
    },
    startVoiceListening() {
      const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SpeechRec) {
        this.voiceSupported = false;
        this.voiceFeedback = 'Trình duyệt hiện tại chưa hỗ trợ Web Speech API. Bạn hãy dùng Chrome/Edge hoặc bấm thử các lệnh mẫu bên dưới!';
        this.openVoiceModal();
        return;
      }

      this.stopVoiceListening(true);
      try {
        speechRecognitionInstance = new SpeechRec();
        speechRecognitionInstance.lang = 'vi-VN';
        speechRecognitionInstance.interimResults = true;
        speechRecognitionInstance.maxAlternatives = 1;

        this.voiceListening = true;
        this.voiceCommandHandled = false;
        this.voiceTranscript = '';
        this.voiceFeedback = 'Đang lắng nghe... Hãy nói tên nông sản (ví dụ: "Nấm") hoặc lệnh mua hàng!';

        speechRecognitionInstance.onresult = (event) => {
          let interim = '';
          let finalText = '';
          for (let i = event.resultIndex; i < event.results.length; i++) {
            const text = event.results[i][0].transcript;
            if (event.results[i].isFinal) finalText += text;
            else interim += text;
          }
          const cleanDisplay = stripPunctuation(finalText || interim);
          if (cleanDisplay) this.voiceTranscript = cleanDisplay;

          if (finalText.trim() && !this.voiceCommandHandled) {
            this.voiceCommandHandled = true;
            this.processVoiceCommand(finalText.trim());
          }
        };

        speechRecognitionInstance.onerror = (event) => {
          this.voiceListening = false;
          if (this.voiceCommandHandled) return;
          if (event.error === 'not-allowed') {
            this.voiceFeedback = 'Bạn chưa cấp quyền Micro cho trình duyệt. Hãy bật quyền Micro hoặc bấm lệnh mẫu bên dưới.';
          } else if (event.error !== 'aborted') {
            this.voiceFeedback = 'Không nghe rõ giọng nói, bạn vui lòng thử bấm micro nói lại nhé!';
          }
        };

        speechRecognitionInstance.onend = () => {
          this.voiceListening = false;
          if (!this.voiceCommandHandled && this.voiceTranscript.trim()) {
            this.voiceCommandHandled = true;
            this.processVoiceCommand(this.voiceTranscript.trim());
          }
        };

        speechRecognitionInstance.start();
      } catch (err) {
        this.voiceListening = false;
        this.voiceFeedback = 'Không thể khởi động Micro lúc này. Bạn có thể bấm thử lệnh mẫu bên dưới!';
      }
    },
    stopVoiceListening(skipProcess = false) {
      if (skipProcess) {
        this.voiceCommandHandled = true;
      }
      if (speechRecognitionInstance) {
        try {
          speechRecognitionInstance.stop();
        } catch (e) {}
        speechRecognitionInstance = null;
      }
      this.voiceListening = false;
    },
    speakVoiceReply(text) {
      if (!this.voiceSpeakEnabled || !('speechSynthesis' in window)) return;
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = 'vi-VN';
        utter.rate = 1.02;
        window.speechSynthesis.speak(utter);
      } catch (e) {}
    },
    runSampleVoiceCommand(cmd) {
      this.voiceTranscript = cmd;
      this.voiceCommandHandled = true;
      this.processVoiceCommand(cmd);
    },
    parseVietnameseQty(normText) {
      const digitMatch = normText.match(/\b(\d+)\b/);
      if (digitMatch) return Math.max(1, Math.min(20, parseInt(digitMatch[1], 10)));
      const wordMap = {
        'mot': 1, 'hai': 2, 'ba': 3, 'bon': 4, 'nam': 5,
        'sau': 6, 'bay': 7, 'tam': 8, 'chin': 9, 'muoi': 10
      };
      const tokens = normText.split(/\s+/);
      for (const t of tokens) {
        if (wordMap[t]) return wordMap[t];
      }
      return 1;
    },
    hasExplicitVietnameseQty(normText) {
      if (/\b\d+\b/.test(normText)) return true;
      return /\b(mot|hai|ba|bon|nam|sau|bay|tam|chin|muoi)\s+(ky|ki|kg|hop|bo|trai|qua|tui|goi|cai)\b/.test(normText);
    },
    processVoiceCommand(rawText) {
      const text = stripPunctuation(rawText);
      if (!text) return;
      const norm = normalizeSearchText(text);
      const voiceModal = bootstrap.Modal.getInstance(document.getElementById('voiceAssistantModal'));

      // 1. Open Cart / Checkout
      if (norm === 'gio hang' || norm === 'xem gio hang' || norm === 'mo gio hang' || norm === 'thanh toan' || norm === 'xem gio') {
        if (this.isAdmin) {
          this.voiceFeedback = 'Tài khoản Admin không sử dụng giỏ hàng khách.';
          return;
        }
        if (voiceModal) voiceModal.hide();
        bootstrap.Modal.getOrCreateInstance(document.getElementById('cartModal')).show();
        this.voiceFeedback = 'Đã mở giỏ hàng của bạn.';
        this.speakVoiceReply('Đã mở giỏ hàng của bạn');
        return;
      }

      const scrollAfterVoiceClose = (tab, sectionId) => {
        if (voiceModal) voiceModal.hide();
        setTimeout(() => {
          this.navigateTo(tab, sectionId);
        }, voiceModal ? 260 : 0);
      };

      // 2. Open Virtual Garden
      if (/\b(vuon phu sa|mo vuon|vuon cay|tuoi cay|voucher|ma giam)\b/.test(norm)) {
        if (voiceModal) voiceModal.hide();
        this.openGardenModal();
        this.voiceFeedback = 'Đã mở Vườn Phù Sa tích điểm đổi Voucher!';
        this.speakVoiceReply('Đã mở Vườn Phù Sa cho bạn');
        return;
      }

      // 3. Seasonal calendar
      if (/\b(mua vu|lich mua)\b/.test(norm)) {
        scrollAfterVoiceClose('home', 'lich-mua-vu');
        this.voiceFeedback = 'Đang hiển thị Lịch Mùa Vụ Miền Tây 12 tháng.';
        this.speakVoiceReply('Đang mở lịch mùa vụ miền Tây');
        return;
      }

      // 4. Recipe-to-Cart
      if (/\b(hom nay an gi|an gi|mon an|nau an|thuc don)\b/.test(norm)) {
        scrollAfterVoiceClose('home', 'hom-nay-an-gi');
        this.voiceFeedback = 'Đã chuyển đến gợi ý món ngon Hôm nay ăn gì.';
        this.speakVoiceReply('Mời bạn chọn món ngon hôm nay');
        return;
      }

      // 5. Flash sale
      if (/\b(flash sale|san sale|giam gia)\b/.test(norm)) {
        scrollAfterVoiceClose('sale', 'flash-sale');
        this.voiceFeedback = 'Đã chuyển đến khu vực Flash Sale giờ vàng.';
        this.speakVoiceReply('Đang mở khu vực săn sale giờ vàng');
        return;
      }

      // 6. Compare products
      if (/\bso sanh\b/.test(norm)) {
        if (voiceModal) voiceModal.hide();
        this.openCompareModal();
        return;
      }

      // 7. Budget planner ("đi chợ 150 ngàn" / "300k")
      if (/\bdi cho\b/.test(norm)) {
        let budget = 150000;
        if (norm.includes('100')) budget = 100000;
        else if (norm.includes('300')) budget = 300000;
        this.selectBudgetTier(budget);
        scrollAfterVoiceClose('budget', 'di-cho-ngan-sach');
        const msg = `Đã lên thực đơn đi chợ hộ theo ngân sách ${this.formatPrice(budget)}.`;
        this.voiceFeedback = msg;
        this.speakVoiceReply(msg);
        return;
      }

      // 8. Add to cart command (only when explicit "thêm/đặt/lấy/vào giỏ" or "mua" with quantity)
      const isAddIntent = /^(?:them|cho vao gio|dat mua|dat hang|lay)\b/.test(norm) ||
        /\bvao gio\b/.test(norm) ||
        (/\b(them|mua|dat|lay)\b/.test(norm) && this.hasExplicitVietnameseQty(norm));

      if (isAddIntent) {
        const qty = this.parseVietnameseQty(norm);
        const cleanedQuery = norm
          .replace(/\b(them|mua|dat|cho|vao|gio|hang|lay|giup|toi|minh|muon|mot|hai|ba|bon|nam|sau|bay|tam|chin|muoi|ky|ki|kg|hop|bo|trai|qua|tui|goi|cai|\d+)\b/g, ' ')
          .replace(/\s+/g, ' ')
          .trim();

        if (cleanedQuery) {
          let matches = this.allProducts
            .map(p => ({ item: p, score: getProductSearchScore(p, cleanedQuery) }))
            .filter(entry => entry.score > 0)
            .sort((a, b) => b.score - a.score);

          if (matches.length === 0) {
            matches = this.allProducts
              .map(p => ({ item: p, score: getProductSearchScore(p, cleanedQuery, true) }))
              .filter(entry => entry.score > 0)
              .sort((a, b) => b.score - a.score);
          }

          // Broad group without explicit quantity -> show full product list instead of guessing 1
          if (matches.length > 1 && !this.hasExplicitVietnameseQty(norm) && !norm.includes('vao gio')) {
            this.searchKeyword = extractVoiceSearchKeyword(text);
            this.selectedCategory = 'Tất cả';
            this.priceFilter = 'all';
            this.searchDropdownOpen = false;
            scrollAfterVoiceClose('products', 'danh-muc-nong-san');
            const msg = `Có ${matches.length} sản phẩm "${this.searchKeyword}" để bạn chọn!`;
            this.voiceFeedback = msg;
            this.showToast(msg);
            this.speakVoiceReply(msg);
            return;
          }

          if (matches.length > 0) {
            const bestProd = matches[0].item;
            if (this.isAdmin) {
              this.voiceFeedback = `Tìm thấy "${bestProd.name}". Tài khoản Admin chỉ quản lý kho, không thêm vào giỏ.`;
              return;
            }
            this.addToCart(bestProd, qty);
            const msg = `Đã thêm ${qty} ${bestProd.unit} ${bestProd.name} vào giỏ hàng!`;
            this.voiceFeedback = msg;
            this.speakVoiceReply(msg);
            return;
          }
        }
      }

      // 9. Smart Search products & groups (e.g. "Nấm" -> displays ALL types of Nấm!)
      let keyword = extractVoiceSearchKeyword(text);
      let count = this.allProducts.filter(item => getProductSearchScore(item, keyword) > 0).length;

      // Fallback 1: accent-insensitive match (in case speech-to-text slightly misses a Vietnamese tone mark)
      if (count === 0 && keyword) {
        const plainKw = normalizeSearchText(keyword);
        const plainCount = this.allProducts.filter(item => getProductSearchScore(item, plainKw, true) > 0).length;
        if (plainCount > 0) {
          keyword = plainKw;
          count = plainCount;
        }
      }

      // Fallback 2: if user spoke extra words around a known product/group noun, extract the matching core keyword
      if (count === 0 && keyword.includes(' ')) {
        const words = keyword.split(/\s+/).filter(w => w.length >= 2);
        let bestWord = '';
        let bestCount = 0;
        for (const w of words) {
          const c = this.allProducts.filter(item => getProductSearchScore(item, w) > 0).length;
          if (c > bestCount) {
            bestCount = c;
            bestWord = w;
          }
        }
        if (bestCount === 0) {
          for (const w of words) {
            const pw = normalizeSearchText(w);
            const c = this.allProducts.filter(item => getProductSearchScore(item, pw, true) > 0).length;
            if (c > bestCount) {
              bestCount = c;
              bestWord = pw;
            }
          }
        }
        if (bestCount > 0) {
          keyword = bestWord;
          count = bestCount;
        }
      }

      this.searchKeyword = keyword;
      this.selectedCategory = 'Tất cả';
      this.priceFilter = 'all';
      this.searchDropdownOpen = false;
      scrollAfterVoiceClose('products', 'danh-muc-nong-san');

      const msg = count > 0
        ? `Tìm thấy ${count} nông sản khớp với "${this.searchKeyword}".`
        : `Không tìm thấy nông sản khớp với "${this.searchKeyword}".`;
      this.voiceFeedback = msg;
      this.showToast(msg);
      this.speakVoiceReply(msg);
    },

    // ===== FEATURE 3: RECIPE-TO-CART =====
    selectRecipe(recipeId) {
      this.selectedRecipeId = recipeId;
      this.customDishQuery = '';
      this.recipeVariantSeed = 0;
      this.excludedRecipeProductIds = [];
      this.customRecipeQtys = {};
    },
    selectRecipeGroup(group) {
      this.selectedRecipeGroup = group;
      if (!this.customDishQuery && this.filteredRecipes.length > 0) {
        if (!this.filteredRecipes.some(r => r.id === this.selectedRecipeId)) {
          this.selectedRecipeId = this.filteredRecipes[0].id;
          this.excludedRecipeProductIds = [];
          this.customRecipeQtys = {};
        }
      }
    },
    onRecipeSearchInput() {
      const q = this.recipeSearchInput.trim();
      this.excludedRecipeProductIds = [];
      this.customRecipeQtys = {};
      if (!q) {
        this.customDishQuery = '';
        this.recipeVariantSeed = 0;
        return;
      }
      const normQ = normalizeSearchText(q);
      // Check if an exact/strong preset recipe matches; otherwise generate dynamic ingredients for the typed dish!
      const exactMatch = this.recipes.find(r => {
        const nameNorm = normalizeSearchText(r.name);
        const aliasHit = (r.aliases || []).some(a => normQ === a || normQ.includes(a));
        return nameNorm.includes(normQ) || aliasHit;
      });
      if (exactMatch && normQ.length >= 3 && (normalizeSearchText(exactMatch.name) === normQ || (exactMatch.aliases || []).includes(normQ))) {
        this.selectedRecipeId = exactMatch.id;
        this.customDishQuery = '';
        this.recipeVariantSeed = 0;
      } else {
        this.customDishQuery = q;
        this.recipeVariantSeed = 0;
      }
    },
    applyCustomDishSuggestion(dishText = null) {
      if (dishText !== null) {
        this.recipeSearchInput = dishText;
      }
      const q = this.recipeSearchInput.trim();
      if (!q) {
        this.customDishQuery = '';
        return;
      }
      this.selectedRecipeGroup = 'Tất cả';
      this.customDishQuery = q;
      this.recipeVariantSeed = 0;
      this.excludedRecipeProductIds = [];
      this.customRecipeQtys = {};
      this.showToast(`Đã gợi ý nguyên liệu tươi cho món "${q}"!`);
    },
    clearRecipeSearch() {
      this.recipeSearchInput = '';
      this.customDishQuery = '';
      this.recipeVariantSeed = 0;
      this.excludedRecipeProductIds = [];
      this.customRecipeQtys = {};
    },
    rerollRecipeIngredients() {
      this.recipeVariantSeed += 1;
      this.excludedRecipeProductIds = [];
      this.customRecipeQtys = {};
      this.showToast('Đã đổi gợi ý nông sản thay thế cho món ăn!');
    },
    pickRandomRecipe() {
      this.recipeSearchInput = '';
      this.customDishQuery = '';
      this.selectedRecipeGroup = 'Tất cả';
      const others = this.recipes.filter(r => r.id !== this.selectedRecipeId);
      const chosen = others[Math.floor(Math.random() * others.length)] || this.recipes[0];
      this.selectRecipe(chosen.id);
      this.showToast(`Gợi ý hôm nay: ${chosen.name}!`);
    },
    changeRecipeIngredientQty(productId, delta, maxStock) {
      const currentItem = this.currentRecipeIngredients.find(i => i.product.id === productId);
      const base = currentItem ? currentItem.qty : 1;
      const next = Math.max(1, Math.min(maxStock || 1, base + delta));
      this.customRecipeQtys = { ...this.customRecipeQtys, [productId]: next };
    },
    toggleRecipeIngredient(productId) {
      if (this.excludedRecipeProductIds.includes(productId)) {
        this.excludedRecipeProductIds = this.excludedRecipeProductIds.filter(id => id !== productId);
      } else {
        this.excludedRecipeProductIds.push(productId);
      }
    },
    addRecipeToCart() {
      if (this.isAdmin) {
        this.showToast('Tài khoản Admin chỉ dùng để quản lý hệ thống, không thể mua hàng!');
        return;
      }
      const chosen = this.currentRecipeIngredients.filter(i => i.included);
      if (chosen.length === 0) {
        this.showToast('Vui lòng chọn ít nhất 1 nguyên liệu còn hàng!');
        return;
      }
      chosen.forEach(item => {
        this.addToCart(item.product, item.qty, true);
      });
      this.showToast(`Đã thêm trọn bộ ${chosen.length} nguyên liệu (${this.formatPrice(this.currentRecipeSummary.totalPrice)}) vào giỏ!`);
    },

    // ===== FEATURE 4: VIRTUAL GARDEN & VOUCHERS =====
    getGardenStorageKey() {
      return 'garden_huongsac_' + (this.currentUser ? this.currentUser.username : 'guest');
    },
    loadGardenState() {
      const fallback = {
        plantType: 'dua-sap',
        waterDrops: 40,
        growth: 20,
        lastCheckInDate: '',
        harvestCount: 0,
        vouchers: []
      };
      const saved = safeReadStorage(localStorage, this.getGardenStorageKey(), null);
      if (saved && typeof saved === 'object') {
        this.gardenState = { ...fallback, ...saved, vouchers: Array.isArray(saved.vouchers) ? saved.vouchers : [] };
      } else {
        this.gardenState = fallback;
        this.saveGardenState();
      }
    },
    saveGardenState() {
      localStorage.setItem(this.getGardenStorageKey(), JSON.stringify(this.gardenState));
    },
    openGardenModal() {
      const el = document.getElementById('virtualGardenModal');
      if (el && window.bootstrap) {
        bootstrap.Modal.getOrCreateInstance(el).show();
      }
    },
    selectGardenPlant(type) {
      this.gardenState.plantType = type;
      this.saveGardenState();
    },
    addGardenDrops(amount, silent = false) {
      this.gardenState.waterDrops = (Number(this.gardenState.waterDrops) || 0) + amount;
      this.saveGardenState();
      if (!silent) {
        this.showToast(`Bạn vừa nhận +${amount} Giọt nước phù sa vào Vườn cây ảo!`);
      }
    },
    claimDailyWater() {
      if (!this.canDailyCheckIn) {
        this.showToast('Hôm nay bạn đã điểm danh nhận nước rồi, quay lại ngày mai nhé!');
        return;
      }
      this.gardenState.lastCheckInDate = new Date().toISOString().slice(0, 10);
      this.gardenState.waterDrops += 20;
      this.saveGardenState();
      this.showToast('Điểm danh thành công! Nhận +20 Giọt nước phù sa.');
    },
    waterVirtualPlant() {
      if (this.gardenState.growth >= 100) {
        this.showToast('Cây đã kết trái 100%! Hãy bấm nút Thu hoạch để nhận Voucher nhé.');
        return;
      }
      if (this.gardenState.waterDrops < 10) {
        this.showToast('Cần tối thiểu 10 Giọt nước để tưới cây. Hãy điểm danh, đánh giá hoặc đặt đơn hàng để nhận thêm!');
        return;
      }
      this.gardenState.waterDrops -= 10;
      this.gardenState.growth = Math.min(100, (Number(this.gardenState.growth) || 0) + 20);
      this.isWateringAnim = true;
      this.saveGardenState();
      setTimeout(() => {
        this.isWateringAnim = false;
      }, 720);
      if (this.gardenState.growth >= 100) {
        this.showToast('Chúc mừng! Cây đã kết trái sai quả — Bấm Thu hoạch để nhận Voucher ngay!');
      }
    },
    harvestVirtualPlant() {
      if (this.gardenState.growth < 100) return;
      const tpl = VOUCHER_REWARDS[this.gardenState.harvestCount % VOUCHER_REWARDS.length];
      const code = 'PHUSA' + Math.floor(1000 + Math.random() * 9000);
      const newVoucher = {
        code,
        type: tpl.type,
        value: tpl.value,
        maxDiscount: tpl.maxDiscount || tpl.value,
        minOrder: tpl.minOrder,
        label: tpl.label,
        createdAt: new Date().toLocaleDateString('vi-VN'),
        used: false
      };
      this.gardenState.vouchers.unshift(newVoucher);
      this.gardenState.growth = 0;
      this.gardenState.harvestCount = (Number(this.gardenState.harvestCount) || 0) + 1;
      this.saveGardenState();
      this.showToast(`Thu hoạch thành công! Nhận mã giảm giá ${code} (${tpl.label})`);
    },
    useVoucherFromGarden(code) {
      this.appliedVoucherCode = code;
      this.voucherInput = code;
      const gModal = bootstrap.Modal.getInstance(document.getElementById('virtualGardenModal'));
      if (gModal) gModal.hide();
      if (!this.isAdmin) {
        bootstrap.Modal.getOrCreateInstance(document.getElementById('cartModal')).show();
      }
      this.showToast(`Đã chọn mã giảm giá ${code}!`);
    },
    applyVoucherCode(rawCode = null) {
      const code = String(rawCode !== null ? rawCode : this.voucherInput).trim().toUpperCase();
      if (!code) {
        this.appliedVoucherCode = '';
        return;
      }
      const found = this.availableVouchers.find(v => v.code.toUpperCase() === code);
      if (!found) {
        this.showToast('Mã Voucher không tồn tại hoặc đã được sử dụng!');
        return;
      }
      if (this.totalCartPrice < found.minOrder) {
        this.showToast(`Mã ${found.code} áp dụng cho đơn từ ${this.formatPrice(found.minOrder)}!`);
        return;
      }
      this.appliedVoucherCode = found.code;
      this.voucherInput = found.code;
      this.showToast(`Đã áp dụng mã ${found.code} — Giảm ${this.formatPrice(this.voucherDiscount)}!`);
    },
    removeAppliedVoucher() {
      this.appliedVoucherCode = '';
      this.voucherInput = '';
    },

    // ===== FEATURE 5: SMART PRODUCT COMPARISON =====
    isInCompare(productId) {
      return this.compareIds.includes(productId);
    },
    toggleCompare(product) {
      if (!product) return;
      if (this.isInCompare(product.id)) {
        this.compareIds = this.compareIds.filter(id => id !== product.id);
        return;
      }
      if (this.compareIds.length >= 3) {
        this.showToast('Chỉ có thể so sánh tối đa 3 nông sản cùng lúc!');
        return;
      }
      this.compareIds.push(product.id);
      this.showToast(`Đã thêm "${product.name}" vào khay so sánh (${this.compareIds.length}/3).`);
    },
    clearCompare() {
      this.compareIds = [];
    },
    openCompareModal() {
      if (this.compareProducts.length < 2) {
        this.showToast('Hãy chọn ít nhất 2 nông sản (bấm nút Cân so sánh trên thẻ sản phẩm) để so sánh!');
        return;
      }
      const el = document.getElementById('compareModal');
      if (el && window.bootstrap) {
        bootstrap.Modal.getOrCreateInstance(el).show();
      }
    },

    getCulinaryTips(product) {
      if (!product) return { prep: '', secret: '', dishes: [] };
      if (product.category === 'Rau củ') {
        return {
          prep: `Ngâm ${product.name} trong nước muối loãng 5-7 phút rồi rửa dưới vòi nước chảy nhẹ. Không nên cắt nhỏ trước khi rửa để tránh thất thoát Vitamin C và khoáng chất.`,
          secret: 'Khi luộc hoặc xào, thêm 1 chút muối và mở vung để rau giữ màu xanh ngọc bắt mắt và độ giòn tự nhiên.',
          dishes: [
            `${product.name} xào tỏi Lý Sơn / sốt dầu hào thanh đạm`,
            `Salad ${product.name} trộn dầu mè hoặc nấu canh tôm tươi miền Tây`,
            `Ép nước Detox thanh lọc cơ thể hoặc nhúng lẩu nấm`
          ]
        };
      }
      if (product.category === 'Nấm tươi') {
        return {
          prep: `Dùng dao cắt nhẹ phần gốc, chỉ rửa nhanh ${product.name} qua nước muối loãng trong 30 giây và để ráo. Tuyệt đối không ngâm nấm lâu trong nước vì nấm sẽ hút nước và mất độ ngọt dai.`,
          secret: 'Xé nấm theo chiều dọc bằng tay thay vì cắt dao sẽ giúp sợi nấm thấm gia vị đậm đà hơn.',
          dishes: [
            `Lẩu nấm tươi thập cẩm thanh ngọt chuẩn vị chay/mặn`,
            `${product.name} xào bơ tỏi hoặc kho tiêu xanh đậm đà`,
            `Nấm tẩm bột chiên giòn hoặc nướng giấy bạc sốt tiêu đen`
          ]
        };
      }
      if (product.category === 'Trái cây') {
        return {
          prep: `Rửa sạch vỏ ngoài của ${product.name}, ướp mát trong ngăn mát tủ lạnh khoảng 1-2 giờ trước khi thưởng thức để vị ngọt thanh và độ giòn đạt mức ngon nhất.`,
          secret: 'Không bọc kín bằng túi nilon khi trái còn ướt để giữ độ tươi lâu gấp đôi.',
          dishes: [
            `Thưởng thức tươi trực tiếp tráng miệng sau bữa ăn gia đình`,
            `Làm sinh tố đá xay, dầm sữa chua hoặc trà trái cây nhiệt đới`,
            `Đóng giỏ quà biếu sức khỏe sang trọng chuẩn đặc sản miền Tây`
          ]
        };
      }
      return {
        prep: `Bảo quản ${product.name} trong hũ kín nơi khô thoáng. Với các loại hạt/gạo, vo nhẹ tay để giữ trọn lớp cám giàu Vitamin nhóm B.`,
        secret: 'Rang sơ hoặc ngâm nước ấm 15 phút trước khi nấu giúp hạt mềm dẻo và dậy mùi thơm.',
        dishes: [
          `Nấu cơm thực dưỡng, nấu chè dưỡng nhan hoặc súp bổ dưỡng`,
          `Làm sữa hạt nguyên chất giàu dinh dưỡng cho buổi sáng`,
          `Dùng làm món ăn vặt lành mạnh hoặc gia vị tăng hương vị món chính`
        ]
      };
    },
    triggerRealOrderNotification(order) {
      if (!order || !order.items || order.items.length === 0) return;
      const firstItem = order.items[0];
      const prod = this.allProducts.find(p => p.id === firstItem.id) || firstItem;
      this.latestRealOrderAlert = {
        orderId: order.id,
        customerName: order.customer.name,
        address: order.customer.address,
        product: prod,
        qty: firstItem.quantity,
        time: 'Vừa đặt thành công'
      };
      this.realOrderNotificationVisible = true;
      setTimeout(() => {
        this.realOrderNotificationVisible = false;
      }, 8000);
    },
    getProductQrUrl(product) {
      const text = encodeURIComponent(`HUONGSAC-VIETGAP|SP:${product.name}|XUATXU:${product.origin}|NCC:${product.supplier}`);
      return `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${text}`;
    },
    getNutritionInfo(product) {
      if (!product) return { kcal: 300, vitamin: 'Vitamin C' };
      if (product.category === 'Trái cây') return { kcal: 420, vitamin: 'Vitamin C & A' };
      if (product.category === 'Rau củ') return { kcal: 190, vitamin: 'Chất xơ & Folate' };
      if (product.category === 'Nấm tươi') return { kcal: 240, vitamin: 'Đạm thực vật & Vitamin D' };
      return { kcal: 1450, vitamin: 'Omega & Tinh bột tốt' };
    },
    getProductReviews(productId) {
      return this.reviews.filter(r => r.productId === productId);
    },
    getAverageRating(productId) {
      const list = this.getProductReviews(productId);
      if (list.length === 0) return '5.0';
      const avg = list.reduce((sum, r) => sum + r.rating, 0) / list.length;
      return avg.toFixed(1);
    },
    getReviewCount(productId) {
      return this.getProductReviews(productId).length;
    },
    submitReview() {
      if (!this.selectedProduct) return;
      const name = this.currentUser ? this.currentUser.name : this.reviewForm.reviewerName.trim();
      const uname = this.currentUser ? this.currentUser.username : name.toLowerCase().replace(/\s+/g, '');
      if (!name || !this.reviewForm.comment.trim()) return;

      const existingReview = this.reviews.find(r =>
        (r.username && r.username.toLowerCase() === uname.toLowerCase()) ||
        r.userName.toLowerCase() === name.toLowerCase()
      );

      if (existingReview) {
        const reviewedProd = this.allProducts.find(p => p.id === existingReview.productId);
        alert(`Tài khoản "${name}" đã đánh giá sản phẩm "${reviewedProd ? reviewedProd.name : '#' + existingReview.productId}". Mỗi khách hàng chỉ được đánh giá 1 sản phẩm duy nhất!`);
        return;
      }

      const hasBought = this.currentUser && this.orders.some(o =>
        o.userId === this.currentUser.username && o.items.some(i => i.id === this.selectedProduct.id)
      );

      const newRev = {
        id: Date.now(),
        productId: this.selectedProduct.id,
        username: uname,
        userName: name,
        rating: this.reviewForm.rating,
        comment: this.reviewForm.comment.trim(),
        date: new Date().toLocaleDateString('vi-VN'),
        verified: Boolean(hasBought)
      };

      this.reviews.unshift(newRev);
      localStorage.setItem('reviews_huongsac', JSON.stringify(this.reviews));
      this.reviewForm = { reviewerName: '', rating: 5, comment: '' };
      this.addGardenDrops(25, true);
      this.showToast('Cảm ơn bạn đã đánh giá! Tặng +25 Giọt nước phù sa vào Vườn cây ảo.');
    },
    openReviewFromOrder(productId) {
      const prod = this.allProducts.find(p => p.id === productId);
      if (!prod) return;
      const myOrdersModal = bootstrap.Modal.getInstance(document.getElementById('myOrdersModal'));
      if (myOrdersModal) myOrdersModal.hide();
      this.openProductDetail(prod, 'reviews');
    },
    reorderOldOrder(order) {
      if (this.isAdmin) return;
      let addedCount = 0;
      order.items.forEach(oldItem => {
        const currentProd = this.allProducts.find(p => p.id === oldItem.id);
        if (currentProd && currentProd.stock > 0) {
          const qtyToBuy = Math.min(oldItem.quantity, currentProd.stock);
          this.addToCart(currentProd, qtyToBuy, true);
          addedCount++;
        }
      });
      const myOrdersModal = bootstrap.Modal.getInstance(document.getElementById('myOrdersModal'));
      if (myOrdersModal) myOrdersModal.hide();

      if (addedCount > 0) {
        this.showToast(`Đã thêm lại ${addedCount} sản phẩm từ đơn #${order.id} vào giỏ hàng!`);
        new bootstrap.Modal(document.getElementById('cartModal')).show();
      } else {
        this.showToast('Các sản phẩm trong đơn cũ hiện đã tạm hết hàng!');
      }
    },
    addSupplyLog(type, product, qtyChange, supplier, note, totalCost = 0) {
      const log = {
        id: 'PK' + Math.floor(10000 + Math.random() * 90000),
        time: new Date().toLocaleString('vi-VN'),
        type: type,
        productName: product.name,
        unit: product.unit,
        qtyChange: qtyChange,
        newStock: product.stock,
        totalCost: totalCost,
        supplier: supplier || product.supplier || 'Kho Cửa hàng',
        note: note || '',
        actor: this.currentUser ? this.currentUser.name : 'Hệ thống'
      };
      this.supplyLogs.unshift(log);
      localStorage.setItem('supplyLogs_huongsac', JSON.stringify(this.supplyLogs));
    },
    resetDefaultData() {
      if (confirm('Khôi phục dữ liệu Sản phẩm, Nhà vườn, Tài khoản, Đơn đặt hàng và Đánh giá về mặc định ban đầu?')) {
        localStorage.removeItem('products_huongsac');
        localStorage.removeItem('deletedProductIds_huongsac');
        localStorage.removeItem('suppliers_huongsac');
        localStorage.removeItem('deletedSupplierIds_huongsac');
        localStorage.removeItem('supplyLogs_huongsac');
        localStorage.removeItem('users_huongsac');
        localStorage.removeItem('orders_huongsac');
        localStorage.removeItem('reviews_huongsac');
        localStorage.removeItem('messages_huongsac');
        this.initSystemData();
        this.fetchFromJsonFile(false);
        this.showToast('Đã khôi phục toàn bộ dữ liệu mặc định thành công!');
      }
    },
    formatPrice(price) {
      return Number(price || 0).toLocaleString('vi-VN') + ' đ';
    },
    resetFilters() {
      this.selectedCategory = 'Tất cả';
      this.priceFilter = 'all';
      this.searchKeyword = '';
      this.sortBy = 'default';
    },
    openProductDetail(product, defaultTab = 'passport') {
      this.selectedProduct = product;
      this.detailQuantity = 1;
      this.detailTab = defaultTab;
      bootstrap.Modal.getOrCreateInstance(document.getElementById('productDetailModal')).show();
    },
    editProductFromStore(product) {
      this.viewMode = 'admin';
      this.adminTab = 'inventory';
      this.openProductForm(product);
    },
    addToCartFromModal() {
      if (this.selectedProduct) {
        this.addToCart(this.selectedProduct, this.detailQuantity);
        const modal = bootstrap.Modal.getInstance(document.getElementById('productDetailModal'));
        if (modal) modal.hide();
      }
    },
    addToCart(product, quantity = 1, silent = false) {
      if (this.isAdmin) {
        if (!silent) this.showToast('Tài khoản Admin chỉ dùng để quản lý web, không thể mua hàng!');
        return;
      }

      const currentProduct = this.allProducts.find(p => p.id === product.id);
      if (!currentProduct || currentProduct.stock <= 0) {
        if (!silent) this.showToast('Sản phẩm này hiện đã hết hàng!');
        return;
      }
      let cartItem = this.cart.find(item => item.id === product.id);
      let currentQty = cartItem ? cartItem.quantity : 0;

      if (currentQty + quantity > currentProduct.stock) {
        if (!silent) this.showToast(`Kho chỉ còn ${currentProduct.stock} ${currentProduct.unit} "${currentProduct.name}"!`);
        return;
      }

      const effectivePrice = this.getEffectivePrice(product);
      const onSale = this.isProductOnSale(product.id);

      if (cartItem) {
        cartItem.quantity += quantity;
        cartItem.price = effectivePrice;
        cartItem.isSale = onSale;
      } else {
        this.cart.push({
          id: product.id, name: product.name, price: effectivePrice,
          image: product.image, unit: product.unit, quantity: quantity, isSale: onSale
        });
      }
      this.saveCart();
      if (!silent) {
        this.showToast(`Đã thêm ${quantity} ${product.unit} "${product.name}" vào giỏ!`);
      }
    },
    changeQuantity(productId, delta) {
      let cartItem = this.cart.find(item => item.id === productId);
      let productInStock = this.allProducts.find(p => p.id === productId);
      if (cartItem) {
        if (delta > 0 && productInStock && cartItem.quantity + delta > productInStock.stock) {
          this.showToast(`Tồn kho tối đa là ${productInStock.stock} ${productInStock.unit}!`);
          return;
        }
        cartItem.quantity += delta;
        if (cartItem.quantity <= 0) {
          this.removeFromCart(productId);
          return;
        }
      }
      this.saveCart();
    },
    removeFromCart(productId) {
      this.cart = this.cart.filter(item => item.id !== productId);
      this.saveCart();
    },
    clearCart() {
      if (confirm('Xóa toàn bộ sản phẩm trong giỏ hàng?')) {
        this.cart = [];
        this.appliedVoucherCode = '';
        this.voucherInput = '';
        this.saveCart();
        this.resetQrPaymentStatus();
      }
    },
    saveCart() {
      if (this.isAdmin) return;
      localStorage.setItem('cart_huongsac', JSON.stringify(this.cart));
    },
    startQrAutoCheck() {
      this.resetQrPaymentStatus();
      if (this.checkoutForm.payment !== 'BANK' || this.cart.length === 0) return;

      this.qrTransferCode = 'HUONGSAC' + Math.floor(100000 + Math.random() * 900000);
      if (!this.isPaymentApiConfigured) {
        this.qrPaymentStatus = 'idle';
        return;
      }

      this.qrPaymentStatus = 'checking';
      const activeCode = this.qrTransferCode;
      const expectedAmount = this.finalCheckoutPrice;

      const checkPayment = async () => {
        if (
          this.checkoutForm.payment !== 'BANK' ||
          this.qrPaymentStatus === 'paid' ||
          this.qrTransferCode !== activeCode ||
          this.qrPollInFlight
        ) {
          return;
        }
        this.qrPollInFlight = true;
        try {
          const url = `${PAYMENT_CHECK_API.trim()}?code=${encodeURIComponent(activeCode)}&amount=${expectedAmount}&t=${Date.now()}`;
          const res = await fetch(url);
          if (!res.ok) return;
          const data = await res.json();
          if (data && data.paid === true && this.qrTransferCode === activeCode) {
            this.qrPaymentStatus = 'paid';
            if (this.qrPollInterval) {
              clearInterval(this.qrPollInterval);
              this.qrPollInterval = null;
            }
            this.showToast(`Đã nhận tiền VietQR ${this.formatPrice(expectedAmount)} thành công!`);
          }
        } catch (err) {
          console.warn('Lỗi kiểm tra giao dịch VietQR:', err);
        } finally {
          this.qrPollInFlight = false;
        }
      };

      this.qrPollInterval = setInterval(checkPayment, 3000);
    },
    resetQrPaymentStatus() {
      if (this.qrPollInterval) {
        clearInterval(this.qrPollInterval);
        this.qrPollInterval = null;
      }
      this.qrPollInFlight = false;
      this.qrPaymentStatus = 'idle';
    },
    handleCheckout() {
      if (this.isAdmin) {
        alert('Tài khoản Admin không thể đặt mua hàng!');
        return;
      }
      if (this.cart.length === 0) return;

      const phoneRegex = /^0\d{9}$/;
      if (!phoneRegex.test(this.checkoutForm.phone.trim())) {
        alert('Vui lòng nhập số điện thoại hợp lệ gồm 10 chữ số (bắt đầu bằng số 0)!');
        return;
      }

      const freshProducts = safeReadStorage(localStorage, 'products_huongsac', this.allProducts);
      if (Array.isArray(freshProducts) && freshProducts.length > 0) {
        this.allProducts = freshProducts;
      }

      for (let item of this.cart) {
        let p = this.allProducts.find(prod => prod.id === item.id);
        if (!p || p.stock < item.quantity) {
          alert(`Sản phẩm "${item.name}" không đủ số lượng tồn kho!`);
          return;
        }
      }

      const orderId = 'DH' + Math.floor(100000 + Math.random() * 900000);

      this.cart.forEach(item => {
        let p = this.allProducts.find(prod => prod.id === item.id);
        if (p) {
          p.stock -= item.quantity;
          this.addSupplyLog('EXPORT', p, -item.quantity, this.checkoutForm.name, `Xuất bán đơn #${orderId}`, item.price * item.quantity);
        }
      });
      this.saveProductsToStorage();

      const usedVoucher = this.voucherDiscount > 0 ? this.appliedVoucher : null;
      const newOrder = {
        id: orderId,
        userId: this.currentUser ? this.currentUser.username : 'guest',
        customer: { ...this.checkoutForm },
        items: JSON.parse(JSON.stringify(this.cart)),
        freeGift: this.totalCartPrice >= 300000 ? '01 Bó Hành Lá & Ngò Rí Hữu Cơ' : null,
        shippingFee: this.shippingFee,
        voucherCode: usedVoucher ? usedVoucher.code : null,
        voucherDiscount: this.voucherDiscount,
        total: this.finalCheckoutPrice,
        status: 'Chờ xử lý',
        createdAt: new Date().toLocaleString('vi-VN')
      };

      if (usedVoucher) {
        usedVoucher.used = true;
        this.saveGardenState();
      }
      this.addGardenDrops(35, true);

      const freshOrders = safeReadStorage(localStorage, 'orders_huongsac', this.orders);
      freshOrders.unshift(newOrder);
      this.orders = freshOrders;
      localStorage.setItem('orders_huongsac', JSON.stringify(this.orders));

      this.triggerRealOrderNotification(newOrder);

      this.showToast(`Đặt hàng thành công (#${newOrder.id})! Tặng +35 Giọt nước phù sa vào Vườn cây.`);
      this.cart = [];
      this.appliedVoucherCode = '';
      this.voucherInput = '';
      this.saveCart();
      this.resetQrPaymentStatus();

      const modal = bootstrap.Modal.getInstance(document.getElementById('cartModal'));
      if (modal) modal.hide();
    },
    openAuthModal(tab) {
      this.authTab = tab;
      this.authError = '';
    },
    handleLogin() {
      this.authError = '';
      const inputUser = this.loginForm.username.trim().toLowerCase();
      const pw = this.loginForm.password;

      const freshUsers = safeReadStorage(localStorage, 'users_huongsac', this.users);
      if (Array.isArray(freshUsers) && freshUsers.length > 0) {
        this.users = freshUsers;
      }

      const found = this.users.find(u =>
        (u.username.toLowerCase() === inputUser || (u.email && u.email.toLowerCase() === inputUser)) &&
        u.password === pw
      );

      if (!found) {
        this.authError = 'Tên đăng nhập hoặc mật khẩu không chính xác!';
        return;
      }
      if (found.locked) {
        this.authError = 'Tài khoản này hiện đang bị khóa bởi Quản trị viên!';
        return;
      }

      this.currentUser = { ...found };
      sessionStorage.setItem('currentUser_huongsac', JSON.stringify(this.currentUser));
      this.loadGardenState();

      if (found.role === 'admin') {
        this.cart = [];
        this.viewMode = 'admin';
      } else {
        this.cart = safeReadStorage(localStorage, 'cart_huongsac', []);
        this.viewMode = 'store';
        this.prefillCheckout();
      }

      this.loginForm = { username: '', password: '' };

      const modal = bootstrap.Modal.getInstance(document.getElementById('authModal'));
      if (modal) modal.hide();

      this.showToast(`Đăng nhập thành công! Xin chào ${found.name}.`);
    },
    handleRegister() {
      this.authError = '';
      const phoneRegex = /^0\d{9}$/;
      if (!phoneRegex.test(this.registerForm.phone.trim())) {
        this.authError = 'Số điện thoại phải gồm đúng 10 chữ số và bắt đầu bằng số 0!';
        return;
      }
      if (this.registerForm.password !== this.registerForm.confirmPassword) {
        this.authError = 'Mật khẩu xác nhận không khớp!';
        return;
      }
      const username = this.registerForm.username.trim();
      if (!username) {
        this.authError = 'Vui lòng nhập tên đăng nhập!';
        return;
      }

      const freshUsers = safeReadStorage(localStorage, 'users_huongsac', this.users);
      if (Array.isArray(freshUsers) && freshUsers.length > 0) {
        this.users = freshUsers;
      }

      if (this.users.some(u => u.username.toLowerCase() === username.toLowerCase())) {
        this.authError = 'Tên đăng nhập này đã được sử dụng, vui lòng chọn tên khác!';
        return;
      }

      const newUser = {
        name: this.registerForm.name.trim(),
        username: username,
        phone: this.registerForm.phone.trim(),
        email: this.registerForm.email.trim(),
        address: this.registerForm.address.trim(),
        password: this.registerForm.password,
        role: 'customer',
        locked: false
      };

      this.users.push(newUser);
      localStorage.setItem('users_huongsac', JSON.stringify(this.users));

      this.currentUser = { ...newUser };
      sessionStorage.setItem('currentUser_huongsac', JSON.stringify(this.currentUser));
      this.loadGardenState();
      this.viewMode = 'store';
      this.cart = safeReadStorage(localStorage, 'cart_huongsac', []);
      this.prefillCheckout();
      this.registerForm = { name: '', username: '', phone: '', email: '', address: '', password: '', confirmPassword: '' };

      const modal = bootstrap.Modal.getInstance(document.getElementById('authModal'));
      if (modal) modal.hide();

      this.showToast(`Chào mừng thành viên mới ${newUser.name}!`);
    },
    openProfileModal() {
      if (!this.currentUser) return;
      this.profileForm = {
        name: this.currentUser.name,
        phone: this.currentUser.phone || '',
        email: this.currentUser.email || '',
        address: this.currentUser.address || '',
        newPassword: ''
      };
    },
    saveProfile() {
      const idx = this.users.findIndex(u => u.username === this.currentUser.username);
      if (idx !== -1) {
        this.users[idx].name = this.profileForm.name;
        this.users[idx].phone = this.profileForm.phone;
        this.users[idx].email = this.profileForm.email;
        this.users[idx].address = this.profileForm.address;
        if (this.profileForm.newPassword.trim().length >= 6) {
          this.users[idx].password = this.profileForm.newPassword.trim();
        }
        this.currentUser = { ...this.users[idx] };
        localStorage.setItem('users_huongsac', JSON.stringify(this.users));
        sessionStorage.setItem('currentUser_huongsac', JSON.stringify(this.currentUser));
        this.prefillCheckout();
        this.showToast('Đã lưu thông tin hồ sơ cá nhân!');
        const modal = bootstrap.Modal.getInstance(document.getElementById('profileModal'));
        if (modal) modal.hide();
      }
    },
    handleLogout() {
      this.currentUser = null;
      this.viewMode = 'store';
      sessionStorage.removeItem('currentUser_huongsac');
      sessionStorage.removeItem('viewMode_huongsac');
      sessionStorage.removeItem('adminTab_huongsac');
      this.loadGardenState();
      this.cart = safeReadStorage(localStorage, 'cart_huongsac', []);
      this.checkoutForm = { name: '', phone: '', address: '', payment: 'COD', note: '' };
      this.appliedVoucherCode = '';
      this.voucherInput = '';
      this.resetQrPaymentStatus();
      this.showToast('Đã đăng xuất tài khoản!');
    },
    prefillCheckout() {
      if (this.currentUser && !this.isAdmin) {
        this.checkoutForm.name = this.currentUser.name || '';
        this.checkoutForm.phone = this.currentUser.phone || '';
        this.checkoutForm.address = this.currentUser.address || '';
      }
    },
    openSupplyModal(product) {
      this.supplyForm.mode = 'IMPORT';
      const targetProd = product || this.allProducts[0];
      if (targetProd) {
        this.supplyForm.productId = targetProd.id;
        this.supplyForm.supplier = targetProd.supplier || this.suppliers[0]?.name || 'HTX Nông Sản Xanh Trà Vinh';
        this.supplyForm.importCost = targetProd.costPrice || Math.round(targetProd.price * 0.7);
      }
      this.supplyForm.quantity = 30;
      this.supplyForm.note = 'Nhập nông sản đạt chuẩn VietGAP trong ngày';
      new bootstrap.Modal(document.getElementById('supplyModal')).show();
    },
    submitSupplyTicket() {
      const p = this.allProducts.find(item => item.id === this.supplyForm.productId);
      if (!p) return;

      const qty = Number(this.supplyForm.quantity) || 0;

      if (this.supplyForm.mode === 'IMPORT') {
        p.stock = (Number(p.stock) || 0) + qty;
        p.supplier = this.supplyForm.supplier;
        p.costPrice = Number(this.supplyForm.importCost) || p.costPrice;
        this.saveProductsToStorage();

        const totalCost = qty * (Number(this.supplyForm.importCost) || 0);
        this.addSupplyLog('IMPORT', p, qty, this.supplyForm.supplier, this.supplyForm.note, totalCost);
        this.showToast(`Đã nhập kho +${qty} ${p.unit} "${p.name}"!`);
      } else {
        if (qty > p.stock) {
          alert(`Số lượng hủy (${qty}) không thể lớn hơn tồn kho hiện tại (${p.stock})!`);
          return;
        }
        p.stock -= qty;
        this.saveProductsToStorage();
        const damageCost = qty * (p.costPrice || Math.round(p.price * 0.7));
        this.addSupplyLog('DAMAGE', p, -qty, 'Kiểm kê hao hụt', this.supplyForm.note, damageCost);
        this.showToast(`Đã trừ kho hao hụt -${qty} ${p.unit} "${p.name}"!`);
      }

      const modal = bootstrap.Modal.getInstance(document.getElementById('supplyModal'));
      if (modal) modal.hide();
    },
    quickSupply(product, amount) {
      product.stock = (Number(product.stock) || 0) + amount;
      this.saveProductsToStorage();
      const cost = amount * (product.costPrice || Math.round(product.price * 0.7));
      this.addSupplyLog('IMPORT', product, amount, product.supplier, 'Nhập bổ sung nhanh', cost);
      this.showToast(`Đã nhập nhanh +${amount} ${product.unit} cho "${product.name}"!`);
    },
    updateStockDirect(product) {
      if (product.stock < 0 || isNaN(product.stock)) product.stock = 0;
      this.saveProductsToStorage();
      this.addSupplyLog('DAMAGE', product, 0, 'Kiểm kê trực tiếp', `Cập nhật số lượng tồn thành ${product.stock}`, 0);
      this.showToast(`Đã cập nhật tồn kho "${product.name}": ${product.stock} ${product.unit}`);
    },
    countProductsBySupplier(supplierName) {
      return this.allProducts.filter(p => p.supplier === supplierName).length;
    },
    addSupplier() {
      const newSup = {
        id: 'NCC' + String(Date.now()).slice(-4),
        ...this.supplierForm
      };
      this.suppliers.push(newSup);
      localStorage.setItem('suppliers_huongsac', JSON.stringify(this.suppliers));
      this.supplierForm = { name: '', phone: '', location: '', mainCrop: '' };
      this.showToast(`Đã thêm đối tác "${newSup.name}"!`);
    },
    removeSupplier(id) {
      if (confirm('Xóa đối tác cung ứng này?')) {
        this.suppliers = this.suppliers.filter(s => s.id !== id);
        localStorage.setItem('suppliers_huongsac', JSON.stringify(this.suppliers));
        const deletedSup = safeReadStorage(localStorage, 'deletedSupplierIds_huongsac', []);
        if (!deletedSup.includes(id)) {
          deletedSup.push(id);
          localStorage.setItem('deletedSupplierIds_huongsac', JSON.stringify(deletedSup));
        }
      }
    },
    openProductForm(product = null) {
      if (product) {
        this.isEditingProduct = true;
        this.productForm = { ...product, costPrice: product.costPrice || Math.round(product.price * 0.7) };
      } else {
        this.isEditingProduct = false;
        this.productForm = {
          id: Date.now(), name: '', category: 'Trái cây', supplier: this.suppliers[0]?.name || 'HTX Nông Sản Xanh Trà Vinh',
          costPrice: 20000, price: 30000, unit: 'kg', stock: 50, origin: 'Vĩnh Long', badge: 'VietGAP', image: '',
          description: '', storage: 'Bảo quản nơi khô ráo, thoáng mát hoặc ngăn mát tủ lạnh.'
        };
      }
      this.showProductForm = true;
    },
    saveProductForm() {
      if (this.isEditingProduct) {
        const idx = this.allProducts.findIndex(p => p.id === this.productForm.id);
        if (idx !== -1) this.allProducts[idx] = { ...this.productForm, editedByAdmin: true };
        this.showToast(`Đã cập nhật "${this.productForm.name}"!`);
      } else {
        const maxId = this.allProducts.reduce((max, p) => Math.max(max, Number(p.id) || 0), 0);
        this.productForm.id = maxId + 1;
        const createdItem = { ...this.productForm, createdByAdmin: true, editedByAdmin: true };
        this.allProducts.unshift(createdItem);
        this.addSupplyLog('IMPORT', createdItem, createdItem.stock, createdItem.supplier, 'Khởi tạo mặt hàng mới', createdItem.stock * createdItem.costPrice);
        this.showToast(`Đã thêm mặt hàng "${createdItem.name}"!`);
      }
      this.saveProductsToStorage();
      this.showProductForm = false;
    },
    deleteProduct(productId) {
      if (confirm('Bạn có chắc muốn xóa mặt hàng này khỏi hệ thống?')) {
        const numId = Number(productId);
        this.allProducts = this.allProducts.filter(p => Number(p.id) !== numId);
        this.saveProductsToStorage();
        const deletedIds = safeReadStorage(localStorage, 'deletedProductIds_huongsac', []);
        if (!deletedIds.includes(numId)) {
          deletedIds.push(numId);
          localStorage.setItem('deletedProductIds_huongsac', JSON.stringify(deletedIds));
        }
        this.showToast('Đã xóa nông sản khỏi kho!');
      }
    },
    updateOrderStatus(order) {
      if (order.status === 'Đã hủy' && !order.refundedStock) {
        order.items.forEach(item => {
          const p = this.allProducts.find(prod => prod.id === item.id);
          if (p) {
            p.stock += item.quantity;
            this.addSupplyLog('IMPORT', p, item.quantity, 'Hoàn kho đơn hủy', `Hoàn trả từ đơn #${order.id}`, 0);
          }
        });
        order.refundedStock = true;
        this.saveProductsToStorage();
      }
      localStorage.setItem('orders_huongsac', JSON.stringify(this.orders));
      this.showToast(`Đã cập nhật trạng thái đơn #${order.id}: ${order.status}`);
    },
    cancelOrderByCustomer(order) {
      if (confirm('Bạn có chắc chắn muốn hủy đơn hàng này?')) {
        order.status = 'Đã hủy';
        this.updateOrderStatus(order);
      }
    },
    getOrderStep(status) {
      if (status === 'Chờ xử lý') return 1;
      if (status === 'Đang đóng gói') return 2;
      if (status === 'Đang giao') return 3;
      if (status === 'Hoàn thành') return 4;
      return 0;
    },
    getOrderStatusClass(status) {
      if (status === 'Hoàn thành') return 'bg-success';
      if (status === 'Đang giao' || status === 'Đang đóng gói') return 'bg-primary';
      if (status === 'Đã hủy') return 'bg-danger';
      return 'bg-warning text-dark';
    },
    openPrintSupplyTicket(log) {
      this.printData = {
        title: log.type === 'IMPORT' ? 'PHIẾU NHẬP KHO NÔNG SẢN' : 'PHIẾU XUẤT / KIỂM KÊ KHO',
        code: log.id,
        date: log.time,
        partner: log.supplier,
        address: '',
        note: log.note,
        rows: [{ name: log.productName, unit: log.unit, qty: Math.abs(log.qtyChange), total: log.totalCost || 0 }],
        grandTotal: log.totalCost || 0
      };
      new bootstrap.Modal(document.getElementById('printModal')).show();
    },
    openPrintOrderInvoice(order) {
      this.printData = {
        title: 'HÓA ĐƠN GIAO NHẬN NÔNG SẢN',
        code: order.id,
        date: order.createdAt,
        partner: `${order.customer.name} - SĐT: ${order.customer.phone}`,
        address: order.customer.address,
        note: order.voucherCode
          ? `${order.customer.note ? order.customer.note + ' | ' : ''}Áp dụng Voucher ${order.voucherCode} (-${this.formatPrice(order.voucherDiscount)})`
          : order.customer.note,
        rows: order.items.map(i => ({ name: i.name, unit: i.unit, qty: i.quantity, total: i.price * i.quantity })),
        grandTotal: order.total
      };
      new bootstrap.Modal(document.getElementById('printModal')).show();
    },
    toggleUserRole(user) {
      if (user.username === SECRET_ADMIN.username) return;
      user.role = user.role === 'admin' ? 'customer' : 'admin';
      localStorage.setItem('users_huongsac', JSON.stringify(this.users));
      this.showToast(`Đã cấp quyền ${user.role} cho @${user.username}!`);
    },
    toggleUserLock(user) {
      if (user.username === SECRET_ADMIN.username) return;
      user.locked = !user.locked;
      localStorage.setItem('users_huongsac', JSON.stringify(this.users));
      this.showToast(`${user.locked ? 'Đã khóa' : 'Đã mở khóa'} tài khoản @${user.username}!`);
    },
    deleteUser(username) {
      if (username === SECRET_ADMIN.username) return;
      if (confirm(`Xóa vĩnh viễn tài khoản @${username}?`)) {
        this.users = this.users.filter(u => u.username !== username);
        localStorage.setItem('users_huongsac', JSON.stringify(this.users));
      }
    },
    handleContactSubmit() {
      const newMsg = {
        id: 'TV' + Math.floor(1000 + Math.random() * 9000),
        name: this.contactForm.name.trim(),
        contact: this.contactForm.contact.trim(),
        message: this.contactForm.message.trim(),
        createdAt: new Date().toLocaleString('vi-VN'),
        status: 'Chưa đọc'
      };
      const freshMessages = safeReadStorage(localStorage, 'messages_huongsac', this.contactMessages);
      freshMessages.unshift(newMsg);
      this.contactMessages = freshMessages;
      localStorage.setItem('messages_huongsac', JSON.stringify(this.contactMessages));

      this.showToast(`Cảm ơn ${newMsg.name}! Yêu cầu tư vấn #${newMsg.id} đã được gửi tới Quản trị viên.`);
      this.contactForm = { name: '', contact: '', message: '' };
    },
    toggleMessageStatus(msg) {
      msg.status = msg.status === 'Chưa đọc' ? 'Đã tư vấn' : 'Chưa đọc';
      localStorage.setItem('messages_huongsac', JSON.stringify(this.contactMessages));
      this.showToast(`Đã cập nhật trạng thái thư #${msg.id}: ${msg.status}`);
    },
    deleteContactMessage(id) {
      if (confirm('Xóa tin nhắn tư vấn này khỏi hộp thư?')) {
        this.contactMessages = this.contactMessages.filter(m => m.id !== id);
        localStorage.setItem('messages_huongsac', JSON.stringify(this.contactMessages));
      }
    },
    exportInventoryCSV() {
      const headers = ['Mã SP', 'Tên Nông Sản', 'Danh Mục', 'Nhà Vườn Cung Ứng', 'Xuất Xứ', 'Giá Vốn', 'Giá Bán Lẻ', 'Đơn Vị', 'Tồn Kho', 'Tổng Giá Trị Bán'];
      const colWidths = [10, 32, 16, 34, 15, 16, 16, 14, 13, 22];
      const strCell = (ref, style, text) =>
        `<c r="${ref}" s="${style}" t="inlineStr"><is><t xml:space="preserve">${escapeXmlValue(text)}</t></is></c>`;
      const numCell = (ref, style, val) =>
        `<c r="${ref}" s="${style}"><v>${Number(val) || 0}</v></c>`;

      let rowsXml = '';
      let totalStock = 0;
      let totalValue = 0;

      this.allProducts.forEach((p, idx) => {
        const r = 5 + idx;
        const alt = idx % 2 === 1;
        const sLeft = alt ? 5 : 4;
        const sCenter = alt ? 7 : 6;
        const sMoney = alt ? 9 : 8;
        const stock = Number(p.stock) || 0;
        const price = Number(p.price) || 0;
        const costPrice = Number(p.costPrice) || Math.round(price * 0.7);
        const rowTotal = price * stock;
        const sStock = stock <= 0 ? 12 : (stock <= 10 ? 13 : (alt ? 11 : 10));

        totalStock += stock;
        totalValue += rowTotal;

        const rowCells =
          numCell(`A${r}`, sCenter, p.id) +
          strCell(`B${r}`, sLeft, p.name) +
          strCell(`C${r}`, sCenter, p.category) +
          strCell(`D${r}`, sLeft, p.supplier || '') +
          strCell(`E${r}`, sCenter, p.origin) +
          numCell(`F${r}`, sMoney, costPrice) +
          numCell(`G${r}`, sMoney, price) +
          strCell(`H${r}`, sCenter, p.unit) +
          numCell(`I${r}`, sStock, stock) +
          `<c r="J${r}" s="${sMoney}"><f>G${r}*I${r}</f><v>${rowTotal}</v></c>`;

        rowsXml += `<row r="${r}" ht="22" customHeight="1">${rowCells}</row>`;
      });

      const merges = [];
      let lastRow = 4;

      if (this.allProducts.length === 0) {
        let emptyCells = strCell('A5', 6, 'Hiện chưa có mặt hàng nông sản nào trong kho.');
        for (let c = 1; c < headers.length; c++) emptyCells += `<c r="${getExcelColLetter(c)}5" s="6"/>`;
        rowsXml += `<row r="5" ht="26" customHeight="1">${emptyCells}</row>`;
        merges.push('A5:J5');
        lastRow = 5;
      } else {
        const sumRow = 5 + this.allProducts.length;
        const lastDataRow = sumRow - 1;
        let sumCells = strCell(`A${sumRow}`, 18, `TỔNG CỘNG (${this.allProducts.length} MẶT HÀNG)`);
        for (let c = 1; c < 8; c++) sumCells += `<c r="${getExcelColLetter(c)}${sumRow}" s="18"/>`;
        sumCells += `<c r="I${sumRow}" s="20"><f>SUM(I5:I${lastDataRow})</f><v>${totalStock}</v></c>`;
        sumCells += `<c r="J${sumRow}" s="19"><f>SUM(J5:J${lastDataRow})</f><v>${totalValue}</v></c>`;
        rowsXml += `<row r="${sumRow}" ht="26" customHeight="1">${sumCells}</row>`;
        merges.push(`A${sumRow}:H${sumRow}`);
        lastRow = sumRow;
      }

      const subtitle = `Ngày xuất: ${new Date().toLocaleString('vi-VN')} | Quy mô: ${this.allProducts.length} mặt hàng | Tổng tồn: ${totalStock.toLocaleString('vi-VN')} đơn vị | Vốn ước tính: ${this.formatPrice(this.totalInventoryCost)}`;
      const blob = buildStyledXlsxBlob({
        sheetName: 'Ton Kho Nong San',
        title: 'BÁO CÁO TỒN KHO NÔNG SẢN - HƯƠNG SẮC ĐẤT PHÙ SA',
        subtitle,
        headers,
        colWidths,
        rowsXml,
        merges,
        lastRow
      });

      downloadBlobFile(blob, `Bao_Cao_Ton_Kho_HuongSac_${new Date().toISOString().slice(0, 10)}.xlsx`);
      this.showToast('Đã xuất Báo cáo Tồn kho Excel (.xlsx) thành công');
    },
    exportOrdersCSV() {
      const headers = ['Mã Đơn', 'Ngày Đặt', 'Khách Hàng', 'Số Điện Thoại', 'Địa Chỉ Giao Hàng', 'Chi Tiết Nông Sản', 'Thanh Toán', 'Tổng Tiền', 'Trạng Thái'];
      const colWidths = [14, 21, 22, 15, 32, 46, 14, 18, 17];
      const strCell = (ref, style, text) =>
        `<c r="${ref}" s="${style}" t="inlineStr"><is><t xml:space="preserve">${escapeXmlValue(text)}</t></is></c>`;
      const numCell = (ref, style, val) =>
        `<c r="${ref}" s="${style}"><v>${Number(val) || 0}</v></c>`;

      let rowsXml = '';
      let validRevenue = 0;

      this.orders.forEach((o, idx) => {
        const r = 5 + idx;
        const alt = idx % 2 === 1;
        const sLeft = alt ? 5 : 4;
        const sCenter = alt ? 7 : 6;
        const sMoney = alt ? 9 : 8;
        const orderTotal = Number(o.total) || 0;
        if (o.status !== 'Đã hủy') validRevenue += orderTotal;

        const itemLines = Array.isArray(o.items)
          ? o.items.map(i => `- ${i.name} (x${i.quantity} ${i.unit})`)
          : [];
        if (o.freeGift) {
          itemLines.push(`+ Quà tặng: ${o.freeGift}`);
        }
        const itemsText = itemLines.join('\n');

        const wrappedItemLines = itemLines.reduce((sum, line) => sum + Math.max(1, Math.ceil(line.length / 40)), 0);
        const addressText = o.customer.address || '';
        const wrappedAddressLines = Math.max(1, Math.ceil(addressText.length / 26));
        const maxLines = Math.max(1, wrappedItemLines, wrappedAddressLines);
        const rowHeight = Math.max(26, maxLines * 18 + 10);

        const statusStyle = o.status === 'Hoàn thành'
          ? 14
          : (o.status === 'Đã hủy' ? 15 : (o.status === 'Chờ xử lý' ? 16 : 17));
        const payLabel = o.customer.payment === 'BANK' ? 'Chuyển khoản' : o.customer.payment;

        const rowCells =
          strCell(`A${r}`, sCenter, `#${o.id}`) +
          strCell(`B${r}`, sCenter, o.createdAt || '') +
          strCell(`C${r}`, sLeft, o.customer.name || '') +
          strCell(`D${r}`, sCenter, o.customer.phone || '') +
          strCell(`E${r}`, sLeft, addressText) +
          strCell(`F${r}`, sLeft, itemsText) +
          strCell(`G${r}`, sCenter, payLabel) +
          numCell(`H${r}`, sMoney, orderTotal) +
          strCell(`I${r}`, statusStyle, o.status || '');

        rowsXml += `<row r="${r}" ht="${rowHeight}" customHeight="1">${rowCells}</row>`;
      });

      const merges = [];
      let lastRow = 4;

      if (this.orders.length === 0) {
        let emptyCells = strCell('A5', 6, 'Hiện chưa có đơn đặt hàng nào trên hệ thống.');
        for (let c = 1; c < headers.length; c++) emptyCells += `<c r="${getExcelColLetter(c)}5" s="6"/>`;
        rowsXml += `<row r="5" ht="26" customHeight="1">${emptyCells}</row>`;
        merges.push('A5:I5');
        lastRow = 5;
      } else {
        const sumRow = 5 + this.orders.length;
        let sumCells = strCell(`A${sumRow}`, 18, `TỔNG DOANH THU HỢP LỆ (KHÔNG TÍNH ĐƠN HỦY)`);
        for (let c = 1; c < 7; c++) sumCells += `<c r="${getExcelColLetter(c)}${sumRow}" s="18"/>`;
        sumCells += numCell(`H${sumRow}`, 19, validRevenue);
        sumCells += strCell(`I${sumRow}`, 18, `${this.orders.length} đơn`);
        rowsXml += `<row r="${sumRow}" ht="26" customHeight="1">${sumCells}</row>`;
        merges.push(`A${sumRow}:G${sumRow}`);
        lastRow = sumRow;
      }

      const subtitle = `Ngày xuất: ${new Date().toLocaleString('vi-VN')} | Tổng số đơn: ${this.orders.length} | Doanh thu hợp lệ: ${this.formatPrice(validRevenue)}`;
      const blob = buildStyledXlsxBlob({
        sheetName: 'Bao Cao Don Hang',
        title: 'BÁO CÁO ĐƠN ĐẶT HÀNG - HƯƠNG SẮC ĐẤT PHÙ SA',
        subtitle,
        headers,
        colWidths,
        rowsXml,
        merges,
        lastRow
      });

      downloadBlobFile(blob, `Bao_Cao_Don_Hang_HuongSac_${new Date().toISOString().slice(0, 10)}.xlsx`);
      this.showToast('Đã xuất Báo cáo Đơn hàng Excel (.xlsx) thành công');
    },
    showToast(message) {
      this.toastMessage = message;
      const toastEl = document.getElementById('liveToast');
      if (!toastEl) return;
      const toast = new bootstrap.Toast(toastEl, { delay: 3500 });
      toast.show();
    },
    updateDashboardClock() {
      const now = new Date();
      const h = now.getHours();
      this.dashboardGreeting = h < 12 ? 'Chào buổi sáng' : (h < 18 ? 'Chào buổi chiều' : 'Chào buổi tối');
      this.dashboardClock = now.toLocaleString('vi-VN', {
        weekday: 'long', day: '2-digit', month: '2-digit', year: 'numeric',
        hour: '2-digit', minute: '2-digit', second: '2-digit'
      });
    },
    getCategoryColor(category) {
      const colors = {
        'Trái cây': '#16a34a',
        'Rau củ': '#0ea5e9',
        'Nông sản khô': '#f59e0b',
        'Nấm tươi': '#8b5cf6'
      };
      return colors[category] || '#198754';
    },
    renderDashboardCharts() {
      if (typeof Chart === 'undefined' || !this.isAdmin || this.viewMode !== 'admin' || this.adminTab !== 'dashboard') {
        return;
      }
      this.$nextTick(() => {
        const catCanvas = document.getElementById('dashboardCategoryChart');
        if (catCanvas) {
          if (dashboardCategoryChart) dashboardCategoryChart.destroy();
          dashboardCategoryChart = new Chart(catCanvas, {
            type: 'doughnut',
            data: {
              labels: this.categoryStats.map(s => s.category),
              datasets: [{
                data: this.categoryStats.map(s => s.value),
                backgroundColor: this.categoryStats.map(s => this.getCategoryColor(s.category)),
                borderWidth: 2,
                borderColor: '#ffffff',
                hoverOffset: 6
              }]
            },
            options: {
              responsive: true,
              maintainAspectRatio: false,
              cutout: '66%',
              plugins: {
                legend: { display: false },
                tooltip: {
                  callbacks: {
                    label: (ctx) => ` ${ctx.label}: ${Number(ctx.raw || 0).toLocaleString('vi-VN')} đ`
                  }
                }
              }
            }
          });
        }

        const supCanvas = document.getElementById('dashboardSupplierChart');
        if (supCanvas) {
          if (dashboardSupplierChart) dashboardSupplierChart.destroy();
          const sups = this.supplierValueStats;
          dashboardSupplierChart = new Chart(supCanvas, {
            type: 'bar',
            data: {
              labels: sups.map(s => s.name.length > 26 ? s.name.slice(0, 26) + '...' : s.name),
              datasets: [{
                label: 'Giá trị tồn kho (VNĐ)',
                data: sups.map(s => s.value),
                backgroundColor: ['#15803d', '#0284c7', '#d97706', '#7c3aed', '#0d9488', '#e11d48'],
                borderRadius: 8,
                barThickness: 18
              }]
            },
            options: {
              indexAxis: 'y',
              responsive: true,
              maintainAspectRatio: false,
              plugins: {
                legend: { display: false },
                tooltip: {
                  callbacks: {
                    label: (ctx) => {
                      const item = sups[ctx.dataIndex];
                      return ` ${Number(ctx.raw || 0).toLocaleString('vi-VN')} đ (${item.count} SP • ${item.stock} đv)`;
                    }
                  }
                }
              },
              scales: {
                x: {
                  grid: { color: '#f1f5f9' },
                  ticks: {
                    callback: (v) => (v >= 1000000 ? (v / 1000000).toFixed(0) + 'tr' : v)
                  }
                },
                y: {
                  grid: { display: false },
                  ticks: { font: { size: 11, weight: '600' } }
                }
              }
            }
          });
        }
      });
    }
  },
  mounted() {
    this.initSystemData();
    this.loadProducts();
    this.startFlashSaleTimer();
    this.setupCrossTabSync();
    this.setupSearchOutsideClick();

    const cartModalEl = document.getElementById('cartModal');
    if (cartModalEl) {
      cartModalEl.addEventListener('shown.bs.modal', () => {
        if (this.checkoutForm.payment === 'BANK' && this.cart.length > 0 && this.qrPaymentStatus !== 'paid') {
          this.startQrAutoCheck();
        }
      });
      cartModalEl.addEventListener('hidden.bs.modal', () => {
        this.resetQrPaymentStatus();
      });
    }

    const voiceModalEl = document.getElementById('voiceAssistantModal');
    if (voiceModalEl) {
      voiceModalEl.addEventListener('hidden.bs.modal', () => {
        this.stopVoiceListening(true);
      });
    }

    this.updateDashboardClock();
    setInterval(() => this.updateDashboardClock(), 1000);
    setTimeout(() => this.renderDashboardCharts(), 350);
  }
}).mount('#app');
