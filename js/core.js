// core.js — trạng thái, điểm danh (streak), phần thưởng, định cấp / 打卡与核心规则
(function (root) {
  const MILESTONES = [1, 3, 7, 15, 30, 90, 180, 365];
  const LABELS = {
    1: '1 ngày · 1天', 3: '3 ngày · 3天', 7: '7 ngày · 7天', 15: '15 ngày · 15天',
    30: '1 tháng · 1个月', 90: '3 tháng · 3个月', 180: '6 tháng · 6个月', 365: '1 năm · 1年'
  };

  const ITEMS = {
    char_boy: { type: 'char', zh: '男孩', vi: 'Cậu bé', unlock: 'Mặc định · 默认解锁' },
    char_girl: { type: 'char', zh: '女孩', vi: 'Cô bé', unlock: 'Mặc định · 默认解锁' },
    char_nhu: { type: 'char', zh: '小如', vi: 'Bé Như · Đặc biệt', special: true, unlock: 'Nhân vật đặc biệt · 全体玩家免费开放' },
    char_dragon: { type: 'char', zh: '小龙', vi: 'Tiểu Long', unlock: 'Điểm danh 15 ngày · 连续打卡15天' },
    char_panda: { type: 'char', zh: '熊猫', vi: 'Gấu trúc', unlock: 'Điểm danh 6 tháng · 连续打卡6个月' },
    hat_cap: { type: 'hat', zh: '新手帽', vi: 'Mũ tân thủ', unlock: 'Điểm danh 1 ngày · 连续打卡1天' },
    hat_crown: { type: 'hat', zh: '金皇冠', vi: 'Vương miện vàng', unlock: 'Điểm danh 1 năm · 连续打卡1年' },
    hat_chef: { type: 'hat', zh: '小厨师帽', vi: 'Mũ đầu bếp', unlock: 'Đạt 100% 1 màn Phố nhà hàng · 餐厅街任意1关100%通关' },
    hat_lantern: { type: 'hat', zh: '古风小帽', vi: 'Mũ cổ trang', unlock: 'Đạt 100% 1 màn Phố cổ · 老城区任意1关100%通关' },
    hat_headphones: { type: 'hat', zh: '潮酷耳机', vi: 'Tai nghe năng động', unlock: 'Đạt 100% 1 màn Vòng bạn bè · 朋友圈任意1关100%通关' },
    hat_beret: { type: 'hat', zh: '拿铁贝雷帽', vi: 'Mũ nồi cà phê', unlock: 'Đạt 100% 1 màn Quán cà phê · 咖啡厅任意1关100%通关' },
    hat_heart: { type: 'hat', zh: '心动发箍', vi: 'Băng đô trái tim', unlock: 'Đạt 100% 1 màn Chuyện tình yêu · 谈恋爱任意1关100%通关' },
    hat_visor: { type: 'hat', zh: '时尚遮阳帽', vi: 'Mũ thời trang', unlock: 'Đạt 100% 1 màn Trung tâm thương mại · 购物中心任意1关100%通关' },
    hat_pilot: { type: 'hat', zh: '机长小帽', vi: 'Mũ phi công', unlock: 'Đạt 100% 1 màn Sân bay & Du lịch · 机场与旅行任意1关100%通关' },
    hat_nurse: { type: 'hat', zh: '健康小帽', vi: 'Mũ y tế', unlock: 'Đạt 100% 1 màn Bệnh viện & Sức khỏe · 医院与健康任意1关100%通关' },
    hat_glasses: { type: 'hat', zh: '知性眼镜', vi: 'Kính tri thức', unlock: 'Đạt 100% 1 màn Công sở & Phỏng vấn · 职场与面试任意1关100%通关' },
    hat_bandana: { type: 'hat', zh: '居家发带', vi: 'Băng đô ở nhà', unlock: 'Đạt 100% 1 màn Thuê nhà & Cuộc sống · 租房与居家任意1关100%通关' },
    hat_grad: { type: 'hat', zh: '学士小帽', vi: 'Mũ cử nhân', unlock: 'Đạt 100% 1 màn Trường học & Lớp học · 校园与课堂任意1关100%通关' },
    hat_bowtie: { type: 'hat', zh: '金丝发夹', vi: 'Kẹp tóc ánh kim', unlock: 'Đạt 100% 1 màn Ngân hàng & Tài chính · 银行与理财任意1关100%通关' },
    hat_sweatband: { type: 'hat', zh: '运动头带', vi: 'Băng đô thể thao', unlock: 'Đạt 100% 1 màn Thể thao & Tập gym · 健身与运动任意1关100%通关' },
    hat_straw: { type: 'hat', zh: '田园草帽', vi: 'Mũ cói đi chợ', unlock: 'Đạt 100% 1 màn Siêu thị & Nấu ăn · 超市与做饭任意1关100%通关' },
    hat_ribbon: { type: 'hat', zh: '丝带蝴蝶结', vi: 'Nơ ruy băng xinh', unlock: 'Đạt 100% 1 màn Làm tóc & Thời trang · 美发与穿搭任意1关100%通关' },
    hat_3d: { type: 'hat', zh: '观影酷镜', vi: 'Kính 3D', unlock: 'Đạt 100% 1 màn Điện ảnh & Giải trí · 电影与娱乐任意1关100%通关' },
    hat_cat: { type: 'hat', zh: '软萌猫耳箍', vi: 'Băng đô tai mèo', unlock: 'Đạt 100% 1 màn Thú cưng & Thiên nhiên · 宠物与自然任意1关100%通关' },
    hat_lion: { type: 'hat', zh: '喜庆醒狮帽', vi: 'Mũ múa lân', unlock: 'Đạt 100% 1 màn Lễ hội & Phong tục · 节日与习俗任意1关100%通关' },
    hat_vr: { type: 'hat', zh: '未来护目镜', vi: 'Kính công nghệ VR', unlock: 'Đạt 100% 1 màn Công nghệ & Số hóa · 科技与数码任意1关100%通关' },
    hat_star: { type: 'hat', zh: '星光皇冠', vi: 'Vương miện ngôi sao', unlock: 'Đạt 100% 1 màn Ước mơ & Trưởng thành · 梦想与成长任意1关100%通关' },
    hat_bamboo: { type: 'hat', zh: '雅致斗笠', vi: 'Nón tre trà đạo', unlock: 'Đạt 100% 1 màn Quán trà & Ẩm thực · 茶馆与美食文化任意1关100%通关' },
    hat_conductor: { type: 'hat', zh: '高铁乘务帽', vi: 'Mũ tiếp viên tàu', unlock: 'Đạt 100% 1 màn Tàu cao tốc & Tự lái · 高铁与自驾任意1关100%通关' },
    hat_helmet: { type: 'hat', zh: '萌趣头盔', vi: 'Mũ bảo hiểm dễ thương', unlock: 'Đạt 100% 1 màn Giao hàng & Đặt đồ ăn · 快递与外卖任意1关100%通关' },
    hat_monocle: { type: 'hat', zh: '书香圆镜', vi: 'Kính tròn mọt sách', unlock: 'Đạt 100% 1 màn Thư viện & Đọc sách · 图书馆与阅读任意1关100%通关' },
    hat_rain: { type: 'hat', zh: '小黄雨帽', vi: 'Mũ đi mưa vàng', unlock: 'Đạt 100% 1 màn Thời tiết & Bốn mùa · 天气与四季任意1关100%通关' },
    hat_veil: { type: 'hat', zh: '珍珠发冠', vi: 'Vương miện ngọc trai', unlock: 'Đạt 100% 1 màn Hôn nhân & Gia đình · 婚恋与家庭任意1关100%通关' },
    hat_fedora: { type: 'hat', zh: '商务礼帽', vi: 'Mũ phớt doanh nhân', unlock: 'Đạt 100% 1 màn Khởi nghiệp & TMĐT · 创业与跨境电商任意1关100%通关' },
    hat_herb: { type: 'hat', zh: '草本发簪', vi: 'Trâm cài thảo mộc', unlock: 'Đạt 100% 1 màn Đông y & Dưỡng sinh · 中医与养生任意1关100%通关' },
    hat_artist: { type: 'hat', zh: '画家贝雷帽', vi: 'Mũ họa sĩ', unlock: 'Đạt 100% 1 màn Âm nhạc & Nhiếp ảnh · 音乐与摄影任意1关100%通关' },
    hat_explorer: { type: 'hat', zh: '环球探险帽', vi: 'Mũ thám hiểm thế giới', unlock: 'Đạt 100% 1 màn Giao lưu Việt-Trung · 中越交流与环球旅行任意1关100%通关' },
    hat_skewer: { type: 'hat', zh: '夜市小圆帽', vi: 'Mũ tròn chợ đêm', unlock: 'Đạt 100% 1 màn Chợ đêm & Ẩm thực đường phố · 夜市与小吃街任意1关100%通关' },
    hat_sleepmask: { type: 'hat', zh: '云朵眼罩', vi: 'Bịt mắt ngủ mây', unlock: 'Đạt 100% 1 màn Khách sạn & Homestay · 酒店与民宿任意1关100%通关' },
    hat_scholar: { type: 'hat', zh: '文博礼帽', vi: 'Mũ học giả', unlock: 'Đạt 100% 1 màn Bảo tàng & Lịch sử · 博物馆与历史任意1关100%通关' },
    hat_towel: { type: 'hat', zh: '羊角毛巾帽', vi: 'Khăn quấn spa', unlock: 'Đạt 100% 1 màn Làm đẹp & Spa · 美容与水疗任意1关100%通关' },
    hat_cupcake: { type: 'hat', zh: '奶油贝雷帽', vi: 'Mũ bánh kem', unlock: 'Đạt 100% 1 màn Làm bánh & Tráng miệng · 烘焙与甜品任意1关100%通关' },
    hat_bucket: { type: 'hat', zh: '山系渔夫帽', vi: 'Mũ tai bèo dã ngoại', unlock: 'Đạt 100% 1 màn Dã ngoại & Cắm trại · 户外与露营任意1关100%通关' },
    hat_racing: { type: 'hat', zh: '极速赛车帽', vi: 'Mũ đua xe điện', unlock: 'Đạt 100% 1 màn Xe điện & Di chuyển xanh · 租车与新能源任意1关100%通关' },
    hat_ringlight: { type: 'hat', zh: '星环发箍', vi: 'Băng đô đèn ring', unlock: 'Đạt 100% 1 màn Mạng xã hội & Video ngắn · 社交媒体与短视频任意1关100%通关' },
    hat_gamer: { type: 'hat', zh: '霓虹电竞耳机', vi: 'Tai nghe gaming', unlock: 'Đạt 100% 1 màn Game & Boardgame · 电竞与桌游任意1关100%通关' },
    hat_sunflower: { type: 'hat', zh: '向日葵帽', vi: 'Mũ hoa hướng dương', unlock: 'Đạt 100% 1 màn Tình nguyện & Cộng đồng · 志愿与公益任意1关100%通关' },
    hat_oxford: { type: 'hat', zh: '名校礼帽', vi: 'Mũ đại học', unlock: 'Đạt 100% 1 màn Du học & Học bổng · 留学与申请任意1关100%通关' },
    hat_painter: { type: 'hat', zh: '巧手画帽', vi: 'Mũ thiết kế', unlock: 'Đạt 100% 1 màn Trang trí nhà & Sắp xếp · 租房装修与收纳任意1关100%通关' },
    hat_medic: { type: 'hat', zh: '守护小帽', vi: 'Mũ bảo hộ y tế', unlock: 'Đạt 100% 1 màn Bảo hiểm & Cấp cứu · 保险与急诊任意1关100%通关' },
    hat_cloud: { type: 'hat', zh: '软云发箍', vi: 'Băng đô đám mây', unlock: 'Đạt 100% 1 màn Tâm lý & Giảm căng thẳng · 心理与减压任意1关100%通关' },
    hat_badgehat: { type: 'hat', zh: '展会精英帽', vi: 'Mũ hội chợ', unlock: 'Đạt 100% 1 màn Công tác & Triển lãm · 商务出差与展会任意1关100%通关' },
    hat_scales: { type: 'hat', zh: '正义徽章帽', vi: 'Mũ công lý', unlock: 'Đạt 100% 1 màn Pháp luật & Quyền lợi · 法律与消费者维权任意1关100%通关' },
    hat_embroidery: { type: 'hat', zh: '刺绣小帽', vi: 'Mũ thêu thủ công', unlock: 'Đạt 100% 1 màn Di sản & Thủ công · 非遗与手工艺任意1关100%通关' },
    hat_astro: { type: 'hat', zh: '太空宇航盔', vi: 'Mũ phi hành gia', unlock: 'Đạt 100% 1 màn Thiên văn & Khoa học · 天文与科普任意1关100%通关' },
    hat_clock: { type: 'hat', zh: '时光小礼帽', vi: 'Mũ thời gian', unlock: 'Đạt 100% 1 màn Quản lý thời gian & Tự học · 时间管理与终身学习任意1关100%通关' },
    hat_legend: { type: 'hat', zh: '传奇星月冠', vi: 'Vương miện huyền thoại', unlock: 'Đạt 100% 1 màn Đại tiệc 50 Chặng · 星辰大海终极庆典任意1关100%通关' },
    top_tang: { type: 'top', zh: '唐装', vi: 'Đường trang', unlock: 'Điểm danh 7 ngày · 连续打卡7天' },
    top_cheong: { type: 'top', zh: '长衫', vi: 'Áo trường sam', unlock: 'Điểm danh 3 tháng · 连续打卡3个月' },
    top_chef: { type: 'top', zh: '厨师围裙', vi: 'Tạp dề đầu bếp', unlock: 'Đạt 100% 2 màn Phố nhà hàng · 餐厅街任意2关100%通关' },
    top_hanfu: { type: 'top', zh: '清雅汉服', vi: 'Hán phục cổ điển', unlock: 'Đạt 100% 2 màn Phố cổ · 老城区任意2关100%通关' },
    top_hoodie: { type: 'top', zh: '活力卫衣', vi: 'Áo hoodie năng động', unlock: 'Đạt 100% 2 màn Vòng bạn bè · 朋友圈任意2关100%通关' },
    top_barista: { type: 'top', zh: '咖啡师围裙', vi: 'Tạp dề barista', unlock: 'Đạt 100% 2 màn Quán cà phê · 咖啡厅任意2关100%通关' },
    top_date: { type: 'top', zh: '约会小礼服', vi: 'Trang phục hẹn hò', unlock: 'Đạt 100% 2 màn Chuyện tình yêu · 谈恋爱任意2关100%通关' },
    top_blazer: { type: 'top', zh: '时尚西装', vi: 'Áo khoác blazer', unlock: 'Đạt 100% 2 màn Trung tâm thương mại · 购物中心任意2关100%通关' },
    top_travel: { type: 'top', zh: '旅行风衣', vi: 'Áo khoác du lịch', unlock: 'Đạt 100% 2 màn Sân bay & Du lịch · 机场与旅行任意2关100%通关' },
    top_doctor: { type: 'top', zh: '白大褂', vi: 'Áo blouse bác sĩ', unlock: 'Đạt 100% 2 màn Bệnh viện & Sức khỏe · 医院与健康任意2关100%通关' },
    top_suit: { type: 'top', zh: '职场衬衫', vi: 'Áo sơ mi công sở', unlock: 'Đạt 100% 2 màn Công sở & Phỏng vấn · 职场与面试任意2关100%通关' },
    top_pajama: { type: 'top', zh: '软萌家居服', vi: 'Đồ mặc nhà êm ái', unlock: 'Đạt 100% 2 màn Thuê nhà & Cuộc sống · 租房与居家任意2关100%通关' },
    top_uniform: { type: 'top', zh: '学院毛衣', vi: 'Áo len học đường', unlock: 'Đạt 100% 2 màn Trường học & Lớp học · 校园与课堂任意2关100%通关' },
    top_vest: { type: 'top', zh: '精英马甲', vi: 'Áo gile thanh lịch', unlock: 'Đạt 100% 2 màn Ngân hàng & Tài chính · 银行与理财任意2关100%通关' },
    top_jersey: { type: 'top', zh: '活力运动服', vi: 'Áo thể thao', unlock: 'Đạt 100% 2 màn Thể thao & Tập gym · 健身与运动任意2关100%通关' },
    top_apron: { type: 'top', zh: '印花围裙', vi: 'Tạp dề nội trợ', unlock: 'Đạt 100% 2 màn Siêu thị & Nấu ăn · 超市与做饭任意2关100%通关' },
    top_cardigan: { type: 'top', zh: '温柔开衫', vi: 'Áo cardigan dịu dàng', unlock: 'Đạt 100% 2 màn Làm tóc & Thời trang · 美发与穿搭任意2关100%通关' },
    top_popcorn: { type: 'top', zh: '潮流夹克', vi: 'Áo khoác cá tính', unlock: 'Đạt 100% 2 màn Điện ảnh & Giải trí · 电影与娱乐任意2关100%通关' },
    top_paw: { type: 'top', zh: '萌宠卫衣', vi: 'Áo in dấu chân cún', unlock: 'Đạt 100% 2 màn Thú cưng & Thiên nhiên · 宠物与自然任意2关100%通关' },
    top_qipao: { type: 'top', zh: '节庆新衣', vi: 'Trang phục lễ hội', unlock: 'Đạt 100% 2 màn Lễ hội & Phong tục · 节日与习俗任意2关100%通关' },
    top_tech: { type: 'top', zh: '极客冲锋衣', vi: 'Áo khoác công nghệ', unlock: 'Đạt 100% 2 màn Công nghệ & Số hóa · 科技与数码任意2关100%通关' },
    top_cape: { type: 'top', zh: '冒险家披风', vi: 'Áo choàng thám hiểm', unlock: 'Đạt 100% 2 màn Ước mơ & Trưởng thành · 梦想与成长任意2关100%通关' },
    top_tea: { type: 'top', zh: '青瓷茶服', vi: 'Áo trà đạo', unlock: 'Đạt 100% 2 màn Quán trà & Ẩm thực · 茶馆与美食文化任意2关100%通关' },
    top_train: { type: 'top', zh: '高铁制服', vi: 'Đồng phục tàu cao tốc', unlock: 'Đạt 100% 2 màn Tàu cao tốc & Tự lái · 高铁与自驾任意2关100%通关' },
    top_rider: { type: 'top', zh: '速递夹克', vi: 'Áo khoác giao hàng', unlock: 'Đạt 100% 2 màn Giao hàng & Đặt đồ ăn · 快递与外卖任意2关100%通关' },
    top_library: { type: 'top', zh: '复古马甲', vi: 'Áo len thư viện', unlock: 'Đạt 100% 2 màn Thư viện & Đọc sách · 图书馆与阅读任意2关100%通关' },
    top_raincoat: { type: 'top', zh: '透明雨衣', vi: 'Áo mưa đáng yêu', unlock: 'Đạt 100% 2 màn Thời tiết & Bốn mùa · 天气与四季任意2关100%通关' },
    top_formal: { type: 'top', zh: '礼服西装', vi: 'Trang phục dự tiệc', unlock: 'Đạt 100% 2 màn Hôn nhân & Gia đình · 婚恋与家庭任意2关100%通关' },
    top_ceo: { type: 'top', zh: '精英风衣', vi: 'Áo khoác doanh nhân', unlock: 'Đạt 100% 2 màn Khởi nghiệp & TMĐT · 创业与跨境电商任意2关100%通关' },
    top_linen: { type: 'top', zh: '棉麻禅衣', vi: 'Áo vải lanh dưỡng sinh', unlock: 'Đạt 100% 2 màn Đông y & Dưỡng sinh · 中医与养生任意2关100%通关' },
    top_camera: { type: 'top', zh: '摄影背带装', vi: 'Áo yếm nhiếp ảnh', unlock: 'Đạt 100% 2 màn Âm nhạc & Nhiếp ảnh · 音乐与摄影任意2关100%通关' },
    top_globe: { type: 'top', zh: '星辰旅行装', vi: 'Trang phục du hành', unlock: 'Đạt 100% 2 màn Giao lưu Việt-Trung · 中越交流与环球旅行任意2关100%通关' },
    top_street: { type: 'top', zh: '潮酷夜市衫', vi: 'Áo dạo chợ đêm', unlock: 'Đạt 100% 2 màn Chợ đêm & Ẩm thực đường phố · 夜市与小吃街任意2关100%通关' },
    top_robe: { type: 'top', zh: '软绵浴袍', vi: 'Áo choàng nghỉ dưỡng', unlock: 'Đạt 100% 2 màn Khách sạn & Homestay · 酒店与民宿任意2关100%通关' },
    top_museum: { type: 'top', zh: '典雅长裙', vi: 'Trang phục bảo tàng', unlock: 'Đạt 100% 2 màn Bảo tàng & Lịch sử · 博物馆与历史任意2关100%通关' },
    top_spa: { type: 'top', zh: '香薰居家袍', vi: 'Áo spa thư giãn', unlock: 'Đạt 100% 2 màn Làm đẹp & Spa · 美容与水疗任意2关100%通关' },
    top_baker: { type: 'top', zh: '甜品围裙', vi: 'Tạp dề thợ bánh', unlock: 'Đạt 100% 2 màn Làm bánh & Tráng miệng · 烘焙与甜品任意2关100%通关' },
    top_camp: { type: 'top', zh: '户外冲锋衣', vi: 'Áo khoác cắm trại', unlock: 'Đạt 100% 2 màn Dã ngoại & Cắm trại · 户外与露营任意2关100%通关' },
    top_driver: { type: 'top', zh: '炫酷车手服', vi: 'Áo khoác lái xe', unlock: 'Đạt 100% 2 màn Xe điện & Di chuyển xanh · 租车与新能源任意2关100%通关' },
    top_creator: { type: 'top', zh: '博主潮卫衣', vi: 'Áo hoodie sáng tạo', unlock: 'Đạt 100% 2 màn Mạng xã hội & Video ngắn · 社交媒体与短视频任意2关100%通关' },
    top_gamer: { type: 'top', zh: '战队队服', vi: 'Áo đồng phục đội', unlock: 'Đạt 100% 2 màn Game & Boardgame · 电竞与桌游任意2关100%通关' },
    top_volunteer: { type: 'top', zh: '公益马甲', vi: 'Áo gile tình nguyện', unlock: 'Đạt 100% 2 màn Tình nguyện & Cộng đồng · 志愿与公益任意2关100%通关' },
    top_campus: { type: 'top', zh: '名校棒球服', vi: 'Áo khoác đại học', unlock: 'Đạt 100% 2 màn Du học & Học bổng · 留学与申请任意2关100%通关' },
    top_decor: { type: 'top', zh: '工装背带裤', vi: 'Yếm thiết kế nhà', unlock: 'Đạt 100% 2 màn Trang trí nhà & Sắp xếp · 租房装修与收纳任意2关100%通关' },
    top_medic: { type: 'top', zh: '急救守护服', vi: 'Áo cứu hộ', unlock: 'Đạt 100% 2 màn Bảo hiểm & Cấp cứu · 保险与急诊任意2关100%通关' },
    top_mindful: { type: 'top', zh: '舒心针织衫', vi: 'Áo len nhẹ nhàng', unlock: 'Đạt 100% 2 màn Tâm lý & Giảm căng thẳng · 心理与减压任意2关100%通关' },
    top_expo: { type: 'top', zh: '商务套西', vi: 'Vest công tác', unlock: 'Đạt 100% 2 màn Công tác & Triển lãm · 商务出差与展会任意2关100%通关' },
    top_law: { type: 'top', zh: '干练风衣', vi: 'Áo choàng công sở', unlock: 'Đạt 100% 2 màn Pháp luật & Quyền lợi · 法律与消费者维权任意2关100%通关' },
    top_craft: { type: 'top', zh: '国风刺绣衫', vi: 'Áo thêu truyền thống', unlock: 'Đạt 100% 2 màn Di sản & Thủ công · 非遗与手工艺任意2关100%通关' },
    top_astro: { type: 'top', zh: '宇航探索服', vi: 'Đồ phi hành gia', unlock: 'Đạt 100% 2 màn Thiên văn & Khoa học · 天文与科普任意2关100%通关' },
    top_growth: { type: 'top', zh: '学院风风衣', vi: 'Áo khoác tri thức', unlock: 'Đạt 100% 2 màn Quản lý thời gian & Tự học · 时间管理与终身学习任意2关100%通关' },
    top_legend: { type: 'top', zh: '荣耀大冒险袍', vi: 'Áo choàng huyền thoại', unlock: 'Đạt 100% 2 màn Đại tiệc 50 Chặng · 星辰大海终极庆典任意2关100%通关' },
    b1: { type: 'badge', zh: '第一步', vi: 'Bước đầu tiên', unlock: 'Điểm danh 1 ngày · 连续打卡1天' },
    b3: { type: 'badge', zh: '三天', vi: '3 ngày liền', unlock: 'Điểm danh 3 ngày · 连续打卡3天' },
    b7: { type: 'badge', zh: '一周坚持', vi: 'Kiên trì một tuần', unlock: 'Điểm danh 7 ngày · 连续打卡7天' },
    b15: { type: 'badge', zh: '半月', vi: 'Nửa tháng', unlock: 'Điểm danh 15 ngày · 连续打卡15天' },
    b30: { type: 'badge', zh: '一个月', vi: 'Một tháng', unlock: 'Điểm danh 1 tháng · 连续打卡1个月' },
    b90: { type: 'badge', zh: '三个月', vi: 'Ba tháng', unlock: 'Điểm danh 3 tháng · 连续打卡3个月' },
    b180: { type: 'badge', zh: '半年', vi: 'Nửa năm', unlock: 'Điểm danh 6 tháng · 连续打卡6个月' },
    b365: { type: 'badge', zh: '一年', vi: 'Một năm', unlock: 'Điểm danh 1 năm · 连续打卡1年' },
    t3: { type: 'title', zh: '三天坚持', vi: 'Nhiệt huyết 3 ngày', unlock: 'Điểm danh 3 ngày · 连续打卡3天' },
    t15: { type: 'title', zh: '半月勇士', vi: 'Dũng sĩ nửa tháng', unlock: 'Điểm danh 15 ngày · 连续打卡15天' },
    t90: { type: 'title', zh: '汉语探险家', vi: 'Nhà thám hiểm Hán ngữ', unlock: 'Điểm danh 3 tháng · 连续打卡3个月' },
    t365: { type: 'title', zh: '汉语达人', vi: 'Cao thủ Hán ngữ', unlock: 'Điểm danh 1 năm · 连续打卡1年' },
    c30: { type: 'cert', zh: '一个月证书', vi: 'Chứng nhận 1 tháng', days: 30, unlock: 'Điểm danh 1 tháng · 连续打卡1个月' },
    c180: { type: 'cert', zh: '半年证书', vi: 'Chứng nhận 6 tháng', days: 180, unlock: 'Điểm danh 6 tháng · 连续打卡6个月' },
    c365: { type: 'cert', zh: '一年金色证书', vi: 'Chứng nhận vàng 1 năm', days: 365, unlock: 'Điểm danh 1 năm · 连续打卡1年' },
    // 金币小店 — 小如专属比心粒子皮肤 & 环绕光环（解决金币溢出 + 让小如玩家也有丰富收集！）
    fx_spark: { type: 'fx', zh: '星愿微光', vi: 'Ánh sao nhỏ', price: 30, skin: 'spark', unlock: 'Cửa hàng xu (30 xu) · 金币小店入门兑换' },
    fx_sakura: { type: 'fx', zh: '樱花花雨', vi: 'Mưa hoa anh đào', price: 60, skin: 'sakura', unlock: 'Cửa hàng xu (60 xu) · 金币小店兑换' },
    fx_gold: { type: 'fx', zh: '流光星河', vi: 'Sao vàng lấp lánh', price: 80, skin: 'gold', unlock: 'Cửa hàng xu (80 xu) · 金币小店兑换' },
    fx_rainbow: { type: 'fx', zh: '彩虹糖心', vi: 'Trái tim cầu vồng', price: 100, skin: 'rainbow', unlock: 'Cửa hàng xu (100 xu) · 金币小店兑换' },
    fx_cafe: { type: 'fx', zh: '拿铁拉花', vi: 'Hương cà phê ấm', price: 80, skin: 'cafe', unlock: 'Cửa hàng xu (80 xu) · 金币小店兑换' }
  };

  const MILESTONE_REWARDS = {
    1: ['b1', 'hat_cap'], 3: ['b3', 't3'], 7: ['b7', 'top_tang'],
    15: ['b15', 'char_dragon', 't15'], 30: ['b30', 'c30'],
    90: ['b90', 't90', 'top_cheong'], 180: ['b180', 'char_panda', 'c180'],
    365: ['b365', 't365', 'hat_crown', 'c365']
  };

  // 每张地图严格对应自己的 100% 通关专属奖励 [帽子, 服装]，不再跨图提前剧透（共 50 张地图 = 100 件装扮）
  const PERFECT_MAP_REWARDS = {
    m1: ['hat_chef', 'top_chef'],
    m2: ['hat_lantern', 'top_hanfu'],
    m3: ['hat_headphones', 'top_hoodie'],
    m4: ['hat_beret', 'top_barista'],
    m5: ['hat_heart', 'top_date'],
    m6: ['hat_visor', 'top_blazer'],
    m7: ['hat_pilot', 'top_travel'],
    m8: ['hat_nurse', 'top_doctor'],
    m9: ['hat_glasses', 'top_suit'],
    m10: ['hat_bandana', 'top_pajama'],
    m11: ['hat_grad', 'top_uniform'],
    m12: ['hat_bowtie', 'top_vest'],
    m13: ['hat_sweatband', 'top_jersey'],
    m14: ['hat_straw', 'top_apron'],
    m15: ['hat_ribbon', 'top_cardigan'],
    m16: ['hat_3d', 'top_popcorn'],
    m17: ['hat_cat', 'top_paw'],
    m18: ['hat_lion', 'top_qipao'],
    m19: ['hat_vr', 'top_tech'],
    m20: ['hat_star', 'top_cape'],
    m21: ['hat_bamboo', 'top_tea'],
    m22: ['hat_conductor', 'top_train'],
    m23: ['hat_helmet', 'top_rider'],
    m24: ['hat_monocle', 'top_library'],
    m25: ['hat_rain', 'top_raincoat'],
    m26: ['hat_veil', 'top_formal'],
    m27: ['hat_fedora', 'top_ceo'],
    m28: ['hat_herb', 'top_linen'],
    m29: ['hat_artist', 'top_camera'],
    m30: ['hat_explorer', 'top_globe'],
    m31: ['hat_skewer', 'top_street'],
    m32: ['hat_sleepmask', 'top_robe'],
    m33: ['hat_scholar', 'top_museum'],
    m34: ['hat_towel', 'top_spa'],
    m35: ['hat_cupcake', 'top_baker'],
    m36: ['hat_bucket', 'top_camp'],
    m37: ['hat_racing', 'top_driver'],
    m38: ['hat_ringlight', 'top_creator'],
    m39: ['hat_gamer', 'top_gamer'],
    m40: ['hat_sunflower', 'top_volunteer'],
    m41: ['hat_oxford', 'top_campus'],
    m42: ['hat_painter', 'top_decor'],
    m43: ['hat_medic', 'top_medic'],
    m44: ['hat_cloud', 'top_mindful'],
    m45: ['hat_badgehat', 'top_expo'],
    m46: ['hat_scales', 'top_law'],
    m47: ['hat_embroidery', 'top_craft'],
    m48: ['hat_astro', 'top_astro'],
    m49: ['hat_clock', 'top_growth'],
    m50: ['hat_legend', 'top_legend']
  };
  const ALL_PERFECT_POOL = [
    'hat_chef', 'top_chef', 'hat_lantern', 'top_hanfu',
    'hat_headphones', 'top_hoodie', 'hat_beret', 'top_barista',
    'hat_heart', 'top_date',
    'hat_visor', 'top_blazer', 'hat_pilot', 'top_travel',
    'hat_nurse', 'top_doctor', 'hat_glasses', 'top_suit',
    'hat_bandana', 'top_pajama',
    'hat_grad', 'top_uniform', 'hat_bowtie', 'top_vest',
    'hat_sweatband', 'top_jersey', 'hat_straw', 'top_apron',
    'hat_ribbon', 'top_cardigan', 'hat_3d', 'top_popcorn',
    'hat_cat', 'top_paw', 'hat_lion', 'top_qipao',
    'hat_vr', 'top_tech', 'hat_star', 'top_cape',
    'hat_bamboo', 'top_tea', 'hat_conductor', 'top_train',
    'hat_helmet', 'top_rider', 'hat_monocle', 'top_library',
    'hat_rain', 'top_raincoat', 'hat_veil', 'top_formal',
    'hat_fedora', 'top_ceo', 'hat_herb', 'top_linen',
    'hat_artist', 'top_camera', 'hat_explorer', 'top_globe',
    'hat_skewer', 'top_street', 'hat_sleepmask', 'top_robe',
    'hat_scholar', 'top_museum', 'hat_towel', 'top_spa',
    'hat_cupcake', 'top_baker', 'hat_bucket', 'top_camp',
    'hat_racing', 'top_driver', 'hat_ringlight', 'top_creator',
    'hat_gamer', 'top_gamer', 'hat_sunflower', 'top_volunteer',
    'hat_oxford', 'top_campus', 'hat_painter', 'top_decor',
    'hat_medic', 'top_medic', 'hat_cloud', 'top_mindful',
    'hat_badgehat', 'top_expo', 'hat_scales', 'top_law',
    'hat_embroidery', 'top_craft', 'hat_astro', 'top_astro',
    'hat_clock', 'top_growth', 'hat_legend', 'top_legend'
  ];

  function dayNum(s) { const p = s.split('-').map(Number); return Math.round(Date.UTC(p[0], p[1] - 1, p[2]) / 86400000); }
  function todayStr(d) {
    d = d || new Date();
    const m = String(d.getMonth() + 1).padStart(2, '0'), day = String(d.getDate()).padStart(2, '0');
    return d.getFullYear() + '-' + m + '-' + day;
  }

  function newState() {
    return {
      name: '', char: 'char_nhu', coins: 0, xp: 0, stars: {}, days: [], streak: 0, best: 0,
      last: null, passes: 0, passLog: {}, owned: ['char_boy', 'char_girl', 'char_nhu'], equip: { hat: null, top: null },
      title: null, claimed: [], unlockedMaps: [0], perfectLevels: [],
      nhuFx: 'default', mistakes: [], muteMode: false, eyeReminder: true, mockBest: {},
      stats: { spoken: 0, exams: 0, levelsCleared: 0 }
    };
  }

  function grant(s, ids) {
    ids.forEach(function (id) {
      const it = ITEMS[id];
      if (!it) return;
      if (s.owned.indexOf(id) < 0) s.owned.push(id);
      if (it.type === 'hat' && !s.equip.hat) s.equip.hat = id;
      if (it.type === 'top' && !s.equip.top) s.equip.top = id;
      if (it.type === 'title' && !s.title) s.title = id;
    });
  }

  function checkin(s, date) {
    if (s.last) {
      const gap = dayNum(date) - dayNum(s.last);
      // 防止同一天重复打卡，也防止回调系统时间/向西跨时区刷连胜或异常日期 (NaN / gap <= 0)
      if (!Number.isFinite(gap) || gap <= 0) return { isNew: false, streak: s.streak, used: 0, rewards: [] };
      let used = 0;
      if (gap > 1) {
        const missed = gap - 1;
        if (missed <= 2 && s.passes >= missed) {
          s.passes -= missed;
          used = missed;
          s.streak += missed;
        } else {
          s.streak = 0;
        }
      }
      const from = s.streak;
      s.streak += 1;
      if (s.streak > s.best) s.best = s.streak;
      s.last = date;
      if (s.days.indexOf(date) < 0) s.days.push(date);
      const rewards = [];
      MILESTONES.forEach(function (m) {
        if (m > from && m <= s.streak && s.claimed.indexOf(m) < 0) {
          s.claimed.push(m);
          grant(s, MILESTONE_REWARDS[m]);
          rewards.push({ days: m, items: MILESTONE_REWARDS[m].slice() });
        }
      });
      return { isNew: true, streak: s.streak, used: used, rewards: rewards };
    }
    s.streak = 1;
    if (s.streak > s.best) s.best = s.streak;
    s.last = date;
    if (s.days.indexOf(date) < 0) s.days.push(date);
    const rewards = [];
    MILESTONES.forEach(function (m) {
      if (m <= s.streak && s.claimed.indexOf(m) < 0) {
        s.claimed.push(m);
        grant(s, MILESTONE_REWARDS[m]);
        rewards.push({ days: m, items: MILESTONE_REWARDS[m].slice() });
      }
    });
    return { isNew: true, streak: s.streak, used: 0, rewards: rewards };
  }

  function currentStreak(s, today) {
    if (!s.last) return 0;
    const gap = dayNum(today) - dayNum(s.last);
    if (gap <= 1) return s.streak;
    const missed = gap - 1;
    return (missed <= 2 && s.passes >= missed) ? s.streak : 0;
  }

  function buyPass(s, date) {
    const month = date.slice(0, 7);
    const n = s.passLog[month] || 0;
    if (n >= 2) return { ok: false, reason: 'limit' };
    if (s.coins < 50) return { ok: false, reason: 'coins' };
    s.coins -= 50; s.passes += 1; s.passLog[month] = n + 1;
    return { ok: true };
  }

  function buyShopItem(s, id) {
    const it = ITEMS[id];
    if (!it || typeof it.price !== 'number') return { ok: false, reason: 'invalid' };
    if (s.owned.indexOf(id) >= 0) return { ok: false, reason: 'owned' };
    if (s.coins < it.price) return { ok: false, reason: 'coins' };
    s.coins -= it.price;
    s.owned.push(id);
    if (it.type === 'fx') s.nhuFx = it.skin || 'default';
    return { ok: true, item: it };
  }

  function addMistake(s, item) {
    if (!item || !item.zh) return;
    if (!Array.isArray(s.mistakes)) s.mistakes = [];
    const exists = s.mistakes.findIndex(function (m) { return m.zh === item.zh; });
    if (exists >= 0) s.mistakes.splice(exists, 1);
    s.mistakes.unshift({ zh: item.zh, py: item.py || '', vi: item.vi || '' });
    if (s.mistakes.length > 40) s.mistakes.length = 40;
  }

  function recordMockCheckin(s, total, date) {
    const coins = total >= 180 ? 25 : 10;
    const xp = total >= 180 ? 40 : 15;
    s.coins += coins;
    s.xp += xp;
    if (!isObj(s.stats)) s.stats = { spoken: 0, exams: 0, levelsCleared: 0 };
    s.stats.exams = (s.stats.exams || 0) + 1;
    const ci = checkin(s, date);
    return { coins: coins, xp: xp, checkin: ci };
  }

  function levelStars(score) {
    if (!(score >= 0.6)) return 0;
    return score >= 0.85 ? 3 : score >= 0.72 ? 2 : 1;
  }

  // 严格只发放当前地图的未拥有 100% 装扮（每图 2 件：帽子 → 服装），不跨图剧透
  function grantPerfectReward(s, mapId, levelId) {
    if (!Array.isArray(s.perfectLevels)) s.perfectLevels = [];
    if (s.perfectLevels.indexOf(levelId) >= 0) return null;
    const mapPool = PERFECT_MAP_REWARDS[mapId] || [];
    const picked = mapPool.find(function (id) { return s.owned.indexOf(id) < 0; });
    if (!picked) return null;
    s.perfectLevels.push(levelId);
    s.owned.push(picked);
    return picked;
  }

  function finishLevel(s, levelId, stars, date, comboBonus, isPerfect, mapId) {
    comboBonus = comboBonus || 0;
    if (stars < 1) {
      return { passed: false, coins: 0, xp: 0, isReplay: false, perfectItem: null, checkin: { isNew: false, streak: s.streak, used: 0, rewards: [] } };
    }
    const prev = s.stars[levelId] || 0;
    const isReplay = prev >= 1;
    let coins = 0, xp = 0;
    if (!isReplay) {
      coins = 10 + stars * 5 + comboBonus;
      xp = 20 + stars * 10;
    } else if (stars > prev) {
      coins = (stars - prev) * 5 + Math.min(comboBonus, 3);
      xp = (stars - prev) * 10;
    } else {
      coins = 2;
      xp = 5;
    }
    if (stars > prev) s.stars[levelId] = stars;
    s.coins += coins; s.xp += xp;
    if (!isObj(s.stats)) s.stats = { spoken: 0, exams: 0, levelsCleared: 0 };
    s.stats.levelsCleared = (s.stats.levelsCleared || 0) + 1;
    const mMatch = String(levelId).match(/^m\d+/);
    const perfectItem = isPerfect ? grantPerfectReward(s, mapId || (mMatch ? mMatch[0] : ''), levelId) : null;
    const ci = checkin(s, date);
    return { passed: true, coins: coins, xp: xp, isReplay: isReplay, perfectItem: perfectItem, checkin: ci };
  }

  // 定级与模拟考解锁适配 50 张地图：3/5 解锁地图2，4/5 (HSK 3 达标) 解锁前 10 张核心地图，5/5 (HSK 4 达标) 解锁全部 50 张地图
  function applyPlacement(s, correctCount) {
    if (!Array.isArray(s.unlockedMaps)) s.unlockedMaps = [0];
    const unlock = function (idx) { if (s.unlockedMaps.indexOf(idx) < 0) s.unlockedMaps.push(idx); };
    if (correctCount >= 3) unlock(1);
    if (correctCount >= 4) {
      for (let i = 1; i < 10; i++) unlock(i);
    }
    if (correctCount >= 5) {
      for (let i = 1; i < 50; i++) unlock(i);
    }
    return s.unlockedMaps.slice();
  }

  function mapUnlocked(s, data, idx) {
    if (idx === 0) return true;
    if (Array.isArray(s.unlockedMaps) && s.unlockedMaps.indexOf(idx) >= 0) return true;
    return data.maps[idx - 1].levels.every(function (l) { return l.type === 'vocab' || (s.stars[l.id] || 0) >= 1; });
  }
  function levelUnlocked(s, data, mi, li) {
    if (!mapUnlocked(s, data, mi)) return false;
    if (li === 0) return true;
    const levels = data.maps[mi].levels;
    if (li === 1 && levels[0] && levels[0].type === 'vocab') return true;
    const lv = levels[li];
    if ((s.stars[lv.id] || 0) >= 1) return true;
    return (s.stars[levels[li - 1].id] || 0) >= 1;
  }

  const KEY = 'hanyuquest_v1';
  const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
  const MONTH_RE = /^\d{4}-\d{2}$/;
  const LEVEL_ID_RE = /^[a-z0-9_]{2,20}$/i;
  function isObj(x) { return !!x && typeof x === 'object' && !Array.isArray(x); }
  function hasOwn(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  function hasItem(id) { return typeof id === 'string' && hasOwn(ITEMS, id); }
  function toNonNegInt(v) { return (typeof v === 'number' && Number.isFinite(v) && v >= 0) ? Math.floor(v) : 0; }
  function sanitizeState(r) {
    const st = newState();
    if (!isObj(r)) return st;
    // 严格白名单逐字段读取，杜绝 __proto__ 原型污染与恶意键值注入
    st.name = typeof r.name === 'string' ? r.name.slice(0, 24) : '';
    st.last = (typeof r.last === 'string' && DATE_RE.test(r.last)) ? r.last : null;
    st.coins = toNonNegInt(r.coins);
    st.xp = toNonNegInt(r.xp);
    st.streak = toNonNegInt(r.streak);
    st.best = Math.max(st.streak, toNonNegInt(r.best));
    st.passes = toNonNegInt(r.passes);
    const cleanStars = {};
    if (isObj(r.stars)) {
      Object.keys(r.stars).forEach(function (k) {
        if (LEVEL_ID_RE.test(k) && k !== '__proto__' && k !== 'constructor' && k !== 'prototype') {
          cleanStars[k] = Math.min(3, toNonNegInt(r.stars[k]));
        }
      });
    }
    st.stars = cleanStars;
    const cleanPassLog = {};
    if (isObj(r.passLog)) {
      Object.keys(r.passLog).forEach(function (k) {
        if (MONTH_RE.test(k)) cleanPassLog[k] = Math.min(2, toNonNegInt(r.passLog[k]));
      });
    }
    st.passLog = cleanPassLog;
    const dedup = function (arr) {
      const out = [];
      for (let i = 0; i < arr.length; i++) if (out.indexOf(arr[i]) < 0) out.push(arr[i]);
      return out;
    };
    st.days = Array.isArray(r.days) ? dedup(r.days.filter(function (d) { return typeof d === 'string' && DATE_RE.test(d); })).slice(-1000) : [];
    const cleanOwned = [];
    (Array.isArray(r.owned) ? r.owned : []).forEach(function (id) {
      if (hasItem(id) && cleanOwned.indexOf(id) < 0) cleanOwned.push(id);
    });
    ['char_boy', 'char_girl', 'char_nhu'].forEach(function (id) {
      if (cleanOwned.indexOf(id) < 0) cleanOwned.push(id);
    });
    st.owned = cleanOwned;
    st.char = (hasItem(r.char) && ITEMS[r.char].type === 'char' && st.owned.indexOf(r.char) >= 0) ? r.char : 'char_nhu';
    st.title = (hasItem(r.title) && ITEMS[r.title].type === 'title' && st.owned.indexOf(r.title) >= 0) ? r.title : null;
    st.equip = {
      hat: (isObj(r.equip) && hasItem(r.equip.hat) && ITEMS[r.equip.hat].type === 'hat' && st.owned.indexOf(r.equip.hat) >= 0) ? r.equip.hat : null,
      top: (isObj(r.equip) && hasItem(r.equip.top) && ITEMS[r.equip.top].type === 'top' && st.owned.indexOf(r.equip.top) >= 0) ? r.equip.top : null
    };
    st.claimed = Array.isArray(r.claimed) ? dedup(r.claimed.filter(function (m) { return MILESTONES.indexOf(m) >= 0; })) : [];
    st.unlockedMaps = Array.isArray(r.unlockedMaps) ? dedup(r.unlockedMaps.filter(function (i) { return typeof i === 'number' && Number.isFinite(i) && i >= 0 && i < 60; })).slice(0, 60) : [0];
    if (st.unlockedMaps.indexOf(0) < 0) st.unlockedMaps.unshift(0);
    st.perfectLevels = Array.isArray(r.perfectLevels) ? dedup(r.perfectLevels.filter(function (id) { return typeof id === 'string' && LEVEL_ID_RE.test(id); })).slice(0, 300) : [];
    const validSkins = ['default', 'spark', 'sakura', 'gold', 'rainbow', 'cafe'];
    const wantFx = (typeof r.nhuFx === 'string' && validSkins.indexOf(r.nhuFx) >= 0) ? r.nhuFx : 'default';
    st.nhuFx = (wantFx === 'default' || st.owned.indexOf('fx_' + wantFx) >= 0) ? wantFx : 'default';
    st.mistakes = Array.isArray(r.mistakes)
      ? r.mistakes.filter(function (m) { return isObj(m) && typeof m.zh === 'string' && m.zh.length > 0; }).slice(0, 40).map(function (m) {
        return {
          zh: m.zh.slice(0, 120),
          py: typeof m.py === 'string' ? m.py.slice(0, 200) : '',
          vi: typeof m.vi === 'string' ? m.vi.slice(0, 200) : ''
        };
      })
      : [];
    st.muteMode = !!r.muteMode;
    st.eyeReminder = r.eyeReminder !== false;
    const cleanMockBest = {};
    if (isObj(r.mockBest)) {
      ['hsk3', 'hsk4'].forEach(function (k) {
        if (typeof r.mockBest[k] === 'number' && Number.isFinite(r.mockBest[k]) && r.mockBest[k] >= 0) {
          cleanMockBest[k] = Math.min(300, Math.floor(r.mockBest[k]));
        }
      });
    }
    st.mockBest = cleanMockBest;
    st.stats = {
      spoken: isObj(r.stats) ? toNonNegInt(r.stats.spoken) : 0,
      exams: isObj(r.stats) ? toNonNegInt(r.stats.exams) : 0,
      levelsCleared: isObj(r.stats) ? toNonNegInt(r.stats.levelsCleared) : 0
    };
    return st;
  }
  function utf8ToB64(str) {
    if (typeof TextEncoder !== 'undefined') {
      const bytes = new TextEncoder().encode(str);
      let bin = '';
      for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
      return btoa(bin);
    }
    return btoa(unescape(encodeURIComponent(str)));
  }
  function b64ToUtf8(b64) {
    const bin = atob(b64);
    if (typeof TextDecoder !== 'undefined') {
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return new TextDecoder().decode(bytes);
    }
    return decodeURIComponent(escape(bin));
  }
  const Store = {
    available: function () {
      try {
        const k = '__hq_probe__';
        localStorage.setItem(k, '1');
        localStorage.removeItem(k);
        return true;
      } catch (e) { return false; }
    },
    load: function () {
      try {
        const r = JSON.parse(localStorage.getItem(KEY));
        if (isObj(r)) return sanitizeState(r);
      } catch (e) {}
      return newState();
    },
    save: function (s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} },
    reset: function () { try { localStorage.removeItem(KEY); } catch (e) {} return newState(); },
    exportCode: function (s) {
      const json = JSON.stringify(sanitizeState(s));
      try { return 'HQ1:' + utf8ToB64(json); } catch (e) { return json; }
    },
    importCode: function (code) {
      try {
        let raw = String(code || '').trim();
        if (!raw || raw.length > 131072) return null;
        if (raw.indexOf('HQ1:') === 0) raw = b64ToUtf8(raw.slice(4));
        const parsed = JSON.parse(raw);
        if (!isObj(parsed)) return null;
        const clean = sanitizeState(parsed);
        Store.save(clean);
        return clean;
      } catch (e) { return null; }
    }
  };

  const api = {
    MILESTONES, LABELS, ITEMS, MILESTONE_REWARDS, PERFECT_MAP_REWARDS, ALL_PERFECT_POOL, dayNum, todayStr, newState, grant, checkin,
    currentStreak, buyPass, buyShopItem, addMistake, recordMockCheckin, levelStars, grantPerfectReward, finishLevel, applyPlacement, mapUnlocked, levelUnlocked, Store
  };
  if (typeof module !== 'undefined') module.exports = api; else root.Core = api;
})(typeof window !== 'undefined' ? window : this);
