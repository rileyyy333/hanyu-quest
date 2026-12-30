// Dữ liệu màn chơi HSK 3–4 / HSK 3–4 关卡与情景对话数据（完整标点 + 50 词高频跟读 + 同场景高区分度 BOSS 干扰项）
window.GAME_DATA = {
  maps: [
    {
      id: 'm1', zh: '餐厅街', vi: 'Phố nhà hàng', theme: 'noodle', tag: '美食 · Ẩm thực',
      levels: [
        { id: 'm1v', zh: '高频词语跟读', vi: '10 từ & cụm từ cốt lõi', type: 'vocab', words: [
          { zh: '预约', py: 'yùyuē', hv: 'dự ước', vi: 'Đặt trước', exZh: '我们提前预约了两位。', exPy: 'Wǒmen tíqián yùyuēle liǎng wèi.', exVi: 'Chúng tôi đã đặt trước bàn hai người.', tip: 'Thanh 4 (yù, tròn môi) + thanh 1 (yuē, ngang cao)' },
          { zh: '靠窗', py: 'kàochuāng', vi: 'Cạnh cửa sổ', exZh: '请问还有靠窗的座位吗？', exPy: 'Qǐngwèn hái yǒu kàochuāng de zuòwèi ma?', exVi: 'Xin hỏi còn chỗ ngồi cạnh cửa sổ không?', tip: 'k- bật hơi (kào thanh 4) + ch- cong lưỡi bật hơi (chuāng thanh 1)' },
          { zh: '招牌菜', py: 'zhāopáicài', hv: 'chiêu bài thái', vi: 'Món đặc sản của quán', exZh: '请问你们这儿有什么招牌菜？', exPy: 'Qǐngwèn nǐmen zhèr yǒu shénme zhāopáicài?', exVi: 'Xin hỏi quán mình có món đặc sản nào?', tip: 'zh- cong lưỡi (thanh 1) + p- bật hơi (thanh 2) + c- bật hơi (thanh 4)' },
          { zh: '菜单', py: 'càidān', hv: 'thái đơn', vi: 'Thực đơn', exZh: '稍微等一下，我再看看菜单。', exPy: 'Shāowēi děng yíxià, wǒ zài kànkan càidān.', exVi: 'Đợi một chút, tôi xem thêm thực đơn đã.', tip: 'cài (c- bật hơi, thanh 4 dứt khoát) + dān (thanh 1 ngang cao)' },
          { zh: '过敏', py: 'guòmǐn', hv: 'quá mẫn', vi: 'Dị ứng', exZh: '我对花生过敏，千万别放花生。', exPy: 'Wǒ duì huāshēng guòmǐn, qiānwàn bié fàng huāshēng.', exVi: 'Tôi dị ứng đậu phộng, tuyệt đối đừng cho vào.', tip: 'guò (thanh 4 xuống mạnh) + mǐn (thanh 3 hạ thấp rồi nhích nhẹ)' },
          { zh: '清淡', py: 'qīngdàn', hv: 'thanh đạm', vi: 'Thanh đạm, ít dầu mỡ', exZh: '少放点儿油，清淡一点儿最好。', exPy: 'Shǎo fàng diǎnr yóu, qīngdàn yìdiǎnr zuì hǎo.', exVi: 'Cho ít dầu thôi, thanh đạm một chút là tốt nhất.', tip: 'q- âm mặt lưỡi, bật hơi rõ (đầu lưỡi đặt sau răng dưới, qīng thanh 1) + dàn (thanh 4)' },
          { zh: '筷子', py: 'kuàizi', hv: 'khoái tử', vi: 'Đũa', exZh: '能帮我换一双干净的筷子吗？', exPy: 'Néng bāng wǒ huàn yì shuāng gānjìng de kuàizi ma?', exVi: 'Có thể đổi giúp tôi một đôi đũa sạch không?', tip: 'kuài (k- bật hơi, thanh 4) + zi (thanh nhẹ, đọc ngắn và khẽ)' },
          { zh: '结账', hl: '结一下账', py: 'jiézhàng', vi: 'Tính tiền, thanh toán', exZh: '麻烦结一下账，请问可以扫码吗？', exPy: 'Máfan jié yíxià zhàng, qǐngwèn kěyǐ sǎomǎ ma?', exVi: 'Làm phiền tính tiền, có thể quét mã được không?', tip: 'jié (thanh 2) + zhàng (thanh 4). Động từ ly hợp: có thể tách thành “结一下账”' },
          { zh: '打包', py: 'dǎbāo', vi: 'Gói mang về', exZh: '吃不完别浪费，帮我打包吧。', exPy: 'Chī bu wán bié làngfèi, bāng wǒ dǎbāo ba.', exVi: 'Ăn không hết đừng lãng phí, gói mang về giúp tôi nhé.', tip: 'dǎ (nửa thanh 3 trầm) + bāo (thanh 1 ngang cao)' },
          { zh: '请客', py: 'qǐngkè', hv: 'thỉnh khách', vi: 'Mời khách, bao ăn', exZh: '今天我请客，大家别客气！', exPy: 'Jīntiān wǒ qǐngkè, dàjiā bié kèqi!', exVi: 'Hôm nay tôi mời, mọi người đừng khách sáo!', tip: 'qǐng (q- bật hơi, nửa thanh 3) + kè (k- bật hơi, thanh 4)' }
        ] },
        { id: 'm1l1', zh: '预约与入座', vi: 'Đặt bàn & chọn chỗ', items: [
          ['请问还有靠窗的座位吗？', 'Qǐngwèn hái yǒu kàochuāng de zuòwèi ma?', 'Xin hỏi còn chỗ ngồi cạnh cửa sổ không?', '💺'],
          ['我们提前预约了两位。', 'Wǒmen tíqián yùyuēle liǎng wèi.', 'Chúng tôi đã đặt trước bàn hai người.', '📅'],
          ['麻烦先给我们倒两杯茶。', 'Máfan xiān gěi wǒmen dào liǎng bēi chá.', 'Làm phiền rót cho chúng tôi hai tách trà trước.', '🍵'],
          ['请问你们这儿有什么招牌菜？', 'Qǐngwèn nǐmen zhèr yǒu shénme zhāopáicài?', 'Xin hỏi quán mình có món đặc sản nào?', '⭐'],
          ['稍微等一下，我再看看菜单。', 'Shāowēi děng yíxià, wǒ zài kànkan càidān.', 'Đợi một chút, tôi xem thêm thực đơn đã.', '📋']] },
        { id: 'm1l2', zh: '口味与忌口', vi: 'Khẩu vị & kiêng kỵ', items: [
          ['虽然我喜欢吃辣，但是别放太多辣椒。', 'Suīrán wǒ xǐhuan chī là, dànshì bié fàng tài duō làjiāo.', 'Tuy tôi thích ăn cay nhưng đừng cho quá nhiều ớt.', '🌶️'],
          ['我对花生过敏，千万别放花生。', 'Wǒ duì huāshēng guòmǐn, qiānwàn bié fàng huāshēng.', 'Tôi dị ứng đậu phộng, tuyệt đối đừng cho vào.', '🥜'],
          ['这道菜不但卖相好，而且很香。', 'Zhè dào cài búdàn màixiàng hǎo, érqiě hěn xiāng.', 'Món này không chỉ đẹp mắt mà còn rất thơm.', '🍲'],
          ['少放点儿油，清淡一点儿最好。', 'Shǎo fàng diǎnr yóu, qīngdàn yìdiǎnr zuì hǎo.', 'Cho ít dầu thôi, thanh đạm một chút là tốt nhất.', '🥗'],
          ['这道菜越吃越觉得有味道。', 'Zhè dào cài yuè chī yuè juéde yǒu wèidao.', 'Món này càng ăn càng thấy đậm đà.', '😋']] },
        { id: 'm1l3', zh: '催菜与反馈', vi: 'Giục món & góp ý', items: [
          ['不好意思，我们点的汤还没上来。', 'Bù hǎoyìsi, wǒmen diǎn de tāng hái méi shànglái.', 'Xin lỗi, món canh chúng tôi gọi vẫn chưa lên.', '🥣'],
          ['这道菜好像上错了，我们没点这个。', 'Zhè dào cài hǎoxiàng shàng cuòle, wǒmen méi diǎn zhège.', 'Món này hình như lên nhầm rồi, chúng tôi không gọi.', '🍽️'],
          ['能帮我换一双干净的筷子吗？', 'Néng bāng wǒ huàn yì shuāng gānjìng de kuàizi ma?', 'Có thể đổi giúp tôi một đôi đũa sạch không?', '🥢'],
          ['除了米饭以外，再加一盘饺子。', 'Chúle mǐfàn yǐwài, zài jiā yì pán jiǎozi.', 'Ngoài cơm ra, gọi thêm một đĩa sủi cảo nữa.', '🥟'],
          ['服务态度真热情，下次还来！', 'Fúwù tàidù zhēn rèqíng, xià cì hái lái!', 'Thái độ phục vụ thật nhiệt tình, lần sau sẽ quay lại!', '👍']] },
        { id: 'm1l4', zh: '结账与打包', vi: 'Thanh toán & mang về', items: [
          ['麻烦结一下账，请问可以扫码吗？', 'Máfan jié yíxià zhàng, qǐngwèn kěyǐ sǎomǎ ma?', 'Làm phiền tính tiền, có thể quét mã được không?', '📱'],
          ['请问你们有没有会员优惠？', 'Qǐngwèn nǐmen yǒu méiyǒu huìyuán yōuhuì?', 'Xin hỏi quán có ưu đãi thành viên không?', '🎫'],
          ['吃不完别浪费，帮我打包吧。', 'Chī bu wán bié làngfèi, bāng wǒ dǎbāo ba.', 'Ăn không hết đừng lãng phí, gói mang về giúp tôi nhé.', '🥡'],
          ['可以帮我开一张发票吗？', 'Kěyǐ bāng wǒ kāi yì zhāng fāpiào ma?', 'Có thể xuất giúp tôi một tờ hóa đơn (VAT) không?', '🧾'],
          ['今天我请客，大家别客气！', 'Jīntiān wǒ qǐngkè, dàjiā bié kèqi!', 'Hôm nay tôi mời, mọi người đừng khách sáo!', '🎉']] },
        { id: 'm1l5', zh: '点餐情景对话', vi: 'Đối thoại gọi món (BOSS)', type: 'dialogue', npc: { name: '老板 · Ông chủ quán' },
          lines: [
            { npcZh: '欢迎光临！请问几位，提前预约了吗？', npcPy: 'Huānyíng guānglín! Qǐngwèn jǐ wèi, tíqián yùyuēle ma?', npcVi: 'Chào mừng anh/chị đến quán! Mình đi mấy người, đã đặt bàn trước chưa ạ?',
              answerZh: '我们提前预约了两位，想要靠窗的座位。', answerPy: 'Wǒmen tíqián yùyuēle liǎng wèi, xiǎng yào kàochuāng de zuòwèi.', answerVi: 'Chúng tôi đã đặt trước 2 người, muốn ngồi cạnh cửa sổ.',
              distractors: ['虽然我喜欢吃辣，但是别放太多辣椒。', '这道菜好像上错了，我们没点这个。', '麻烦结一下账，请问可以扫码吗？'] },
            { npcZh: '好的，请这边坐。请问你们对口味有什么要求？', npcPy: 'Hǎo de, qǐng zhèbiān zuò. Qǐngwèn nǐmen duì kǒuwèi yǒu shénme yāoqiú?', npcVi: 'Vâng, mời ngồi bên này. Xin hỏi quý khách có yêu cầu gì về khẩu vị không?',
              answerZh: '虽然我喜欢吃辣，但是少放点儿油。', answerPy: 'Suīrán wǒ xǐhuan chī là, dànshì shǎo fàng diǎnr yóu.', answerVi: 'Tuy tôi thích ăn cay nhưng cho ít dầu thôi.',
              distractors: ['这道菜好像上错了，我们没点这个。', '这道菜不但卖相好，而且很香。', '少放点儿油，清淡一点儿最好。'] },
            { npcZh: '没问题！另外，我们店的红烧肉是招牌菜，要尝尝吗？', npcPy: 'Méi wèntí! Lìngwài, wǒmen diàn de hóngshāoròu shì zhāopáicài, yào chángchang ma?', npcVi: 'Dạ được ạ! Ngoài ra thịt kho tàu là món đặc sản của quán, mình muốn thử không ạ?',
              answerZh: '好啊，除了红烧肉以外，再加一盘饺子。', answerPy: 'Hǎo a, chúle hóngshāoròu yǐwài, zài jiā yì pán jiǎozi.', answerVi: 'Được chứ, ngoài thịt kho tàu ra thì thêm một đĩa sủi cảo nhé.',
              distractors: ['除了米饭以外，再加一盘饺子。', '我对花生过敏，千万别放花生。', '吃不完别浪费，帮我打包吧。'] },
            { npcZh: '菜都齐了，请问味道还满意吗？', npcPy: 'Cài dōu qíle, qǐngwèn wèidao hái mǎnyì ma?', npcVi: 'Món đã lên đủ rồi, xin hỏi hương vị có vừa ý không ạ?',
              answerZh: '不但卖相好，而且越吃越有味道！', answerPy: 'Búdàn màixiàng hǎo, érqiě yuè chī yuè yǒu wèidao!', answerVi: 'Không chỉ đẹp mắt mà càng ăn càng đậm đà!',
              distractors: ['虽然我喜欢吃辣，但是别放太多辣椒。', '麻烦结一下账，请问可以扫码吗？', '稍微等一下，我再看看菜单。'] },
            { npcZh: '谢谢夸奖！一共一百八十块，请问怎么付款？', npcPy: 'Xièxie kuājiǎng! Yígòng yìbǎi bāshí kuài, qǐngwèn zěnme fùkuǎn?', npcVi: 'Cảm ơn lời khen! Tổng cộng 180 tệ, xin hỏi thanh toán thế nào ạ?',
              answerZh: '可以扫码吗？剩下的菜麻烦帮我打包。', answerPy: 'Kěyǐ sǎomǎ ma? Shèngxià de cài máfan bāng wǒ dǎbāo.', answerVi: 'Có thể quét mã không? Đồ ăn còn thừa làm phiền gói mang về giúp tôi.',
              distractors: ['虽然我喜欢吃辣，但是别放太多辣椒。', '服务态度真热情，下次还来！', '请问你们有没有会员优惠？'] }
          ] }
      ]
    },
    {
      id: 'm2', zh: '老城区', vi: 'Phố cổ', theme: 'lantern', tag: '出行 · Di chuyển',
      levels: [
        { id: 'm2v', zh: '高频词语跟读', vi: '10 từ & cụm từ cốt lõi', type: 'vocab', words: [
          { zh: '红绿灯', py: 'hónglǜdēng', vi: 'Đèn giao thông', exZh: '沿着这条路一直往前走，到红绿灯左转。', exPy: 'Yánzhe zhè tiáo lù yìzhí wǎng qián zǒu, dào hónglǜdēng zuǒ zhuǎn.', exVi: 'Đi thẳng dọc theo con đường này, đến đèn giao thông rẽ trái.', tip: 'hóng (thanh 2) + lǜ (âm ü tròn môi, thanh 4) + dēng (thanh 1)' },
          { zh: '对面', py: 'duìmiàn', hv: 'đối diện', vi: 'Đối diện', exZh: '就在邮局的对面，很容易找到。', exPy: 'Jiù zài yóujú de duìmiàn, hěn róngyì zhǎodào.', exVi: 'Ngay đối diện bưu điện, rất dễ tìm thấy.', tip: 'Hai thanh 4 liên tiếp: duì (xuống dứt khoát) + miàn (xuống mạnh)' },
          { zh: '步行', py: 'bùxíng', hv: 'bộ hành', vi: 'Đi bộ', exZh: '大概步行十分钟左右就到了。', exPy: 'Dàgài bùxíng shí fēnzhōng zuǒyòu jiù dàole.', exVi: 'Đi bộ khoảng chừng mười phút là tới nơi.', tip: 'bù (thanh 4) + xíng (x- âm mặt lưỡi, ma sát nhẹ, thanh 2 đi lên)' },
          { zh: '导航', py: 'dǎoháng', hv: 'đạo hàng', vi: 'Chỉ đường, định vị GPS', exZh: '如果你不确定，可以打开地图导航。', exPy: 'Rúguǒ nǐ bú quèdìng, kěyǐ dǎkāi dìtú dǎoháng.', exVi: 'Nếu bạn không chắc, có thể mở bản đồ chỉ đường.', tip: 'dǎo (nửa thanh 3 trầm) + háng (thanh 2 lên giọng)' },
          { zh: '换乘', py: 'huànchéng', hv: 'hoán thừa', vi: 'Chuyển tuyến (tàu/xe)', exZh: '坐三站以后在中心广场换乘四号线。', exPy: 'Zuò sān zhàn yǐhòu zài Zhōngxīn Guǎngchǎng huànchéng sì hào xiàn.', exVi: 'Đi 3 trạm rồi đổi sang tuyến số 4 ở Quảng trường Trung tâm.', tip: 'huàn (thanh 4) + chéng (ch- cong lưỡi bật hơi, thanh 2)' },
          { zh: '堵车', py: 'dǔchē', vi: 'Tắc đường, kẹt xe', exZh: '前面有点儿堵车，我们绕一下路吧。', exPy: 'Qiánmiàn yǒudiǎnr dǔchē, wǒmen rào yíxià lù ba.', exVi: 'Phía trước hơi tắc đường, chúng ta đi đường vòng chút nhé.', tip: 'dǔ (nửa thanh 3) + chē (ch- cong lưỡi bật hơi, thanh 1)' },
          { zh: '末班车', py: 'mòbānchē', vi: 'Chuyến xe cuối cùng', exZh: '请问去机场的末班车是几点？', exPy: 'Qǐngwèn qù jīchǎng de mòbānchē shì jǐ diǎn?', exVi: 'Xin hỏi chuyến xe cuối cùng đi sân bay là mấy giờ?', tip: 'mò (thanh 4) + bān (thanh 1) + chē (ch- cong lưỡi, thanh 1)' },
          { zh: '靠边', py: 'kàobiān', vi: 'Tấp vào lề, sát bên', exZh: '麻烦在前面那个路口靠边停一下。', exPy: 'Máfan zài qiánmiàn nàge lùkǒu kàobiān tíng yíxià.', exVi: 'Làm phiền tấp vào lề dừng ở ngã rẽ phía trước.', tip: 'kào (k- bật hơi, thanh 4) + biān (thanh 1 ngang cao)' },
          { zh: '充电宝', py: 'chōngdiànbǎo', vi: 'Sạc dự phòng', exZh: '我的手机没电了，能借用一下充电宝吗？', exPy: 'Wǒ de shǒujī méi diàn le, néng jièyòng yíxià chōngdiànbǎo ma?', exVi: 'Điện thoại tôi hết pin, có thể mượn sạc dự phòng chút không?', tip: 'chōng (cong lưỡi, thanh 1) + diàn (thanh 4) + bǎo (thanh 3)' },
          { zh: '迷路', py: 'mílù', hv: 'mê lộ', vi: 'Lạc đường', exZh: '多亏了你的热心指路，不然我肯定迷路。', exPy: 'Duōkuīle nǐ de rèxīn zhǐlù, bùrán wǒ kěndìng mílù.', exVi: 'May nhờ bạn nhiệt tình chỉ đường, không thì tôi chắc chắn bị lạc.', tip: 'mí (thanh 2 đi lên) + lù (thanh 4 rơi xuống dứt khoát)' }
        ] },
        { id: 'm2l1', zh: '问路与方向', vi: 'Hỏi đường & phương hướng', items: [
          ['请问去老城区的博物馆怎么走方便？', 'Qǐngwèn qù lǎochéngqū de bówùguǎn zěnme zǒu fāngbiàn?', 'Xin hỏi đi bảo tàng ở phố cổ đường nào tiện nhất?', '🏛️'],
          ['沿着这条路一直往前走，到红绿灯左转。', 'Yánzhe zhè tiáo lù yìzhí wǎng qián zǒu, dào hónglǜdēng zuǒ zhuǎn.', 'Đi thẳng dọc theo con đường này, đến đèn đỏ rẽ trái.', '🚦'],
          ['就在邮局的对面，很容易找到。', 'Jiù zài yóujú de duìmiàn, hěn róngyì zhǎodào.', 'Ngay đối diện bưu điện, rất dễ tìm thấy.', '📮'],
          ['大概步行十分钟左右就到了。', 'Dàgài bùxíng shí fēnzhōng zuǒyòu jiù dàole.', 'Đi bộ khoảng chừng mười phút là tới nơi.', '🚶'],
          ['如果你不确定，可以打开地图导航。', 'Rúguǒ nǐ bú quèdìng, kěyǐ dǎkāi dìtú dǎoháng.', 'Nếu bạn không chắc, có thể mở bản đồ chỉ đường.', '🧭']] },
        { id: 'm2l2', zh: '地铁与换乘', vi: 'Tàu điện & chuyển tuyến', items: [
          ['坐地铁比打车更省时间，因为不会堵车。', 'Zuò dìtiě bǐ dǎchē gèng shěng shíjiān, yīnwèi bú huì dǔchē.', 'Đi tàu điện ngầm tiết kiệm thời gian hơn taxi vì không tắc đường.', '🚇'],
          ['坐三站以后在中心广场换乘四号线。', 'Zuò sān zhàn yǐhòu zài Zhōngxīn Guǎngchǎng huànchéng sì hào xiàn.', 'Đi 3 trạm rồi đổi sang tuyến số 4 ở Quảng trường Trung tâm.', '🔄'],
          ['请问去机场的末班车是几点？', 'Qǐngwèn qù jīchǎng de mòbānchē shì jǐ diǎn?', 'Xin hỏi chuyến xe cuối cùng đi sân bay là mấy giờ?', '✈️'],
          ['早晚高峰期地铁里特别挤。', 'Zǎowǎn gāofēngqī dìtiě lǐ tèbié jǐ.', 'Giờ cao điểm sáng tối trên tàu điện rất đông đúc.', '👥'],
          ['记得刷卡进站，别坐反方向了。', 'Jìde shuākǎ jìnzhàn, bié zuò fǎn fāngxiàng le.', 'Nhớ quẹt thẻ vào ga, đừng đi ngược chiều nhé.', '💳']] },
        { id: 'm2l3', zh: '打车与沟通', vi: 'Bắt taxi & trao đổi', items: [
          ['师傅，请开到人民路八十八号门口。', 'Shīfu, qǐng kāi dào Rénmín Lù bāshíbā hào ménkǒu.', 'Bác tài ơi, chở đến cổng số 88 đường Nhân Dân giúp cháu.', '🚕'],
          ['前面有点儿堵车，我们绕一下路吧。', 'Qiánmiàn yǒudiǎnr dǔchē, wǒmen rào yíxià lù ba.', 'Phía trước hơi tắc đường, chúng ta đi đường vòng chút nhé.', '🚗'],
          ['麻烦在前面那个路口靠边停一下。', 'Máfan zài qiánmiàn nàge lùkǒu kàobiān tíng yíxià.', 'Làm phiền tấp vào lề dừng ở ngã rẽ phía trước.', '🛑'],
          ['只要半个小时就能赶到火车站。', 'Zhǐyào bàn ge xiǎoshí jiù néng gǎndào huǒchēzhàn.', 'Chỉ cần nửa tiếng là có thể kịp đến ga tàu hỏa.', '🚆'],
          ['下车的时候请检查好随身物品。', 'Xiàchē de shíhou qǐng jiǎnchá hǎo suíshēn wùpǐn.', 'Khi xuống xe nhớ kiểm tra kỹ đồ đạc mang theo.', '🎒']] },
        { id: 'm2l4', zh: '应急与求助', vi: 'Tình huống khẩn cấp', items: [
          ['不好意思，我的手机没电了，能借用一下充电宝吗？', 'Bù hǎoyìsi, wǒ de shǒujī méi diàn le, néng jièyòng yíxià chōngdiànbǎo ma?', 'Xin lỗi, điện thoại tôi hết pin, có thể mượn sạc dự phòng chút không?', '🔋'],
          ['请问附近哪里有二十四小时营业的药店？', 'Qǐngwèn fùjìn nǎlǐ yǒu èrshísì xiǎoshí yíngyè de yàodiàn?', 'Xin hỏi gần đây có hiệu thuốc mở cửa 24 giờ không?', '🏥'],
          ['我好像把护照落在酒店房间里了。', 'Wǒ hǎoxiàng bǎ hùzhào là zài jiǔdiàn fángjiān lǐ le.', 'Tôi hình như để quên hộ chiếu trong phòng khách sạn rồi.', '🛂'],
          ['多亏了你的热心指路，不然我肯定迷路。', 'Duōkuīle nǐ de rèxīn zhǐlù, bùrán wǒ kěndìng mílù.', 'May nhờ bạn nhiệt tình chỉ đường, không thì tôi chắc chắn bị lạc.', '🙏'],
          ['顺便问一下，这里离夜市远不远？', 'Shùnbiàn wèn yíxià, zhèlǐ lí yèshì yuǎn bu yuǎn?', 'Tiện thể hỏi chút, ở đây cách chợ đêm có xa không?', '🌃']] },
        { id: 'm2l5', zh: '老城问路对话', vi: 'Đối thoại hỏi đường (BOSS)', type: 'dialogue', npc: { name: '热心阿姨 · Cô địa phương nhiệt tình' },
          lines: [
            { npcZh: '你好呀，看你拿地图看半天了，要去哪儿呀？', npcPy: 'Nǐ hǎo ya, kàn nǐ ná dìtú kàn bàntiān le, yào qù nǎr ya?', npcVi: 'Chào cháu, thấy cháu xem bản đồ mãi, cháu muốn đi đâu thế?',
              answerZh: '阿姨您好，请问去老城区博物馆怎么走方便？', answerPy: 'Āyí nín hǎo, qǐngwèn qù lǎochéngqū bówùguǎn zěnme zǒu fāngbiàn?', answerVi: 'Chào cô ạ, xin hỏi đi bảo tàng phố cổ đường nào tiện nhất?',
              distractors: ['不好意思，我的手机没电了，能借用一下充电宝吗？', '多亏了你的热心指路，不然我肯定迷路。', '请问附近哪里有二十四小时营业的药店？'] },
            { npcZh: '不远！沿着这条路往前走，到红绿灯左转，就在邮局对面。', npcPy: 'Bù yuǎn! Yánzhe zhè tiáo lù wǎng qián zǒu, dào hónglǜdēng zuǒ zhuǎn, jiù zài yóujú duìmiàn.', npcVi: 'Không xa đâu! Cứ đi thẳng đường này, đến đèn đỏ rẽ trái, ngay đối diện bưu điện.',
              answerZh: '太好了，步行大概需要多长时间？', answerPy: 'Tài hǎole, bùxíng dàgài xūyào duō cháng shíjiān?', answerVi: 'Tuyệt quá, đi bộ khoảng mất bao lâu ạ?',
              distractors: ['我好像把护照落在酒店房间里了。', '顺便问一下，这里离夜市远不远？', '记得刷卡进站，别坐反方向了。'] },
            { npcZh: '走快点儿十分钟左右就到了。你要是赶时间也可以坐地铁。', npcPy: 'Zǒu kuài diǎnr shí fēnzhōng zuǒyòu jiù dàole. Nǐ yàoshi gǎn shíjiān yě kěyǐ zuò dìtiě.', npcVi: 'Đi nhanh khoảng 10 phút là tới. Nếu vội cháu cũng có thể đi tàu điện.',
              answerZh: '多亏了您的热心指路，顺便问一下，离夜市远不远？', answerPy: 'Duōkuīle nín de rèxīn zhǐlù, shùnbiàn wèn yíxià, lí yèshì yuǎn bu yuǎn?', answerVi: 'May nhờ cô nhiệt tình chỉ đường, tiện hỏi chút, cách chợ đêm có xa không ạ?',
              distractors: ['不好意思，我的手机没电了，能借用一下充电宝吗？', '师傅，请开到人民路八十八号门口。', '前面有点儿堵车，我们绕一下路吧。'] },
            { npcZh: '夜市就在博物馆后面，晚上特别热闹，记得别错过末班车！', npcPy: 'Yèshì jiù zài bówùguǎn hòumiàn, wǎnshang tèbié rènao, jìde bié cuòguò mòbānchē!', npcVi: 'Chợ đêm ngay sau bảo tàng, buổi tối náo nhiệt lắm, nhớ đừng lỡ chuyến xe cuối nhé!',
              answerZh: '明白了，谢谢阿姨的提醒，我一定会注意时间的！', answerPy: 'Míngbaile, xièxie āyí de tíxǐng, wǒ yídìng huì zhùyì shíjiān de!', answerVi: 'Cháu hiểu rồi, cảm ơn cô nhắc nhở, cháu nhất định sẽ chú ý thời gian!',
              distractors: ['不好意思，我的手机没电了，能借用一下充电宝吗？', '如果你不确定，可以打开地图导航。', '坐三站以后在中心广场换乘四号线。'] }
          ] }
      ]
    },
    {
      id: 'm3', zh: '朋友圈', vi: 'Vòng bạn bè', theme: 'friends', tag: '社交 · Giao tiếp (WeChat)',
      levels: [
        { id: 'm3v', zh: '高频词语跟读', vi: '10 từ & cụm từ cốt lõi', type: 'vocab', words: [
          { zh: '负责', py: 'fùzé', hv: 'phụ trách', vi: 'Phụ trách, chịu trách nhiệm', exZh: '我在一家外贸公司负责市场推广。', exPy: 'Wǒ zài yì jiā wàimào gōngsī fùzé shìchǎng tuīguǎng.', exVi: 'Tôi phụ trách tiếp thị ở một công ty xuất nhập khẩu.', tip: 'fù (thanh 4) + zé (z- không bật hơi, thanh 2 đi lên)' },
          { zh: '同事', py: 'tóngshì', hv: 'đồng sự', vi: 'Đồng nghiệp', exZh: '虽然工作挺忙的，但是同事们都很友好。', exPy: 'Suīrán gōngzuò tǐng máng de, dànshì tóngshìmen dōu hěn yǒuhǎo.', exVi: 'Tuy công việc khá bận nhưng đồng nghiệp đều rất thân thiện.', tip: 'tóng (t- bật hơi, thanh 2) + shì (sh- cong lưỡi, thanh 4)' },
          { zh: '习惯', py: 'xíguàn', hv: 'tập quán', vi: 'Quen, thói quen', exZh: '我来中国已经快两年了，越来越习惯这里的生活。', exPy: 'Wǒ lái Zhōngguó yǐjīng kuài liǎng nián le, yuèláiyuè xíguàn zhèlǐ de shēnghuó.', exVi: 'Tôi đến Trung Quốc gần hai năm rồi, càng ngày càng quen cuộc sống ở đây.', tip: 'xí (thanh 2 lên giọng) + guàn (thanh 4 rơi mạnh)' },
          { zh: '缘分', py: 'yuánfen', hv: 'duyên phận', vi: 'Duyên phận', exZh: '认识你真是太有缘分了！', exPy: 'Rènshi nǐ zhēn shì tài yǒu yuánfen le!', exVi: 'Quen được bạn thật sự là rất có duyên!', tip: 'yuán (tròn môi, thanh 2) + fen (thanh nhẹ, đọc ngắn và khẽ)' },
          { zh: '感兴趣', py: 'gǎn xìngqù', hv: 'cảm hứng thú', vi: 'Có hứng thú, quan tâm', exZh: '我对摄影很感兴趣，经常周末去拍风景。', exPy: 'Wǒ duì shèyǐng hěn gǎn xìngqù, jīngcháng zhōumò qù pāi fēngjǐng.', exVi: 'Tôi rất hứng thú với nhiếp ảnh, cuối tuần hay đi chụp phong cảnh.', tip: 'gǎn (nửa thanh 3) + xìng (thanh 4) + qù (q- tròn môi, thanh 4)' },
          { zh: '口碑', py: 'kǒubēi', hv: 'khẩu bi', vi: 'Đánh giá tốt, tiếng vang', exZh: '最近有一部新电影口碑特别好。', exPy: 'Zuìjìn yǒu yí bù xīn diànyǐng kǒubēi tèbié hǎo.', exVi: 'Gần đây có một bộ phim mới được đánh giá rất tốt.', tip: 'kǒu (k- bật hơi, nửa thanh 3) + bēi (thanh 1 ngang cao)' },
          { zh: '临时', py: 'línshí', hv: 'lâm thời', vi: 'Đột xuất, tạm thời', exZh: '真不好意思，临时有点儿急事，可能要晚到一刻钟。', exPy: 'Zhēn bù hǎoyìsi, línshí yǒudiǎnr jíshì, kěnéng yào wǎn dào yíkèzhōng.', exVi: 'Thật ngại quá, đột xuất có việc gấp, chắc sẽ đến muộn 15 phút.', tip: 'Hai thanh 2 đi lên: lín + shí (sh- cong lưỡi)' },
          { zh: '联系', py: 'liánxì', hv: 'liên hệ', vi: 'Liên hệ, liên lạc', exZh: '咱们加个微信吧，有空随时联系。', exPy: 'Zánmen jiā ge Wēixìn ba, yǒu kòng suíshí liánxì.', exVi: 'Chúng mình kết bạn WeChat nhé, rảnh lúc nào liên hệ lúc đó.', tip: 'lián (thanh 2 đi lên) + xì (thanh 4 dứt khoát)' },
          { zh: '开玩笑', hl: '开个玩笑', py: 'kāi wánxiào', vi: 'Nói đùa, trêu đùa', exZh: '别往心里去，他只是跟你开个玩笑。', exPy: 'Bié wǎng xīnli qù, tā zhǐshì gēn nǐ kāi ge wánxiào.', exVi: 'Đừng để bụng nhé, anh ấy chỉ đùa bạn chút thôi.', tip: 'kāi (k- bật hơi, thanh 1) + wán (thanh 2) + xiào (thanh 4). Động từ ly hợp: “开个玩笑”' },
          { zh: '坚持', py: 'jiānchí', hv: 'kiên trì', vi: 'Kiên trì', exZh: '万事开头难，坚持下去一定能成功。', exPy: 'Wànshì kāitóu nán, jiānchí xiàqù yídìng néng chénggōng.', exVi: 'Vạn sự khởi đầu nan, kiên trì chắc chắn sẽ thành công.', tip: 'jiān (thanh 1 ngang cao) + chí (ch- cong lưỡi bật hơi, thanh 2)' }
        ] },
        { id: 'm3l1', zh: '自我介绍与工作', vi: 'Giới thiệu & công việc', items: [
          ['我在一家外贸公司负责市场推广。', 'Wǒ zài yì jiā wàimào gōngsī fùzé shìchǎng tuīguǎng.', 'Tôi phụ trách tiếp thị ở một công ty xuất nhập khẩu.', '💼'],
          ['虽然工作挺忙的，但是同事们都很友好。', 'Suīrán gōngzuò tǐng máng de, dànshì tóngshìmen dōu hěn yǒuhǎo.', 'Tuy công việc khá bận nhưng đồng nghiệp đều rất thân thiện.', '🤝'],
          ['我来中国已经快两年了，越来越习惯这里的生活。', 'Wǒ lái Zhōngguó yǐjīng kuài liǎng nián le, yuèláiyuè xíguàn zhèlǐ de shēnghuó.', 'Tôi đến Trung Quốc gần hai năm rồi, càng ngày càng quen cuộc sống ở đây.', '🏙️'],
          ['平时一有空，我就练习中文听力和口语。', 'Píngshí yì yǒu kòng, wǒ jiù liànxí Zhōngwén tīnglì hé kǒuyǔ.', 'Bình thường cứ rảnh là tôi luyện nghe và nói tiếng Trung.', '🎧'],
          ['认识你真是太有缘分了！', 'Rènshi nǐ zhēn shì tài yǒu yuánfen le!', 'Quen được bạn thật sự là rất có duyên!', '✨']] },
        { id: 'm3l2', zh: '兴趣与周末', vi: 'Sở thích & cuối tuần', items: [
          ['我喜欢一边听播客，一边在公园里跑步。', 'Wǒ xǐhuan yìbiān tīng bōkè, yìbiān zài gōngyuán lǐ pǎobù.', 'Tôi thích vừa nghe podcast vừa chạy bộ trong công viên.', '🏃'],
          ['比起在家看电视，我更愿意约朋友去爬山。', 'Bǐqǐ zài jiā kàn diànshì, wǒ gèng yuànyì yuē péngyou qù páshān.', 'So với ở nhà xem TV, tôi muốn hẹn bạn đi leo núi hơn.', '⛰️'],
          ['最近有一部新电影口碑特别好。', 'Zuìjìn yǒu yí bù xīn diànyǐng kǒubēi tèbié hǎo.', 'Gần đây có một bộ phim mới được đánh giá rất tốt.', '🎬'],
          ['我对摄影很感兴趣，经常周末去拍风景。', 'Wǒ duì shèyǐng hěn gǎn xìngqù, jīngcháng zhōumò qù pāi fēngjǐng.', 'Tôi rất hứng thú với nhiếp ảnh, cuối tuần hay đi chụp phong cảnh.', '📷'],
          ['只要天气好，我们就去河边露营吧。', 'Zhǐyào tiānqì hǎo, wǒmen jiù qù hébiān lùyíng ba.', 'Chỉ cần thời tiết đẹp, chúng ta đi cắm trại bên sông nhé.', '⛺']] },
        { id: 'm3l3', zh: '约时间与沟通', vi: 'Hẹn lịch & giao tiếp', items: [
          ['这周六下午你方便吗？我们好久没聚了。', 'Zhè zhōuliù xiàwǔ nǐ fāngbiàn ma? Wǒmen hǎojiǔ méi jù le.', 'Chiều thứ Bảy này bạn có rảnh không? Lâu rồi chúng ta chưa tụ tập.', '📅'],
          ['真不好意思，临时有点儿急事，可能要晚到一刻钟。', 'Zhēn bù hǎoyìsi, línshí yǒudiǎnr jíshì, kěnéng yào wǎn dào yíkèzhōng.', 'Thật ngại quá, đột xuất có việc gấp, chắc sẽ đến muộn 15 phút.', '⏰'],
          ['没关系，你路上注意安全，我先点好饮料等你。', 'Méi guānxi, nǐ lùshang zhùyì ānquán, wǒ xiān diǎnhǎo yǐnliào děng nǐ.', 'Không sao đâu, đi đường cẩn thận, tôi gọi sẵn đồ uống đợi bạn.', '🥤'],
          ['咱们加个微信吧，有空随时联系。', 'Zánmen jiā ge Wēixìn ba, yǒu kòng suíshí liánxì.', 'Chúng mình kết bạn WeChat nhé, rảnh lúc nào liên hệ lúc đó.', '💬'],
          ['要不然我们改到下周日怎么样？', 'Yàoburán wǒmen gǎidào xià zhōurì zěnmeyàng?', 'Hay là chúng ta đổi sang chủ nhật tuần sau thì sao?', '🔄']] },
        { id: 'm3l4', zh: '地道表达与俗语', vi: 'Thành ngữ & cách nói tự nhiên', items: [
          ['这件事说起来容易，做起来可不简单。', 'Zhè jiàn shì shuō qilai róngyì, zuò qilai kě bù jiǎndān.', 'Việc này nói thì dễ, làm mới không hề đơn giản.', '🧠'],
          ['别往心里去，他只是跟你开个玩笑。', 'Bié wǎng xīnli qù, tā zhǐshì gēn nǐ kāi ge wánxiào.', 'Đừng để bụng nhé, anh ấy chỉ đùa bạn chút thôi.', '😜'],
          ['既然已经决定了，就别后悔，加油干吧！', 'Jìrán yǐjīng juédìngle, jiù bié hòuhuǐ, jiāyóu gàn ba!', 'Đã quyết định rồi thì đừng hối hận, cứ mạnh dạn làm thôi!', '💪'],
          ['你的中文进步得真快，简直跟本地人一样！', 'Nǐ de Zhōngwén jìnbù de zhēn kuài, jiǎnzhí gēn běndìrén yíyàng!', 'Tiếng Trung của bạn tiến bộ nhanh thật, cứ như người bản xứ vậy!', '🌟'],
          ['万事开头难，坚持下去一定能成功。', 'Wànshì kāitóu nán, jiānchí xiàqù yídìng néng chénggōng.', 'Vạn sự khởi đầu nan, kiên trì chắc chắn sẽ thành công.', '🏆']] },
        { id: 'm3l5', zh: '朋友聚会对话', vi: 'Đối thoại hẹn bạn (BOSS)', type: 'dialogue', npc: { name: '小美 · Bạn mới Tiểu Mỹ' },
          lines: [
            { npcZh: '嗨！好久不见，你最近工作怎么样，忙不忙？', npcPy: 'Hāi! Hǎojiǔ bú jiàn, nǐ zuìjìn gōngzuò zěnmeyàng, máng bu máng?', npcVi: 'Chào bạn! Lâu rồi không gặp, dạo này công việc bạn thế nào, có bận không?',
              answerZh: '虽然工作挺忙的，但是同事们都很友好。', answerPy: 'Suīrán gōngzuò tǐng máng de, dànshì tóngshìmen dōu hěn yǒuhǎo.', answerVi: 'Tuy công việc khá bận nhưng đồng nghiệp đều rất thân thiện.',
              distractors: ['既然已经决定了，就别后悔，加油干吧！', '这周六下午你方便吗？我们好久没聚了。', '我喜欢一边听播客，一边在公园里跑步。'] },
            { npcZh: '听起来不错！你这周六下午有空吗？听说有部新电影口碑很好。', npcPy: 'Tīng qilai búcuò! Nǐ zhè zhōuliù xiàwǔ yǒu kòng ma? Tīngshuō yǒu bù xīn diànyǐng kǒubēi hěn hǎo.', npcVi: 'Nghe hay đấy! Chiều thứ bảy bạn rảnh không? Nghe nói có phim mới được khen lắm.',
              answerZh: '太好了！除了看电影以外，我们还可以一起吃晚饭。', answerPy: 'Tài hǎole! Chúle kàn diànyǐng yǐwài, wǒmen hái kěyǐ yìqǐ chī wǎnfàn.', answerVi: 'Tuyệt quá! Ngoài xem phim ra chúng ta còn có thể ăn tối cùng nhau.',
              distractors: ['真不好意思，临时有点儿急事，可能要晚到一刻钟。', '比起在家看电视，我更愿意约朋友去爬山。', '你的中文进步得真快，简直跟本地人一样！'] },
            { npcZh: '一言为定！对了，你中文进步得真快，平时怎么练习的？', npcPy: 'Yìyán wéidìng! Duìle, nǐ Zhōngwén jìnbù de zhēn kuài, píngshí zěnme liànxí de?', npcVi: 'Quyết định vậy nhé! À, tiếng Trung bạn tiến bộ nhanh thật, bình thường luyện thế nào thế?',
              answerZh: '我平时一有空，就一边听播客一边练口语。', answerPy: 'Wǒ píngshí yì yǒu kòng, jiù yìbiān tīng bōkè yìbiān liàn kǒuyǔ.', answerVi: 'Bình thường cứ rảnh là tôi vừa nghe podcast vừa luyện nói.',
              distractors: ['没关系，你路上注意安全，我先点好饮料等你。', '我来中国已经快两年了，越来越习惯这里的生活。', '平时一有空，我就练习中文听力和口语。'] },
            { npcZh: '真佩服你的毅力！咱们加个微信，周六不见不散！', npcPy: 'Zhēn pèifu nǐ de yìlì! Zánmen jiā ge Wēixìn, zhōuliù bújiàn búsàn!', npcVi: 'Thật khâm phục sự kiên trì của bạn! Kết bạn WeChat nhé, thứ Bảy không gặp không về!',
              answerZh: '没问题，认识你真是太有缘分了！', answerPy: 'Méi wèntí, rènshi nǐ zhēn shì tài yǒu yuánfen le!', answerVi: 'Không vấn đề gì, quen được bạn thật sự rất có duyên!',
              distractors: ['万事开头难，坚持下去一定能成功。', '别往心里去，他只是跟你开个玩笑。', '既然已经决定了，就别后悔，加油干吧！'] }
          ] }
      ]
    },
    {
      id: 'm4', zh: '咖啡厅', vi: 'Quán cà phê', theme: 'coffee', tag: '休闲 · Thư giãn',
      levels: [
        { id: 'm4v', zh: '高频词语跟读', vi: '10 từ & cụm từ cốt lõi', type: 'vocab', words: [
          { zh: '拿铁', py: 'nátiě', vi: 'Cà phê Latte', exZh: '请给我一杯冰拿铁，少冰而且不要加糖。', exPy: 'Qǐng gěi wǒ yì bēi bīng nátiě, shǎo bīng érqiě bú yào jiā táng.', exVi: 'Cho tôi một ly latte đá, ít đá và đừng thêm đường.', tip: 'ná (thanh 2 lên giọng) + tiě (t- bật hơi, thanh 3)' },
          { zh: '燕麦奶', py: 'yànmàinǎi', vi: 'Sữa yến mạch', exZh: '请问你们这儿可以把牛奶换成燕麦奶吗？', exPy: 'Qǐngwèn nǐmen zhèr kěyǐ bǎ niúnǎi huànchéng yànmàinǎi ma?', exVi: 'Xin hỏi ở đây có thể đổi sữa bò sang sữa yến mạch không?', tip: 'yàn (thanh 4) + mài (thanh 4) + nǎi (thanh 3 trầm)' },
          { zh: '手冲', py: 'shǒuchōng', vi: 'Pha thủ công (Pour-over)', exZh: '除了手冲咖啡以外，我还想点一块芝士蛋糕。', exPy: 'Chúle shǒuchōng kāfēi yǐwài, wǒ hái xiǎng diǎn yí kuài zhīshì dàngāo.', exVi: 'Ngoài cà phê pha tay ra, tôi còn muốn gọi một miếng bánh phô mai.', tip: 'shǒu (sh- cong lưỡi, nửa thanh 3) + chōng (ch- bật hơi, thanh 1)' },
          { zh: '加热', py: 'jiārè', hv: 'gia nhiệt', vi: 'Hâm nóng, làm nóng', exZh: '麻烦帮我把面包稍微加热一下。', exPy: 'Máfan bāng wǒ bǎ miànbāo shāowēi jiārè yíxià.', exVi: 'Làm phiền hâm nóng bánh mì giúp tôi một chút.', tip: 'jiā (thanh 1) + rè (r- cong lưỡi rung nhẹ, thanh 4)' },
          { zh: '插座', py: 'chāzuò', hv: 'sáp tọa', vi: 'Ổ cắm điện', exZh: '请问这附近有带电源插座的座位吗？', exPy: 'Qǐngwèn zhè fùjìn yǒu dài diànyuán chāzuò de zuòwèi ma?', exVi: 'Xin hỏi gần đây có chỗ ngồi kèm ổ cắm điện không?', tip: 'chā (ch- cong lưỡi bật hơi, thanh 1) + zuò (z- thẳng lưỡi, thanh 4)' },
          { zh: '密码', py: 'mìmǎ', hv: 'mật mã', vi: 'Mật khẩu', exZh: '不好意思，请问店里的无线网密码是多少？', exPy: 'Bù hǎoyìsi, qǐngwèn diàn lǐ de wúxiànwǎng mìmǎ shì duōshao?', exVi: 'Xin lỗi, cho hỏi mật khẩu Wi-Fi của quán là gì ạ?', tip: 'mì (thanh 4 xuống dứt khoát) + mǎ (thanh 3 trầm)' },
          { zh: '注意力', py: 'zhùyìlì', hv: 'chú ý lực', vi: 'Sự tập trung, chú ý', exZh: '这里环境既安静又舒适，非常适合集中注意力。', exPy: 'Zhèlǐ huánjìng jì ānjìng yòu shūshì, fēicháng shìhé jízhōng zhùyìlì.', exVi: 'Không gian ở đây vừa yên tĩnh vừa thoải mái, rất thích hợp tập trung.', tip: 'Ba thanh 4 rõ ràng: zhù (cong lưỡi) + yì + lì' },
          { zh: '效率', py: 'xiàolǜ', hv: 'hiệu suất', vi: 'Hiệu suất, hiệu quả', exZh: '一到下午我就容易犯困，喝杯美式能提高效率。', exPy: 'Yí dào xiàwǔ wǒ jiù róngyì fànkùn, hē bēi měishì néng tígāo xiàolǜ.', exVi: 'Cứ đến chiều là tôi dễ buồn ngủ, uống ly Americano giúp tăng hiệu suất.', tip: 'xiào (thanh 4) + lǜ (ü tròn môi, thanh 4)' },
          { zh: '浓郁', py: 'nóngyù', hv: 'nồng úc', vi: 'Đậm đà, thơm nồng', exZh: '这杯咖啡的香味特别浓郁，喝起来苦中带甜。', exPy: 'Zhè bēi kāfēi de xiāngwèi tèbié nóngyù, hē qilai kǔ zhōng dài tián.', exVi: 'Ly cà phê này hương thơm rất đậm, uống vào đắng dịu hậu ngọt.', tip: 'nóng (thanh 2 đi lên) + yù (tròn môi, thanh 4)' },
          { zh: '放松', py: 'fàngsōng', hv: 'phóng tùng', vi: 'Thư giãn, thả lỏng', exZh: '店里放的轻音乐让人觉得特别放松。', exPy: 'Diàn lǐ fàng de qīngyīnyuè ràng rén juéde tèbié fàngsōng.', exVi: 'Nhạc nhẹ phát trong quán khiến người ta cảm thấy vô cùng thư giãn.', tip: 'fàng (thanh 4) + sōng (s- thẳng lưỡi, thanh 1 ngang cao)' }
        ] },
        { id: 'm4l1', zh: '点单与定制', vi: 'Gọi đồ & tùy chỉnh', items: [
          ['请给我一杯冰拿铁，少冰而且不要加糖。', 'Qǐng gěi wǒ yì bēi bīng nátiě, shǎo bīng érqiě bú yào jiā táng.', 'Cho tôi một ly latte đá, ít đá và đừng thêm đường.', '🥤'],
          ['请问你们这儿可以把牛奶换成燕麦奶吗？', 'Qǐngwèn nǐmen zhèr kěyǐ bǎ niúnǎi huànchéng yànmàinǎi ma?', 'Xin hỏi ở đây có thể đổi sữa bò sang sữa yến mạch không?', '🥛'],
          ['除了手冲咖啡以外，我还想点一块芝士蛋糕。', 'Chúle shǒuchōng kāfēi yǐwài, wǒ hái xiǎng diǎn yí kuài zhīshì dàngāo.', 'Ngoài cà phê pha tay ra, tôi còn muốn gọi một miếng bánh phô mai.', '🍰'],
          ['这款豆子味道比较酸，不一定适合所有人。', 'Zhè kuǎn dòuzi wèidao bǐjiào suān, bù yídìng shìhé suǒyǒu rén.', 'Loại hạt này vị hơi chua, không nhất định hợp với tất cả mọi người.', '🌱'],
          ['麻烦帮我把面包稍微加热一下。', 'Máfan bāng wǒ bǎ miànbāo shāowēi jiārè yíxià.', 'Làm phiền hâm nóng bánh mì giúp tôi một chút.', '🥐']] },
        { id: 'm4l2', zh: '办公与学习', vi: 'Làm việc & học tập', items: [
          ['请问这附近有带电源插座的座位吗？', 'Qǐngwèn zhè fùjìn yǒu dài diànyuán chāzuò de zuòwèi ma?', 'Xin hỏi gần đây có chỗ ngồi kèm ổ cắm điện không?', '🔌'],
          ['不好意思，请问店里的无线网密码是多少？', 'Bù hǎoyìsi, qǐngwèn diàn lǐ de wúxiànwǎng mìmǎ shì duōshao?', 'Xin lỗi, cho hỏi mật khẩu Wi-Fi của quán là gì ạ?', '📶'],
          ['这里环境既安静又舒适，非常适合集中注意力。', 'Zhèlǐ huánjìng jì ānjìng yòu shūshì, fēicháng shìhé jízhōng zhùyìlì.', 'Không gian ở đây vừa yên tĩnh vừa thoải mái, rất thích hợp tập trung.', '💻'],
          ['一到下午我就容易犯困，喝杯美式能提高效率。', 'Yí dào xiàwǔ wǒ jiù róngyì fànkùn, hē bēi měishì néng tígāo xiàolǜ.', 'Cứ đến chiều là tôi dễ buồn ngủ, uống ly Americano giúp tăng hiệu suất.', '⚡'],
          ['我打算在这里复习两个小时的中文资料。', 'Wǒ dǎsuàn zài zhèlǐ fùxí liǎng ge xiǎoshí de Zhōngwén zīliào.', 'Tôi dự định ôn tài liệu tiếng Trung ở đây hai tiếng đồng hồ.', '📖']] },
        { id: 'm4l3', zh: '风味与体验', vi: 'Hương vị & trải nghiệm', items: [
          ['这杯咖啡的香味特别浓郁，喝起来苦中带甜。', 'Zhè bēi kāfēi de xiāngwèi tèbié nóngyù, hē qilai kǔ zhōng dài tián.', 'Ly cà phê này hương thơm rất đậm, uống vào đắng dịu hậu ngọt.', '☕'],
          ['甜点做得一点儿也不腻，口感非常细腻。', 'Tiándiǎn zuò de yìdiǎnr yě bú nì, kǒugǎn fēicháng xìnì.', 'Món tráng miệng làm không hề ngấy chút nào, ăn vào mềm mịn vô cùng.', '🍮'],
          ['虽然价格稍微贵了一点儿，但是服务和品质都值得。', 'Suīrán jiàgé shāowēi guìle yìdiǎnr, dànshì fúwù hé pǐnzhì dōu zhíde.', 'Tuy giá hơi đắt một chút nhưng dịch vụ và chất lượng đều xứng đáng.', '⭐'],
          ['店里放的轻音乐让人觉得特别放松。', 'Diàn lǐ fàng de qīngyīnyuè ràng rén juéde tèbié fàngsōng.', 'Nhạc nhẹ phát trong quán khiến người ta cảm thấy vô cùng thư giãn.', '🎵'],
          ['这家店的装修风格很有特色，特别适合拍照。', 'Zhè jiā diàn de zhuāngxiū fēnggé hěn yǒu tèsè, tèbié shìhé pāizhào.', 'Phong cách trang trí quán này rất đặc sắc, cực kỳ hợp chụp ảnh.', '📸']] },
        { id: 'm4l4', zh: '午后闲聊', vi: 'Trò chuyện buổi chiều', items: [
          ['最近工作压力太大了，偶尔出来坐坐真不错。', 'Zuìjìn gōngzuò yālì tài dà le, ǒu\'ěr chūlái zuòzuo zhēn búcuò.', 'Dạo này áp lực công việc lớn quá, thỉnh thoảng ra ngoài ngồi thật dễ chịu.', '🌿'],
          ['如果你晚上怕睡不着，最好别喝太多咖啡。', 'Rúguǒ nǐ wǎnshang pà shuì bu zháo, zuìhǎo bié hē tài duō kāfēi.', 'Nếu buổi tối bạn sợ mất ngủ thì tốt nhất đừng uống quá nhiều cà phê.', '🌙'],
          ['我跟朋友一边喝下午茶，一边聊彼此的近况。', 'Wǒ gēn péngyou yìbiān hē xiàwǔchá, yìbiān liáo bǐcǐ de jìnkuàng.', 'Tôi và bạn vừa uống trà chiều vừa trò chuyện về tình hình gần đây.', '🍵'],
          ['难怪朋友极力推荐这家咖啡厅，果然名不虚传！', 'Nánguài péngyou jílì tuījiàn zhè jiā kāfēitīng, guǒrán míngbùxūchuán!', 'Thảo nào bạn bè hết lời giới thiệu quán cà phê này, quả nhiên danh bất hư truyền!', '👏'],
          ['时间过得真快，不知不觉就已经傍晚了。', 'Shíjiān guò de zhēn kuài, bùzhībùjué jiù yǐjīng bàngwǎn le.', 'Thời gian trôi nhanh thật, chẳng mấy chốc mà đã chiều tối rồi.', '🌇']] },
        { id: 'm4l5', zh: '咖啡厅情景对话', vi: 'Đối thoại quán cà phê (BOSS)', type: 'dialogue', npc: { name: '咖啡师小陈 · Barista Tiểu Trần' },
          lines: [
            { npcZh: '下午好！欢迎光临，今天想喝点儿什么？', npcPy: 'Xiàwǔ hǎo! Huānyíng guānglín, jīntiān xiǎng hē diǎnr shénme?', npcVi: 'Chào buổi chiều ạ! Hôm nay bạn muốn uống gì?',
              answerZh: '请给我一杯冰拿铁，少冰而且换成燕麦奶。', answerPy: 'Qǐng gěi wǒ yì bēi bīng nátiě, shǎo bīng érqiě huànchéng yànmàinǎi.', answerVi: 'Cho tôi một ly latte đá, ít đá và đổi sang sữa yến mạch nhé.',
              distractors: ['如果你晚上怕睡不着，最好别喝太多咖啡。', '这款豆子味道比较酸，不一定适合所有人。', '不好意思，请问店里的无线网密码是多少？'] },
            { npcZh: '好的！我们今天刚烤好了芝士蛋糕，要配一块吗？', npcPy: 'Hǎo de! Wǒmen jīntiān gāng kǎohǎole zhīshì dàngāo, yào pèi yí kuài ma?', npcVi: 'Vâng ạ! Hôm nay quán vừa nướng xong bánh phô mai, bạn có muốn gọi kèm một miếng không?',
              answerZh: '好啊，再加一块蛋糕，另外请问有带插座的座位吗？', answerPy: 'Hǎo a, zài jiā yí kuài dàngāo, lìngwài qǐngwèn yǒu dài chāzuò de zuòwèi ma?', answerVi: 'Được chứ, thêm một miếng bánh, tiện hỏi quán có chỗ ngồi có ổ cắm điện không?',
              distractors: ['虽然价格稍微贵了一点儿，但是服务和品质都值得。', '难怪朋友极力推荐这家咖啡厅，果然名不虚传！', '这杯咖啡的香味特别浓郁，喝起来苦中带甜。'] },
            { npcZh: '靠窗那一排都有插座。这是无线网密码，您慢用！', npcPy: 'Kàochuāng nà yì pái dōu yǒu chāzuò. Zhè shì wúxiànwǎng mìmǎ, nín mànyòng!', npcVi: 'Dãy cạnh cửa sổ đều có ổ cắm ạ. Đây là mật khẩu Wi-Fi, chúc bạn dùng ngon miệng!',
              answerZh: '谢谢！这里既安静又舒适，特别适合集中注意力。', answerPy: 'Xièxie! Zhèlǐ jì ānjìng yòu shūshì, tèbié shìhé jízhōng zhùyìlì.', answerVi: 'Cảm ơn! Ở đây vừa yên tĩnh vừa thoải mái, rất hợp để tập trung.',
              distractors: ['虽然价格稍微贵了一点儿，但是服务和品质都值得。', '除了手冲咖啡以外，我还想点一块芝士蛋糕。', '我跟朋友一边喝下午茶，一边聊彼此的近况。'] },
            { npcZh: '请问今天的拿铁和蛋糕，口味还合您的心意吗？', npcPy: 'Qǐngwèn jīntiān de nátiě hé dàngāo, kǒuwèi hái hé nín de xīnyì ma?', npcVi: 'Xin hỏi latte và bánh hôm nay có hợp khẩu vị của bạn không ạ?',
              answerZh: '咖啡苦中带甜，蛋糕也一点儿不腻，难怪朋友极力推荐！', answerPy: 'Kāfēi kǔ zhōng dài tián, dàngāo yě yìdiǎnr bú nì, nánguài péngyou jílì tuījiàn!', answerVi: 'Cà phê đắng dịu hậu ngọt, bánh cũng không hề ngấy, thảo nào bạn tôi khen hết lời!',
              distractors: ['如果你晚上怕睡不着，最好别喝太多咖啡。', '不好意思，请问店里的无线网密码是多少？', '时间过得真快，不知不觉就已经傍晚了。'] }
          ] }
      ]
    },
    {
      id: 'm5', zh: '谈恋爱', vi: 'Chuyện tình yêu', theme: 'love', tag: '情感 · Giao tiếp & Cảm xúc',
      levels: [
        { id: 'm5v', zh: '高频词语跟读', vi: '10 từ & cụm từ cốt lõi', type: 'vocab', words: [
          { zh: '印象', py: 'yìnxiàng', hv: 'ấn tượng', vi: 'Ấn tượng', exZh: '第一次见面的时候，你就给我留下了深刻的印象。', exPy: 'Dì yī cì jiànmiàn de shíhou, nǐ jiù gěi wǒ liúxiàle shēnkè de yìnxiàng.', exVi: 'Ngay lần đầu gặp mặt, cậu đã để lại cho mình ấn tượng sâu sắc.', tip: 'Hai thanh 4: yìn (xuống gọn) + xiàng (thanh 4 rõ)' },
          { zh: '期待', py: 'qīdài', hv: 'kỳ đãi', vi: 'Mong chờ, kỳ vọng', exZh: '一想到马上要见你，我心里既期待又有点儿紧张。', exPy: 'Yì xiǎngdào mǎshàng yào jiàn nǐ, wǒ xīnli jì qīdài yòu yǒudiǎnr jǐnzhāng.', exVi: 'Cứ nghĩ sắp được gặp cậu là lòng mình vừa mong chờ vừa hơi hồi hộp.', tip: 'qī (q- âm mặt lưỡi, bật hơi rõ, thanh 1) + dài (thanh 4)' },
          { zh: '浪漫', py: 'làngmàn', hv: 'lãng mạn', vi: 'Lãng mạn', exZh: '为了今天的约会，我提前选了一家很浪漫的餐厅。', exPy: 'Wèile jīntiān de yuēhuì, wǒ tíqián xuǎnle yì jiā hěn làngmàn de cāntīng.', exVi: 'Vì buổi hẹn hôm nay, mình đã chọn trước một nhà hàng rất lãng mạn.', tip: 'Hai thanh 4 rõ ràng: làng + màn' },
          { zh: '打扮', py: 'dǎban', vi: 'Trang điểm, ăn diện', exZh: '你今天特意打扮了一下，看起来特别迷人！', exPy: 'Nǐ jīntiān tèyì dǎbanle yíxià, kàn qilai tèbié mírén!', exVi: 'Hôm nay cậu cố tình ăn diện một chút, trông thật sự rất cuốn hút!', tip: 'dǎ (thanh 3 trầm) + ban (thanh nhẹ, đọc ngắn nhẹ)' },
          { zh: '着凉', py: 'zháoliáng', vi: 'Bị cảm lạnh', exZh: '天气降温了，出门记得多穿一件外套，别着凉。', exPy: 'Tiānqì jiàngwēn le, chūmén jìde duō chuān yí jiàn wàitào, bié zháoliáng.', exVi: 'Trời trở lạnh rồi, ra ngoài cậu nhớ mặc thêm áo khoác, đừng để bị cảm nhé.', tip: 'Chú ý đa âm: 着 đọc zháo (thanh 2, không đọc zhe) + liáng (thanh 2)' },
          { zh: '担心', py: 'dānxīn', hv: 'đảm tâm', vi: 'Lo lắng', exZh: '到家以后一定要告诉我一声，免得我一直担心。', exPy: 'Dào jiā yǐhòu yídìng yào gàosu wǒ yì shēng, miǎnde wǒ yìzhí dānxīn.', exVi: 'Về đến nhà nhất định phải báo mình một tiếng, kẻo mình cứ lo lắng mãi.', tip: 'Hai thanh 1 ngang cao đều nhau: dān + xīn' },
          { zh: '道歉', py: 'dàoqiàn', hv: 'đạo khiếm', vi: 'Xin lỗi', exZh: '刚才是我太冲动了，真心向你道歉，别生气了好吗？', exPy: 'Gāngcái shì wǒ tài chōngdòng le, zhēnxīn xiàng nǐ dàoqiàn, bié shēngqì le hǎo ma?', exVi: 'Lúc nãy là mình quá nóng nảy, thật lòng xin lỗi cậu, đừng giận nữa nhé?', tip: 'dào (thanh 4) + qiàn (q- bật hơi, thanh 4)' },
          { zh: '包容', py: 'bāoróng', hv: 'bao dung', vi: 'Bao dung, vị tha', exZh: '两个人在一起，最重要的是互相理解和包容。', exPy: 'Liǎng ge rén zài yìqǐ, zuì zhòngyào de shì hùxiāng lǐjiě hé bāoróng.', exVi: 'Hai người ở bên nhau, điều quan trọng nhất là thấu hiểu và bao dung lẫn nhau.', tip: 'bāo (thanh 1) + róng (r- cong lưỡi nhẹ, thanh 2 đi lên)' },
          { zh: '安全感', py: 'ānquángǎn', hv: 'an toàn cảm', vi: 'Cảm giác an toàn', exZh: '只要能和你一起面对困难，我就觉得很有安全感。', exPy: 'Zhǐyào néng hé nǐ yìqǐ miànduì kùnnan, wǒ jiù juéde hěn yǒu ānquángǎn.', exVi: 'Chỉ cần có thể cùng cậu đối mặt khó khăn, là mình thấy rất có cảm giác an toàn rồi.', tip: 'ān (thanh 1) + quán (q- tròn môi, thanh 2) + gǎn (thanh 3)' },
          { zh: '珍惜', py: 'zhēnxī', hv: 'trân tích', vi: 'Trân trọng, quý trọng', exZh: '我会好好珍惜这段感情，不会让你受委屈的。', exPy: 'Wǒ huì hǎohǎo zhēnxī zhè duàn gǎnqíng, bú huì ràng nǐ shòu wěiqu de.', exVi: 'Mình sẽ thật sự trân trọng tình cảm này, không để cậu phải chịu ấm ức đâu.', tip: 'Hai thanh 1 ngang cao: zhēn (cong lưỡi) + xī' }
        ] },
        { id: 'm5l1', zh: '心动与约会', vi: 'Rung động & hẹn hò', items: [
          ['第一次见面的时候，你就给我留下了深刻的印象。', 'Dì yī cì jiànmiàn de shíhou, nǐ jiù gěi wǒ liúxiàle shēnkè de yìnxiàng.', 'Ngay lần đầu gặp mặt, cậu đã để lại cho mình ấn tượng sâu sắc.', '💓'],
          ['一想到马上要见你，我心里既期待又有点儿紧张。', 'Yì xiǎngdào mǎshàng yào jiàn nǐ, wǒ xīnli jì qīdài yòu yǒudiǎnr jǐnzhāng.', 'Cứ nghĩ sắp được gặp cậu là lòng mình vừa mong chờ vừa hơi hồi hộp.', '😳'],
          ['为了今天的约会，我提前选了一家很浪漫的餐厅。', 'Wèile jīntiān de yuēhuì, wǒ tíqián xuǎnle yì jiā hěn làngmàn de cāntīng.', 'Vì buổi hẹn hôm nay, mình đã chọn trước một nhà hàng rất lãng mạn.', '🌹'],
          ['跟你在一起的时候，连最普通的小事都变得有趣。', 'Gēn nǐ zài yìqǐ de shíhou, lián zuì pǔtōng de xiǎoshì dōu biànde yǒuqù.', 'Khi ở bên cậu, ngay cả những chuyện nhỏ bình thường nhất cũng trở nên thú vị.', '✨'],
          ['你今天特意打扮了一下，看起来特别迷人！', 'Nǐ jīntiān tèyì dǎbanle yíxià, kàn qilai tèbié mírén!', 'Hôm nay cậu cố tình ăn diện một chút, trông thật sự rất cuốn hút!', '🎀']] },
        { id: 'm5l2', zh: '关心与陪伴', vi: 'Quan tâm & đồng hành', items: [
          ['天气降温了，出门记得多穿一件外套，别着凉。', 'Tiānqì jiàngwēn le, chūmén jìde duō chuān yí jiàn wàitào, bié zháoliáng.', 'Trời trở lạnh rồi, ra ngoài cậu nhớ mặc thêm áo khoác, đừng để bị cảm nhé.', '🧥'],
          ['不管工作多忙，我每天都会抽时间给你发消息。', 'Bùguǎn gōngzuò duō máng, wǒ měitiān dōu huì chōu shíjiān gěi nǐ fā xiāoxi.', 'Dù công việc bận đến đâu, mỗi ngày mình đều tranh thủ nhắn tin cho cậu.', '💌'],
          ['到家以后一定要告诉我一声，免得我一直担心。', 'Dào jiā yǐhòu yídìng yào gàosu wǒ yì shēng, miǎnde wǒ yìzhí dānxīn.', 'Về đến nhà nhất định phải báo mình một tiếng, kẻo mình cứ lo lắng mãi.', '📱'],
          ['当你心情不好的时候，我愿意一直安安静静地陪着你。', 'Dāng nǐ xīnqíng bù hǎo de shíhou, wǒ yuànyì yìzhí ān\'ānjìngjìng de péizhe nǐ.', 'Khi tâm trạng cậu không tốt, mình sẵn lòng lặng lẽ ở bên cạnh cậu.', '🤗'],
          ['照顾好自己的身体，按时吃饭比什么都重要。', 'Zhàogù hǎo zìjǐ de shēntǐ, ànshí chīfàn bǐ shénme dōu zhòngyào.', 'Chăm sóc tốt sức khỏe của bản thân, ăn uống đúng giờ quan trọng hơn tất cả.', '🍲']] },
        { id: 'm5l3', zh: '沟通与包容', vi: 'Giao tiếp & thấu hiểu', items: [
          ['刚才是我太冲动了，真心向你道歉，别生气了好吗？', 'Gāngcái shì wǒ tài chōngdòng le, zhēnxīn xiàng nǐ dàoqiàn, bié shēngqì le hǎo ma?', 'Lúc nãy là mình quá nóng nảy, thật lòng xin lỗi cậu, đừng giận nữa nhé?', '🙏'],
          ['两个人在一起，最重要的是互相理解和包容。', 'Liǎng ge rén zài yìqǐ, zuì zhòngyào de shì hùxiāng lǐjiě hé bāoróng.', 'Hai người ở bên nhau, điều quan trọng nhất là thấu hiểu và bao dung lẫn nhau.', '🤝'],
          ['有什么想法就直说吧，不要因为误会影响了感情。', 'Yǒu shénme xiǎngfǎ jiù zhíshuō ba, bú yào yīnwèi wùhuì yǐngxiǎngle gǎnqíng.', 'Có suy nghĩ gì cậu cứ nói thẳng nhé, đừng vì hiểu lầm mà ảnh hưởng tình cảm.', '💬'],
          ['谢谢你总是这么有耐心，愿意听我倾诉烦恼。', 'Xièxie nǐ zǒngshì zhème yǒu nàixīn, yuànyì tīng wǒ qīngsù fánnǎo.', 'Cảm ơn cậu luôn kiên nhẫn như vậy, sẵn lòng nghe mình tâm sự muộn phiền.', '🎧'],
          ['正因为我们性格互补，所以才能走得更长远。', 'Zhèng yīnwèi wǒmen xìnggé hùbǔ, suǒyǐ cái néng zǒu de gèng chángyuǎn.', 'Chính vì tính cách chúng mình bù trừ cho nhau nên mới có thể đi lâu dài hơn.', '🌈']] },
        { id: 'm5l4', zh: '甜蜜与未来', vi: 'Ngọt ngào & tương lai', items: [
          ['我已经渐渐习惯了每天生活里都有你的存在。', 'Wǒ yǐjīng jiànjiàn xíguànle měitiān shēnghuó lǐ dōu yǒu nǐ de cúnzài.', 'Mình đã dần quen với việc cuộc sống mỗi ngày đều có sự hiện diện của cậu.', '🏡'],
          ['只要能和你一起面对困难，我就觉得很有安全感。', 'Zhǐyào néng hé nǐ yìqǐ miànduì kùnnan, wǒ jiù juéde hěn yǒu ānquángǎn.', 'Chỉ cần có thể cùng cậu đối mặt khó khăn, là mình thấy rất có cảm giác an toàn rồi.', '🛡️'],
          ['和你聊起未来的计划，是我感到最幸福的时刻。', 'Hé nǐ liáoqǐ wèilái de jìhuà, shì wǒ gǎndào zuì xìngfú de shíkè.', 'Trò chuyện cùng cậu về kế hoạch tương lai là khoảnh khắc mình thấy hạnh phúc nhất.', '💍'],
          ['我会好好珍惜这段感情，不会让你受委屈的。', 'Wǒ huì hǎohǎo zhēnxī zhè duàn gǎnqíng, bú huì ràng nǐ shòu wěiqu de.', 'Mình sẽ thật sự trân trọng tình cảm này, không để cậu phải chịu ấm ức đâu.', '💝'],
          ['不管将来发生什么，我都想一直牵着你的手。', 'Bùguǎn jiānglái fāshēng shénme, wǒ dōu xiǎng yìzhí qiānzhe nǐ de shǒu.', 'Dù tương lai có chuyện gì xảy ra, mình vẫn muốn mãi nắm chặt tay cậu.', '💑']] },
        { id: 'm5l5', zh: '甜蜜约会对话', vi: 'Đối thoại hẹn hò (BOSS)', type: 'dialogue', npc: { name: '小暖 · Người yêu Tiểu Noãn' },
          lines: [
            { npcZh: '等很久了吧？外面风好大，我特意快步赶过来的。', npcPy: 'Děng hěn jiǔ le ba? Wàimiàn fēng hǎo dà, wǒ tèyì kuàibù gǎn guòlái de.', npcVi: 'Đợi lâu lắm rồi phải không? Ngoài trời gió lớn quá, mình cố đi thật nhanh tới đây.',
              answerZh: '没关系，天气降温了，快穿上外套别着凉。', answerPy: 'Méi guānxi, tiānqì jiàngwēn le, kuài chuānshàng wàitào bié zháoliáng.', answerVi: 'Không sao đâu, trời trở lạnh rồi, cậu mau mặc áo khoác vào kẻo cảm lạnh.',
              distractors: ['你今天特意打扮了一下，看起来特别迷人！', '照顾好自己的身体，按时吃饭比什么都重要。', '谢谢你总是这么有耐心，愿意听我倾诉烦恼。'] },
            { npcZh: '哈哈，你总是这么细心！对了，今天怎么选了这么浪漫的地方？', npcPy: 'Hāhā, nǐ zǒngshì zhème xìxīn! Duìle, jīntiān zěnme xuǎnle zhème làngmàn de dìfang?', npcVi: 'Haha, cậu lúc nào cũng chu đáo thế! À, sao hôm nay lại chọn nơi lãng mạn thế này?',
              answerZh: '为了今天的约会，我早就想给你一个惊喜了。', answerPy: 'Wèile jīntiān de yuēhuì, wǒ zǎo jiù xiǎng gěi nǐ yí ge jīngxǐ le.', answerVi: 'Vì buổi hẹn hôm nay, mình đã muốn dành cho cậu một bất ngờ từ lâu rồi.',
              distractors: ['不管将来发生什么，我都想一直牵着你的手。', '照顾好自己的身体，按时吃饭比什么都重要。', '谢谢你总是这么有耐心，愿意听我倾诉烦恼。'] },
            { npcZh: '其实上周我脾气不太好，谢谢你一直包容我，没跟我计较。', npcPy: 'Qíshí shàngzhōu wǒ píqi bú tài hǎo, xièxie nǐ yìzhí bāoróng wǒ, méi gēn wǒ jìjiào.', npcVi: 'Thật ra tuần trước tính mình hơi nóng, cảm ơn cậu luôn bao dung, không chấp nhặt với mình.',
              answerZh: '两个人在一起，最重要的就是互相理解和珍惜。', answerPy: 'Liǎng ge rén zài yìqǐ, zuì zhòngyào de jiùshì hùxiāng lǐjiě hé zhēnxī.', answerVi: 'Hai người ở bên nhau, điều quan trọng nhất chính là thấu hiểu và trân trọng nhau.',
              distractors: ['到家以后一定要告诉我一声，免得我一直担心。', '不管工作多忙，我每天都会抽时间给你发消息。', '我会好好珍惜这段感情，不会让你受委屈的。'] },
            { npcZh: '听你这么说我特别有安全感！以后我们一起去更多地方旅行吧！', npcPy: 'Tīng nǐ zhème shuō wǒ tèbié yǒu ānquángǎn! Yǐhòu wǒmen yìqǐ qù gèng duō dìfang lǚxíng ba!', npcVi: 'Nghe cậu nói vậy mình thấy rất có cảm giác an toàn! Sau này chúng mình cùng đi du lịch nhiều nơi nữa nhé!',
              answerZh: '一言为定！不管将来发生什么，我都想一直陪着你。', answerPy: 'Yìyán wéidìng! Bùguǎn jiānglái fāshēng shénme, wǒ dōu xiǎng yìzhí péizhe nǐ.', answerVi: 'Quyết định vậy nhé! Dù tương lai xảy ra chuyện gì, mình vẫn muốn luôn ở bên cậu.',
              distractors: ['刚才是我太冲动了，真心向你道歉，别生气了好吗？', '不管工作多忙，我每天都会抽时间给你发消息。', '天气降温了，出门记得多穿一件外套，别着凉。'] }
          ] }
      ]
    },
    {
      id: 'm6', zh: '购物中心', vi: 'Trung tâm thương mại', theme: 'mall', tag: '购物 · Mua sắm',
      levels: [
        { id: 'm6v', zh: '高频词语跟读', vi: '10 từ & cụm từ cốt lõi', type: 'vocab', words: [
          { zh: '试穿', py: 'shìchuān', vi: 'Mặc thử', exZh: '请问这件米色外套可以试穿一下吗？', exPy: 'Qǐngwèn zhè jiàn mǐsè wàitào kěyǐ shìchuān yíxià ma?', exVi: 'Xin hỏi chiếc áo khoác màu kem này có thể mặc thử chút không?', tip: 'shì (sh- cong lưỡi, thanh 4) + chuān (ch- cong lưỡi bật hơi, thanh 1)' },
          { zh: '尺码', py: 'chǐmǎ', vi: 'Kích cỡ, size', exZh: '这双鞋有点儿紧，麻烦帮我换大一号的尺码。', exPy: 'Zhè shuāng xié yǒudiǎnr jǐn, máfan bāng wǒ huàn dà yí hào de chǐmǎ.', exVi: 'Đôi giày này hơi chật, làm phiền đổi giúp tôi size lớn hơn một cỡ.', tip: 'Hai thanh 3 liền nhau: chǐ biến thành thanh 2 (chí) + mǎ (thanh 3)' },
          { zh: '打折', py: 'dǎzhé', vi: 'Giảm giá, khuyến mãi', exZh: '今天周末搞活动，全场衣服都打八折。', exPy: 'Jīntiān zhōumò gǎo huódòng, quánchǎng yīfu dōu dǎ bā zhé.', hl: '打八折', exVi: 'Hôm nay cuối tuần có chương trình ưu đãi, toàn bộ quần áo đều giảm 20%.', tip: 'dǎ (nửa thanh 3) + zhé (zh- cong lưỡi, thanh 2). Lưu ý: 打八折 = trả 80% (giảm 20%)' },
          { zh: '质量', py: 'zhìliàng', hv: 'chất lượng', vi: 'Chất lượng', exZh: '买衣服不能只看价格，质量才是最重要的。', exPy: 'Mǎi yīfu bù néng zhǐ kàn jiàgé, zhìliàng cái shì zuì zhòngyào de.', exVi: 'Mua quần áo không thể chỉ xem giá, chất lượng mới là quan trọng nhất.', tip: 'Hai thanh 4 rõ ràng: zhì (cong lưỡi) + liàng' },
          { zh: '款式', py: 'kuǎnshì', hv: 'khoản thức', vi: 'Kiểu dáng, mẫu mã', exZh: '这个背包的款式既大方又百搭。', exPy: 'Zhège bēibāo de kuǎnshì jì dàfang yòu bǎidā.', exVi: 'Kiểu dáng chiếc balo này vừa thanh lịch vừa dễ phối đồ.', tip: 'kuǎn (k- bật hơi, nửa thanh 3) + shì (sh- cong lưỡi, thanh 4)' },
          { zh: '划算', py: 'huásuàn', vi: 'Hời, đáng tiền', exZh: '两件一起买还能减五十块，算下来特别划算。', exPy: 'Liǎng jiàn yìqǐ mǎi hái néng jiǎn wǔshí kuài, suàn xiàlái tèbié huásuàn.', exVi: 'Mua hai món cùng lúc còn được giảm 50 tệ, tính ra rất hời.', tip: 'huá (thanh 2 đi lên) + suàn (s- thẳng lưỡi, thanh 4)' },
          { zh: '快递', py: 'kuàidì', hv: 'khoái đệ', vi: 'Giao hàng nhanh, chuyển phát', exZh: '我在网上买的护肤品，快递已经送到楼下了。', exPy: 'Wǒ zài wǎngshang mǎi de hùfūpǐn, kuàidì yǐjīng sòngdào lóuxià le.', exVi: 'Mỹ phẩm dưỡng da tôi mua online đã được giao tới dưới sảnh rồi.', tip: 'Hai thanh 4: kuài (k- bật hơi) + dì (xuống gọn)' },
          { zh: '好评', py: 'hǎopíng', hv: 'hảo bình', vi: 'Đánh giá tốt (5 sao)', exZh: '这家店的好评率很高，我经常在这里下单。', exPy: 'Zhè jiā diàn de hǎopínglǜ hěn gāo, wǒ jīngcháng zài zhèlǐ xiàdān.', exVi: 'Cửa hàng này có tỷ lệ đánh giá tốt rất cao, tôi hay đặt mua ở đây.', tip: 'hǎo (nửa thanh 3) + píng (p- bật hơi, thanh 2 đi lên)' },
          { zh: '退换', py: 'tuìhuàn', hv: 'thoái hoán', vi: 'Đổi trả hàng', exZh: '只要保留小票和吊牌，七天之内可以免费退换。', exPy: 'Zhǐyào bǎoliú xiǎopiào hé diàopái, qī tiān zhīnèi kěyǐ miǎnfèi tuìhuàn.', exVi: 'Chỉ cần giữ hóa đơn và mác áo, trong 7 ngày có thể đổi trả miễn phí.', tip: 'Hai thanh 4: tuì (t- bật hơi) + huàn' },
          { zh: '性价比', py: 'xìngjiàbǐ', hv: 'tính giá tỷ', vi: 'Đáng tiền / Tỷ lệ chất lượng trên giá', exZh: '这款新品牌的耳机性价比特别高。', exPy: 'Zhè kuǎn xīn pǐnpái de ěrjī xìngjiàbǐ tèbié gāo.', exVi: 'Mẫu tai nghe thương hiệu mới này rất đáng tiền so với chất lượng.', tip: 'xìng (x- âm mặt lưỡi, thanh 4) + jià (thanh 4) + bǐ (thanh 3)' }
        ] },
        { id: 'm6l1', zh: '试衣与尺码', vi: 'Thử đồ & chọn size', items: [
          ['请问这件米色外套可以试穿一下吗？', 'Qǐngwèn zhè jiàn mǐsè wàitào kěyǐ shìchuān yíxià ma?', 'Xin hỏi chiếc áo khoác màu kem này có thể mặc thử chút không?', '🧥'],
          ['这双鞋有点儿紧，麻烦帮我换大一号的尺码。', 'Zhè shuāng xié yǒudiǎnr jǐn, máfan bāng wǒ huàn dà yí hào de chǐmǎ.', 'Đôi giày này hơi chật, làm phiền đổi giúp tôi size lớn hơn một cỡ.', '👟'],
          ['这个颜色虽然好看，但是穿起来不太显白。', 'Zhège yánsè suīrán hǎokàn, dànshì chuān qilai bú tài xiǎnbái.', 'Màu này tuy đẹp nhưng mặc lên không tôn da lắm.', '👗'],
          ['这个背包的款式既大方又百搭。', 'Zhège bēibāo de kuǎnshì jì dàfang yòu bǎidā.', 'Kiểu dáng chiếc balo này vừa thanh lịch vừa dễ phối đồ.', '🎒'],
          ['请问试衣间往哪边走？', 'Qǐngwèn shìyījiān wǎng nǎbiān zǒu?', 'Xin hỏi phòng thử đồ đi về hướng nào ạ?', '🚪']] },
        { id: 'm6l2', zh: '砍价与打折', vi: 'Giảm giá & ưu đãi', items: [
          ['今天周末搞活动，全场衣服都打八折。', 'Jīntiān zhōumò gǎo huódòng, quánchǎng yīfu dōu dǎ bā zhé.', 'Hôm nay cuối tuần có chương trình ưu đãi, toàn bộ quần áo đều giảm 20%.', '🏷️'],
          ['两件一起买还能减五十块，算下来特别划算。', 'Liǎng jiàn yìqǐ mǎi hái néng jiǎn wǔshí kuài, suàn xiàlái tèbié huásuàn.', 'Mua hai món cùng lúc còn được giảm 50 tệ, tính ra rất hời.', '💰'],
          ['买衣服不能只看价格，质量才是最重要的。', 'Mǎi yīfu bù néng zhǐ kàn jiàgé, zhìliàng cái shì zuì zhòngyào de.', 'Mua quần áo không thể chỉ xem giá, chất lượng mới là quan trọng nhất.', '✨'],
          ['如果办一张会员卡，以后每次都能积分。', 'Rúguǒ bàn yì zhāng huìyuánkǎ, yǐhòu měi cì dōu néng jīfēn.', 'Nếu làm một thẻ thành viên, sau này lần nào cũng tích được điểm.', '💳'],
          ['老板，我买这么多，能再便宜一点儿吗？', 'Lǎobǎn, wǒ mǎi zhème duō, néng zài piányi yìdiǎnr ma?', 'Anh/chị chủ ơi, tôi mua nhiều thế này, giảm thêm chút nữa được không?', '🤝']] },
        { id: 'm6l3', zh: '网购与快递', vi: 'Mua online & giao hàng', items: [
          ['我在网上买的护肤品，快递已经送到楼下了。', 'Wǒ zài wǎngshang mǎi de hùfūpǐn, kuàidì yǐjīng sòngdào lóuxià le.', 'Mỹ phẩm dưỡng da tôi mua online đã được giao tới dưới sảnh rồi.', '📦'],
          ['这家店的好评率很高，我经常在这里下单。', 'Zhè jiā diàn de hǎopínglǜ hěn gāo, wǒ jīngcháng zài zhèlǐ xiàdān.', 'Cửa hàng này có tỷ lệ đánh giá tốt rất cao, tôi hay đặt mua ở đây.', '⭐'],
          ['这款新品牌的耳机性价比特别高。', 'Zhè kuǎn xīn pǐnpái de ěrjī xìngjiàbǐ tèbié gāo.', 'Mẫu tai nghe thương hiệu mới này rất đáng tiền so với chất lượng.', '🎧'],
          ['下单之前一定要仔细看看尺码表和买家秀。', 'Xiàdān zhīqián yídìng yào zǐxì kànkan chǐmǎbiǎo hé mǎijiāxiù.', 'Trước khi đặt hàng nhất định phải xem kỹ bảng size và ảnh khách phản hồi.', '📱'],
          ['满九十九块就能包邮，我们一起拼单吧。', 'Mǎn jiǔshíjiǔ kuài jiù néng bāoyóu, wǒmen yìqǐ pīndān ba.', 'Đủ 99 tệ là được miễn phí vận chuyển, chúng mình gom đơn chung đi.', '🛒']] },
        { id: 'm6l4', zh: '退换与售后', vi: 'Đổi trả & hậu mãi', items: [
          ['只要保留小票和吊牌，七天之内可以免费退换。', 'Zhǐyào bǎoliú xiǎopiào hé diàopái, qī tiān zhīnèi kěyǐ miǎnfèi tuìhuàn.', 'Chỉ cần giữ hóa đơn và mác áo, trong 7 ngày có thể đổi trả miễn phí.', '🧾'],
          ['不好意思，这件衣服的拉链好像有点儿问题。', 'Bù hǎoyìsi, zhè jiàn yīfu de lāliàn hǎoxiàng yǒudiǎnr wèntí.', 'Xin lỗi, khóa kéo của chiếc áo này hình như hơi bị lỗi.', '🔧'],
          ['请问这笔退款大概几天能退回原账户？', 'Qǐngwèn zhè bǐ tuìkuǎn dàgài jǐ tiān néng tuìhuí yuán zhànghù?', 'Xin hỏi khoản hoàn tiền này khoảng mấy ngày thì về lại tài khoản cũ?', '🔄'],
          ['客服的态度很耐心，马上就帮我处理好了。', 'Kèfú de tàidù hěn nàixīn, mǎshàng jiù bāng wǒ chǔlǐ hǎo le.', 'Thái độ chăm sóc khách hàng rất kiên nhẫn, xử lý giúp tôi ngay lập tức.', '💬'],
          ['购物的时候还是理性一点儿，别买用不着的东西。', 'Gòuwù de shíhou háishi lǐxìng yìdiǎnr, bié mǎi yòng bu zháo de dōngxi.', 'Khi mua sắm vẫn nên tỉnh táo một chút, đừng mua những thứ không dùng tới.', '💡']] },
        { id: 'm6l5', zh: '商场购物对话', vi: 'Đối thoại mua sắm (BOSS)', type: 'dialogue', npc: { name: '店员小莉 · Nhân viên Tiểu Lệ' },
          lines: [
            { npcZh: '您好！这件米色外套是今年的新款，需要试穿吗？', npcPy: 'Nín hǎo! Zhè jiàn mǐsè wàitào shì jīnnián de xīnkuǎn, xūyào shìchuān ma?', npcVi: 'Chào anh/chị ạ! Chiếc áo khoác màu kem này là mẫu mới năm nay, anh/chị có muốn mặc thử không?',
              answerZh: '好啊，请问试衣间往哪边走？另外有中号吗？', answerPy: 'Hǎo a, qǐngwèn shìyījiān wǎng nǎbiān zǒu? Lìngwài yǒu zhōnghào ma?', answerVi: 'Được ạ, xin hỏi phòng thử đồ đi lối nào? Với lại có size M không ạ?',
              distractors: ['我在网上买的护肤品，快递已经送到楼下了。', '不好意思，这件衣服的拉链好像有点儿问题。', '两件一起买还能减五十块，算下来特别划算。'] },
            { npcZh: '试衣间在右转第二个门。您穿这件真合身，非常显气质！', npcPy: 'Shìyījiān zài yòu zhuǎn dì èr ge mén. Nín chuān zhè jiàn zhēn héshēn, fēicháng xiǎn qìzhì!', npcVi: 'Phòng thử đồ ở cửa thứ hai bên phải ạ. Anh/chị mặc chiếc này vừa vặn, rất sang và tôn dáng!',
              answerZh: '面料确实很舒服，请问今天有什么打折活动吗？', answerPy: 'Miànliào quèshí hěn shūfu, qǐngwèn jīntiān yǒu shénme dǎzhé huódòng ma?', answerVi: 'Chất vải đúng là rất dễ chịu, cho hỏi hôm nay có chương trình giảm giá gì không?',
              distractors: ['购物的时候还是理性一点儿，别买用不着的东西。', '只要保留小票和吊牌，七天之内可以免费退换。', '我在网上买的护肤品，快递已经送到楼下了。'] },
            { npcZh: '周末全场打八折，如果再配一条围巾，满三百还能再减五十！', npcPy: 'Zhōumò quánchǎng dǎ bā zhé, rúguǒ zài pèi yì tiáo wéijīn, mǎn sānbǎi hái néng zài jiǎn wǔshí!', npcVi: 'Cuối tuần toàn cửa hàng giảm 20%, nếu mua thêm khăn quàng đủ 300 tệ còn được giảm thêm 50 tệ ạ!',
              answerZh: '算下来挺划算的！如果回家觉得不合适，可以退换吗？', answerPy: 'Suàn xiàlái tǐng huásuàn de! Rúguǒ huíjiā juéde bù héshì, kěyǐ tuìhuàn ma?', answerVi: 'Tính ra hời thật đấy! Nếu về nhà thấy không hợp thì có đổi trả được không ạ?',
              distractors: ['下单之前一定要仔细看看尺码表和买家秀。', '这家店的好评率很高，我经常在这里下单。', '这个颜色虽然好看，但是穿起来不太显白。'] },
            { npcZh: '当然可以！只要保留小票和吊牌，七天之内免费退换。', npcPy: 'Dāngrán kěyǐ! Zhǐyào bǎoliú xiǎopiào hé diàopái, qī tiān zhīnèi miǎnfèi tuìhuàn.', npcVi: 'Tất nhiên được ạ! Chỉ cần giữ hóa đơn và mác áo, đổi trả miễn phí trong 7 ngày.',
              answerZh: '太好了，那我就买这件外套和围巾，请问在哪里付款？', answerPy: 'Tài hǎole, nà wǒ jiù mǎi zhè jiàn wàitào hé wéijīn, qǐngwèn zài nǎlǐ fùkuǎn?', answerVi: 'Tuyệt quá, vậy tôi lấy chiếc áo khoác này và khăn quàng, xin hỏi thanh toán ở đâu ạ?',
              distractors: ['客服的态度很耐心，马上就帮我处理好了。', '买衣服不能只看价格，质量才是最重要的。', '满九十九块就能包邮，我们一起拼单吧。'] }
          ] }
      ]
    },
    {
      id: 'm7', zh: '机场与旅行', vi: 'Sân bay & Du lịch', theme: 'travel', tag: '旅行 · Du lịch',
      levels: [
        { id: 'm7v', zh: '高频词语跟读', vi: '10 từ & cụm từ cốt lõi', type: 'vocab', words: [
          { zh: '登机牌', py: 'dēngjīpái', vi: 'Thẻ lên máy bay', exZh: '您好，请出示您的护照和登机牌。', exPy: 'Nín hǎo, qǐng chūshì nín de hùzhào hé dēngjīpái.', exVi: 'Xin chào, vui lòng xuất trình hộ chiếu và thẻ lên máy bay của bạn.', tip: 'dēng (thanh 1) + jī (thanh 1) + pái (p- bật hơi, thanh 2)' },
          { zh: '托运', py: 'tuōyùn', hv: 'thác vận', vi: 'Ký gửi (hành lý)', exZh: '这个大行李箱超过重量了，必须办理托运。', exPy: 'Zhège dà xínglixiāng chāoguò zhòngliàng le, bìxū bànlǐ tuōyùn.', exVi: 'Chiếc vali lớn này vượt quá cân nặng, bắt buộc phải làm thủ tục ký gửi.', tip: 'tuō (t- bật hơi, thanh 1) + yùn (tròn môi, thanh 4)' },
          { zh: '安检', py: 'ānjiǎn', hv: 'an kiểm', vi: 'Kiểm tra an ninh', exZh: '过安检的时候，请把电脑和充电宝单独拿出来。', exPy: 'Guò ānjiǎn de shíhou, qǐng bǎ diànnǎo hé chōngdiànbǎo dāndú ná chūlái.', exVi: 'Khi qua cửa an ninh, vui lòng lấy riêng laptop và sạc dự phòng ra.', tip: 'ān (thanh 1 ngang cao) + jiǎn (thanh 3 trầm)' },
          { zh: '延误', py: 'yánwù', hv: 'diên ngộ', vi: 'Bị trễ chuyến (delay)', exZh: '由于天气原因，我们的航班延误了半个小时。', exPy: 'Yóuyú tiānqì yuányīn, wǒmen de hángbān yánwùle bàn ge xiǎoshí.', exVi: 'Vì lý do thời tiết, chuyến bay của chúng tôi bị trễ nửa tiếng.', tip: 'yán (thanh 2 đi lên) + wù (thanh 4 rơi gọn)' },
          { zh: '转机', py: 'zhuǎnjī', hv: 'chuyển cơ', vi: 'Quá cảnh, chuyển chuyến bay', exZh: '虽然直飞贵一点儿，但是比转机省心多了。', exPy: 'Suīrán zhífēi guì yìdiǎnr, dànshì bǐ zhuǎnjī shěngxīn duō le.', exVi: 'Tuy bay thẳng đắt hơn chút nhưng đỡ mệt hơn quá cảnh nhiều.', tip: 'zhuǎn (zh- cong lưỡi, nửa thanh 3) + jī (thanh 1)' },
          { zh: '入境', py: 'rùjìng', hv: 'nhập cảnh', vi: 'Nhập cảnh', exZh: '请提前填好入境卡，排队等候检查。', exPy: 'Qǐng tíqián tiánhǎo rùjìngkǎ, páiduì děnghòu jiǎnchá.', exVi: 'Vui lòng điền sẵn tờ khai nhập cảnh và xếp hàng chờ kiểm tra.', tip: 'Hai thanh 4: rù (r- cong lưỡi nhẹ) + jìng' },
          { zh: '预订', py: 'yùdìng', hv: 'dự đính', vi: 'Đặt trước (phòng/vé)', exZh: '我在网上预订了一间含早餐的双人房。', exPy: 'Wǒ zài wǎngshang yùdìngle yì jiān hán zǎocān de shuāngrénfáng.', exVi: 'Tôi đã đặt trước trên mạng một phòng đôi có kèm bữa sáng.', tip: 'Hai thanh 4: yù (tròn môi) + dìng (xuống mạnh)' },
          { zh: '景点', py: 'jǐngdiǎn', hv: 'cảnh điểm', vi: 'Điểm tham quan, danh thắng', exZh: '这个著名的景点平时游客特别多，最好早点儿去。', exPy: 'Zhège zhùmíng de jǐngdiǎn píngshí yóukè tèbié duō, zuìhǎo zǎo diǎnr qù.', exVi: 'Điểm tham quan nổi tiếng này bình thường rất đông khách, tốt nhất nên đi sớm.', tip: 'Hai thanh 3 liền nhau: jǐng biến thành thanh 2 (jíng) + diǎn (thanh 3)' },
          { zh: '攻略', py: 'gōnglüè', hv: 'công lược', vi: 'Cẩm nang, kinh nghiệm du lịch', exZh: '出发前我做了详细的旅行攻略，每天安排得很充实。', exPy: 'Chūfā qián wǒ zuòle xiángxì de lǚxíng gōnglüè, měitiān ānpái de hěn chōngshí.', exVi: 'Trước khi đi tôi đã làm cẩm nang du lịch chi tiết, mỗi ngày sắp xếp rất trọn vẹn.', tip: 'gōng (thanh 1) + lüè (l + üe tròn môi, thanh 4)' },
          { zh: '纪念品', py: 'jìniànpǐn', hv: 'kỷ niệm phẩm', vi: 'Quà lưu niệm', exZh: '我想给老家的家人和朋友买一些当地特产和纪念品。', exPy: 'Wǒ xiǎng gěi lǎojiā de jiārén hé péngyou mǎi yìxiē dāngdì tèchǎn hé jìniànpǐn.', exVi: 'Tôi muốn mua ít đặc sản địa phương và quà lưu niệm cho gia đình, bạn bè ở quê.', tip: 'jì (thanh 4) + niàn (thanh 4) + pǐn (p- bật hơi, thanh 3)' }
        ] },
        { id: 'm7l1', zh: '值机与托运', vi: 'Làm thủ tục & ký gửi', items: [
          ['您好，请出示您的护照和登机牌。', 'Nín hǎo, qǐng chūshì nín de hùzhào hé dēngjīpái.', 'Xin chào, vui lòng xuất trình hộ chiếu và thẻ lên máy bay của bạn.', '🛂'],
          ['这个大行李箱超过重量了，必须办理托运。', 'Zhège dà xínglixiāng chāoguò zhòngliàng le, bìxū bànlǐ tuōyùn.', 'Chiếc vali lớn này vượt quá cân nặng, bắt buộc phải làm thủ tục ký gửi.', '🧳'],
          ['请问可以帮我安排一个靠过道的座位吗？', 'Qǐngwèn kěyǐ bāng wǒ ānpái yí ge kào guòdào de zuòwèi ma?', 'Xin hỏi có thể xếp giúp tôi một chỗ ngồi sát lối đi không?', '💺'],
          ['过安检的时候，请把电脑和充电宝单独拿出来。', 'Guò ānjiǎn de shíhou, qǐng bǎ diànnǎo hé chōngdiànbǎo dāndú ná chūlái.', 'Khi qua cửa an ninh, vui lòng lấy riêng laptop và sạc dự phòng ra.', '🛃'],
          ['液体超过一百毫升不能随身带上飞机。', 'Yètǐ chāoguò yìbǎi háoshēng bù néng suíshēn dàishàng fēijī.', 'Chất lỏng vượt quá 100ml không được mang theo lên máy bay.', '🧴']] },
        { id: 'm7l2', zh: '候机与延误', vi: 'Phòng chờ & trễ chuyến', items: [
          ['由于天气原因，我们的航班延误了半个小时。', 'Yóuyú tiānqì yuányīn, wǒmen de hángbān yánwùle bàn ge xiǎoshí.', 'Vì lý do thời tiết, chuyến bay của chúng tôi bị trễ nửa tiếng.', '⛈️'],
          ['虽然直飞贵一点儿，但是比转机省心多了。', 'Suīrán zhífēi guì yìdiǎnr, dànshì bǐ zhuǎnjī shěngxīn duō le.', 'Tuy bay thẳng đắt hơn chút nhưng đỡ mệt hơn quá cảnh nhiều.', '✈️'],
          ['请各位旅客注意，登机口临时改到了十二号。', 'Qǐng gèwèi lǚkè zhùyì, dēngjīkǒu línshí gǎidàole shí\'èr hào.', 'Xin quý hành khách chú ý, cửa ra máy bay tạm đổi sang cửa số 12.', '📢'],
          ['请提前填好入境卡，排队等候检查。', 'Qǐng tíqián tiánhǎo rùjìngkǎ, páiduì děnghòu jiǎnchá.', 'Vui lòng điền sẵn tờ khai nhập cảnh và xếp hàng chờ kiểm tra.', '📝'],
          ['下飞机以后记得去三号行李转盘取行李。', 'Xià fēijī yǐhòu jìde qù sān hào xíngli zhuànpán qǔ xíngli.', 'Xuống máy bay nhớ ra băng chuyền số 3 để lấy hành lý nhé.', '🔄']] },
        { id: 'm7l3', zh: '酒店入住', vi: 'Nhận phòng khách sạn', items: [
          ['我在网上预订了一间含早餐的双人房。', 'Wǒ zài wǎngshang yùdìngle yì jiān hán zǎocān de shuāngrénfáng.', 'Tôi đã đặt trước trên mạng một phòng đôi có kèm bữa sáng.', '🏨'],
          ['请问最早几点可以办理入住，最晚几点退房？', 'Qǐngwèn zuìzǎo jǐ diǎn kěyǐ bànlǐ rùzhù, zuìwǎn jǐ diǎn tuìfáng?', 'Xin hỏi sớm nhất mấy giờ được nhận phòng và muộn nhất mấy giờ trả phòng?', '🔑'],
          ['退房以后，行李可以暂时寄存在前台吗？', 'Tuìfáng yǐhòu, xíngli kěyǐ zànshí jìcún zài qiántái ma?', 'Sau khi trả phòng, tôi có thể gửi tạm hành lý ở quầy lễ tân không?', '🛎️'],
          ['麻烦帮我再多拿两条干净的浴巾过来。', 'Máfan bāng wǒ zài duō ná liǎng tiáo gānjìng de yùjīn guòlái.', 'Làm phiền mang thêm giúp tôi hai chiếc khăn tắm sạch nữa nhé.', '🛁'],
          ['这家酒店离地铁站很近，出门逛街特别方便。', 'Zhè jiā jiǔdiàn lí dìtiězhàn hěn jìn, chūmén guàngjiē tèbié fāngbiàn.', 'Khách sạn này rất gần ga tàu điện, ra ngoài dạo phố cực kỳ tiện.', '🗺️']] },
        { id: 'm7l4', zh: '景点与拍照', vi: 'Tham quan & chụp ảnh', items: [
          ['这个著名的景点平时游客特别多，最好早点儿去。', 'Zhège zhùmíng de jǐngdiǎn píngshí yóukè tèbié duō, zuìhǎo zǎo diǎnr qù.', 'Điểm tham quan nổi tiếng này bình thường rất đông khách, tốt nhất nên đi sớm.', '🏯'],
          ['出发前我做了详细的旅行攻略，每天安排得很充实。', 'Chūfā qián wǒ zuòle xiángxì de lǚxíng gōnglüè, měitiān ānpái de hěn chōngshí.', 'Trước khi đi tôi đã làm cẩm nang du lịch chi tiết, mỗi ngày sắp xếp rất trọn vẹn.', '📒'],
          ['不好意思，能麻烦您帮我们拍一张合影吗？', 'Bù hǎoyìsi, néng máfan nín bāng wǒmen pāi yì zhāng héyǐng ma?', 'Xin lỗi, có thể nhờ bạn chụp giúp chúng tôi một tấm ảnh chung không?', '📸'],
          ['我想给老家的家人和朋友买一些当地特产和纪念品。', 'Wǒ xiǎng gěi lǎojiā de jiārén hé péngyou mǎi yìxiē dāngdì tèchǎn hé jìniànpǐn.', 'Tôi muốn mua ít đặc sản địa phương và quà lưu niệm cho gia đình, bạn bè ở quê.', '🎁'],
          ['这次旅行虽然有点儿累，但是留下了非常美好的回忆！', 'Zhè cì lǚxíng suīrán yǒudiǎnr lèi, dànshì liúxiàle fēicháng měihǎo de huíyì!', 'Chuyến du lịch này tuy hơi mệt nhưng đã để lại những kỷ niệm vô cùng tuyệt đẹp!', '🌅']] },
        { id: 'm7l5', zh: '机场值机对话', vi: 'Đối thoại làm thủ tục bay (BOSS)', type: 'dialogue', npc: { name: '地勤小林 · Nhân viên sân bay Tiểu Lâm' },
          lines: [
            { npcZh: '您好，欢迎乘坐本次航班！请出示您的护照。', npcPy: 'Nín hǎo, huānyíng chéngzuò běn cì hángbān! Qǐng chūshì nín de hùzhào.', npcVi: 'Xin chào quý khách! Vui lòng xuất trình hộ chiếu để làm thủ tục ạ.',
              answerZh: '给您护照。请问可以帮我选一个靠窗的座位吗？', answerPy: 'Gěi nín hùzhào. Qǐngwèn kěyǐ bāng wǒ xuǎn yí ge kàochuāng de zuòwèi ma?', answerVi: 'Gửi bạn hộ chiếu. Xin hỏi có thể chọn giúp tôi một chỗ ngồi cạnh cửa sổ không?',
              distractors: ['过安检的时候，请把电脑和充电宝单独拿出来。', '这个著名的景点平时游客特别多，最好早点儿去。', '这家酒店离地铁站很近，出门逛街特别方便。'] },
            { npcZh: '没问题，给您安排好了。请问您有需要托运的行李吗？', npcPy: 'Méi wèntí, gěi nín ānpái hǎo le. Qǐngwèn nín yǒu xūyào tuōyùn de xíngli ma?', npcVi: 'Dạ được, tôi đã xếp cho anh/chị rồi. Anh/chị có hành lý nào cần ký gửi không ạ?',
              answerZh: '有，这个大箱子要托运，背包我随身带着。', answerPy: 'Yǒu, zhège dà xiāngzi yào tuōyùn, bēibāo wǒ suíshēn dàizhe.', answerVi: 'Có ạ, chiếc vali lớn này cần ký gửi, còn balo tôi mang theo người.',
              distractors: ['不好意思，能麻烦您帮我们拍一张合影吗？', '这个大行李箱超过重量了，必须办理托运。', '下飞机以后记得去三号行李转盘取行李。'] },
            { npcZh: '好的，行李没有超重。提醒您一下，充电宝不能放在托运行李里。', npcPy: 'Hǎo de, xíngli méiyǒu chāozhòng. Tíxǐng nín yíxià, chōngdiànbǎo bù néng fàng zài tuōyùn xíngli lǐ.', npcVi: 'Vâng, hành lý không quá cân ạ. Xin nhắc anh/chị là sạc dự phòng không được để trong hành lý ký gửi.',
              answerZh: '谢谢提醒！充电宝和电脑我都放在随身背包里了。', answerPy: 'Xièxie tíxǐng! Chōngdiànbǎo hé diànnǎo wǒ dōu fàng zài suíshēn bēibāo lǐ le.', answerVi: 'Cảm ơn bạn nhắc nhở! Sạc dự phòng và laptop tôi đều để trong balo xách tay rồi.',
              distractors: ['出发前我做了详细的旅行攻略，每天安排得很充实。', '这次旅行虽然有点儿累，但是留下了非常美好的回忆！', '由于天气原因，我们的航班延误了半个小时。'] },
            { npcZh: '这是您的登机牌，登机口在十二号，祝您旅途愉快！', npcPy: 'Zhè shì nín de dēngjīpái, dēngjīkǒu zài shí\'èr hào, zhù nín lǚtú yúkuài!', npcVi: 'Đây là thẻ lên máy bay của anh/chị, cửa ra số 12, chúc anh/chị có chuyến bay vui vẻ!',
              answerZh: '太感谢了！我这就去过安检。', answerPy: 'Tài gǎnxiè le! Wǒ zhè jiù qù guò ānjiǎn.', answerVi: 'Cảm ơn nhiều ạ! Tôi đi qua cửa an ninh ngay đây.',
              distractors: ['我在网上预订了一间含早餐的双人房。', '液体超过一百毫升不能随身带上飞机。', '不好意思，能麻烦您帮我们拍一张合影吗？'] }
          ] }
      ]
    },
    {
      id: 'm8', zh: '医院与健康', vi: 'Bệnh viện & Sức khỏe', theme: 'health', tag: '健康 · Sức khỏe',
      levels: [
        { id: 'm8v', zh: '高频词语跟读', vi: '10 từ & cụm từ cốt lõi', type: 'vocab', words: [
          { zh: '挂号', py: 'guàhào', hv: 'quải hiệu', vi: 'Đăng ký khám bệnh', exZh: '现在用手机就能提前在网上挂号，不用排长队。', exPy: 'Xiànzài yòng shǒujī jiù néng tíqián zài wǎngshang guàhào, búyòng pái chángduì.', exVi: 'Bây giờ dùng điện thoại là đăng ký khám online trước được rồi, không cần xếp hàng dài.', tip: 'Hai thanh 4 rõ ràng: guà + hào' },
          { zh: '发烧', py: 'fāshāo', vi: 'Bị sốt', exZh: '我从昨晚开始一直发烧，浑身没有力气。', exPy: 'Wǒ cóng zuówǎn kāishǐ yìzhí fāshāo, húnshēn méiyǒu lìqi.', exVi: 'Từ tối qua tôi cứ sốt mãi, cả người chẳng còn chút sức lực nào.', tip: 'Hai thanh 1 ngang cao: fā + shāo (sh- cong lưỡi)' },
          { zh: '咳嗽', py: 'késou', vi: 'Ho', exZh: '这两天嗓子很疼，而且晚上咳嗽得睡不着。', exPy: 'Zhè liǎng tiān sǎngzi hěn téng, érqiě wǎnshang késou de shuì bu zháo.', exVi: 'Hai hôm nay cổ họng đau lắm, hơn nữa ban đêm ho đến mức không ngủ được.', tip: 'ké (k- bật hơi, thanh 2) + sou (thanh nhẹ, đọc ngắn khẽ)' },
          { zh: '症状', py: 'zhèngzhuàng', hv: 'triệu chứng', vi: 'Triệu chứng', exZh: '请问您这些症状已经持续几天了？', exPy: 'Qǐngwèn nín zhèxiē zhèngzhuàng yǐjīng chíxù jǐ tiān le?', exVi: 'Xin hỏi những triệu chứng này của bạn đã kéo dài mấy ngày rồi?', tip: 'Hai thanh 4 cong lưỡi: zhèng + zhuàng' },
          { zh: '体温', py: 'tǐwēn', hv: 'thể ôn', vi: 'Thân nhiệt, nhiệt độ cơ thể', exZh: '刚才量了一下体温，三十八度五，确实发烧了。', exPy: 'Gāngcái liángle yíxià tǐwēn, sānshíbā dù wǔ, quèshí fāshāo le.', exVi: 'Lúc nãy đo thân nhiệt được 38 độ 5, đúng là bị sốt thật rồi.', tip: 'tǐ (t- bật hơi, nửa thanh 3) + wēn (thanh 1 ngang cao)' },
          { zh: '处方', py: 'chǔfāng', hv: 'xử phương', vi: 'Đơn thuốc', exZh: '请拿着这张处方去一楼药房拿药。', exPy: 'Qǐng názhe zhè zhāng chǔfāng qù yī lóu yàofáng náyào.', exVi: 'Vui lòng cầm đơn thuốc này xuống nhà thuốc tầng 1 để lấy thuốc.', tip: 'chǔ (ch- cong lưỡi bật hơi, nửa thanh 3) + fāng (thanh 1)' },
          { zh: '副作用', py: 'fùzuòyòng', hv: 'phó tác dụng', vi: 'Tác dụng phụ', exZh: '请问这种感冒药吃了会有犯困的副作用吗？', exPy: 'Qǐngwèn zhè zhǒng gǎnmàoyào chīle huì yǒu fànkùn de fùzuòyòng ma?', exVi: 'Xin hỏi loại thuốc cảm này uống vào có tác dụng phụ gây buồn ngủ không ạ?', tip: 'Ba thanh 4 dứt khoát: fù + zuò + yòng' },
          { zh: '恢复', py: 'huīfù', hv: 'khôi phục', vi: 'Hồi phục, bình phục', exZh: '多喝热水、好好休息，过几天就能恢复健康。', exPy: 'Duō hē rèshuǐ, hǎohǎo xiūxi, guò jǐ tiān jiù néng huīfù jiànkāng.', exVi: 'Uống nhiều nước ấm và nghỉ ngơi đầy đủ, vài hôm nữa là hồi phục sức khỏe thôi.', tip: 'huī (thanh 1 ngang cao) + fù (thanh 4 rơi gọn)' },
          { zh: '锻炼', py: 'duànliàn', hv: 'đoạn luyện', vi: 'Tập thể dục, rèn luyện', exZh: '每周坚持锻炼三次，抵抗力会明显提高。', exPy: 'Měizhōu jiānchí duànliàn sān cì, dǐkànglì huì míngxiǎn tígāo.', exVi: 'Mỗi tuần kiên trì tập thể dục 3 lần, sức đề kháng sẽ tăng lên rõ rệt.', tip: 'Hai thanh 4 rõ ràng: duàn + liàn' },
          { zh: '熬夜', py: 'áoyè', vi: 'Thức khuya', exZh: '经常熬夜对身体非常不好，以后尽量早点儿睡。', exPy: 'Jīngcháng áoyè duì shēntǐ fēicháng bù hǎo, yǐhòu jǐnliàng zǎo diǎnr shuì.', exVi: 'Thường xuyên thức khuya rất có hại cho sức khỏe, sau này cố gắng ngủ sớm nhé.', tip: 'áo (thanh 2 đi lên) + yè (thanh 4 xuống dứt khoát)' }
        ] },
        { id: 'm8l1', zh: '挂号与看病', vi: 'Đăng ký khám bệnh', items: [
          ['现在用手机就能提前在网上挂号，不用排长队。', 'Xiànzài yòng shǒujī jiù néng tíqián zài wǎngshang guàhào, búyòng pái chángduì.', 'Bây giờ dùng điện thoại là đăng ký khám online trước được rồi, không cần xếp hàng dài.', '📱'],
          ['您好，我有点儿感冒，请问应该挂哪个科？', 'Nín hǎo, wǒ yǒudiǎnr gǎnmào, qǐngwèn yīnggāi guà nǎge kē?', 'Xin chào, tôi hơi bị cảm, xin hỏi nên đăng ký khoa nào ạ?', '🏥'],
          ['请问您这些症状已经持续几天了？', 'Qǐngwèn nín zhèxiē zhèngzhuàng yǐjīng chíxù jǐ tiān le?', 'Xin hỏi những triệu chứng này của bạn đã kéo dài mấy ngày rồi?', '🩺'],
          ['医生建议先抽血化验一下，等结果出来再看。', 'Yīshēng jiànyì xiān chōuxuè huàyàn yíxià, děng jiéguǒ chūlái zài kàn.', 'Bác sĩ khuyên nên xét nghiệm máu trước, đợi có kết quả rồi xem tiếp.', '🧪'],
          ['好在检查结果都很正常，只是普通着凉而已。', 'Hǎozài jiǎnchá jiéguǒ dōu hěn zhèngcháng, zhǐshì pǔtōng zháoliáng éryǐ.', 'May mà kết quả kiểm tra đều bình thường, chỉ là cảm lạnh thông thường thôi.', '✅']] },
        { id: 'm8l2', zh: '描述症状', vi: 'Mô tả triệu chứng', items: [
          ['我从昨晚开始一直发烧，浑身没有力气。', 'Wǒ cóng zuówǎn kāishǐ yìzhí fāshāo, húnshēn méiyǒu lìqi.', 'Từ tối qua tôi cứ sốt mãi, cả người chẳng còn chút sức lực nào.', '🤒'],
          ['这两天嗓子很疼，而且晚上咳嗽得睡不着。', 'Zhè liǎng tiān sǎngzi hěn téng, érqiě wǎnshang késou de shuì bu zháo.', 'Hai hôm nay cổ họng đau lắm, hơn nữa ban đêm ho đến mức không ngủ được.', '😷'],
          ['刚才量了一下体温，三十八度五，确实发烧了。', 'Gāngcái liángle yíxià tǐwēn, sānshíbā dù wǔ, quèshí fāshāo le.', 'Lúc nãy đo thân nhiệt được 38 độ 5, đúng là bị sốt thật rồi.', '🌡️'],
          ['我昨晚好像吃坏肚子了，现在胃有点儿不舒服。', 'Wǒ zuówǎn hǎoxiàng chīhuài dùzi le, xiànzài wèi yǒudiǎnr bù shūfu.', 'Tối qua tôi hình như ăn nhầm đồ gì đó, giờ bụng hơi khó chịu.', '🤢'],
          ['换季的时候气温变化太大，特别容易感冒。', 'Huànjì de shíhou qìwēn biànhuà tài dà, tèbié róngyì gǎnmào.', 'Lúc giao mùa nhiệt độ thay đổi quá lớn, rất dễ bị cảm.', '🍂']] },
        { id: 'm8l3', zh: '拿药与嘱咐', vi: 'Lấy thuốc & dặn dò', items: [
          ['请拿着这张处方去一楼药房拿药。', 'Qǐng názhe zhè zhāng chǔfāng qù yī lóu yàofáng náyào.', 'Vui lòng cầm đơn thuốc này xuống nhà thuốc tầng 1 để lấy thuốc.', '📄'],
          ['这种药一天吃三次，每次两粒，饭后用温水送服。', 'Zhè zhǒng yào yì tiān chī sān cì, měi cì liǎng lì, fànhòu yòng wēnshuǐ sòngfú.', 'Thuốc này ngày uống 3 lần, mỗi lần 2 viên, uống với nước ấm sau bữa ăn.', '💊'],
          ['请问这种感冒药吃了会有犯困的副作用吗？', 'Qǐngwèn zhè zhǒng gǎnmàoyào chīle huì yǒu fànkùn de fùzuòyòng ma?', 'Xin hỏi loại thuốc cảm này uống vào có tác dụng phụ gây buồn ngủ không ạ?', '😴'],
          ['吃药期间千万不要喝酒，也尽量少吃辛辣食物。', 'Chīyào qījiān qiānwàn bú yào hējiǔ, yě jǐnliàng shǎo chī xīnlà shíwù.', 'Trong thời gian uống thuốc tuyệt đối không uống rượu và hạn chế đồ cay nóng.', '🚫'],
          ['多喝热水、好好休息，过几天就能恢复健康。', 'Duō hē rèshuǐ, hǎohǎo xiūxi, guò jǐ tiān jiù néng huīfù jiànkāng.', 'Uống nhiều nước ấm và nghỉ ngơi đầy đủ, vài hôm nữa là hồi phục sức khỏe thôi.', '🍵']] },
        { id: 'm8l4', zh: '作息与养生', vi: 'Sinh hoạt & giữ sức khỏe', items: [
          ['每周坚持锻炼三次，抵抗力会明显提高。', 'Měizhōu jiānchí duànliàn sān cì, dǐkànglì huì míngxiǎn tígāo.', 'Mỗi tuần kiên trì tập thể dục 3 lần, sức đề kháng sẽ tăng lên rõ rệt.', '🏃'],
          ['经常熬夜对身体非常不好，以后尽量早点儿睡。', 'Jīngcháng áoyè duì shēntǐ fēicháng bù hǎo, yǐhòu jǐnliàng zǎo diǎnr shuì.', 'Thường xuyên thức khuya rất có hại cho sức khỏe, sau này cố gắng ngủ sớm nhé.', '🌙'],
          ['除了多吃蔬菜水果以外，每天还要补充足够的水分。', 'Chúle duō chī shūcài shuǐguǒ yǐwài, měitiān hái yào bǔchōng zúgòu de shuǐfèn.', 'Ngoài ăn nhiều rau củ quả ra, mỗi ngày còn phải bổ sung đủ nước.', '🥗'],
          ['对着电脑工作久了，记得站起来活动一下肩膀和眼睛。', 'Duìzhe diànnǎo gōngzuò jiǔ le, jìde zhàn qilai huódòng yíxià jiānbǎng hé yǎnjing.', 'Ngồi làm việc trước máy tính lâu rồi nhớ đứng dậy vận động vai và thư giãn mắt.', '👀'],
          ['保持愉快的心情，比吃什么保健品都管用！', 'Bǎochí yúkuài de xīnqíng, bǐ chī shénme bǎojiànpǐn dōu guǎnyòng!', 'Giữ tinh thần vui vẻ còn hiệu quả hơn uống bất kỳ thực phẩm chức năng nào!', '😊']] },
        { id: 'm8l5', zh: '诊所看病对话', vi: 'Đối thoại khám bệnh (BOSS)', type: 'dialogue', npc: { name: '王医生 · Bác sĩ Vương' },
          lines: [
            { npcZh: '你好，请坐。请问哪里不舒服，持续几天了？', npcPy: 'Nǐ hǎo, qǐng zuò. Qǐngwèn nǎlǐ bù shūfu, chíxù jǐ tiān le?', npcVi: 'Chào bạn, mời ngồi. Bạn thấy khó chịu ở đâu và kéo dài mấy ngày rồi?',
              answerZh: '医生您好，我从昨晚开始发烧，而且嗓子疼、一直咳嗽。', answerPy: 'Yīshēng nín hǎo, wǒ cóng zuówǎn kāishǐ fāshāo, érqiě sǎngzi téng, yìzhí késou.', answerVi: 'Chào bác sĩ, từ tối qua tôi bắt đầu sốt, lại còn đau họng và ho liên tục.',
              distractors: ['对着电脑工作久了，记得站起来活动一下肩膀和眼睛。', '除了多吃蔬菜水果以外，每天还要补充足够的水分。', '这种药一天吃三次，每次两粒，饭后用温水送服。'] },
            { npcZh: '我看看嗓子，有点儿发炎。刚才量过体温了吗？', npcPy: 'Wǒ kànkan sǎngzi, yǒudiǎnr fāyán. Gāngcái liángguo tǐwēn le ma?', npcVi: 'Để tôi xem cổ họng nào, hơi bị viêm rồi. Lúc nãy bạn đã đo thân nhiệt chưa?',
              answerZh: '量过了，三十八度五，浑身也没什么力气。', answerPy: 'Liángguo le, sānshíbā dù wǔ, húnshēn yě méi shénme lìqi.', answerVi: 'Đo rồi ạ, 38 độ 5, cả người cũng không còn sức lực gì.',
              distractors: ['保持愉快的心情，比吃什么保健品都管用！', '请问这种感冒药吃了会有犯困的副作用吗？', '您好，我有点儿感冒，请问应该挂哪个科？'] },
            { npcZh: '只是普通的季节性感冒，别担心。我给你开点儿退烧药和止咳药。', npcPy: 'Zhǐshì pǔtōng de jìjiéxìng gǎnmào, bié dānxīn. Wǒ gěi nǐ kāi diǎnr tuìshāoyào hé zhǐkéyào.', npcVi: 'Chỉ là cảm cúm giao mùa thông thường thôi, đừng lo. Tôi kê cho bạn ít thuốc hạ sốt và trị ho.',
              answerZh: '好的，请问这种药怎么吃？会有犯困的副作用吗？', answerPy: 'Hǎo de, qǐngwèn zhè zhǒng yào zěnme chī? Huì yǒu fànkùn de fùzuòyòng ma?', answerVi: 'Vâng ạ, cho hỏi thuốc này uống thế nào và có tác dụng phụ gây buồn ngủ không?',
              distractors: ['对着电脑工作久了，记得站起来活动一下肩膀和眼睛。', '这种药一天吃三次，每次两粒，饭后用温水送服。', '除了多吃蔬菜水果以外，每天还要补充足够的水分。'] },
            { npcZh: '饭后吃，一天三次。吃了可能会有点儿犯困，这两天别熬夜，多喝热水好好休息！', npcPy: 'Fànhòu chī, yì tiān sān cì. Chīle kěnéng huì yǒudiǎnr fànkùn, zhè liǎng tiān bié áoyè, duō hē rèshuǐ hǎohǎo xiūxi!', npcVi: 'Uống sau ăn, ngày 3 lần. Uống xong có thể hơi buồn ngủ, mấy hôm nay đừng thức khuya, uống nhiều nước ấm nghỉ ngơi nhé!',
              answerZh: '明白了，谢谢王医生！我这就去药房拿药。', answerPy: 'Míngbaile, xièxie Wáng yīshēng! Wǒ zhè jiù qù yàofáng náyào.', answerVi: 'Tôi hiểu rồi, cảm ơn bác sĩ Vương! Tôi xuống nhà thuốc lấy thuốc ngay đây.',
              distractors: ['您好，我有点儿感冒，请问应该挂哪个科？', '换季的时候气温变化太大，特别容易感冒。', '我从昨晚开始一直发烧，浑身没有力气。'] }
          ] }
      ]
    },
    {
      id: 'm9', zh: '职场与面试', vi: 'Công sở & Phỏng vấn', theme: 'office', tag: '职场 · Công sở',
      levels: [
        { id: 'm9v', zh: '高频词语跟读', vi: '10 từ & cụm từ cốt lõi', type: 'vocab', words: [
          { zh: '简历', py: 'jiǎnlì', hv: 'giản lịch', vi: 'Sơ yếu lý lịch, CV', exZh: '我已经把最新的中文简历发到贵公司邮箱了。', exPy: 'Wǒ yǐjīng bǎ zuìxīn de Zhōngwén jiǎnlì fādào guì gōngsī yóuxiāng le.', exVi: 'Tôi đã gửi bản CV tiếng Trung mới nhất vào email quý công ty rồi ạ.', tip: 'jiǎn (nửa thanh 3) + lì (thanh 4 rơi gọn)' },
          { zh: '经验', py: 'jīngyàn', hv: 'kinh nghiệm', vi: 'Kinh nghiệm', exZh: '我有三年跨境电商和客户沟通的工作经验。', exPy: 'Wǒ yǒu sān nián kuàjìng diànshāng hé kèhù gōutōng de gōngzuò jīngyàn.', exVi: 'Tôi có 3 năm kinh nghiệm thương mại điện tử xuyên biên giới và giao tiếp khách hàng.', tip: 'jīng (thanh 1 ngang cao) + yàn (thanh 4)' },
          { zh: '优势', py: 'yōushì', hv: 'ưu thế', vi: 'Ưu thế, điểm mạnh', exZh: '双语沟通能力和快速学习是我最大的优势。', exPy: 'Shuāngyǔ gōutōng nénglì hé kuàisù xuéxí shì wǒ zuì dà de yōushì.', exVi: 'Khả năng giao tiếp song ngữ và học hỏi nhanh là điểm mạnh lớn nhất của tôi.', tip: 'yōu (thanh 1) + shì (sh- cong lưỡi, thanh 4)' },
          { zh: '汇报', py: 'huìbào', hv: 'hối báo', vi: 'Báo cáo (công việc)', exZh: '下午两点开会，我需要向经理汇报项目进度。', exPy: 'Xiàwǔ liǎng diǎn kāihuì, wǒ xūyào xiàng jīnglǐ huìbào xiàngmù jìndù.', exVi: '2 giờ chiều họp, tôi cần báo cáo tiến độ dự án với quản lý.', tip: 'Hai thanh 4 rõ ràng: huì + bào' },
          { zh: '合作', py: 'hézuò', hv: 'hợp tác', vi: 'Hợp tác', exZh: '这次活动能顺利完成，离不开各部门的密切合作。', exPy: 'Zhè cì huódòng néng shùnlì wánchéng, lí bu kāi gè bùmén de mìqiè hézuò.', exVi: 'Sự kiện lần này hoàn thành suôn sẻ không thể thiếu sự hợp tác chặt chẽ của các phòng ban.', tip: 'hé (thanh 2 đi lên) + zuò (z- thẳng lưỡi, thanh 4)' },
          { zh: '沟通', py: 'gōutōng', hv: 'câu thông', vi: 'Giao tiếp, trao đổi', exZh: '遇到分歧的时候，及时沟通才能解决问题。', exPy: 'Yùdào fēnqí de shíhou, jíshí gōutōng cái néng jiějué wèntí.', exVi: 'Khi gặp bất đồng, trao đổi kịp thời mới có thể giải quyết vấn đề.', tip: 'Hai thanh 1 ngang cao: gōu + tōng (t- bật hơi)' },
          { zh: '截止', py: 'jiézhǐ', hv: 'tiệt chỉ', vi: 'Hạn chót (deadline)', exZh: '请大家在周五下班截止时间前提交方案。', exPy: 'Qǐng dàjiā zài zhōuwǔ xiàbān jiézhǐ shíjiān qián tíjiāo fāng\'àn.', exVi: 'Mọi người vui lòng nộp phương án trước hạn chót tan làm thứ Sáu nhé.', tip: 'jié (thanh 2) + zhǐ (zh- cong lưỡi, thanh 3)' },
          { zh: '加班', py: 'jiābān', hv: 'gia ban', vi: 'Tăng ca, làm thêm giờ', exZh: '最近项目比较赶，可能这几天得稍微加班。', exPy: 'Zuìjìn xiàngmù bǐjiào gǎn, kěnéng zhè jǐ tiān děi shāowēi jiābān.', exVi: 'Dạo này dự án hơi gấp, chắc mấy hôm nay phải tăng ca một chút.', tip: 'Hai thanh 1 ngang cao: jiā + bān' },
          { zh: '请假', py: 'qǐngjià', hv: 'thỉnh giả', vi: 'Xin nghỉ phép', exZh: '不好意思经理，我明天家里有点儿事，想请一天假。', exPy: 'Bù hǎoyìsi jīnglǐ, wǒ míngtiān jiālǐ yǒudiǎnr shì, xiǎng qǐng yì tiān jià.', hl: '请一天假', exVi: 'Xin lỗi quản lý, mai nhà tôi có chút việc, tôi muốn xin nghỉ một ngày phép.', tip: 'qǐng (q- âm mặt lưỡi bật hơi rõ, nửa thanh 3) + jià (thanh 4). Động từ ly hợp: “请一天假”' },
          { zh: '目标', py: 'mùbiāo', hv: 'mục tiêu', vi: 'Mục tiêu', exZh: '我的短期目标是今年顺利拿下 HSK 四级证书。', exPy: 'Wǒ de duǎnqī mùbiāo shì jīnnián shùnlì náxià HSK sìjí zhèngshū.', exVi: 'Mục tiêu ngắn hạn của tôi là năm nay thi đỗ chứng chỉ HSK 4.', tip: 'mù (thanh 4) + biāo (thanh 1 ngang cao)' }
        ] },
        { id: 'm9l1', zh: '自我介绍与面试', vi: 'Phỏng vấn & giới thiệu', items: [
          ['我已经把最新的中文简历发到贵公司邮箱了。', 'Wǒ yǐjīng bǎ zuìxīn de Zhōngwén jiǎnlì fādào guì gōngsī yóuxiāng le.', 'Tôi đã gửi bản CV tiếng Trung mới nhất vào email quý công ty rồi ạ.', '📧'],
          ['我有三年跨境电商和客户沟通的工作经验。', 'Wǒ yǒu sān nián kuàjìng diànshāng hé kèhù gōutōng de gōngzuò jīngyàn.', 'Tôi có 3 năm kinh nghiệm thương mại điện tử xuyên biên giới và giao tiếp khách hàng.', '💼'],
          ['双语沟通能力和快速学习是我最大的优势。', 'Shuāngyǔ gōutōng nénglì hé kuàisù xuéxí shì wǒ zuì dà de yōushì.', 'Khả năng giao tiếp song ngữ và học hỏi nhanh là điểm mạnh lớn nhất của tôi.', '🌟'],
          ['贵公司的企业文化和行业前景非常吸引我。', 'Guì gōngsī de qǐyè wénhuà hé hángyè qiánjǐng fēicháng xīyǐn wǒ.', 'Văn hóa doanh nghiệp và triển vọng ngành của quý công ty rất thu hút tôi.', '🏢'],
          ['如果能加入团队，我一定会尽快熟悉业务流程。', 'Rúguǒ néng jiārù tuánduì, wǒ yídìng huì jǐnkuài shúxī yèwù liúchéng.', 'Nếu được gia nhập đội ngũ, tôi nhất định sẽ nhanh chóng nắm vững quy trình công việc.', '🚀']] },
        { id: 'm9l2', zh: '开会与汇报', vi: 'Họp nhóm & báo cáo', items: [
          ['下午两点开会，我需要向经理汇报项目进度。', 'Xiàwǔ liǎng diǎn kāihuì, wǒ xūyào xiàng jīnglǐ huìbào xiàngmù jìndù.', '2 giờ chiều họp, tôi cần báo cáo tiến độ dự án với quản lý.', '📊'],
          ['请大家在周五下班截止时间前提交方案。', 'Qǐng dàjiā zài zhōuwǔ xiàbān jiézhǐ shíjiān qián tíjiāo fāng\'àn.', 'Mọi người vui lòng nộp phương án trước hạn chót tan làm thứ Sáu nhé.', '⏰'],
          ['关于这个细节，我有一个补充建议想分享一下。', 'Guānyú zhège xìjié, wǒ yǒu yí ge bǔchōng jiànyì xiǎng fēnxiǎng yíxià.', 'Về chi tiết này, tôi có một đề xuất bổ sung muốn chia sẻ chút.', '💡'],
          ['会议记录我已经整理好，发到工作群里了。', 'Huìyì jìlù wǒ yǐjīng zhěnglǐ hǎo, fādào gōngzuòqún lǐ le.', 'Biên bản cuộc họp tôi đã tổng hợp xong và gửi vào nhóm làm việc rồi.', '📝'],
          ['这个季度的数据比上个季度增长了百分之二十。', 'Zhège jìdù de shùjù bǐ shàng ge jìdù zēngzhǎngle bǎifēnzhī èrshí.', 'Số liệu quý này tăng trưởng 20% so với quý trước.', '📈']] },
        { id: 'm9l3', zh: '团队协作', vi: 'Phối hợp đồng nghiệp', items: [
          ['这次活动能顺利完成，离不开各部门的密切合作。', 'Zhè cì huódòng néng shùnlì wánchéng, lí bu kāi gè bùmén de mìqiè hézuò.', 'Sự kiện lần này hoàn thành suôn sẻ không thể thiếu sự hợp tác chặt chẽ của các phòng ban.', '🤝'],
          ['遇到分歧的时候，及时沟通才能解决问题。', 'Yùdào fēnqí de shíhou, jíshí gōutōng cái néng jiějué wèntí.', 'Khi gặp bất đồng, trao đổi kịp thời mới có thể giải quyết vấn đề.', '💬'],
          ['最近项目比较赶，可能这几天得稍微加班。', 'Zuìjìn xiàngmù bǐjiào gǎn, kěnéng zhè jǐ tiān děi shāowēi jiābān.', 'Dạo này dự án hơi gấp, chắc mấy hôm nay phải tăng ca một chút.', '💻'],
          ['不好意思打扰一下，这份表格能帮我核对一下吗？', 'Bù hǎoyìsi dǎrǎo yíxià, zhè fèn biǎogé néng bāng wǒ héduì yíxià ma?', 'Xin lỗi làm phiền chút, bạn có thể giúp tôi đối chiếu lại bảng này không?', '📋'],
          ['感谢大家这段时间的支持，辛苦了！', 'Gǎnxiè dàjiā zhè duàn shíjiān de zhīchí, xīnkǔ le!', 'Cảm ơn sự hỗ trợ của mọi người suốt thời gian qua, mọi người vất vả rồi!', '👏']] },
        { id: 'm9l4', zh: '请假与规划', vi: 'Xin nghỉ & kế hoạch', items: [
          ['不好意思经理，我明天家里有点儿事，想请一天假。', 'Bù hǎoyìsi jīnglǐ, wǒ míngtiān jiālǐ yǒudiǎnr shì, xiǎng qǐng yì tiān jià.', 'Xin lỗi quản lý, mai nhà tôi có chút việc, tôi muốn xin nghỉ một ngày phép.', '📅'],
          ['手头的工作我已经交接给同事了，不会耽误进度。', 'Shǒutóu de gōngzuò wǒ yǐjīng jiāojiē gěi tóngshì le, bú huì dānwu jìndù.', 'Công việc hiện tại tôi đã bàn giao cho đồng nghiệp rồi, sẽ không làm trễ tiến độ.', '✅'],
          ['我的短期目标是今年顺利拿下 HSK 四级证书。', 'Wǒ de duǎnqī mùbiāo shì jīnnián shùnlì náxià HSK sìjí zhèngshū.', 'Mục tiêu ngắn hạn của tôi là năm nay thi đỗ chứng chỉ HSK 4.', '🎯'],
          ['除了完成日常任务以外，我也在不断提升专业技能。', 'Chúle wánchéng rìcháng rènwu yǐwài, wǒ yě zài búduàn tíshēng zhuānyè jìnéng.', 'Ngoài hoàn thành nhiệm vụ hàng ngày, tôi cũng không ngừng nâng cao kỹ năng chuyên môn.', '📚'],
          ['相信只要踏实努力，未来一定会有更好的发展！', 'Xiāngxìn zhǐyào tāshi nǔlì, wèilái yídìng huì yǒu gèng hǎo de fāzhǎn!', 'Tin rằng chỉ cần nỗ lực chăm chỉ, tương lai nhất định sẽ phát triển tốt hơn nữa!', '🏆']] },
        { id: 'm9l5', zh: '求职面试对话', vi: 'Đối thoại phỏng vấn (BOSS)', type: 'dialogue', npc: { name: '李经理 · Quản lý Lý' },
          lines: [
            { npcZh: '你好，我看过你的简历了。能简单介绍一下你的工作经验吗？', npcPy: 'Nǐ hǎo, wǒ kànguo nǐ de jiǎnlì le. Néng jiǎndān jièshào yíxià nǐ de gōngzuò jīngyàn ma?', npcVi: 'Chào bạn, tôi đã xem CV của bạn rồi. Bạn có thể giới thiệu ngắn gọn kinh nghiệm làm việc không?',
              answerZh: '李经理您好！我有三年跨境电商和客户沟通的工作经验。', answerPy: 'Lǐ jīnglǐ nín hǎo! Wǒ yǒu sān nián kuàjìng diànshāng hé kèhù gōutōng de gōngzuò jīngyàn.', answerVi: 'Chào quản lý Lý! Tôi có 3 năm kinh nghiệm thương mại điện tử xuyên biên giới và chăm sóc khách hàng.',
              distractors: ['除了完成日常任务以外，我也在不断提升专业技能。', '我的短期目标是今年顺利拿下 HSK 四级证书。', '不好意思经理，我明天家里有点儿事，想请一天假。'] },
            { npcZh: '很符合我们的岗位要求！你觉得自己最大的优势是什么？', npcPy: 'Hěn fúhé wǒmen de gǎngwèi yāoqiú! Nǐ juéde zìjǐ zuì dà de yōushì shì shénme?', npcVi: 'Rất phù hợp với yêu cầu vị trí của bên tôi! Bạn thấy điểm mạnh lớn nhất của mình là gì?',
              answerZh: '双语沟通能力和快速学习是我最大的优势，而且很擅长团队合作。', answerPy: 'Shuāngyǔ gōutōng nénglì hé kuàisù xuéxí shì wǒ zuì dà de yōushì, érqiě hěn shàncháng tuánduì hézuò.', answerVi: 'Khả năng giao tiếp song ngữ và học hỏi nhanh là điểm mạnh nhất của tôi, hơn nữa tôi rất giỏi làm việc nhóm.',
              distractors: ['不好意思打扰一下，这份表格能帮我核对一下吗？', '这次活动能顺利完成，离不开各部门的密切合作。', '手头的工作我已经交接给同事了，不会耽误进度。'] },
            { npcZh: '如果项目遇到紧急截止时间需要配合加班，你可以接受吗？', npcPy: 'Rúguǒ xiàngmù yùdào jǐnjí jiézhǐ shíjiān xūyào pèihé jiābān, nǐ kěyǐ jiēshòu ma?', npcVi: 'Nếu dự án gặp hạn chót gấp cần phối hợp tăng ca, bạn có thể chấp nhận không?',
              answerZh: '没问题！平时我会提前规划好时间，有紧急任务也会全力配合。', answerPy: 'Méi wèntí! Píngshí wǒ huì tíqián guīhuà hǎo shíjiān, yǒu jǐnjí rènwu yě huì quánlì pèihé.', answerVi: 'Không vấn đề gì ạ! Bình thường tôi sẽ lên kế hoạch trước, còn khi có việc gấp sẽ hết mình phối hợp.',
              distractors: ['这个季度的数据比上个季度增长了百分之二十。', '如果能加入团队，我一定会尽快熟悉业务流程。', '关于这个细节，我有一个补充建议想分享一下。'] },
            { npcZh: '回答得非常踏实！我们三天之内会通过邮件通知你面试结果。', npcPy: 'Huídá de fēicháng tāshi! Wǒmen sān tiān zhīnèi huì tōngguò yóujiàn tōngzhī nǐ miànshì jiéguǒ.', npcVi: 'Trả lời rất chín chắn! Trong vòng 3 ngày chúng tôi sẽ gửi email thông báo kết quả phỏng vấn.',
              answerZh: '非常感谢您宝贵的时间，期待有机会加入贵公司！', answerPy: 'Fēicháng gǎnxiè nín bǎoguì de shíjiān, qīdài yǒu jīhuì jiārù guì gōngsī!', answerVi: 'Rất cảm ơn thời gian quý báu của anh/chị, mong có cơ hội gia nhập quý công ty!',
              distractors: ['除了完成日常任务以外，我也在不断提升专业技能。', '我的短期目标是今年顺利拿下 HSK 四级证书。', '下午两点开会，我需要向经理汇报项目进度。'] }
          ] }
      ]
    },
    {
      id: 'm10', zh: '租房与居家', vi: 'Thuê nhà & Cuộc sống', theme: 'home', tag: '居家 · Nhà cửa',
      levels: [
        { id: 'm10v', zh: '高频词语跟读', vi: '10 từ & cụm từ cốt lõi', type: 'vocab', words: [
          { zh: '房租', py: 'fángzū', hv: 'phòng tô', vi: 'Tiền thuê nhà', exZh: '这套公寓离地铁很近，房租每个月三千块。', exPy: 'Zhè tào gōngyù lí dìtiě hěn jìn, fángzū měi ge yuè sānqiān kuài.', exVi: 'Căn hộ này rất gần tàu điện, tiền thuê mỗi tháng 3.000 tệ.', tip: 'fáng (thanh 2) + zū (z- thẳng lưỡi, thanh 1 ngang cao)' },
          { zh: '押金', py: 'yājīn', hv: 'áp kim', vi: 'Tiền đặt cọc', exZh: '签合同的时候一般需要交一个月的押金。', exPy: 'Qiān hétong de shíhou yìbān xūyào jiāo yí ge yuè de yājīn.', exVi: 'Khi ký hợp đồng thường cần đóng một tháng tiền đặt cọc.', tip: 'Hai thanh 1 ngang cao: yā + jīn. Lưu ý: ở Trung Quốc thường có quy định “押一付三” (cọc 1 tháng, đóng tiền nhà 3 tháng/lần)' },
          { zh: '合同', py: 'hétong', hv: 'hợp đồng', vi: 'Hợp đồng', exZh: '签租房合同之前，一定要把每一条都看清楚。', exPy: 'Qiān zūfáng hétong zhīqián, yídìng yào bǎ měi yì tiáo dōu kàn qīngchu.', exVi: 'Trước khi ký hợp đồng thuê nhà, nhất định phải đọc thật kỹ từng điều khoản.', tip: 'hé (thanh 2) + tong (thanh nhẹ trong khẩu ngữ, đọc gọn)' },
          { zh: '采光', py: 'cǎiguāng', hv: 'thải quang', vi: 'Ánh sáng tự nhiên', exZh: '这个房间朝南，不仅宽敞而且采光特别好。', exPy: 'Zhège fángjiān cháonán, bùjǐn kuānchang érqiě cǎiguāng tèbié hǎo.', exVi: 'Căn phòng này hướng Nam, không chỉ rộng rãi mà ánh sáng tự nhiên rất tốt.', tip: 'cǎi (c- bật hơi, nửa thanh 3) + guāng (thanh 1)' },
          { zh: '家具', py: 'jiājù', hv: 'gia cụ', vi: 'Đồ nội thất', exZh: '房子里家具和家电都很齐全，可以直接拎包入住。', exPy: 'Fángzi lǐ jiājù hé jiādiàn dōu hěn qíquán, kěyǐ zhíjiē līnbāo rùzhù.', exVi: 'Trong nhà nội thất và đồ điện đều đầy đủ, có thể xách vali vào ở ngay.', tip: 'jiā (thanh 1 ngang cao) + jù (j- âm mặt lưỡi + u đọc như ü tròn môi, thanh 4)' },
          { zh: '物业', py: 'wùyè', hv: 'vật nghiệp', vi: 'Ban quản lý tòa nhà', exZh: '小区环境很安全，物业服务也非常负责。', exPy: 'Xiǎoqū huánjìng hěn ānquán, wùyè fúwù yě fēicháng fùzé.', exVi: 'Khu chung cư rất an ninh, ban quản lý cũng vô cùng có trách nhiệm.', tip: 'Hai thanh 4 dứt khoát: wù + yè' },
          { zh: '维修', py: 'wéixiū', hv: 'duy tu', vi: 'Sửa chữa, bảo trì', exZh: '空调好像不制冷了，麻烦帮我联系师傅来维修。', exPy: 'Kōngtiáo hǎoxiàng bú zhìlěng le, máfan bāng wǒ liánxì shīfu lái wéixiū.', exVi: 'Điều hòa hình như không làm lạnh nữa, làm phiền gọi thợ đến sửa giúp tôi.', tip: 'wéi (thanh 2 đi lên) + xiū (x- âm mặt lưỡi, thanh 1)' },
          { zh: '邻居', py: 'línjū', hv: 'lân cư', vi: 'Hàng xóm', exZh: '搬进来以后发现邻居们都很热心、好相处。', exPy: 'Bān jìnlái yǐhòu fāxiàn línjūmen dōu hěn rèxīn, hǎo xiāngchǔ.', exVi: 'Chuyển vào ở rồi mới thấy hàng xóm ai cũng nhiệt tình, dễ gần.', tip: 'lín (thanh 2 đi lên) + jū (j- âm mặt lưỡi + u đọc như ü tròn môi, thanh 1)' },
          { zh: '安静', py: 'ānjìng', hv: 'an tĩnh', vi: 'Yên tĩnh', exZh: '虽然小区靠近市中心，但是晚上特别安静。', exPy: 'Suīrán xiǎoqū kàojìn shìzhōngxīn, dànshì wǎnshang tèbié ānjìng.', exVi: 'Tuy khu nhà gần trung tâm thành phố nhưng buổi tối vô cùng yên tĩnh.', tip: 'ān (thanh 1 ngang cao) + jìng (thanh 4 rơi gọn)' },
          { zh: '收拾', py: 'shōushi', vi: 'Dọn dẹp, thu xếp', exZh: '每个周末我都会把房间收拾得整整齐齐。', exPy: 'Měi ge zhōumò wǒ dōu huì bǎ fángjiān shōushi de zhěngzhěngqíqí.', exVi: 'Mỗi cuối tuần tôi đều dọn dẹp căn phòng gọn gàng ngăn nắp.', tip: 'shōu (sh- cong lưỡi, thanh 1) + shi (thanh nhẹ, đọc ngắn khẽ)' }
        ] },
        { id: 'm10l1', zh: '看房与条件', vi: 'Xem nhà & tiện nghi', items: [
          ['这个房间朝南，不仅宽敞而且采光特别好。', 'Zhège fángjiān cháonán, bùjǐn kuānchang érqiě cǎiguāng tèbié hǎo.', 'Căn phòng này hướng Nam, không chỉ rộng rãi mà ánh sáng tự nhiên rất tốt.', '☀️'],
          ['房子里家具和家电都很齐全，可以直接拎包入住。', 'Fángzi lǐ jiājù hé jiādiàn dōu hěn qíquán, kěyǐ zhíjiē līnbāo rùzhù.', 'Trong nhà nội thất và đồ điện đều đầy đủ, có thể xách vali vào ở ngay.', '🛋️'],
          ['这套公寓离地铁很近，房租每个月三千块。', 'Zhè tào gōngyù lí dìtiě hěn jìn, fángzū měi ge yuè sānqiān kuài.', 'Căn hộ này rất gần tàu điện, tiền thuê mỗi tháng 3.000 tệ.', '🏢'],
          ['虽然小区靠近市中心，但是晚上特别安静。', 'Suīrán xiǎoqū kàojìn shìzhōngxīn, dànshì wǎnshang tèbié ānjìng.', 'Tuy khu nhà gần trung tâm thành phố nhưng buổi tối vô cùng yên tĩnh.', '🌙'],
          ['请问周边有菜市场和便利店吗？', 'Qǐngwèn zhōubiān yǒu càishìchǎng hé biànlìdiàn ma?', 'Xin hỏi xung quanh có chợ và cửa hàng tiện lợi không ạ?', '🛒']] },
        { id: 'm10l2', zh: '谈价与签约', vi: 'Thương lượng & ký hợp đồng', items: [
          ['签合同的时候一般需要交一个月的押金。', 'Qiān hétong de shíhou yìbān xūyào jiāo yí ge yuè de yājīn.', 'Khi ký hợp đồng thường cần đóng một tháng tiền đặt cọc.', '💵'],
          ['签租房合同之前，一定要把每一条都看清楚。', 'Qiān zūfáng hétong zhīqián, yídìng yào bǎ měi yì tiáo dōu kàn qīngchu.', 'Trước khi ký hợp đồng thuê nhà, nhất định phải đọc thật kỹ từng điều khoản.', '📄'],
          ['请问房租里包含水电费和网费吗？', 'Qǐngwèn fángzū lǐ bāohán shuǐdiànfèi hé wǎngfèi ma?', 'Xin hỏi tiền thuê nhà đã bao gồm tiền điện nước và mạng chưa ạ?', '💡'],
          ['如果一次签一年合同，房租能稍微优惠一点儿吗？', 'Rúguǒ yí cì qiān yì nián hétong, fángzū néng shāowēi yōuhuì yìdiǎnr ma?', 'Nếu ký hợp đồng một năm luôn, tiền thuê có thể giảm chút không ạ?', '✍️'],
          ['退房的时候只要家具完好，押金会全额退还。', 'Tuìfáng de shíhou zhǐyào jiājù wánhǎo, yājīn huì quán\'é tuìhuán.', 'Khi trả nhà chỉ cần nội thất nguyên vẹn, tiền cọc sẽ được hoàn lại đủ.', '🔑']] },
        { id: 'm10l3', zh: '报修与物业', vi: 'Báo sửa chữa & quản lý', items: [
          ['空调好像不制冷了，麻烦帮我联系师傅来维修。', 'Kōngtiáo hǎoxiàng bú zhìlěng le, máfan bāng wǒ liánxì shīfu lái wéixiū.', 'Điều hòa hình như không làm lạnh nữa, làm phiền gọi thợ đến sửa giúp tôi.', '❄️'],
          ['小区环境很安全，物业服务也非常负责。', 'Xiǎoqū huánjìng hěn ānquán, wùyè fúwù yě fēicháng fùzé.', 'Khu chung cư rất an ninh, ban quản lý cũng vô cùng có trách nhiệm.', '🛡️'],
          ['卫生间的水龙头有点儿漏水，请问今天能修好吗？', 'Wèishēngjiān de shuǐlóngtóu yǒudiǎnr lòushuǐ, qǐngwèn jīntiān néng xiūhǎo ma?', 'Vòi nước nhà vệ sinh hơi bị rò rỉ, cho hỏi hôm nay có sửa xong được không?', '🔧'],
          ['出门的时候千万别忘了关煤气和锁好门窗。', 'Chūmén de shíhou qiānwàn bié wàngle guān méiqì hé suǒhǎo ménchuāng.', 'Khi ra khỏi nhà tuyệt đối đừng quên tắt bếp gas và khóa kỹ cửa nẻo.', '🔒'],
          ['快递柜就在小区大门口，下班顺路就能取。', 'Kuàidìguì jiù zài xiǎoqū dàménkǒu, xiàbān shùnlù jiù néng qǔ.', 'Tủ nhận hàng ở ngay cổng khu chung cư, tan làm tiện đường lấy luôn.', '📦']] },
        { id: 'm10l4', zh: '居家与邻里', vi: 'Sắp xếp nhà & hàng xóm', items: [
          ['搬进来以后发现邻居们都很热心、好相处。', 'Bān jìnlái yǐhòu fāxiàn línjūmen dōu hěn rèxīn, hǎo xiāngchǔ.', 'Chuyển vào ở rồi mới thấy hàng xóm ai cũng nhiệt tình, dễ gần.', '👋'],
          ['每个周末我都会把房间收拾得整整齐齐。', 'Měi ge zhōumò wǒ dōu huì bǎ fángjiān shōushi de zhěngzhěngqíqí.', 'Mỗi cuối tuần tôi đều dọn dẹp căn phòng gọn gàng ngăn nắp.', '🧹'],
          ['在阳台上种几盆绿植，整个家显得更有生气。', 'Zài yángtái shang zhòng jǐ pén lǜzhí, zhěnggè jiā xiǎnde gèng yǒu shēngqì.', 'Trồng mấy chậu cây xanh ngoài ban công giúp cả ngôi nhà có sức sống hơn.', '🪴'],
          ['自己在家做饭既健康又省钱，特别有成就感。', 'Zìjǐ zài jiā zuòfàn jì jiànkāng yòu shěngqián, tèbié yǒu chéngjiùgǎn.', 'Tự nấu ăn ở nhà vừa lành mạnh vừa tiết kiệm, rất có cảm giác thành tựu.', '🍳'],
          ['虽然一个人住，但把生活过得舒舒服服最重要！', 'Suīrán yí ge rén zhù, dàn bǎ shēnghuó guò de shūshūfúfú zuì zhòngyào!', 'Tuy ở một mình nhưng sống thật thoải mái, dễ chịu mới là quan trọng nhất!', '🏡']] },
        { id: 'm10l5', zh: '租房签约对话', vi: 'Đối thoại thuê nhà (BOSS)', type: 'dialogue', npc: { name: '房东周姐 · Chị chủ nhà Châu' },
          lines: [
            { npcZh: '你好呀，刚看过这套一室一厅了，觉得怎么样？', npcPy: 'Nǐ hǎo ya, gāng kànguo zhè tào yíshì yìtīng le, juéde zěnmeyàng?', npcVi: 'Chào em, vừa xem xong căn hộ một phòng ngủ một phòng khách này rồi, em thấy thế nào?',
              answerZh: '周姐您好！房子朝南采光很好，家具也很齐全，我很满意。', answerPy: 'Zhōujiě nín hǎo! Fángzi cháonán cǎiguāng hěn hǎo, jiājù yě hěn qíquán, wǒ hěn mǎnyì.', answerVi: 'Chào chị Châu ạ! Nhà hướng Nam rất sáng, nội thất cũng đầy đủ, em rất ưng ý.',
              distractors: ['如果一次签一年合同，房租能稍微优惠一点儿吗？', '房子里家具和家电都很齐全，可以直接拎包入住。', '卫生间的水龙头有点儿漏水，请问今天能修好吗？'] },
            { npcZh: '那就太好了！房租是每个月三千，押一付三，你看可以吗？', npcPy: 'Nà jiù tài hǎole! Fángzū shì měi ge yuè sānqiān, yā yī fù sān, nǐ kàn kěyǐ ma?', npcVi: 'Thế thì tốt quá! Tiền thuê 3.000 tệ mỗi tháng, cọc 1 đóng 3 tháng, em thấy ổn không?',
              answerZh: '请问房租里包含物业费吗？如果签一年能稍微优惠一点儿吗？', answerPy: 'Qǐngwèn fángzū lǐ bāohán wùyèfèi ma? Rúguǒ qiān yì nián néng shāowēi yōuhuì yìdiǎnr ma?', answerVi: 'Cho em hỏi tiền thuê có bao gồm phí quản lý không ạ? Nếu ký một năm có giảm chút được không chị?',
              distractors: ['虽然一个人住，但把生活过得舒舒服服最重要！', '空调好像不制冷了，麻烦帮我联系师傅来维修。', '在阳台上种几盆绿植，整个家显得更有生气。'] },
            { npcZh: '物业费我来交，签一年的话每月给你减一百，两千九怎么样？', npcPy: 'Wùyèfèi wǒ lái jiāo, qiān yì nián dehuà měiyuè gěi nǐ jiǎn yìbǎi, liǎngqiān jiǔ zěnmeyàng?', npcVi: 'Phí quản lý chị chịu, nếu ký 1 năm chị giảm cho 100 tệ mỗi tháng, còn 2.900 nhé?',
              answerZh: '太感谢周姐了！如果以后家电需要维修，我可以联系您吗？', answerPy: 'Tài gǎnxiè Zhōujiě le! Rúguǒ yǐhòu jiādiàn xūyào wéixiū, wǒ kěyǐ liánxì nín ma?', answerVi: 'Em cảm ơn chị Châu nhiều ạ! Sau này nếu đồ điện cần sửa chữa thì em liên hệ chị được không?',
              distractors: ['签租房合同之前，一定要把每一条都看清楚。', '自己在家做饭既健康又省钱，特别有成就感。', '出门的时候千万别忘了关煤气和锁好门窗。'] },
            { npcZh: '当然可以，小问题随时发微信找我。没疑问的话咱们就把合同签了吧！', npcPy: 'Dāngrán kěyǐ, xiǎo wèntí suíshí fā Wēixìn zhǎo wǒ. Méi yíwèn dehuà zánmen jiù bǎ hétong qiānle ba!', npcVi: 'Tất nhiên rồi, có vấn đề gì cứ nhắn WeChat chị nhé. Không còn thắc mắc gì thì chị em mình ký hợp đồng thôi!',
              answerZh: '好的，我仔细看一下条款就签字，合作愉快！', answerPy: 'Hǎo de, wǒ zǐxì kàn yíxià tiáokuǎn jiù qiānzì, hézuò yúkuài!', answerVi: 'Vâng ạ, em xem kỹ điều khoản rồi ký ngay, chúc hai chị em hợp tác vui vẻ!',
              distractors: ['虽然一个人住，但把生活过得舒舒服服最重要！', '空调好像不制冷了，麻烦帮我联系师傅来维修。', '虽然小区靠近市中心，但是晚上特别安静。'] }
          ] }
      ]
    }
  ]
};
