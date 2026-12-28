// Dữ liệu màn chơi HSK 3–4 / HSK 3–4 关卡与情景对话数据（完整标点 + 同场景高区分度 BOSS 干扰项）
window.GAME_DATA = {
  placement: [
    { zh: '虽然这家餐厅有点儿远，但是菜特别好吃。', py: 'Suīrán zhè jiā cāntīng yǒudiǎnr yuǎn, dànshì cài tèbié hǎochī.', vi: 'Tuy nhà hàng này hơi xa nhưng món ăn rất ngon.', opts: ['Tuy nhà hàng này hơi xa nhưng món ăn rất ngon.', 'Nhà hàng này vừa gần vừa rẻ.', 'Tôi không thích ăn ở nhà hàng này.', 'Nhà hàng này đóng cửa rồi.'] },
    { zh: '如果明天不下雨，我们就去爬山吧。', py: 'Rúguǒ míngtiān bú xiàyǔ, wǒmen jiù qù páshān ba.', vi: 'Nếu ngày mai trời không mưa, chúng ta đi leo núi nhé.', opts: ['Nếu ngày mai trời không mưa, chúng ta đi leo núi nhé.', 'Hôm qua trời mưa nên tôi ở nhà.', 'Ngày mai chắc chắn sẽ có bão.', 'Tôi không biết đường lên núi.'] },
    { zh: '除了咖啡以外，我还点了一份甜点。', py: 'Chúle kāfēi yǐwài, wǒ hái diǎnle yí fèn tiándiǎn.', vi: 'Ngoài cà phê ra, tôi còn gọi một phần tráng miệng.', opts: ['Ngoài cà phê ra, tôi còn gọi một phần tráng miệng.', 'Tôi chỉ uống trà, không uống cà phê.', 'Cà phê ở đây quá đắt.', 'Món tráng miệng này quá ngọt.'] },
    { zh: '你坐地铁到人民广场，然后再换乘二号线。', py: 'Nǐ zuò dìtiě dào Rénmín Guǎngchǎng, ránhòu zài huànchéng èr hào xiàn.', vi: 'Bạn đi tàu điện ngầm đến Quảng trường Nhân dân, sau đó đổi sang tuyến số 2.', opts: ['Bạn đi tàu điện ngầm đến Quảng trường Nhân dân, sau đó đổi sang tuyến số 2.', 'Tàu điện ngầm tuyến số 2 hôm nay tạm ngừng.', 'Đi bộ từ đây đến quảng trường mất hai tiếng.', 'Bạn nên bắt taxi cho nhanh.'] },
    { zh: '她不但中文说得流利，而且还会写汉字。', py: 'Tā búdàn Zhōngwén shuō de liúlì, érqiě hái huì xiě Hànzì.', vi: 'Cô ấy không chỉ nói tiếng Trung lưu loát mà còn biết viết chữ Hán.', opts: ['Cô ấy không chỉ nói tiếng Trung lưu loát mà còn biết viết chữ Hán.', 'Cô ấy mới học tiếng Trung được hai ngày.', 'Cô ấy chỉ biết nghe, không biết viết.', 'Tiếng Trung đối với cô ấy rất khó.'] }
  ],
  maps: [
    {
      id: 'm1', zh: '餐厅街', vi: 'Phố nhà hàng', theme: 'noodle', tag: '美食 · Ẩm thực',
      levels: [
        { id: 'm1v', zh: '高频词语跟读', vi: '10 từ & cụm từ cốt lõi', type: 'vocab', words: [
          { zh: '预约', py: 'yùyuē', vi: 'Đặt trước', exZh: '我们提前预约了两位。', exPy: 'Wǒmen tíqián yùyuēle liǎng wèi.', exVi: 'Chúng tôi đã đặt trước bàn hai người.', tip: 'Thanh 4 (yù, tròn môi) + thanh 1 (yuē, ngang cao)' },
          { zh: '靠窗', py: 'kàochuāng', vi: 'Cạnh cửa sổ', exZh: '请问还有靠窗的座位吗？', exPy: 'Qǐngwèn hái yǒu kàochuāng de zuòwèi ma?', exVi: 'Xin hỏi còn chỗ ngồi cạnh cửa sổ không?', tip: 'k- bật hơi (kào thanh 4) + ch- cong lưỡi bật hơi (chuāng thanh 1)' },
          { zh: '招牌菜', py: 'zhāopáicài', vi: 'Món đặc sản của quán', exZh: '请问你们这儿有什么招牌菜？', exPy: 'Qǐngwèn nǐmen zhèr yǒu shénme zhāopáicài?', exVi: 'Xin hỏi quán mình có món đặc sản nào?', tip: 'zh- cong lưỡi (thanh 1) + p- bật hơi (thanh 2) + c- bật hơi (thanh 4)' },
          { zh: '菜单', py: 'càidān', vi: 'Thực đơn', exZh: '稍微等一下，我再看看菜单。', exPy: 'Shāowēi děng yíxià, wǒ zài kànkan càidān.', exVi: 'Đợi một chút, tôi xem thêm thực đơn đã.', tip: 'cài (c- bật hơi, thanh 4 dứt khoát) + dān (thanh 1 ngang cao)' },
          { zh: '过敏', py: 'guòmǐn', vi: 'Dị ứng', exZh: '我对花生过敏，千万别放花生。', exPy: 'Wǒ duì huāshēng guòmǐn, qiānwàn bié fàng huāshēng.', exVi: 'Tôi dị ứng đậu phộng, tuyệt đối đừng cho vào.', tip: 'guò (thanh 4 xuống mạnh) + mǐn (thanh 3 hạ thấp rồi nhích nhẹ)' },
          { zh: '清淡', py: 'qīngdàn', vi: 'Thanh đạm, ít dầu mỡ', exZh: '少放点儿油，清淡一点儿最好。', exPy: 'Shǎo fàng diǎnr yóu, qīngdàn yìdiǎnr zuì hǎo.', exVi: 'Cho ít dầu thôi, thanh đạm một chút là tốt nhất.', tip: 'q- bật hơi nhẹ đầu lưỡi (qīng thanh 1) + dàn (thanh 4)' },
          { zh: '筷子', py: 'kuàizi', vi: 'Đũa', exZh: '能帮我换一双干净的筷子吗？', exPy: 'Néng bāng wǒ huàn yì shuāng gānjìng de kuàizi ma?', exVi: 'Có thể đổi giúp tôi một đôi đũa sạch không?', tip: 'kuài (k- bật hơi, thanh 4) + zi (thanh nhẹ, đọc ngắn và khẽ)' },
          { zh: '结账', py: 'jiézhàng', vi: 'Tính tiền, thanh toán', exZh: '麻烦结一下账，请问可以扫码吗？', exPy: 'Máfan jié yíxià zhàng, qǐngwèn kěyǐ sǎomǎ ma?', exVi: 'Làm phiền tính tiền, có thể quét mã được không?', tip: 'jié (thanh 2 đi lên) + zhàng (zh- cong lưỡi, thanh 4)' },
          { zh: '打包', py: 'dǎbāo', vi: 'Gói mang về', exZh: '吃不完别浪费，帮我打包吧。', exPy: 'Chī bu wán bié làngfèi, bāng wǒ dǎbāo ba.', exVi: 'Ăn không hết đừng lãng phí, gói mang về giúp tôi nhé.', tip: 'dǎ (nửa thanh 3 trầm) + bāo (thanh 1 ngang cao)' },
          { zh: '请客', py: 'qǐngkè', vi: 'Mời khách, bao ăn', exZh: '今天我请客，大家别客气！', exPy: 'Jīntiān wǒ qǐngkè, dàjiā bié kèqi!', exVi: 'Hôm nay tôi mời, mọi người đừng khách sáo!', tip: 'qǐng (q- bật hơi, nửa thanh 3) + kè (k- bật hơi, thanh 4)' }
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
          ['可以帮我开一张发票吗？', 'Kěyǐ bāng wǒ kāi yì zhāng fāpiào ma?', 'Có thể xuất giúp tôi một tờ hóa đơn không?', '🧾'],
          ['今天我请客，大家别客气！', 'Jīntiān wǒ qǐngkè, dàjiā bié kèqi!', 'Hôm nay tôi mời, mọi người đừng khách sáo!', '🎉']] },
        { id: 'm1l5', zh: '点餐情景对话', vi: 'Đối thoại gọi món (BOSS)', type: 'dialogue', npc: { name: '老板 · Ông chủ quán' },
          lines: [
            { npcZh: '欢迎光临！请问几位，提前预约了吗？', npcPy: 'Huānyíng guānglín! Qǐngwèn jǐ wèi, tíqián yùyuēle ma?', npcVi: 'Hoan nghênh quý khách! Xin hỏi đi mấy người, đã đặt trước chưa ạ?',
              answerZh: '我们提前预约了两位，想要靠窗的座位。', answerPy: 'Wǒmen tíqián yùyuēle liǎng wèi, xiǎng yào kàochuāng de zuòwèi.', answerVi: 'Chúng tôi đã đặt trước 2 người, muốn ngồi cạnh cửa sổ.',
              distractors: ['麻烦先帮我们把剩下的菜打包。', '不好意思，这道菜好像上错了。', '请问你们有没有会员优惠？'] },
            { npcZh: '好的，请这边坐。请问你们对口味有什么要求？', npcPy: 'Hǎo de, qǐng zhèbiān zuò. Qǐngwèn nǐmen duì kǒuwèi yǒu shénme yāoqiú?', npcVi: 'Vâng, mời ngồi bên này. Xin hỏi quý khách có yêu cầu gì về khẩu vị không?',
              answerZh: '虽然我喜欢吃辣，但是少放点儿油。', answerPy: 'Suīrán wǒ xǐhuan chī là, dànshì shǎo fàng diǎnr yóu.', answerVi: 'Tuy tôi thích ăn cay nhưng cho ít dầu thôi.',
              distractors: ['麻烦结一下账，可以扫码吗？', '服务态度真热情，下次还来！', '能帮我换一双干净的筷子吗？'] },
            { npcZh: '没问题！另外，我们店的红烧肉是招牌菜，要尝尝吗？', npcPy: 'Méi wèntí! Lìngwài, wǒmen diàn de hóngshāoròu shì zhāopáicài, yào chángchang ma?', npcVi: 'Không vấn đề! Ngoài ra thịt kho tàu là món đặc sản quán tôi, bạn muốn thử không?',
              answerZh: '好啊，除了红烧肉以外，再加一盘饺子。', answerPy: 'Hǎo a, chúle hóngshāoròu yǐwài, zài jiā yì pán jiǎozi.', answerVi: 'Được chứ, ngoài thịt kho tàu ra thì thêm một đĩa sủi cảo nhé.',
              distractors: ['可以帮我开一张发票吗？', '我们点的汤怎么还没上来？', '我们提前预约了靠窗的两位。'] },
            { npcZh: '菜都齐了，请问味道还满意吗？', npcPy: 'Cài dōu qíle, qǐngwèn wèidao hái mǎnyì ma?', npcVi: 'Món đã lên đủ rồi, xin hỏi hương vị có vừa ý không ạ?',
              answerZh: '不但卖相好，而且越吃越有味道！', answerPy: 'Búdàn màixiàng hǎo, érqiě yuè chī yuè yǒu wèidao!', answerVi: 'Không chỉ đẹp mắt mà càng ăn càng đậm đà!',
              distractors: ['稍微等一下，我再看看菜单。', '麻烦先给我们倒两杯热茶。', '请问你们这儿有什么招牌菜？'] },
            { npcZh: '谢谢夸奖！一共一百八十块，请问怎么付款？', npcPy: 'Xièxie kuājiǎng! Yígòng yìbǎi bāshí kuài, qǐngwèn zěnme fùkuǎn?', npcVi: 'Cảm ơn lời khen! Tổng cộng 180 tệ, xin hỏi thanh toán thế nào ạ?',
              answerZh: '可以扫码吗？剩下的菜麻烦帮我打包。', answerPy: 'Kěyǐ sǎomǎ ma? Shèngxià de cài máfan bāng wǒ dǎbāo.', answerVi: 'Có thể quét mã không? Đồ ăn còn thừa làm phiền gói mang về giúp tôi.',
              distractors: ['请问还有靠窗的座位吗？', '我对花生过敏，千万别放花生。', '除了米饭以外再加一盘饺子。'] }
          ] }
      ]
    },
    {
      id: 'm2', zh: '老城区', vi: 'Phố cổ', theme: 'lantern', tag: '出行 · Di chuyển',
      levels: [
        { id: 'm2v', zh: '高频词语跟读', vi: '10 từ & cụm từ cốt lõi', type: 'vocab', words: [
          { zh: '红绿灯', py: 'hónglǜdēng', vi: 'Đèn giao thông', exZh: '沿着这条路一直往前走，到红绿灯左转。', exPy: 'Yánzhe zhè tiáo lù yìzhí wǎng qián zǒu, dào hónglǜdēng zuǒ zhuǎn.', exVi: 'Đi thẳng dọc theo con đường này, đến đèn đỏ rẽ trái.', tip: 'hóng (thanh 2) + lǜ (âm ü tròn môi, thanh 4) + dēng (thanh 1)' },
          { zh: '对面', py: 'duìmiàn', vi: 'Đối diện', exZh: '就在邮局的对面，很容易找到。', exPy: 'Jiù zài yóujú de duìmiàn, hěn róngyì zhǎodào.', exVi: 'Ngay đối diện bưu điện, rất dễ tìm thấy.', tip: 'Hai thanh 4 liên tiếp: duì (xuống dứt khoát) + miàn (xuống mạnh)' },
          { zh: '步行', py: 'bùxíng', vi: 'Đi bộ', exZh: '大概步行十分钟左右就到了。', exPy: 'Dàgài bùxíng shí fēnzhōng zuǒyòu jiù dàole.', exVi: 'Đi bộ khoảng chừng mười phút là tới nơi.', tip: 'bù (thanh 4) + xíng (x- nhẹ đầu lưỡi, thanh 2 đi lên)' },
          { zh: '导航', py: 'dǎoháng', vi: 'Chỉ đường, định vị GPS', exZh: '如果你不确定，可以打开地图导航。', exPy: 'Rúguǒ nǐ bú quèdìng, kěyǐ dǎkāi dìtú dǎoháng.', exVi: 'Nếu bạn không chắc, có thể mở bản đồ chỉ đường.', tip: 'dǎo (nửa thanh 3 trầm) + háng (thanh 2 lên giọng)' },
          { zh: '换乘', py: 'huànchéng', vi: 'Chuyển tuyến (tàu/xe)', exZh: '坐三站以后在中心广场换乘四号线。', exPy: 'Zuò sān zhàn yǐhòu zài Zhōngxīn Guǎngchǎng huànchéng sì hào xiàn.', exVi: 'Đi 3 trạm rồi đổi sang tuyến số 4 ở Quảng trường Trung tâm.', tip: 'huàn (thanh 4) + chéng (ch- cong lưỡi bật hơi, thanh 2)' },
          { zh: '堵车', py: 'dǔchē', vi: 'Tắc đường, kẹt xe', exZh: '前面有点儿堵车，我们绕一下路吧。', exPy: 'Qiánmiàn yǒudiǎnr dǔchē, wǒmen rào yíxià lù ba.', exVi: 'Phía trước hơi tắc đường, chúng ta đi đường vòng chút nhé.', tip: 'dǔ (nửa thanh 3) + chē (ch- cong lưỡi bật hơi, thanh 1)' },
          { zh: '末班车', py: 'mòbānchē', vi: 'Chuyến xe cuối cùng', exZh: '请问去机场的末班车是几点？', exPy: 'Qǐngwèn qù jīchǎng de mòbānchē shì jǐ diǎn?', exVi: 'Xin hỏi chuyến xe cuối cùng đi sân bay là mấy giờ?', tip: 'mò (thanh 4) + bān (thanh 1) + chē (ch- cong lưỡi, thanh 1)' },
          { zh: '靠边', py: 'kàobiān', vi: 'Tấp vào lề, sát bên', exZh: '麻烦在前面那个路口靠边停一下。', exPy: 'Máfan zài qiánmiàn nàge lùkǒu kàobiān tíng yíxià.', exVi: 'Làm phiền tấp vào lề dừng ở ngã rẽ phía trước.', tip: 'kào (k- bật hơi, thanh 4) + biān (thanh 1 ngang cao)' },
          { zh: '充电宝', py: 'chōngdiànbǎo', vi: 'Sạc dự phòng', exZh: '我的手机没电了，能借用一下充电宝吗？', exPy: 'Wǒ de shǒujī méi diàn le, néng jièyòng yíxià chōngdiànbǎo ma?', exVi: 'Điện thoại tôi hết pin, có thể mượn sạc dự phòng chút không?', tip: 'chōng (cong lưỡi, thanh 1) + diàn (thanh 4) + bǎo (thanh 3)' },
          { zh: '迷路', py: 'mílù', vi: 'Lạc đường', exZh: '多亏了你的热心指路，不然我肯定迷路。', exPy: 'Duōkuīle nǐ de rèxīn zhǐlù, bùrán wǒ kěndìng mílù.', exVi: 'May nhờ bạn nhiệt tình chỉ đường, không thì tôi chắc chắn bị lạc.', tip: 'mí (thanh 2 đi lên) + lù (thanh 4 rơi xuống dứt khoát)' }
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
        { id: 'm2l5', zh: '老城问路对话', vi: 'Đối thoại hỏi đường (BOSS)', type: 'dialogue', npc: { name: '热心阿姨 · Cô hàng xóm' },
          lines: [
            { npcZh: '你好呀，看你拿地图看半天了，要去哪儿呀？', npcPy: 'Nǐ hǎo ya, kàn nǐ ná dìtú kàn bàntiān le, yào qù nǎr ya?', npcVi: 'Chào cháu, thấy cháu xem bản đồ mãi, cháu muốn đi đâu thế?',
              answerZh: '阿姨您好，请问去老城区博物馆怎么走方便？', answerPy: 'Āyí nín hǎo, qǐngwèn qù lǎochéngqū bówùguǎn zěnme zǒu fāngbiàn?', answerVi: 'Chào cô ạ, xin hỏi đi bảo tàng phố cổ đường nào tiện nhất?',
              distractors: ['师傅，麻烦在前面路口靠边停一下。', '下车的时候请检查好随身物品。', '早晚高峰期地铁里特别挤。'] },
            { npcZh: '不远！沿着这条路往前走，到红绿灯左转，就在邮局对面。', npcPy: 'Bù yuǎn! Yánzhe zhè tiáo lù wǎng qián zǒu, dào hónglǜdēng zuǒ zhuǎn, jiù zài yóujú duìmiàn.', npcVi: 'Không xa đâu! Cứ đi thẳng đường này, đến đèn đỏ rẽ trái, ngay đối diện bưu điện.',
              answerZh: '太好了，步行大概需要多长时间？', answerPy: 'Tài hǎole, bùxíng dàgài xūyào duō cháng shíjiān?', answerVi: 'Tuyệt quá, đi bộ khoảng mất bao lâu ạ?',
              distractors: ['请问去机场的末班车是几点？', '记得刷卡进站，别坐反方向了。', '前面有点儿堵车，我们绕路吧。'] },
            { npcZh: '走快点儿十分钟左右就到了。你要是赶时间也可以坐地铁。', npcPy: 'Zǒu kuài diǎnr shí fēnzhōng zuǒyòu jiù dàole. Nǐ yàoshi gǎn shíjiān yě kěyǐ zuò dìtiě.', npcVi: 'Đi nhanh khoảng 10 phút là tới. Nếu vội cháu cũng có thể đi tàu điện.',
              answerZh: '多亏了您的热心指路，顺便问一下，离夜市远不远？', answerPy: 'Duōkuīle nín de rèxīn zhǐlù, shùnbiàn wèn yíxià, lí yèshì yuǎn bu yuǎn?', answerVi: 'May nhờ cô nhiệt tình chỉ đường, tiện hỏi chút, cách chợ đêm có xa không ạ?',
              distractors: ['我好像把护照落在酒店房间里了。', '坐三站以后在中心广场换乘四号线。', '师傅，请开到人民路八十八号。'] },
            { npcZh: '夜市就在博物馆后面，晚上特别热闹，记得别错过末班车！', npcPy: 'Yèshì jiù zài bówùguǎn hòumiàn, wǎnshang tèbié rènao, jìde bié cuòguò mòbānchē!', npcVi: 'Chợ đêm ngay sau bảo tàng, buổi tối náo nhiệt lắm, nhớ đừng lỡ chuyến xe cuối nhé!',
              answerZh: '明白了，谢谢阿姨的提醒，我一定会注意时间的！', answerPy: 'Míngbaile, xièxie āyí de tíxǐng, wǒ yídìng huì zhùyì shíjiān de!', answerVi: 'Cháu hiểu rồi, cảm ơn cô nhắc nhở, cháu nhất định sẽ chú ý thời gian!',
              distractors: ['请问附近哪里有二十四小时药店？', '不好意思，我的手机没电了。', '只要半个小时就能赶到火车站。'] }
          ] }
      ]
    },
    {
      id: 'm3', zh: '朋友圈', vi: 'Vòng bạn bè', theme: 'friends', tag: '社交 · Giao tiếp',
      levels: [
        { id: 'm3v', zh: '高频词语跟读', vi: '10 từ & cụm từ cốt lõi', type: 'vocab', words: [
          { zh: '负责', py: 'fùzé', vi: 'Phụ trách, chịu trách nhiệm', exZh: '我在一家外贸公司负责市场推广。', exPy: 'Wǒ zài yì jiā wàimào gōngsī fùzé shìchǎng tuīguǎng.', exVi: 'Tôi phụ trách tiếp thị ở một công ty xuất nhập khẩu.', tip: 'fù (thanh 4) + zé (z- không bật hơi, thanh 2 đi lên)' },
          { zh: '同事', py: 'tóngshì', vi: 'Đồng nghiệp', exZh: '虽然工作挺忙的，但是同事们都很友好。', exPy: 'Suīrán gōngzuò tǐng máng de, dànshì tóngshìmen dōu hěn yǒuhǎo.', exVi: 'Tuy công việc khá bận nhưng đồng nghiệp đều rất thân thiện.', tip: 'tóng (t- bật hơi, thanh 2) + shì (sh- cong lưỡi, thanh 4)' },
          { zh: '习惯', py: 'xíguàn', vi: 'Quen, thói quen', exZh: '我来中国已经快两年了，越来越习惯这里的生活。', exPy: 'Wǒ lái Zhōngguó yǐjīng kuài liǎng nián le, yuèláiyuè xíguàn zhèlǐ de shēnghuó.', exVi: 'Tôi đến Trung Quốc gần hai năm rồi, càng ngày càng quen cuộc sống ở đây.', tip: 'xí (thanh 2 lên giọng) + guàn (thanh 4 rơi mạnh)' },
          { zh: '缘分', py: 'yuánfèn', vi: 'Duyên phận', exZh: '认识你真是太有缘分了！', exPy: 'Rènshi nǐ zhēn shì tài yǒu yuánfèn le!', exVi: 'Quen được bạn thật sự là rất có duyên!', tip: 'yuán (tròn môi, thanh 2) + fèn (thanh 4, trong khẩu ngữ đọc hơi nhẹ)' },
          { zh: '感兴趣', py: 'gǎn xìngqù', vi: 'Có hứng thú, quan tâm', exZh: '我对摄影很感兴趣，经常周末去拍风景。', exPy: 'Wǒ duì shèyǐng hěn gǎn xìngqù, jīngcháng zhōumò qù pāi fēngjǐng.', exVi: 'Tôi rất hứng thú với nhiếp ảnh, cuối tuần hay đi chụp phong cảnh.', tip: 'gǎn (nửa thanh 3) + xìng (thanh 4) + qù (q- tròn môi, thanh 4)' },
          { zh: '口碑', py: 'kǒubēi', vi: 'Đánh giá tốt, tiếng vang', exZh: '最近有一部新电影口碑特别好。', exPy: 'Zuìjìn yǒu yí bù xīn diànyǐng kǒubēi tèbié hǎo.', exVi: 'Gần đây có một bộ phim mới được đánh giá rất tốt.', tip: 'kǒu (k- bật hơi, nửa thanh 3) + bēi (thanh 1 ngang cao)' },
          { zh: '临时', py: 'línshí', vi: 'Đột xuất, tạm thời', exZh: '真不好意思，临时有点儿急事，可能要晚到一刻钟。', exPy: 'Zhēn bù hǎoyìsi, línshí yǒudiǎnr jíshì, kěnéng yào wǎn dào yíkèzhōng.', exVi: 'Thật ngại quá, đột xuất có việc gấp, chắc sẽ đến muộn 15 phút.', tip: 'Hai thanh 2 đi lên: lín + shí (sh- cong lưỡi)' },
          { zh: '联系', py: 'liánxì', vi: 'Liên hệ, liên lạc', exZh: '咱们加个微信吧，有空随时联系。', exPy: 'Zánmen jiā ge Wēixìn ba, yǒu kòng suíshí liánxì.', exVi: 'Chúng mình kết bạn WeChat nhé, rảnh lúc nào liên hệ lúc đó.', tip: 'lián (thanh 2 đi lên) + xì (thanh 4 dứt khoát)' },
          { zh: '开玩笑', py: 'kāi wánxiào', vi: 'Nói đùa, trêu đùa', exZh: '别往心里去，他只是跟你开个玩笑。', exPy: 'Bié wǎng xīnli qù, tā zhǐshì gēn nǐ kāi ge wánxiào.', exVi: 'Đừng để bụng nhé, anh ấy chỉ đùa bạn chút thôi.', tip: 'kāi (k- bật hơi, thanh 1) + wán (thanh 2) + xiào (thanh 4)' },
          { zh: '坚持', py: 'jiānchí', vi: 'Kiên trì', exZh: '万事开头难，坚持下去一定能成功。', exPy: 'Wànshì kāitóu nán, jiānchí xiàqù yídìng néng chénggōng.', exVi: 'Vạn sự khởi đầu nan, kiên trì chắc chắn sẽ thành công.', tip: 'jiān (thanh 1 ngang cao) + chí (ch- cong lưỡi bật hơi, thanh 2)' }
        ] },
        { id: 'm3l1', zh: '自我介绍与工作', vi: 'Giới thiệu & công việc', items: [
          ['我在一家外贸公司负责市场推广。', 'Wǒ zài yì jiā wàimào gōngsī fùzé shìchǎng tuīguǎng.', 'Tôi phụ trách tiếp thị ở một công ty xuất nhập khẩu.', '💼'],
          ['虽然工作挺忙的，但是同事们都很友好。', 'Suīrán gōngzuò tǐng máng de, dànshì tóngshìmen dōu hěn yǒuhǎo.', 'Tuy công việc khá bận nhưng đồng nghiệp đều rất thân thiện.', '🤝'],
          ['我来中国已经快两年了，越来越习惯这里的生活。', 'Wǒ lái Zhōngguó yǐjīng kuài liǎng nián le, yuèláiyuè xíguàn zhèlǐ de shēnghuó.', 'Tôi đến Trung Quốc gần hai năm rồi, càng ngày càng quen cuộc sống ở đây.', '🏙️'],
          ['平时一有空，我就练习中文听力和口语。', 'Píngshí yì yǒu kòng, wǒ jiù liànxí Zhōngwén tīnglì hé kǒuyǔ.', 'Bình thường cứ rảnh là tôi luyện nghe và nói tiếng Trung.', '🎧'],
          ['认识你真是太有缘分了！', 'Rènshi nǐ zhēn shì tài yǒu yuánfèn le!', 'Quen được bạn thật sự là rất có duyên!', '✨']] },
        { id: 'm3l2', zh: '兴趣与周末', vi: 'Sở thích & cuối tuần', items: [
          ['我喜欢一边听播客，一边在公园里跑步。', 'Wǒ xǐhuan yìbiān tīng bōkè, yìbiān zài gōngyuán lǐ pǎobù.', 'Tôi thích vừa nghe podcast vừa chạy bộ trong công viên.', '🏃'],
          ['比起在家看电视，我更愿意约朋友去爬山。', 'Bǐqǐ zài jiā kàn diànshì, wǒ gèng yuànyì yuē péngyou qù páshān.', 'So với ở nhà xem TV, tôi muốn hẹn bạn đi leo núi hơn.', '⛰️'],
          ['最近有一部新电影口碑特别好。', 'Zuìjìn yǒu yí bù xīn diànyǐng kǒubēi tèbié hǎo.', 'Gần đây có một bộ phim mới được đánh giá rất tốt.', '🎬'],
          ['我对摄影很感兴趣，经常周末去拍风景。', 'Wǒ duì shèyǐng hěn gǎn xìngqù, jīngcháng zhōumò qù pāi fēngjǐng.', 'Tôi rất hứng thú với nhiếp ảnh, cuối tuần hay đi chụp phong cảnh.', '📷'],
          ['只要天气好，我们就去河边露营吧。', 'Zhǐyào tiānqì hǎo, wǒmen jiù qù hébiān lùyíng ba.', 'Chỉ cần thời tiết đẹp, chúng ta đi cắm trại bên sông nhé.', '⛺']] },
        { id: 'm3l3', zh: '约时间与沟通', vi: 'Hẹn lịch & giao tiếp', items: [
          ['这周六下午你方便吗？我们好久没聚了。', 'Zhè zhōuliù xiàwǔ nǐ fāngbiàn ma? Wǒmen hǎojiǔ méi jù le.', 'Chiều thứ bảy này bạn tiện không? Lâu rồi chúng ta chưa tụ tập.', '📅'],
          ['真不好意思，临时有点儿急事，可能要晚到一刻钟。', 'Zhēn bù hǎoyìsi, línshí yǒudiǎnr jíshì, kěnéng yào wǎn dào yíkèzhōng.', 'Thật ngại quá, đột xuất có việc gấp, chắc sẽ đến muộn 15 phút.', '⏰'],
          ['没关系，你路上注意安全，我先点好饮料等你。', 'Méi guānxi, nǐ lùshang zhùyì ānquán, wǒ xiān diǎnhǎo yǐnliào děng nǐ.', 'Không sao đâu, đi đường cẩn thận, tôi gọi sẵn đồ uống đợi bạn.', '🥤'],
          ['咱们加个微信吧，有空随时联系。', 'Zánmen jiā ge Wēixìn ba, yǒu kòng suíshí liánxì.', 'Chúng mình kết bạn WeChat nhé, rảnh lúc nào liên hệ lúc đó.', '💬'],
          ['要不然我们改到下周日怎么样？', 'Yàoburán wǒmen gǎidào xià zhōurì zěnmeyàng?', 'Hay là chúng ta đổi sang chủ nhật tuần sau thì sao?', '🔄']] },
        { id: 'm3l4', zh: '地道表达与俗语', vi: 'Thành ngữ & cách nói tự nhiên', items: [
          ['这件事说起来容易，做起来可不简单。', 'Zhè jiàn shì shuō qilai róngyì, zuò qilai kě bù jiǎndān.', 'Việc này nói thì dễ, làm mới không hề đơn giản.', '🧠'],
          ['别往心里去，他只是跟你开个玩笑。', 'Bié wǎng xīnli qù, tā zhǐshì gēn nǐ kāi ge wánxiào.', 'Đừng để bụng nhé, anh ấy chỉ đùa bạn chút thôi.', '😜'],
          ['既然已经决定了，就别后悔，加油干吧！', 'Jìrán yǐjīng juédìngle, jiù bié hòuhuǐ, jiāyóu gàn ba!', 'Đã quyết định rồi thì đừng hối hận, cố lên làm thôi!', '💪'],
          ['你的中文进步得真快，简直跟本地人一样！', 'Nǐ de Zhōngwén jìnbù de zhēn kuài, jiǎnzhí gēn běndìrén yíyàng!', 'Tiếng Trung của bạn tiến bộ nhanh thật, cứ như người bản xứ vậy!', '🌟'],
          ['万事开头难，坚持下去一定能成功。', 'Wànshì kāitóu nán, jiānchí xiàqù yídìng néng chénggōng.', 'Vạn sự khởi đầu nan, kiên trì chắc chắn sẽ thành công.', '🏆']] },
        { id: 'm3l5', zh: '朋友聚会对话', vi: 'Đối thoại hẹn bạn (BOSS)', type: 'dialogue', npc: { name: '小美 · Bạn mới Tiểu Mỹ' },
          lines: [
            { npcZh: '嗨！好久不见，你最近工作怎么样，忙不忙？', npcPy: 'Hāi! Hǎojiǔ bú jiàn, nǐ zuìjìn gōngzuò zěnmeyàng, máng bu máng?', npcVi: 'Chào! Lâu rồi không gặp, dạo này công việc bạn thế nào, có bận không?',
              answerZh: '虽然工作挺忙的，但是同事们都很友好。', answerPy: 'Suīrán gōngzuò tǐng máng de, dànshì tóngshìmen dōu hěn yǒuhǎo.', answerVi: 'Tuy công việc khá bận nhưng đồng nghiệp đều rất thân thiện.',
              distractors: ['要不然我们改到下周日怎么样？', '别往心里去，他只是跟你开玩笑。', '真不好意思，我可能晚到一刻钟。'] },
            { npcZh: '听起来不错！你这周六下午有空吗？听说有部新电影口碑很好。', npcPy: 'Tīng qilai búcuò! Nǐ zhè zhōuliù xiàwǔ yǒu kòng ma? Tīngshuō yǒu bù xīn diànyǐng kǒubēi hěn hǎo.', npcVi: 'Nghe hay đấy! Chiều thứ bảy bạn rảnh không? Nghe nói có phim mới được khen lắm.',
              answerZh: '太好了！除了看电影以外，我们还可以一起吃晚饭。', answerPy: 'Tài hǎole! Chúle kàn diànyǐng yǐwài, wǒmen hái kěyǐ yìqǐ chī wǎnfàn.', answerVi: 'Tuyệt quá! Ngoài xem phim ra chúng ta còn có thể ăn tối cùng nhau.',
              distractors: ['我在一家外贸公司负责市场推广。', '这件事说起来容易，做起来不简单。', '我来中国已经快两年了。'] },
            { npcZh: '一言为定！对了，你中文进步得真快，平时怎么练习的？', npcPy: 'Yìyán wéidìng! Duìle, nǐ Zhōngwén jìnbù de zhēn kuài, píngshí zěnme liànxí de?', npcVi: 'Quyết định vậy nhé! À, tiếng Trung bạn tiến bộ nhanh thật, bình thường luyện thế nào thế?',
              answerZh: '我平时一有空，就一边听播客一边练口语。', answerPy: 'Wǒ píngshí yì yǒu kòng, jiù yìbiān tīng bōkè yìbiān liàn kǒuyǔ.', answerVi: 'Bình thường cứ rảnh là tôi vừa nghe podcast vừa luyện nói.',
              distractors: ['我对摄影很感兴趣，周末常拍风景。', '只要天气好，我们就去河边露营吧。', '没关系，我先点好饮料等你。'] },
            { npcZh: '真佩服你的毅力！咱们加个微信，周六不见不散！', npcPy: 'Zhēn pèifú nǐ de yìlì! Zánmen jiā ge Wēixìn, zhōuliù bújiàn búsàn!', npcVi: 'Thật khâm phục sự kiên trì của bạn! Kết bạn WeChat nhé, thứ bảy không gặp không về!',
              answerZh: '没问题，认识你真是太有缘分了！', answerPy: 'Méi wèntí, rènshi nǐ zhēn shì tài yǒu yuánfèn le!', answerVi: 'Không vấn đề gì, quen được bạn thật sự rất có duyên!',
              distractors: ['比起看电视，我更愿意去爬山。', '既然决定了就别后悔，加油干吧！', '这周六下午你方便吗？'] }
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
          { zh: '加热', py: 'jiārè', vi: 'Hâm nóng, làm nóng', exZh: '麻烦帮我把面包稍微加热一下。', exPy: 'Máfan bāng wǒ bǎ miànbāo shāowēi jiārè yíxià.', exVi: 'Làm phiền hâm nóng bánh mì giúp tôi một chút.', tip: 'jiā (thanh 1) + rè (r- cong lưỡi rung nhẹ, thanh 4)' },
          { zh: '插座', py: 'chāzuò', vi: 'Ổ cắm điện', exZh: '请问这附近有带电源插座的座位吗？', exPy: 'Qǐngwèn zhè fùjìn yǒu dài diànyuán chāzuò de zuòwèi ma?', exVi: 'Xin hỏi gần đây có chỗ ngồi kèm ổ cắm điện không?', tip: 'chā (ch- cong lưỡi bật hơi, thanh 1) + zuò (z- thẳng lưỡi, thanh 4)' },
          { zh: '密码', py: 'mìmǎ', vi: 'Mật khẩu', exZh: '不好意思，请问店里的无线网密码是多少？', exPy: 'Bù hǎoyìsi, qǐngwèn diàn lǐ de wúxiànwǎng mìmǎ shì duōshao?', exVi: 'Xin lỗi, cho hỏi mật khẩu Wi-Fi của quán là gì ạ?', tip: 'mì (thanh 4 xuống dứt khoát) + mǎ (thanh 3 trầm)' },
          { zh: '注意力', py: 'zhùyìlì', vi: 'Sự tập trung, chú ý', exZh: '这里环境既安静又舒适，非常适合集中注意力。', exPy: 'Zhèlǐ huánjìng jì ānjìng yòu shūshì, fēicháng shìhé jízhōng zhùyìlì.', exVi: 'Không gian ở đây vừa yên tĩnh vừa thoải mái, rất thích hợp tập trung.', tip: 'Ba thanh 4 rõ ràng: zhù (cong lưỡi) + yì + lì' },
          { zh: '效率', py: 'xiàolǜ', vi: 'Hiệu suất, hiệu quả', exZh: '一到下午我就容易犯困，喝杯美式能提高效率。', exPy: 'Yí dào xiàwǔ wǒ jiù róngyì fànkùn, hē bēi měishì néng tígāo xiàolǜ.', exVi: 'Cứ đến chiều là tôi dễ buồn ngủ, uống ly Americano giúp tăng hiệu suất.', tip: 'xiào (thanh 4) + lǜ (ü tròn môi, thanh 4)' },
          { zh: '浓郁', py: 'nóngyù', vi: 'Đậm đà, thơm nồng', exZh: '这杯咖啡的香味特别浓郁，喝起来苦中带甜。', exPy: 'Zhè bēi kāfēi de xiāngwèi tèbié nóngyù, hē qilai kǔ zhōng dài tián.', exVi: 'Ly cà phê này hương thơm rất đậm, uống vào đắng dịu hậu ngọt.', tip: 'nóng (thanh 2 đi lên) + yù (tròn môi, thanh 4)' },
          { zh: '放松', py: 'fàngsōng', vi: 'Thư giãn, thả lỏng', exZh: '店里放的轻音乐让人觉得特别放松。', exPy: 'Diàn lǐ fàng de qīngyīnyuè ràng rén juéde tèbié fàngsōng.', exVi: 'Nhạc nhẹ phát trong quán khiến người ta cảm thấy vô cùng thư giãn.', tip: 'fàng (thanh 4) + sōng (s- thẳng lưỡi, thanh 1 ngang cao)' }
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
          ['甜点做得一点儿也不腻，口感非常细腻。', 'Tiándiǎn zuò de yìdiǎnr yě bú nì, kǒugǎn fēicháng xìnì.', 'Món tráng miệng làm không hề ngấy chút nào, kết cấu vô cùng mịn màng.', '🍮'],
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
            { npcZh: '下午好！欢迎光临，今天想喝点儿什么？', npcPy: 'Xiàwǔ hǎo! Huānyíng guānglín, jīntiān xiǎng hē diǎnr shénme?', npcVi: 'Chào buổi chiều! Hoan nghênh quý khách, hôm nay bạn muốn uống gì ạ?',
              answerZh: '请给我一杯冰拿铁，少冰而且换成燕麦奶。', answerPy: 'Qǐng gěi wǒ yì bēi bīng nátiě, shǎo bīng érqiě huànchéng yànmàinǎi.', answerVi: 'Cho tôi một ly latte đá, ít đá và đổi sang sữa yến mạch nhé.',
              distractors: ['不好意思，请问店里的无线网密码是多少？', '时间过得真快，不知不觉就傍晚了。', '这家店的装修风格特别适合拍照。'] },
            { npcZh: '好的！我们今天刚烤好了芝士蛋糕，要配一块吗？', npcPy: 'Hǎo de! Wǒmen jīntiān gāng kǎohǎole zhīshì dàngāo, yào pèi yí kuài ma?', npcVi: 'Vâng ạ! Hôm nay quán vừa nướng xong bánh phô mai, bạn có muốn gọi kèm một miếng không?',
              answerZh: '好啊，再加一块蛋糕，另外请问有带插座的座位吗？', answerPy: 'Hǎo a, zài jiā yí kuài dàngāo, lìngwài qǐngwèn yǒu dài chāzuò de zuòwèi ma?', answerVi: 'Được chứ, thêm một miếng bánh, tiện hỏi quán có chỗ ngồi có ổ cắm điện không?',
              distractors: ['我打算在这里复习两个小时资料。', '如果你晚上怕睡不着，最好别喝太多。', '店里放的轻音乐让人特别放松。'] },
            { npcZh: '靠窗那一排都有插座。这是无线网密码，您慢用！', npcPy: 'Kàochuāng nà yì pái dōu yǒu chāzuò. Zhè shì wúxiànwǎng mìmǎ, nín mànyòng!', npcVi: 'Dãy cạnh cửa sổ đều có ổ cắm ạ. Đây là mật khẩu Wi-Fi, chúc bạn dùng ngon miệng!',
              answerZh: '谢谢！这里既安静又舒适，特别适合集中注意力。', answerPy: 'Xièxie! Zhèlǐ jì ānjìng yòu shūshì, tèbié shìhé jízhōng zhùyìlì.', answerVi: 'Cảm ơn! Ở đây vừa yên tĩnh vừa thoải mái, rất hợp để tập trung.',
              distractors: ['麻烦帮我把面包稍微加热一下。', '请问可以把牛奶换成燕麦奶吗？', '这款豆子味道比较酸。'] },
            { npcZh: '请问今天的拿铁和蛋糕，口味还合您的心意吗？', npcPy: 'Qǐngwèn jīntiān de nátiě hé dàngāo, kǒuwèi hái hé nín de xīnyì ma?', npcVi: 'Xin hỏi latte và bánh hôm nay có hợp khẩu vị của bạn không ạ?',
              answerZh: '咖啡苦中带甜，蛋糕也一点儿不腻，难怪朋友极力推荐！', answerPy: 'Kāfēi kǔ zhōng dài tián, dàngāo yě yìdiǎnr bú nì, nánguài péngyou jílì tuījiàn!', answerVi: 'Cà phê đắng dịu hậu ngọt, bánh cũng không hề ngấy, thảo nào bạn tôi khen hết lời!',
              distractors: ['一到下午我就容易犯困，喝美式能提神。', '最近工作压力太大了，偶尔出来坐坐。', '除了手冲咖啡，我还想点一块蛋糕。'] }
          ] }
      ]
    },
    {
      id: 'm5', zh: '谈恋爱', vi: 'Chuyện tình yêu', theme: 'love', tag: '浪漫 · Lãng mạn',
      levels: [
        { id: 'm5v', zh: '高频词语跟读', vi: '10 từ & cụm từ cốt lõi', type: 'vocab', words: [
          { zh: '印象', py: 'yìnxiàng', vi: 'Ấn tượng', exZh: '第一次见面的时候，你就给我留下了深刻的印象。', exPy: 'Dì yī cì jiànmiàn de shíhou, nǐ jiù gěi wǒ liúxiàle shēnkè de yìnxiàng.', exVi: 'Ngay lần đầu gặp mặt, cậu đã để lại cho mình ấn tượng sâu sắc.', tip: 'Hai thanh 4: yìn (xuống gọn) + xiàng (thanh 4 rõ)' },
          { zh: '期待', py: 'qīdài', vi: 'Mong chờ, kỳ vọng', exZh: '一想到马上要见你，我心里既期待又有点儿紧张。', exPy: 'Yì xiǎngdào mǎshàng yào jiàn nǐ, wǒ xīnli jì qīdài yòu yǒudiǎnr jǐnzhāng.', exVi: 'Cứ nghĩ sắp được gặp cậu là lòng mình vừa mong chờ vừa hơi hồi hộp.', tip: 'qī (q- bật hơi nhẹ, thanh 1) + dài (thanh 4)' },
          { zh: '浪漫', py: 'làngmàn', vi: 'Lãng mạn', exZh: '为了今天的约会，我提前选了一家很浪漫的餐厅。', exPy: 'Wèile jīntiān de yuēhuì, wǒ tíqián xuǎnle yì jiā hěn làngmàn de cāntīng.', exVi: 'Vì buổi hẹn hôm nay, mình đã chọn trước một nhà hàng rất lãng mạn.', tip: 'Hai thanh 4 rõ ràng: làng + màn' },
          { zh: '打扮', py: 'dǎban', vi: 'Trang điểm, ăn diện', exZh: '你今天特意打扮了一下，看起来特别迷人！', exPy: 'Nǐ jīntiān tèyì dǎbanle yíxià, kàn qilai tèbié mírén!', exVi: 'Hôm nay cậu đặc biệt chăm chút bản thân, trông thật sự rất cuốn hút!', tip: 'dǎ (thanh 3 trầm) + ban (thanh nhẹ, đọc ngắn nhẹ)' },
          { zh: '着凉', py: 'zháoliáng', vi: 'Bị cảm lạnh', exZh: '天气降温了，出门记得多穿一件外套，别着凉。', exPy: 'Tiānqì jiàngwēn le, chūmén jìde duō chuān yí jiàn wàitào, bié zháoliáng.', exVi: 'Trời trở lạnh rồi, ra ngoài cậu nhớ mặc thêm áo khoác, đừng để bị cảm nhé.', tip: 'Chú ý đa âm: 着 đọc zháo (thanh 2, không đọc zhe) + liáng (thanh 2)' },
          { zh: '担心', py: 'dānxīn', vi: 'Lo lắng', exZh: '到家以后一定要告诉我一声，免得我一直担心。', exPy: 'Dào jiā yǐhòu yídìng yào gàosu wǒ yì shēng, miǎnde wǒ yìzhí dānxīn.', exVi: 'Về đến nhà nhất định phải báo mình một tiếng, kẻo mình cứ lo lắng mãi.', tip: 'Hai thanh 1 ngang cao đều nhau: dān + xīn' },
          { zh: '道歉', py: 'dàoqiàn', vi: 'Xin lỗi', exZh: '刚才是我太冲动了，真心向你道歉，别生气了好吗？', exPy: 'Gāngcái shì wǒ tài chōngdòng le, zhēnxīn xiàng nǐ dàoqiàn, bié shēngqì le hǎo ma?', exVi: 'Lúc nãy là mình quá nóng nảy, thật lòng xin lỗi cậu, đừng giận nữa nhé?', tip: 'dào (thanh 4) + qiàn (q- bật hơi, thanh 4)' },
          { zh: '包容', py: 'bāoróng', vi: 'Bao dung, vị tha', exZh: '两个人在一起，最重要的是互相理解和包容。', exPy: 'Liǎng ge rén zài yìqǐ, zuì zhòngyào de shì hùxiāng lǐjiě hé bāoróng.', exVi: 'Hai người ở bên nhau, điều quan trọng nhất là thấu hiểu và bao dung lẫn nhau.', tip: 'bāo (thanh 1) + róng (r- cong lưỡi nhẹ, thanh 2 đi lên)' },
          { zh: '安全感', py: 'ānquángǎn', vi: 'Cảm giác an toàn', exZh: '只要能和你一起面对困难，我就觉得很有安全感。', exPy: 'Zhǐyào néng hé nǐ yìqǐ miànduì kùnnan, wǒ jiù juéde hěn yǒu ānquángǎn.', exVi: 'Chỉ cần có thể cùng cậu đối mặt khó khăn, mình liền thấy rất có cảm giác an toàn.', tip: 'ān (thanh 1) + quán (q- tròn môi, thanh 2) + gǎn (thanh 3)' },
          { zh: '珍惜', py: 'zhēnxī', vi: 'Trân trọng, quý trọng', exZh: '我会好好珍惜这段感情，不会让你受委屈的。', exPy: 'Wǒ huì hǎohǎo zhēnxī zhè duàn gǎnqíng, bú huì ràng nǐ shòu wěiqu de.', exVi: 'Mình sẽ thật trân trọng tình cảm này, không để cậu phải chịu ấm ức đâu.', tip: 'Hai thanh 1 ngang cao: zhēn (cong lưỡi) + xī' }
        ] },
        { id: 'm5l1', zh: '心动与约会', vi: 'Rung động & hẹn hò', items: [
          ['第一次见面的时候，你就给我留下了深刻的印象。', 'Dì yī cì jiànmiàn de shíhou, nǐ jiù gěi wǒ liúxiàle shēnkè de yìnxiàng.', 'Ngay lần đầu gặp mặt, cậu đã để lại cho mình ấn tượng sâu sắc.', '💓'],
          ['一想到马上要见你，我心里既期待又有点儿紧张。', 'Yì xiǎngdào mǎshàng yào jiàn nǐ, wǒ xīnli jì qīdài yòu yǒudiǎnr jǐnzhāng.', 'Cứ nghĩ sắp được gặp cậu là lòng mình vừa mong chờ vừa hơi hồi hộp.', '😳'],
          ['为了今天的约会，我提前选了一家很浪漫的餐厅。', 'Wèile jīntiān de yuēhuì, wǒ tíqián xuǎnle yì jiā hěn làngmàn de cāntīng.', 'Vì buổi hẹn hôm nay, mình đã chọn trước một nhà hàng rất lãng mạn.', '🌹'],
          ['跟你在一起的时候，连最普通的小事都变得有趣。', 'Gēn nǐ zài yìqǐ de shíhou, lián zuì pǔtōng de xiǎoshì dōu biànde yǒuqù.', 'Khi ở bên cậu, ngay cả những chuyện nhỏ bình thường nhất cũng trở nên thú vị.', '✨'],
          ['你今天特意打扮了一下，看起来特别迷人！', 'Nǐ jīntiān tèyì dǎbanle yíxià, kàn qilai tèbié mírén!', 'Hôm nay cậu đặc biệt chăm chút bản thân, trông thật sự rất cuốn hút!', '🎀']] },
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
          ['正因为我们性格互补，所以才能走得更长远。', 'Zhèng yīnwèi wǒmen xìnggé hùbǔ, suǒyǐ cái néng zǒu de gèng chángyuǎn.', 'Chính vì tính cách tụi mình bù trừ cho nhau nên mới có thể đi lâu dài hơn.', '🌈']] },
        { id: 'm5l4', zh: '甜蜜与未来', vi: 'Ngọt ngào & tương lai', items: [
          ['我已经渐渐习惯了每天生活里都有你的存在。', 'Wǒ yǐjīng jiànjiàn xíguànle měitiān shēnghuó lǐ dōu yǒu nǐ de cúnzài.', 'Mình đã dần quen với việc cuộc sống mỗi ngày đều có sự hiện diện của cậu.', '🏡'],
          ['只要能和你一起面对困难，我就觉得很有安全感。', 'Zhǐyào néng hé nǐ yìqǐ miànduì kùnnan, wǒ jiù juéde hěn yǒu ānquángǎn.', 'Chỉ cần có thể cùng cậu đối mặt khó khăn, mình liền thấy rất có cảm giác an toàn.', '🛡️'],
          ['和你聊起未来的计划，是我感到最幸福的时刻。', 'Hé nǐ liáoqǐ wèilái de jìhuà, shì wǒ gǎndào zuì xìngfú de shíkè.', 'Trò chuyện cùng cậu về kế hoạch tương lai là khoảnh khắc mình thấy hạnh phúc nhất.', '💍'],
          ['我会好好珍惜这段感情，不会让你受委屈的。', 'Wǒ huì hǎohǎo zhēnxī zhè duàn gǎnqíng, bú huì ràng nǐ shòu wěiqu de.', 'Mình sẽ thật trân trọng tình cảm này, không để cậu phải chịu ấm ức đâu.', '💝'],
          ['不管将来发生什么，我都想一直牵着你的手。', 'Bùguǎn jiānglái fāshēng shénme, wǒ dōu xiǎng yìzhí qiānzhe nǐ de shǒu.', 'Dù tương lai có chuyện gì xảy ra, mình vẫn muốn mãi nắm chặt tay cậu.', '💑']] },
        { id: 'm5l5', zh: '甜蜜约会对话', vi: 'Đối thoại hẹn hò (BOSS)', type: 'dialogue', npc: { name: '小暖 · Người yêu Tiểu Noãn' },
          lines: [
            { npcZh: '等很久了吧？外面风好大，我特意快步赶过来的。', npcPy: 'Děng hěn jiǔ le ba? Wàimiàn fēng hǎo dà, wǒ tèyì kuàibù gǎn guòlái de.', npcVi: 'Đợi lâu lắm rồi phải không? Ngoài trời gió lớn quá, mình cố đi thật nhanh tới đây.',
              answerZh: '没关系，天气降温了，快穿上外套别着凉。', answerPy: 'Méi guānxi, tiānqì jiàngwēn le, kuài chuānshàng wàitào bié zháoliáng.', answerVi: 'Không sao đâu, trời trở lạnh rồi, cậu mau mặc áo khoác vào kẻo cảm lạnh.',
              distractors: ['刚才是我太冲动了，真心向你道歉。', '到家以后一定要告诉我一声。', '正因为我们性格互补才能走得长远。'] },
            { npcZh: '哈哈，你总是这么细心！对了，今天怎么选了这么浪漫的地方？', npcPy: 'Hāhā, nǐ zǒngshì zhème xìxīn! Duìle, jīntiān zěnme xuǎnle zhème làngmàn de dìfang?', npcVi: 'Haha, cậu lúc nào cũng chu đáo thế! À, sao hôm nay lại chọn nơi lãng mạn thế này?',
              answerZh: '为了今天的约会，我早就想给你一个惊喜了。', answerPy: 'Wèile jīntiān de yuēhuì, wǒ zǎo jiù xiǎng gěi nǐ yí ge jīngxǐ le.', answerVi: 'Vì buổi hẹn hôm nay, mình đã muốn dành cho cậu một bất ngờ từ lâu rồi.',
              distractors: ['不要因为误会影响了我们的感情。', '谢谢你总是这么有耐心听我倾诉。', '照顾好自己，按时吃饭最重要。'] },
            { npcZh: '其实上周我脾气不太好，谢谢你一直包容我，没跟我计较。', npcPy: 'Qíshí shàngzhōu wǒ píqi bú tài hǎo, xièxie nǐ yìzhí bāoróng wǒ, méi gēn wǒ jìjiào.', npcVi: 'Thật ra tuần trước tính mình hơi nóng, cảm ơn cậu luôn bao dung, không chấp nhặt với mình.',
              answerZh: '两个人在一起，最重要的就是互相理解和珍惜。', answerPy: 'Liǎng ge rén zài yìqǐ, zuì zhòngyào de jiùshì hùxiāng lǐjiě hé zhēnxī.', answerVi: 'Hai người ở bên nhau, điều quan trọng nhất chính là thấu hiểu và trân trọng nhau.',
              distractors: ['第一次见面你就给我留下了深刻印象。', '你今天特意打扮了一下，特别迷人！', '一想到马上要见你我有点儿紧张。'] },
            { npcZh: '听你这么说我特别有安全感！以后我们一起去更多地方旅行吧！', npcPy: 'Tīng nǐ zhème shuō wǒ tèbié yǒu ānquángǎn! Yǐhòu wǒmen yìqǐ qù gèng duō dìfang lǚxíng ba!', npcVi: 'Nghe cậu nói vậy mình thấy rất có cảm giác an toàn! Sau này tụi mình cùng đi du lịch nhiều nơi nữa nhé!',
              answerZh: '一言为定！不管将来发生什么，我都想一直陪着你。', answerPy: 'Yìyán wéidìng! Bùguǎn jiānglái fāshēng shénme, wǒ dōu xiǎng yìzhí péizhe nǐ.', answerVi: 'Quyết định vậy nhé! Dù tương lai xảy ra chuyện gì, mình vẫn muốn luôn ở bên cậu.',
              distractors: ['刚才是我太冲动了，别生气了好吗？', '有什么想法就直说，别有误会。', '不管工作多忙我每天都发消息。'] }
          ] }
      ]
    }
  ]
};
