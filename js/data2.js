// data2.js — 扩展地图 Chặng 11–20 (HSK 3–4 · 60 关 · 200 句课文 · 100 核心词 · 10 场 BOSS 对话)
(function (root) {
  if (!root.GAME_DATA || !Array.isArray(root.GAME_DATA.maps)) return;
  const EXTRA_MAPS = [
    {
      id: 'm11', zh: '校园与课堂', vi: 'Trường học & Lớp học', theme: 'campus', tag: '学习 · Học tập',
      levels: [
        { id: 'm11v', zh: '高频词语跟读', vi: '10 từ & cụm từ cốt lõi', type: 'vocab', words: [
          { zh: '奖学金', py: 'jiǎngxuéjīn', hv: 'tưởng học kim', vi: 'Học bổng', exZh: '只要成绩保持优秀，下学期就能申请奖学金。', exPy: 'Zhǐyào chéngjì bǎochí yōuxiù, xià xuéqī jiù néng shēnqǐng jiǎngxuéjīn.', exVi: 'Chỉ cần duy trì thành tích xuất sắc, kỳ sau là có thể xin học bổng.', tip: 'jiǎng (nửa thanh 3) + xué (x- âm mặt lưỡi + üe, thanh 2) + jīn (thanh 1)' },
          { zh: '选修课', py: 'xuǎnxiūkè', hv: 'tuyển tu khóa', vi: 'Môn tự chọn', exZh: '这学期我报了一门中国书法选修课。', exPy: 'Zhè xuéqī wǒ bàole yì mén Zhōngguó shūfǎ xuǎnxiūkè.', exVi: 'Học kỳ này tôi đã đăng ký một môn tự chọn thư pháp Trung Quốc.', tip: 'xuǎn (nửa thanh 3) + xiū (x- âm mặt lưỡi, thanh 1) + kè (thanh 4)' },
          { zh: '笔记', py: 'bǐjì', hv: 'bút ký', vi: 'Ghi chép, vở ghi', exZh: '老师讲的重点我全都认真记在笔记里了。', exPy: 'Lǎoshī jiǎng de zhòngdiǎn wǒ quándōu rènzhēn jì zài bǐjì lǐ le.', exVi: 'Những trọng điểm thầy cô giảng tôi đều ghi chép cẩn thận vào vở rồi.', tip: 'bǐ (nửa thanh 3) + jì (thanh 4 rơi gọn)' },
          { zh: '小组', py: 'xiǎozǔ', hv: 'tiểu tổ', vi: 'Nhóm học tập', exZh: '这次课堂展示需要四个人组成一个小组。', exPy: 'Zhè cì kètáng zhǎnshì xūyào sì ge rén zǔchéng yí ge xiǎozǔ.', exVi: 'Bài thuyết trình trên lớp lần này cần 4 người lập thành một nhóm.', tip: 'Hai thanh 3 liền nhau: xiǎo biến thành thanh 2 (xiáo) + zǔ (thanh 3)' },
          { zh: '讨论', py: 'tǎolùn', hv: 'thảo luận', vi: 'Thảo luận', exZh: '大家先围绕这个话题自由讨论十分钟。', exPy: 'Dàjiā xiān wéirào zhège huàtí zìyóu tǎolùn shí fēnzhōng.', exVi: 'Mọi người hãy thảo luận tự do xoay quanh chủ đề này 10 phút trước nhé.', tip: 'tǎo (t- bật hơi, nửa thanh 3) + lùn (thanh 4)' },
          { zh: '论文', py: 'lùnwén', hv: 'luận văn', vi: 'Luận văn, bài tiểu luận', exZh: '为了写好毕业论文，我查了很多中文资料。', exPy: 'Wèile xiěhǎo bìyè lùnwén, wǒ chále hěn duō Zhōngwén zīliào.', exVi: 'Để viết tốt luận văn tốt nghiệp, tôi đã tra cứu rất nhiều tài liệu tiếng Trung.', tip: 'lùn (thanh 4) + wén (thanh 2 đi lên)' },
          { zh: '图书馆', py: 'túshūguǎn', hv: 'đồ thư quán', vi: 'Thư viện', exZh: '期末前图书馆每天都坐满了复习的学生。', exPy: 'Qīmò qián túshūguǎn měitiān dōu zuòmǎnle fùxí de xuésheng.', exVi: 'Trước kỳ thi cuối kỳ, thư viện ngày nào cũng kín chỗ sinh viên ôn bài.', tip: 'tú (t- bật hơi, thanh 2) + shū (sh- cong lưỡi, thanh 1) + guǎn (thanh 3)' },
          { zh: '复习', py: 'fùxí', hv: 'phục tập', vi: 'Ôn tập', exZh: '每天睡前复习二十分钟，记忆效果特别好。', exPy: 'Měitiān shuìqián fùxí èrshí fēnzhōng, jìyì xiàoguǒ tèbié hǎo.', exVi: 'Mỗi tối trước khi ngủ ôn bài 20 phút, hiệu quả ghi nhớ rất tốt.', tip: 'fù (thanh 4) + xí (x- âm mặt lưỡi, thanh 2 đi lên)' },
          { zh: '成绩', py: 'chéngjì', hv: 'thành tích', vi: 'Thành tích, điểm số', exZh: '经过一个学期的努力，我的口语成绩提高了不少。', exPy: 'Jīngguò yí ge xuéqī de nǔlì, wǒ de kǒuyǔ chéngjì tígāole bùshǎo.', exVi: 'Sau một học kỳ nỗ lực, điểm nói của tôi đã tiến bộ đáng kể.', tip: 'chéng (ch- cong lưỡi bật hơi, thanh 2) + jì (thanh 4)' },
          { zh: '毕业', py: 'bìyè', hv: 'tốt nghiệp', vi: 'Tốt nghiệp', exZh: '明年六月毕业以后，我打算先找一份翻译工作。', exPy: 'Míngnián liùyuè bìyè yǐhòu, wǒ dǎsuàn xiān zhǎo yí fèn fānyì gōngzuò.', exVi: 'Sau khi tốt nghiệp tháng 6 sang năm, tôi dự định tìm một công việc biên phiên dịch.', tip: 'Hai thanh 4 rõ ràng: bì + yè' }
        ] },
        { id: 'm11l1', zh: '选课与课表', vi: 'Đăng ký môn & lịch học', items: [
          ['这学期我报了一门中国书法选修课。', 'Zhè xuéqī wǒ bàole yì mén Zhōngguó shūfǎ xuǎnxiūkè.', 'Học kỳ này tôi đã đăng ký một môn tự chọn thư pháp Trung Quốc.', '🖌️'],
          ['周三上午的听力课改到三号教学楼了。', 'Zhōusān shàngwǔ de tīnglìkè gǎidào sān hào jiàoxuélóu le.', 'Tiết nghe sáng thứ Tư đã chuyển sang tòa nhà giảng đường số 3 rồi.', '🏫'],
          ['请问这门课的期末考核方式是笔试还是报告？', 'Qǐngwèn zhè mén kè de qīmò kǎohé fāngshì shì bǐshì háishi bàogào?', 'Xin hỏi môn này cuối kỳ đánh giá bằng bài thi viết hay bài báo cáo ạ?', '📋'],
          ['只要成绩保持优秀，下学期就能申请奖学金。', 'Zhǐyào chéngjì bǎochí yōuxiù, xià xuéqī jiù néng shēnqǐng jiǎngxuéjīn.', 'Chỉ cần duy trì thành tích xuất sắc, kỳ sau là có thể xin học bổng.', '🏅'],
          ['新学期的课表虽然排得很满，但是内容很有趣。', 'Xīn xuéqī de kèbiǎo suīrán pái de hěn mǎn, dànshì nèiróng hěn yǒuqù.', 'Thời khóa biểu kỳ mới tuy kín lịch nhưng nội dung rất thú vị.', '📅']] },
        { id: 'm11l2', zh: '课堂与笔记', vi: 'Trên lớp & ghi chép', items: [
          ['老师讲的重点我全都认真记在笔记里了。', 'Lǎoshī jiǎng de zhòngdiǎn wǒ quándōu rènzhēn jì zài bǐjì lǐ le.', 'Những trọng điểm thầy cô giảng tôi đều ghi chép cẩn thận vào vở rồi.', '📓'],
          ['不好意思老师，刚才那个语法点能再讲一遍吗？', 'Bù hǎoyìsi lǎoshī, gāngcái nàge yǔfǎdiǎn néng zài jiǎng yí biàn ma?', 'Xin lỗi thầy/cô, điểm ngữ pháp lúc nãy có thể giảng lại một lần nữa không ạ?', '🙋'],
          ['这次课堂展示需要四个人组成一个小组。', 'Zhè cì kètáng zhǎnshì xūyào sì ge rén zǔchéng yí ge xiǎozǔ.', 'Bài thuyết trình trên lớp lần này cần 4 người lập thành một nhóm.', '👥'],
          ['大家先围绕这个话题自由讨论十分钟。', 'Dàjiā xiān wéirào zhège huàtí zìyóu tǎolùn shí fēnzhōng.', 'Mọi người hãy thảo luận tự do xoay quanh chủ đề này 10 phút trước nhé.', '💬'],
          ['上课积极回答问题能锻炼口语表达能力。', 'Shàngkè jījí huídá wèntí néng duànliàn kǒuyǔ biǎodá nénglì.', 'Tích cực phát biểu trên lớp giúp rèn luyện khả năng diễn đạt khẩu ngữ.', '🎤']] },
        { id: 'm11l3', zh: '图书馆复习', vi: 'Ôn bài ở thư viện', items: [
          ['期末前图书馆每天都坐满了复习的学生。', 'Qīmò qián túshūguǎn měitiān dōu zuòmǎnle fùxí de xuésheng.', 'Trước kỳ thi cuối kỳ, thư viện ngày nào cũng kín chỗ sinh viên ôn bài.', '📚'],
          ['每天睡前复习二十分钟，记忆效果特别好。', 'Měitiān shuìqián fùxí èrshí fēnzhōng, jìyì xiàoguǒ tèbié hǎo.', 'Mỗi tối trước khi ngủ ôn bài 20 phút, hiệu quả ghi nhớ rất tốt.', '⏰'],
          ['请问这本中文词典可以借回去看两周吗？', 'Qǐngwèn zhè běn Zhōngwén cídiǎn kěyǐ jiè huíqù kàn liǎng zhōu ma?', 'Xin hỏi cuốn từ điển tiếng Trung này có thể mượn về xem 2 tuần không?', '📖'],
          ['为了写好毕业论文，我查了很多中文资料。', 'Wèile xiěhǎo bìyè lùnwén, wǒ chále hěn duō Zhōngwén zīliào.', 'Để viết tốt luận văn tốt nghiệp, tôi đã tra cứu rất nhiều tài liệu tiếng Trung.', '💻'],
          ['我们约在自习室一起互相抽查生词吧。', 'Wǒmen yuē zài zìxíshì yìqǐ hùxiāng chōuchá shēngcí ba.', 'Chúng mình hẹn ở phòng tự học cùng kiểm tra từ mới cho nhau nhé.', '✏️']] },
        { id: 'm11l4', zh: '考试与毕业', vi: 'Thi cử & tốt nghiệp', items: [
          ['经过一个学期的努力，我的口语成绩提高了不少。', 'Jīngguò yí ge xuéqī de nǔlì, wǒ de kǒuyǔ chéngjì tígāole bùshǎo.', 'Sau một học kỳ nỗ lực, điểm nói của tôi đã tiến bộ đáng kể.', '📈'],
          ['考试前一天别太紧张，早点儿休息保持好状态。', 'Kǎoshì qián yì tiān bié tài jǐnzhāng, zǎo diǎnr xiūxi bǎochí hǎo zhuàngtài.', 'Trước ngày thi đừng quá căng thẳng, ngủ sớm giữ tinh thần tốt nhé.', '😌'],
          ['明年六月毕业以后，我打算先找一份翻译工作。', 'Míngnián liùyuè bìyè yǐhòu, wǒ dǎsuàn xiān zhǎo yí fèn fānyì gōngzuò.', 'Sau khi tốt nghiệp tháng 6 sang năm, tôi dự định tìm một công việc biên phiên dịch.', '🎓'],
          ['在校园里认识了这么多好朋友，真是太幸运了！', 'Zài xiàoyuán lǐ rènshile zhème duō hǎo péngyou, zhēn shì tài xìngyùn le!', 'Quen được nhiều bạn tốt như vậy ở trường đại học thật là may mắn quá!', '🌟'],
          ['感谢老师一直以来的耐心指导和鼓励！', 'Gǎnxiè lǎoshī yìzhí yǐlái de nàixīn zhǐdǎo hé gǔlì!', 'Cảm ơn thầy/cô suốt thời gian qua đã luôn kiên nhẫn chỉ dạy và động viên!', '💐']] },
        { id: 'm11l5', zh: '校园学习对话', vi: 'Đối thoại học tập (BOSS)', type: 'dialogue', npc: { name: '林老师 · Cô giáo Lâm' },
          lines: [
            { npcZh: '同学你好，这学期选了哪些课，感觉跟得上吗？', npcPy: 'Tóngxué nǐ hǎo, zhè xuéqī xuǎnle nǎxiē kè, gǎnjué gēn de shàng ma?', npcVi: 'Chào em, học kỳ này em đăng ký những môn nào, cảm thấy có theo kịp không?',
              answerZh: '林老师好！除了必修课以外，我还报了一门书法选修课，很有意思。', answerPy: 'Lín lǎoshī hǎo! Chúle bìxiūkè yǐwài, wǒ hái bàole yì mén shūfǎ xuǎnxiūkè, hěn yǒuyìsi.', answerVi: 'Em chào cô Lâm ạ! Ngoài môn bắt buộc em còn đăng ký môn tự chọn thư pháp, thú vị lắm ạ.',
              distractors: ['经过一个学期的努力，我的口语成绩提高了不少。', '新学期的课表虽然排得很满，但是内容很有趣。', '考试前一天别太紧张，早点儿休息保持好状态。'] },
            { npcZh: '真不错！下周的小组课堂展示，你们组准备得怎么样了？', npcPy: 'Zhēn búcuò! Xiàzhōu de xiǎozǔ kètáng zhǎnshì, nǐmen zǔ zhǔnbèi de zěnmeyàng le?', npcVi: 'Tốt quá! Bài thuyết trình nhóm tuần sau, nhóm em chuẩn bị đến đâu rồi?',
              answerZh: '我们已经讨论好了主题，并且分头在图书馆查资料。', answerPy: 'Wǒmen yǐjīng tǎolùn hǎo le zhǔtí, bìngqiě fēntóu zài túshūguǎn chá zīliào.', answerVi: 'Chúng em đã thảo luận xong chủ đề và chia nhau tra tài liệu ở thư viện rồi ạ.',
              distractors: ['其实我平时一直都很注意，不好意思老师，刚才那个语法点能再讲一遍吗？', '谢谢您的热心提醒和帮助，在校园里认识了这么多好朋友，真是太幸运了！', '明年六月毕业以后，我打算先找一份翻译工作。'] },
            { npcZh: '分工很明确！你最近听力进步很快，有什么复习秘诀吗？', npcPy: 'Fēngōng hěn míngquè! Nǐ zuìjìn tīnglì jìnbù hěn kuài, yǒu shénme fùxí mìjué ma?', npcVi: 'Phân công rõ ràng lắm! Dạo này em nghe tiến bộ nhanh thật, có bí quyết ôn tập gì không?',
              answerZh: '我把重点记在笔记里，每天睡前复习二十分钟，效果很好。', answerPy: 'Wǒ bǎ zhòngdiǎn jì zài bǐjì lǐ, měitiān shuìqián fùxí èrshí fēnzhōng, xiàoguǒ hěn hǎo.', answerVi: 'Em ghi trọng điểm vào vở, mỗi tối ôn 20 phút trước khi ngủ nên hiệu quả lắm ạ.',
              distractors: ['谢谢您的热心提醒和帮助，只要成绩保持优秀，下学期就能申请奖学金。', '对了，我还想顺便问一下，请问这门课的期末考核方式是笔试还是报告？', '每天睡前复习二十分钟，记忆效果特别好。'] },
            { npcZh: '继续保持！按你现在的成绩，下学期很有希望申请奖学金。', npcPy: 'Jìxù bǎochí! Àn nǐ xiànzài de chéngjì, xià xuéqī hěn yǒu xīwàng shēnqǐng jiǎngxuéjīn.', npcVi: 'Cứ phát huy nhé! Với thành tích hiện tại, kỳ sau em rất có hy vọng nhận học bổng đấy.',
              answerZh: '谢谢林老师的鼓励，我一定会更加努力的！', answerPy: 'Xièxie Lín lǎoshī de gǔlì, wǒ yídìng huì gèngjiā nǔlì de!', answerVi: 'Em cảm ơn lời động viên của cô Lâm, em nhất định sẽ cố gắng hơn nữa ạ!',
              distractors: ['只要成绩保持优秀，下学期就能申请奖学金。', '明年六月毕业以后，我打算先找一份翻译工作。', '考试前一天别太紧张，早点儿休息保持好状态。'] }
          ] }
      ]
    },
    {
      id: 'm12', zh: '银行与理财', vi: 'Ngân hàng & Tài chính', theme: 'bank', tag: '金融 · Tài chính',
      levels: [
        { id: 'm12v', zh: '高频词语跟读', vi: '10 từ & cụm từ cốt lõi', type: 'vocab', words: [
          { zh: '开户', py: 'kāihù', hv: 'khai hộ', vi: 'Mở tài khoản', exZh: '您好，我想带护照来办理银行开户。', exPy: 'Nín hǎo, wǒ xiǎng dài hùzhào lái bànlǐ yínháng kāihù.', exVi: 'Xin chào, tôi mang hộ chiếu đến để làm thủ tục mở tài khoản ngân hàng.', tip: 'kāi (k- bật hơi, thanh 1) + hù (thanh 4 rơi gọn)' },
          { zh: '银行卡', py: 'yínhángkǎ', hv: 'ngân hàng tạp', vi: 'Thẻ ngân hàng', exZh: '办好银行卡以后，就可以绑定手机支付了。', exPy: 'Bànhǎo yínhángkǎ yǐhòu, jiù kěyǐ bǎngdìng shǒujī zhīfù le.', exVi: 'Làm xong thẻ ngân hàng rồi là có thể liên kết thanh toán điện thoại.', tip: 'yín (thanh 2) + háng (thanh 2) + kǎ (k- bật hơi, thanh 3)' },
          { zh: '转账', py: 'zhuǎnzhàng', hv: 'chuyển trướng', vi: 'Chuyển khoản', exZh: '现在用手机银行转账又快又安全。', exPy: 'Xiànzài yòng shǒujī yínháng zhuǎnzhàng yòu kuài yòu ānquán.', exVi: 'Bây giờ chuyển khoản bằng ứng dụng ngân hàng vừa nhanh vừa an toàn.', tip: 'zhuǎn (zh- cong lưỡi, nửa thanh 3) + zhàng (thanh 4)' },
          { zh: '汇率', py: 'huìlǜ', hv: 'hối suất', vi: 'Tỷ giá hối đoái', exZh: '请问今天越南盾换人民币的汇率是多少？', exPy: 'Qǐngwèn jīntiān Yuènándùn huàn Rénmínbì de huìlǜ shì duōshao?', exVi: 'Xin hỏi tỷ giá đổi từ tiền Việt sang Nhân dân tệ hôm nay là bao nhiêu?', tip: 'huì (thanh 4) + lǜ (l + ü tròn môi, thanh 4)' },
          { zh: '取款', py: 'qǔkuǎn', hv: 'thủ khoản', vi: 'Rút tiền', exZh: '如果只需要少量现金，可以直接在自助取款机取款。', exPy: 'Rúguǒ zhǐ xūyào shǎoliàng xiànjīn, kěyǐ zhíjiē zài zìzhù qǔkuǎnjī qǔkuǎn.', exVi: 'Nếu chỉ cần ít tiền mặt, có thể rút trực tiếp ở cây ATM tự động.', tip: 'Hai thanh 3 liền nhau: qǔ (q- âm mặt lưỡi + ü) biến thành thanh 2 (qú) + kuǎn (thanh 3)' },
          { zh: '存款', py: 'cúnkuǎn', hv: 'tồn khoản', vi: 'Tiền gửi, gửi tiết kiệm', exZh: '每个月把一部分工资放进定期存款里很踏实。', exPy: 'Měi ge yuè bǎ yí bùfen gōngzī fàngjìn dìngqī cúnkuǎn lǐ hěn tāshi.', exVi: 'Mỗi tháng bỏ một phần lương vào gửi tiết kiệm kỳ hạn thấy rất yên tâm.', tip: 'cún (c- bật hơi, thanh 2) + kuǎn (k- bật hơi, thanh 3)' },
          { zh: '手续费', py: 'shǒuxùfèi', hv: 'thủ tục phí', vi: 'Phí giao dịch', exZh: '请问跨行转账需要收手续费吗？', exPy: 'Qǐngwèn kuàháng zhuǎnzhàng xūyào shōu shǒuxùfèi ma?', exVi: 'Xin hỏi chuyển khoản liên ngân hàng có mất phí giao dịch không ạ?', tip: 'shǒu (sh- cong lưỡi, nửa thanh 3) + xù (x- âm mặt lưỡi + ü, thanh 4) + fèi (thanh 4)' },
          { zh: '预算', py: 'yùsuàn', hv: 'dự toán', vi: 'Ngân sách, dự toán', exZh: '每个月初做好生活预算，就不会乱花钱了。', exPy: 'Měi ge yuèchū zuòhǎo shēnghuó yùsuàn, jiù bú huì luàn huāqián le.', exVi: 'Đầu mỗi tháng lập ngân sách sinh hoạt sẵn thì sẽ không tiêu tiền lung tung nữa.', tip: 'Hai thanh 4: yù (tròn môi) + suàn (s- thẳng lưỡi)' },
          { zh: '记账', py: 'jìzhàng', vi: 'Ghi chép chi tiêu', exZh: '养成每天记账的好习惯，能清楚知道钱花在哪儿了。', exPy: 'Yǎngchéng měitiān jìzhàng de hǎo xíguàn, néng qīngchu zhīdào qián huā zài nǎr le.', exVi: 'Tạo thói quen ghi chép chi tiêu mỗi ngày giúp biết rõ tiền đã tiêu vào đâu.', tip: 'Hai thanh 4: jì + zhàng (zh- cong lưỡi)' },
          { zh: '理财', py: 'lǐcái', hv: 'lý tài', vi: 'Quản lý tài chính', exZh: '年轻人早点儿学习基础理财知识非常有帮助。', exPy: 'Niánqīngrén zǎo diǎnr xuéxí jīchǔ lǐcái zhīshi fēicháng yǒu bāngzhù.', exVi: 'Người trẻ sớm học kiến thức quản lý tài chính cơ bản sẽ rất hữu ích.', tip: 'lǐ (nửa thanh 3) + cái (c- bật hơi, thanh 2 đi lên)' }
        ] },
        { id: 'm12l1', zh: '办卡与开户', vi: 'Mở thẻ & tài khoản', items: [
          ['您好，我想带护照来办理银行开户。', 'Nín hǎo, wǒ xiǎng dài hùzhào lái bànlǐ yínháng kāihù.', 'Xin chào, tôi mang hộ chiếu đến để làm thủ tục mở tài khoản ngân hàng.', '🏦'],
          ['办好银行卡以后，就可以绑定手机支付了。', 'Bànhǎo yínhángkǎ yǐhòu, jiù kěyǐ bǎngdìng shǒujī zhīfù le.', 'Làm xong thẻ ngân hàng rồi là có thể liên kết thanh toán điện thoại.', '💳'],
          ['请先在取号机取个号，然后到三号窗口办理。', 'Qǐng xiān zài qǔhàojī qǔ ge hào, ránhòu dào sān hào chuāngkǒu bànlǐ.', 'Vui lòng lấy số thứ tự ở máy rồi đến quầy số 3 làm thủ tục ạ.', '🎫'],
          ['设置支付密码的时候，不要用生日这么简单的数字。', 'Shèzhì zhīfù mìmǎ de shíhou, bú yào yòng shēngrì zhème jiǎndān de shùzì.', 'Khi đặt mật khẩu thanh toán đừng dùng con số đơn giản như ngày sinh.', '🔐'],
          ['如果银行卡不小心丢了，一定要第一时间挂失。', 'Rúguǒ yínhángkǎ bù xiǎoxīn diūle, yídìng yào dì yī shíjiān guàshī.', 'Nếu lỡ làm mất thẻ ngân hàng, nhất định phải báo khóa thẻ ngay lập tức.', '🚨']] },
        { id: 'm12l2', zh: '转账与汇款', vi: 'Chuyển khoản & gửi tiền', items: [
          ['现在用手机银行转账又快又安全。', 'Xiànzài yòng shǒujī yínháng zhuǎnzhàng yòu kuài yòu ānquán.', 'Bây giờ chuyển khoản bằng ứng dụng ngân hàng vừa nhanh vừa an toàn.', '📲'],
          ['请问跨行转账需要收手续费吗？', 'Qǐngwèn kuàháng zhuǎnzhàng xūyào shōu shǒuxùfèi ma?', 'Xin hỏi chuyển khoản liên ngân hàng có mất phí giao dịch không ạ?', '💸'],
          ['转账之前请仔细核对对方的账号和姓名。', 'Zhuǎnzhàng zhīqián qǐng zǐxì héduì duìfāng de zhànghào hé xìngmíng.', 'Trước khi chuyển khoản hãy kiểm tra kỹ số tài khoản và tên người nhận.', '🔍'],
          ['这笔学费汇款大概两个工作日能到账。', 'Zhè bǐ xuéfèi huìkuǎn dàgài liǎng ge gōngzuòrì néng dàozhàng.', 'Khoản chuyển tiền học phí này khoảng 2 ngày làm việc sẽ tới tài khoản.', '🕒'],
          ['请帮我打印一份最近三个月的账单明细。', 'Qǐng bāng wǒ dǎyìn yí fèn zuìjìn sān ge yuè de zhàngdān míngxì.', 'Làm phiền in giúp tôi bản sao kê giao dịch 3 tháng gần nhất.', '🧾']] },
        { id: 'm12l3', zh: '换汇与汇率', vi: 'Đổi tiền & tỷ giá', items: [
          ['请问今天越南盾换人民币的汇率是多少？', 'Qǐngwèn jīntiān Yuènándùn huàn Rénmínbì de huìlǜ shì duōshao?', 'Xin hỏi tỷ giá đổi từ tiền Việt sang Nhân dân tệ hôm nay là bao nhiêu?', '💱'],
          ['如果只需要少量现金，可以直接在自助取款机取款。', 'Rúguǒ zhǐ xūyào shǎoliàng xiànjīn, kěyǐ zhíjiē zài zìzhù qǔkuǎnjī qǔkuǎn.', 'Nếu chỉ cần ít tiền mặt, có thể rút trực tiếp ở cây ATM tự động.', '🏧'],
          ['麻烦帮我把这张一百块换成几张零钱。', 'Máfan bāng wǒ bǎ zhè zhāng yìbǎi kuài huànchéng jǐ zhāng língqián.', 'Làm phiền đổi giúp tôi tờ 100 tệ này ra mấy tờ tiền lẻ nhé.', '💵'],
          ['大额兑换外币通常需要提前一天预约。', 'Dà\'é duìhuàn wàibì tōngcháng xūyào tíqián yì tiān yùyuē.', 'Đổi ngoại tệ số lượng lớn thường cần đặt hẹn trước một ngày.', '📅'],
          ['出国前多关注汇率变化，能省下一笔小钱。', 'Chūguó qián duō guānzhù huìlǜ biànhuà, néng shěngxià yì bǐ xiǎoqián.', 'Trước khi ra nước ngoài chú ý biến động tỷ giá có thể tiết kiệm được một khoản nhỏ.', '📊']] },
        { id: 'm12l4', zh: '储蓄与记账', vi: 'Tiết kiệm & chi tiêu', items: [
          ['每个月把一部分工资放进定期存款里很踏实。', 'Měi ge yuè bǎ yí bùfen gōngzī fàngjìn dìngqī cúnkuǎn lǐ hěn tāshi.', 'Mỗi tháng bỏ một phần lương vào gửi tiết kiệm kỳ hạn thấy rất yên tâm.', '🐷'],
          ['每个月初做好生活预算，就不会乱花钱了。', 'Měi ge yuèchū zuòhǎo shēnghuó yùsuàn, jiù bú huì luàn huāqián le.', 'Đầu mỗi tháng lập ngân sách sinh hoạt sẵn thì sẽ không tiêu tiền lung tung nữa.', '📝'],
          ['养成每天记账的好习惯，能清楚知道钱花在哪儿了。', 'Yǎngchéng měitiān jìzhàng de hǎo xíguàn, néng qīngchu zhīdào qián huā zài nǎr le.', 'Tạo thói quen ghi chép chi tiêu mỗi ngày giúp biết rõ tiền đã tiêu vào đâu.', '📒'],
          ['年轻人早点儿学习基础理财知识非常有帮助。', 'Niánqīngrén zǎo diǎnr xuéxí jīchǔ lǐcái zhīshi fēicháng yǒu bāngzhù.', 'Người trẻ sớm học kiến thức quản lý tài chính cơ bản sẽ rất hữu ích.', '📈'],
          ['理性消费、量入为出，生活才会越来越轻松！', 'Lǐxìng xiāofèi, liàngrùwéichū, shēnghuó cái huì yuèláiyuè qīngsōng!', 'Chi tiêu hợp lý, liệu cơm gắp mắm thì cuộc sống mới ngày càng nhẹ nhàng!', '✨']] },
        { id: 'm12l5', zh: '银行办理对话', vi: 'Đối thoại ngân hàng (BOSS)', type: 'dialogue', npc: { name: '柜员小赵 · Giao dịch viên Tiểu Triệu' },
          lines: [
            { npcZh: '您好！请问今天需要办理什么业务？', npcPy: 'Nín hǎo! Qǐngwèn jīntiān xūyào bànlǐ shénme yèwù?', npcVi: 'Xin chào anh/chị ạ! Hôm nay anh/chị cần làm giao dịch gì ạ?',
              answerZh: '您好，我刚来这边学习，想带护照办理银行开户。', answerPy: 'Nín hǎo, wǒ gāng lái zhèbiān xuéxí, xiǎng dài hùzhào bànlǐ yínháng kāihù.', answerVi: 'Chào bạn, tôi mới sang đây học, muốn mang hộ chiếu mở tài khoản ngân hàng.',
              distractors: ['养成每天记账的好习惯，能清楚知道钱花在哪儿了。', '如果只需要少量现金，可以直接在自助取款机取款。', '设置支付密码的时候，不要用生日这么简单的数字。'] },
            { npcZh: '好的，请出示您的护照和本地手机号，我马上帮您登记。', npcPy: 'Hǎo de, qǐng chūshì nín de hùzhào hé běndì shǒujīhào, wǒ mǎshàng bāng nín dēngjì.', npcVi: 'Vâng ạ, anh/chị vui lòng xuất trình hộ chiếu và số điện thoại nội địa để em đăng ký ngay.',
              answerZh: '给您！请问办好银行卡以后，手机转账需要手续费吗？', answerPy: 'Gěi nín! Qǐngwèn bànhǎo yínhángkǎ yǐhòu, shǒujī zhuǎnzhàng xūyào shǒuxùfèi ma?', answerVi: 'Gửi bạn! Cho hỏi làm xong thẻ thì chuyển khoản qua điện thoại có mất phí không?',
              distractors: ['没问题，今天正好有空，所以如果银行卡不小心丢了，一定要第一时间挂失。', '不好意思，我刚才听清楚了，每个月把一部分工资放进定期存款里很踏实。', '理性消费、量入为出，生活才会越来越轻松！'] },
            { npcZh: '用手机银行普通转账是免费的，还可以直接绑定微信和支付宝！', npcPy: 'Yòng shǒujī yínháng pǔtōng zhuǎnzhàng shì miǎnfèi de, hái kěyǐ zhíjiē bǎngdìng Wēixìn hé Zhīfùbǎo!', npcVi: 'Chuyển khoản thường trên app ngân hàng hoàn toàn miễn phí, còn liên kết thẳng WeChat và Alipay được ạ!',
              answerZh: '太方便了！顺便问一下，怎么开通定期存款功能？', answerPy: 'Tài fāngbiàn le! Shùnbiàn wèn yíxià, zěnme kāitōng dìngqī cúnkuǎn gōngnéng?', answerVi: 'Tiện quá! Tiện thể hỏi chút, làm sao mở tính năng gửi tiết kiệm kỳ hạn ạ?',
              distractors: ['设置支付密码的时候，不要用生日这么简单的数字。', '养成每天记账的好习惯，能清楚知道钱花在哪儿了。', '请先在取号机取个号，然后到三号窗口办理。'] },
            { npcZh: '在手机银行里就能一键开通。请在这里设置您的六位支付密码！', npcPy: 'Zài shǒujī yínháng lǐ jiù néng yíjiàn kāitōng. Qǐng zài zhèlǐ shèzhì nín de liù wèi zhīfù mìmǎ!', npcVi: 'Mở ngay một chạm trên app được ạ. Mời anh/chị nhập mật khẩu thanh toán 6 số ở đây!',
              answerZh: '好的，我设一个安全好记的密码，非常感谢您的帮忙！', answerPy: 'Hǎo de, wǒ shè yí ge ānquán hǎojì de mìmǎ, fēicháng gǎnxiè nín de bāngmáng!', answerVi: 'Vâng, tôi đặt mật khẩu an toàn dễ nhớ đây, cảm ơn bạn đã giúp đỡ rất nhiều!',
              distractors: ['其实我平时一直都很注意，出国前多关注汇率变化，能省下一笔小钱。', '谢谢您的热心提醒和帮助，每个月初做好生活预算，就不会乱花钱了。', '请帮我打印一份最近三个月的账单明细。'] }
          ] }
      ]
    },
    {
      id: 'm13', zh: '健身与运动', vi: 'Thể thao & Tập gym', theme: 'gym', tag: '运动 · Thể thao',
      levels: [
        { id: 'm13v', zh: '高频词语跟读', vi: '10 từ & cụm từ cốt lõi', type: 'vocab', words: [
          { zh: '热身', py: 'rèshēn', hv: 'nhiệt thân', vi: 'Khởi động làm nóng người', exZh: '开始运动之前一定要先热身五分钟，防止受伤。', exPy: 'Kāishǐ yùndòng zhīqián yídìng yào xiān rèshēn wǔ fēnzhōng, fángzhǐ shòushāng.', exVi: 'Trước khi tập nhất định phải khởi động 5 phút để tránh chấn thương.', tip: 'rè (r- cong lưỡi, thanh 4) + shēn (sh- cong lưỡi, thanh 1)' },
          { zh: '跑步机', py: 'pǎobùjī', vi: 'Máy chạy bộ', exZh: '外面下雨的时候，我就在跑步机上慢跑半小时。', exPy: 'Wàimiàn xiàyǔ de shíhou, wǒ jiù zài pǎobùjī shang mànpǎo bàn xiǎoshí.', exVi: 'Lúc ngoài trời mưa thì tôi chạy bộ nhẹ trên máy chạy nửa tiếng.', tip: 'pǎo (p- bật hơi, nửa thanh 3) + bù (thanh 4) + jī (thanh 1)' },
          { zh: '教练', py: 'jiàoliàn', hv: 'giáo luyện', vi: 'Huấn luyện viên (PT)', exZh: '这位教练非常有耐心，会一步步纠正动作。', exPy: 'Zhè wèi jiàoliàn fēicháng yǒu nàixīn, huì yíbùbù jiūzhèng dòngzuò.', exVi: 'Huấn luyện viên này rất kiên nhẫn, sẽ chỉnh từng động tác một.', tip: 'Hai thanh 4 rõ ràng: jiào + liàn' },
          { zh: '力量', py: 'lìliàng', hv: 'lực lượng', vi: 'Sức mạnh, tập tạ', exZh: '除了有氧运动以外，我每周还做两次力量训练。', exPy: 'Chúle yǒuyǎng yùndòng yǐwài, wǒ měizhōu hái zuò liǎng cì lìliàng xùnliàn.', exVi: 'Ngoài cardio ra, mỗi tuần tôi còn tập tạ tăng sức mạnh 2 buổi.', tip: 'lì (thanh 4) + liàng (thanh 4, trong khẩu ngữ đôi khi đọc nhẹ)' },
          { zh: '拉伸', py: 'lāshēn', vi: 'Giãn cơ', exZh: '练完记得充分拉伸，第二天肌肉才不会太酸痛。', exPy: 'Liànwán jìde chōngfèn lāshēn, dì èr tiān jīròu cái bú huì tài suāntòng.', exVi: 'Tập xong nhớ giãn cơ kỹ thì hôm sau cơ bắp mới không quá đau mỏi.', tip: 'Hai thanh 1 ngang cao: lā + shēn (sh- cong lưỡi)' },
          { zh: '出汗', py: 'chūhàn', vi: 'Đổ mồ hôi', exZh: '痛痛快快出一场汗，整个人压力都释放了！', exPy: 'Tòngtongkuàikuài chū yì cháng hàn, zhěnggè rén yālì dōu shìfàng le!', hl: '出一场汗', exVi: 'Đổ mồ hôi thật đã một trận, mọi áp lực trong người đều tan biến hết!', tip: 'chū (ch- cong lưỡi bật hơi, thanh 1) + hàn (thanh 4). Động từ ly hợp: “出一场汗”' },
          { zh: '肌肉', py: 'jīròu', hv: 'cơ nhục', vi: 'Cơ bắp', exZh: '补充优质蛋白质有助于肌肉恢复和生长。', exPy: 'Bǔchōng yōuzhì dànbáizhì yǒuzhùyú jīròu huīfù hé shēngzhǎng.', exVi: 'Bổ sung đạm chất lượng tốt giúp cơ bắp hồi phục và phát triển.', tip: 'jī (thanh 1) + ròu (r- cong lưỡi, thanh 4)' },
          { zh: '体能', py: 'tǐnéng', hv: 'thể năng', vi: 'Thể lực', exZh: '坚持游泳三个月后，我的体能比以前强多了。', exPy: 'Jiānchí yóuyǒng sān ge yuè hòu, wǒ de tǐnéng bǐ yǐqián qiáng duō le.', exVi: 'Kiên trì bơi lội 3 tháng xong, thể lực của tôi khỏe hơn trước nhiều.', tip: 'tǐ (t- bật hơi, nửa thanh 3) + néng (thanh 2 đi lên)' },
          { zh: '瑜伽', py: 'yújiā', vi: 'Yoga', exZh: '下班后上一节瑜伽课，能很好地放松肩颈。', exPy: 'Xiàbān hòu shàng yì jié yújiākè, néng hěn hǎo de fàngsōng jiānjǐng.', exVi: 'Tan làm học một lớp yoga giúp thư giãn vai gáy rất tốt.', tip: 'yú (tròn môi, thanh 2) + jiā (thanh 1 ngang cao)' },
          { zh: '自律', py: 'zìlǜ', hv: 'tự luật', vi: 'Tự giác, kỷ luật', exZh: '保持规律运动需要自律，但收获的健康非常值得。', exPy: 'Bǎochí guīlǜ yùndòng xūyào zìlǜ, dàn shōuhuò de jiànkāng fēicháng zhíde.', exVi: 'Duy trì tập luyện đều đặn cần tính kỷ luật, nhưng sức khỏe nhận lại rất xứng đáng.', tip: 'zì (z- thẳng lưỡi, thanh 4) + lǜ (l + ü tròn môi, thanh 4)' }
        ] },
        { id: 'm13l1', zh: '办卡与热身', vi: 'Đăng ký thẻ & khởi động', items: [
          ['请问这家健身房可以按月办卡吗？', 'Qǐngwèn zhè jiā jiànshēnfáng kěyǐ àn yuè bànkǎ ma?', 'Xin hỏi phòng gym này có thể đăng ký thẻ theo tháng không?', '🏋️'],
          ['开始运动之前一定要先热身五分钟，防止受伤。', 'Kāishǐ yùndòng zhīqián yídìng yào xiān rèshēn wǔ fēnzhōng, fángzhǐ shòushāng.', 'Trước khi tập nhất định phải khởi động 5 phút để tránh chấn thương.', '🔥'],
          ['外面下雨的时候，我就在跑步机上慢跑半小时。', 'Wàimiàn xiàyǔ de shíhou, wǒ jiù zài pǎobùjī shang mànpǎo bàn xiǎoshí.', 'Lúc ngoài trời mưa thì tôi chạy bộ nhẹ trên máy chạy nửa tiếng.', '🏃'],
          ['更衣室里提供储物柜和淋浴间，非常方便。', 'Gēngyīshì lǐ tígōng chǔwùguì hé línyùjiān, fēicháng fāngbiàn.', 'Trong phòng thay đồ có tủ gửi đồ và phòng tắm, rất tiện lợi.', '🚿'],
          ['运动的时候记得多喝水，少量多次补充水分。', 'Yùndòng de shíhou jìde duō hēshuǐ, shǎoliàng duōcì bǔchōng shuǐfèn.', 'Khi tập nhớ uống nhiều nước, bổ sung từng ngụm nhỏ nhiều lần.', '💧']] },
        { id: 'm13l2', zh: '器械与课程', vi: 'Máy tập & lớp học', items: [
          ['这位教练非常有耐心，会一步步纠正动作。', 'Zhè wèi jiàoliàn fēicháng yǒu nàixīn, huì yíbùbù jiūzhèng dòngzuò.', 'Huấn luyện viên này rất kiên nhẫn, sẽ chỉnh từng động tác một.', '🧑‍🏫'],
          ['除了有氧运动以外，我每周还做两次力量训练。', 'Chúle yǒuyǎng yùndòng yǐwài, wǒ měizhōu hái zuò liǎng cì lìliàng xùnliàn.', 'Ngoài cardio ra, mỗi tuần tôi còn tập tạ tăng sức mạnh 2 buổi.', '💪'],
          ['下班后上一节瑜伽课，能很好地放松肩颈。', 'Xiàbān hòu shàng yì jié yújiākè, néng hěn hǎo de fàngsōng jiānjǐng.', 'Tan làm học một lớp yoga giúp thư giãn vai gáy rất tốt.', '🧘'],
          ['不好意思，这组器械您还要用几组？我们可以轮流用。', 'Bù hǎoyìsi, zhè zǔ qìxiè nín hái yào yòng jǐ zǔ? Wǒmen kěyǐ lúnliú yòng.', 'Xin lỗi, máy này bạn còn tập mấy hiệp nữa? Mình có thể tập xen kẽ nhé.', '🔄'],
          ['动作做标准比追求大重量更重要。', 'Dòngzuò zuò biāozhǔn bǐ zhuīqiú dà zhòngliàng gèng zhòngyào.', 'Làm chuẩn động tác quan trọng hơn việc cố nâng tạ quá nặng.', '🎯']] },
        { id: 'm13l3', zh: '跑步与户外', vi: 'Chạy bộ & ngoài trời', items: [
          ['坚持游泳三个月后，我的体能比以前强多了。', 'Jiānchí yóuyǒng sān ge yuè hòu, wǒ de tǐnéng bǐ yǐqián qiáng duō le.', 'Kiên trì bơi lội 3 tháng xong, thể lực của tôi khỏe hơn trước nhiều.', '🏊'],
          ['周末天气好，我们约几个朋友去打羽毛球吧。', 'Zhōumò tiānqì hǎo, wǒmen yuē jǐ ge péngyou qù dǎ yǔmáoqiú ba.', 'Cuối tuần thời tiết đẹp, mình rủ mấy người bạn đi đánh cầu lông nhé.', '🏸'],
          ['痛痛快快出一场汗，整个人压力都释放了！', 'Tòngtongkuàikuài chū yì cháng hàn, zhěnggè rén yālì dōu shìfàng le!', 'Đổ mồ hôi thật đã một trận, mọi áp lực trong người đều tan biến hết!', '💦'],
          ['沿着湖边骑自行车既能锻炼身体又能看风景。', 'Yánzhe húbiān qí zìxíngchē jì néng duànliàn shēntǐ yòu néng kàn fēngjǐng.', 'Đạp xe dọc bờ hồ vừa rèn luyện sức khỏe vừa ngắm được cảnh đẹp.', '🚴'],
          ['我给自己定了个小目标，今年跑完一次十公里。', 'Wǒ gěi zìjǐ dìngle ge xiǎo mùbiāo, jīnnián pǎowán yí cì shí gōnglǐ.', 'Tôi tự đặt mục tiêu nhỏ cho mình, năm nay chạy xong một lần 10km.', '🏅']] },
        { id: 'm13l4', zh: '拉伸与自律', vi: 'Giãn cơ & kỷ luật', items: [
          ['练完记得充分拉伸，第二天肌肉才不会太酸痛。', 'Liànwán jìde chōngfèn lāshēn, dì èr tiān jīròu cái bú huì tài suāntòng.', 'Tập xong nhớ giãn cơ kỹ thì hôm sau cơ bắp mới không quá đau mỏi.', '🤸'],
          ['补充优质蛋白质有助于肌肉恢复和生长。', 'Bǔchōng yōuzhì dànbáizhì yǒuzhùyú jīròu huīfù hé shēngzhǎng.', 'Bổ sung đạm chất lượng tốt giúp cơ bắp hồi phục và phát triển.', '🥗'],
          ['保持规律运动需要自律，但收获的健康非常值得。', 'Bǎochí guīlǜ yùndòng xūyào zìlǜ, dàn shōuhuò de jiànkāng fēicháng zhíde.', 'Duy trì tập luyện đều đặn cần tính kỷ luật, nhưng sức khỏe nhận lại rất xứng đáng.', '⭐'],
          ['不管平时多忙，每周至少抽出三天活动身体。', 'Bùguǎn píngshí duō máng, měizhōu zhìshǎo chōuchū sān tiān huódòng shēntǐ.', 'Dù bình thường bận đến mấy, mỗi tuần ít nhất cũng dành 3 ngày vận động.', '📆'],
          ['运动让我精力更充沛，晚上也睡得特别香！', 'Yùndòng ràng wǒ jīnglì gèng chōngpèi, wǎnshang yě shuì de tèbié xiāng!', 'Tập thể thao giúp tôi tràn đầy năng lượng hơn, tối ngủ cũng rất ngon giấc!', '😴']] },
        { id: 'm13l5', zh: '健身房对话', vi: 'Đối thoại phòng gym (BOSS)', type: 'dialogue', npc: { name: '阿强教练 · HLV A Cường' },
          lines: [
            { npcZh: '你好！第一次来我们健身房吗？你平时主要想练哪方面？', npcPy: 'Nǐ hǎo! Dì yī cì lái wǒmen jiànshēnfáng ma? Nǐ píngshí zhǔyào xiǎng liàn nǎ fāngmiàn?', npcVi: 'Chào bạn! Lần đầu đến phòng gym mình à? Bạn chủ yếu muốn tập mục tiêu nào?',
              answerZh: '教练好！我平时久坐办公，想提高体能、顺便放松肩颈。', answerPy: 'Jiàoliàn hǎo! Wǒ píngshí jiǔzuò bàngōng, xiǎng tígāo tǐnéng, shùnbiàn fàngsōng jiānjǐng.', answerVi: 'Chào HLV! Tôi hay ngồi văn phòng nhiều, muốn tăng thể lực và thư giãn vai gáy.',
              distractors: ['不好意思，这组器械您还要用几组？我们可以轮流用。', '保持规律运动需要自律，但收获的健康非常值得。', '我给自己定了个小目标，今年跑完一次十公里。'] },
            { npcZh: '那很适合有氧结合力量训练！今天正式开始前，你热身了吗？', npcPy: 'Nà hěn shìhé yǒuyǎng jiéhé lìliàng xùnliàn! Jīntiān zhèngshì kāishǐ qián, nǐ rèshēn le ma?', npcVi: 'Thế rất hợp tập cardio kết hợp tập tạ đấy! Trước khi tập chính hôm nay bạn khởi động chưa?',
              answerZh: '还没呢，我先在跑步机上慢走五分钟热身可以吗？', answerPy: 'Hái méi ne, wǒ xiān zài pǎobùjī shang mànzǒu wǔ fēnzhōng rèshēn kěyǐ ma?', answerVi: 'Chưa ạ, tôi đi bộ nhẹ trên máy chạy 5 phút khởi động trước được không?',
              distractors: ['不好意思，这组器械您还要用几组？我们可以轮流用。', '保持规律运动需要自律，但收获的健康非常值得。', '练完记得充分拉伸，第二天肌肉才不会太酸痛。'] },
            { npcZh: '完全可以！练器械的时候别着急加重量，先把动作做标准。', npcPy: 'Wánquán kěyǐ! Liàn qìxiè de shíhou bié zháojí jiā zhòngliàng, xiān bǎ dòngzuò zuò biāozhǔn.', npcVi: 'Quá được luôn! Lúc tập máy đừng vội tăng tạ, cứ làm chuẩn động tác trước nhé.',
              answerZh: '明白！另外请问晚上有适合新手的瑜伽课吗？', answerPy: 'Míngbai! Lìngwài qǐngwèn wǎnshang yǒu shìhé xīnshǒu de yújiākè ma?', answerVi: 'Rõ rồi ạ! Tiện hỏi buổi tối có lớp yoga hợp với người mới không ạ?',
              distractors: ['沿着湖边骑自行车既能锻炼身体又能看风景。', '运动的时候记得多喝水，少量多次补充水分。', '练完记得充分拉伸，第二天肌肉才不会太酸痛。'] },
            { npcZh: '每周二和周四晚上七点都有！今天练完别忘了充分拉伸哦！', npcPy: 'Měizhōu\'èr hé zhōusì wǎnshang qīdiǎn dōu yǒu! Jīntiān liànwán bié wàngle chōngfèn lāshēn o!', npcVi: '7 giờ tối thứ Ba và thứ Năm hàng tuần đều có! Hôm nay tập xong nhớ giãn cơ kỹ nhé!',
              answerZh: '好嘞，谢谢教练指导！我一定会自律坚持下去的！', answerPy: 'Hǎolei, xièxie jiàoliàn zhǐdǎo! Wǒ yídìng huì zìlǜ jiānchí xiàqù de!', answerVi: 'Vâng ạ, cảm ơn HLV hướng dẫn! Tôi nhất định sẽ kỷ luật kiên trì tập đều!',
              distractors: ['不好意思，这组器械您还要用几组？我们可以轮流用。', '保持规律运动需要自律，但收获的健康非常值得。', '运动的时候记得多喝水，少量多次补充水分。'] }
          ] }
      ]
    },
    {
      id: 'm14', zh: '超市与做饭', vi: 'Siêu thị & Nấu ăn', theme: 'cook', tag: '烹饪 · Nấu ăn',
      levels: [
        { id: 'm14v', zh: '高频词语跟读', vi: '10 từ & cụm từ cốt lõi', type: 'vocab', words: [
          { zh: '新鲜', py: 'xīnxiān', hv: 'tân tiên', vi: 'Tươi ngon, tươi mới', exZh: '早上的蔬菜最新鲜，价格也很实惠。', exPy: 'Zǎoshang de shūcài zuì xīnxiān, jiàgé yě hěn shíhuì.', exVi: 'Rau củ buổi sáng tươi ngon nhất mà giá cũng rất phải chăng.', tip: 'Hai thanh 1 ngang cao: xīn (x- âm mặt lưỡi) + xiān' },
          { zh: '保质期', py: 'bǎozhìqī', hv: 'bảo chất kỳ', vi: 'Hạn sử dụng', exZh: '买牛奶和酸奶的时候，记得先看看保质期。', exPy: 'Mǎi niúnǎi hé suānnǎi de shíhou, jìde xiān kànkan bǎozhìqī.', exVi: 'Khi mua sữa tươi và sữa chua nhớ xem hạn sử dụng trước nhé.', tip: 'bǎo (nửa thanh 3) + zhì (zh- cong lưỡi, thanh 4) + qī (q- âm mặt lưỡi bật hơi rõ, thanh 1)' },
          { zh: '食材', py: 'shícái', hv: 'thực tài', vi: 'Nguyên liệu nấu ăn', exZh: '做好一顿美味的晚餐，挑选好食材是第一步。', exPy: 'Zuòhǎo yí dùn měiwèi de wǎncān, tiāoxuǎn hǎo shícái shì dì yī bù.', exVi: 'Để nấu một bữa tối ngon miệng, chọn nguyên liệu ngon là bước đầu tiên.', tip: 'Hai thanh 2 đi lên: shí (sh- cong lưỡi) + cái (c- bật hơi)' },
          { zh: '调料', py: 'tiáoliào', hv: 'điều liệu', vi: 'Gia vị', exZh: '厨房里的酱油和醋用完了，顺便买点儿调料。', exPy: 'Chúfáng lǐ de jiàngyóu hé cù yòngwán le, shùnbiàn mǎi diǎnr tiáoliào.', exVi: 'Xì dầu và giấm trong bếp hết rồi, tiện thể mua thêm ít gia vị.', tip: 'tiáo (t- bật hơi, thanh 2) + liào (thanh 4)' },
          { zh: '切菜', py: 'qiēcài', vi: 'Thái rau, cắt nguyên liệu', exZh: '切菜的时候注意手指安全，别切太快。', exPy: 'Qiēcài de shíhou zhùyì shǒuzhǐ ānquán, bié qiē tài kuài.', exVi: 'Lúc thái rau chú ý an toàn ngón tay, đừng thái nhanh quá.', tip: 'qiē (q- âm mặt lưỡi bật hơi rõ, thanh 1) + cài (c- bật hơi, thanh 4)' },
          { zh: '翻炒', py: 'fānchǎo', vi: 'Đảo xào (trong chảo)', exZh: '油热以后放入蒜末，再倒进青菜快速翻炒。', exPy: 'Yóu rè yǐhòu fàngrù suànmò, zài dàojìn qīngcài kuàisù fānchǎo.', exVi: 'Dầu nóng thì cho tỏi băm vào, rồi đổ rau xanh vào đảo xào nhanh tay.', tip: 'fān (thanh 1) + chǎo (ch- cong lưỡi bật hơi, thanh 3)' },
          { zh: '火候', py: 'huǒhou', vi: 'Độ lửa (khi nấu ăn)', exZh: '炖汤讲究小火慢炖，掌握好火候味道才鲜。', exPy: 'Dùntāng jiǎngjiu xiǎohuǒ màndùn, zhǎngwò hǎo huǒhou wèidao cái xiān.', exVi: 'Hầm canh chú trọng lửa nhỏ ninh kỹ, nắm vững độ lửa thì vị mới ngọt thanh.', tip: 'huǒ (thanh 3) + hou (thanh nhẹ, đọc ngắn khẽ)' },
          { zh: '营养', py: 'yíngyǎng', hv: 'dinh dưỡng', vi: 'Dinh dưỡng', exZh: '每天荤素搭配，这样吃起来既美味又有营养。', exPy: 'Měitiān hūnsù dāpèi, zhèyàng chī qilai jì měiwèi yòu yǒu yíngyǎng.', exVi: 'Mỗi ngày kết hợp đủ thịt và rau, ăn như vậy vừa ngon vừa đủ dinh dưỡng.', tip: 'yíng (thanh 2 đi lên) + yǎng (thanh 3 trầm)' },
          { zh: '食谱', py: 'shípǔ', hv: 'thực phổ', vi: 'Công thức nấu ăn', exZh: '我照着网上的食谱学做了番茄炒蛋，特别成功！', exPy: 'Wǒ zhàozhe wǎngshang de shípǔ xuézuòle fānqié chǎodàn, tèbié chénggōng!', exVi: 'Tôi làm theo công thức trên mạng món trứng xào cà chua, thành công mỹ mãn!', tip: 'shí (sh- cong lưỡi, thanh 2) + pǔ (p- bật hơi, thanh 3)' },
          { zh: '洗碗', py: 'xǐwǎn', vi: 'Rửa bát', exZh: '今天我来做饭，吃完饭你负责洗碗怎么样？', exPy: 'Jīntiān wǒ lái zuòfàn, chīwán fàn nǐ fùzé xǐwǎn zěnmeyàng?', exVi: 'Hôm nay tôi nấu cơm, ăn xong bạn phụ trách rửa bát nhé?', tip: 'Hai thanh 3 liền nhau: xǐ (x- âm mặt lưỡi) biến thành thanh 2 (xí) + wǎn (thanh 3)' }
        ] },
        { id: 'm14l1', zh: '挑选食材', vi: 'Chọn mua nguyên liệu', items: [
          ['早上的蔬菜最新鲜，价格也很实惠。', 'Zǎoshang de shūcài zuì xīnxiān, jiàgé yě hěn shíhuì.', 'Rau củ buổi sáng tươi ngon nhất mà giá cũng rất phải chăng.', '🥬'],
          ['做好一顿美味的晚餐，挑选好食材是第一步。', 'Zuòhǎo yí dùn měiwèi de wǎncān, tiāoxuǎn hǎo shícái shì dì yī bù.', 'Để nấu một bữa tối ngon miệng, chọn nguyên liệu ngon là bước đầu tiên.', '🧺'],
          ['厨房里的酱油和醋用完了，顺便买点儿调料。', 'Chúfáng lǐ de jiàngyóu hé cù yòngwán le, shùnbiàn mǎi diǎnr tiáoliào.', 'Xì dầu và giấm trong bếp hết rồi, tiện thể mua thêm ít gia vị.', '🧂'],
          ['请问生鲜区和冷冻食品在超市的哪一排？', 'Qǐngwèn shēngxiānqū hé lěngdòng shípǐn zài chāoshì de nǎ yì pái?', 'Xin hỏi khu thực phẩm tươi sống và đồ đông lạnh ở dãy nào của siêu thị?', '🛒'],
          ['这些散装水果需要先在这里称重贴标签。', 'Zhèxiē sǎnzhuāng shuǐguǒ xūyào xiān zài zhèlǐ chēngzhòng tiē biāoqiān.', 'Trái cây bán lẻ này cần cân và dán tem giá ở đây trước.', '🍎']] },
        { id: 'm14l2', zh: '生鲜与日期', vi: 'Đồ tươi & hạn dùng', items: [
          ['买牛奶和酸奶的时候，记得先看看保质期。', 'Mǎi niúnǎi hé suānnǎi de shíhou, jìde xiān kànkan bǎozhìqī.', 'Khi mua sữa tươi và sữa chua nhớ xem hạn sử dụng trước nhé.', '🥛'],
          ['超市晚上八点以后，很多面包和熟食会打折。', 'Chāoshì wǎnshang bādiǎn yǐhòu, hěn duō miànbāo hé shúshí huì dǎzhé.', 'Sau 8 giờ tối ở siêu thị, nhiều bánh mì và đồ ăn sẵn sẽ giảm giá.', '🏷️'],
          ['出门买菜自己带环保袋，既省钱又环保。', 'Chūmén mǎicài zìjǐ dài huánbǎodài, jì shěngqián yòu huánbǎo.', 'Đi chợ tự mang túi vải vừa tiết kiệm tiền vừa bảo vệ môi trường.', '🛍️'],
          ['鱼肉和青菜买回家最好尽快放进冰箱保鲜。', 'Yúròu hé qīngcài mǎi huíjiā zuìhǎo jǐnkuài fàngjìn bīngxiāng bǎoxiān.', 'Cá thịt và rau xanh mua về nhà tốt nhất cho ngay vào tủ lạnh bảo quản.', '❄️'],
          ['自助结账机排队人少，扫一下商品条码就行。', 'Zìzhù jiézhàngjī páiduì rén shǎo, sǎo yíxià shāngpǐn tiáomǎ jiù xíng.', 'Máy thanh toán tự động ít người xếp hàng, chỉ cần quét mã vạch sản phẩm là xong.', '📱']] },
        { id: 'm14l3', zh: '下厨步骤', vi: 'Các bước nấu ăn', items: [
          ['切菜的时候注意手指安全，别切太快。', 'Qiēcài de shíhou zhùyì shǒuzhǐ ānquán, bié qiē tài kuài.', 'Lúc thái rau chú ý an toàn ngón tay, đừng thái nhanh quá.', '🔪'],
          ['油热以后放入蒜末，再倒进青菜快速翻炒。', 'Yóu rè yǐhòu fàngrù suànmò, zài dàojìn qīngcài kuàisù fānchǎo.', 'Dầu nóng thì cho tỏi băm vào, rồi đổ rau xanh vào đảo xào nhanh tay.', '🍳'],
          ['炖汤讲究小火慢炖，掌握好火候味道才鲜。', 'Dùntāng jiǎngjiu xiǎohuǒ màndùn, zhǎngwò hǎo huǒhou wèidao cái xiān.', 'Hầm canh chú trọng lửa nhỏ ninh kỹ, nắm vững độ lửa thì vị mới ngọt thanh.', '🍲'],
          ['最后放一小勺盐提味，就可以关火出锅了。', 'Zuìhòu fàng yì xiǎo sháo yán tíwèi, jiù kěyǐ guānhuǒ chūguō le.', 'Cuối cùng thêm một thìa nhỏ muối cho đậm vị là có thể tắt bếp bày ra đĩa.', '🥄'],
          ['炒菜的时候打开抽油烟机，家里才不会有油烟味。', 'Chǎocài de shíhou dǎkāi chōuyóuyānjī, jiālǐ cái bú huì yǒu yóuyānwèi.', 'Lúc xào nấu nhớ bật máy hút mùi thì trong nhà mới không bị ám mùi dầu mỡ.', '💨']] },
        { id: 'm14l4', zh: '家常美味', vi: 'Bữa cơm gia đình', items: [
          ['我照着网上的食谱学做了番茄炒蛋，特别成功！', 'Wǒ zhàozhe wǎngshang de shípǔ xuézuòle fānqié chǎodàn, tèbié chénggōng!', 'Tôi làm theo công thức trên mạng món trứng xào cà chua, thành công mỹ mãn!', '🍅'],
          ['每天荤素搭配，这样吃起来既美味又有营养。', 'Měitiān hūnsù dāpèi, zhèyàng chī qilai jì měiwèi yòu yǒu yíngyǎng.', 'Mỗi ngày kết hợp đủ thịt và rau, ăn như vậy vừa ngon vừa đủ dinh dưỡng.', '🍱'],
          ['今天我来做饭，吃完饭你负责洗碗怎么样？', 'Jīntiān wǒ lái zuòfàn, chīwán fàn nǐ fùzé xǐwǎn zěnmeyàng?', 'Hôm nay tôi nấu cơm, ăn xong bạn phụ trách rửa bát nhé?', '🍽️'],
          ['周末请朋友们来家里吃火锅，气氛肯定很热闹。', 'Zhōumò qǐng péngyoumen lái jiālǐ chī huǒguō, qìfēn kěndìng hěn rènao.', 'Cuối tuần mời bạn bè đến nhà ăn lẩu, không khí chắc chắn sẽ rất rôm rả.', '🥘'],
          ['自己亲手做出来的饭菜，吃起来格外香！', 'Zìjǐ qīnshǒu zuò chūlái de fàncài, chī qilai géwài xiāng!', 'Cơm canh tự tay mình nấu ra ăn thấy ngon miệng lạ thường!', '😋']] },
        { id: 'm14l5', zh: '超市采购对话', vi: 'Đối thoại đi siêu thị (BOSS)', type: 'dialogue', npc: { name: '超市张叔 · Chú Trương siêu thị' },
          lines: [
            { npcZh: '你今天打算做什么好吃的呀？', npcPy: 'Xiǎohuǒzi/Gūniang, jīntiān dǎsuàn zuò shénme hǎochī de ya?', npcVi: 'Cháu ơi, hôm nay định nấu món gì ngon thế?',
              answerZh: '张叔好！我想照着食谱学做番茄炒蛋和排骨汤，来挑点儿新鲜食材。', answerPy: 'Zhāngshū hǎo! Wǒ xiǎng zhàozhe shípǔ xuézuò fānqié chǎodàn hé páigǔtāng, lái tiāo diǎnr xīnxiān shícái.', answerVi: 'Chào chú Trương! Cháu định làm theo công thức món trứng xào cà chua và canh sườn nên ra chọn ít nguyên liệu tươi.',
              distractors: ['炒菜的时候打开抽油烟机，家里才不会有油烟味。', '周末请朋友们来家里吃火锅，气氛肯定很热闹。', '我照着网上的食谱学做了番茄炒蛋，特别成功！'] },
            { npcZh: '那可太棒了！刚运来的西红柿和青菜特别新鲜，就在前面第二排。', npcPy: 'Nà kě tài bàng le! Gāng yùnlái de xīhóngshì hé qīngcài tèbié xīnxiān, jiù zài qiánmiàn dì èr pái.', npcVi: 'Tuyệt quá! Cà chua và rau xanh mới nhập về tươi lắm, ngay dãy thứ hai phía trước kìa.',
              answerZh: '谢谢张叔！请问买这些散装蔬菜需要先称重吗？', answerPy: 'Xièxie Zhāngshū! Qǐngwèn mǎi zhèxiē sǎnzhuāng shūcài xūyào xiān chēngzhòng ma?', answerVi: 'Cảm ơn chú Trương! Cho cháu hỏi mua rau bán lẻ này có cần cân trước không ạ?',
              distractors: ['我照着网上的食谱学做了番茄炒蛋，特别成功！', '炒菜的时候打开抽油烟机，家里才不会有油烟味。', '每天荤素搭配，这样吃起来既美味又有营养。'] },
            { npcZh: '对，称完重贴上标签就行。对了，你家里的调料还够吗？', npcPy: 'Duì, chēngwán zhòng tiēshang biāoqiān jiù xíng. Duìle, nǐ jiālǐ de tiáoliào hái gòu ma?', npcVi: 'Đúng rồi, cân xong dán tem là được. À, gia vị ở nhà cháu còn đủ không?',
              answerZh: '差点儿忘了！酱油用完了，我顺便再去买一瓶酱油和几盒牛奶。', answerPy: 'Chàdiǎnr wàngle! Jiàngyóu yòngwán le, wǒ shùnbiàn zài qù mǎi yì píng jiàngyóu hé jǐ hé niúnǎi.', answerVi: 'Suýt nữa quên mất! Xì dầu hết rồi, cháu tiện đi mua thêm chai xì dầu với mấy hộp sữa tươi.',
              distractors: ['谢谢您的热心提醒和帮助，自助结账机排队人少，扫一下商品条码就行。', '对了，我还想顺便问一下，做好一顿美味的晚餐，挑选好食材是第一步。', '最后放一小勺盐提味，就可以关火出锅了。'] },
            { npcZh: '买牛奶记得看保质期，最里面的日期最新鲜！需要购物袋吗？', npcPy: 'Mǎi niúnǎi jìde kàn bǎozhìqī, zuì lǐmiàn de rìqī zuì xīnxiān! Xūyào gòuwùdài ma?', npcVi: 'Mua sữa nhớ xem hạn sử dụng, hộp trong cùng là mới nhất đấy! Cháu có cần túi đựng không?',
              answerZh: '不用啦，我自己带了环保袋，谢谢张叔的贴心提醒！', answerPy: 'Búyòng la, wǒ zìjǐ dàile huánbǎodài, xièxie Zhāngshū de tiēxīn tíxǐng!', answerVi: 'Không cần đâu ạ, cháu tự mang túi vải rồi, cảm ơn chú Trương nhắc nhở chu đáo!',
              distractors: ['对了，我还想顺便问一下，油热以后放入蒜末，再倒进青菜快速翻炒。', '如果时间来得及的话，我觉得炖汤讲究小火慢炖，掌握好火候味道才鲜。', '今天我来做饭，吃完饭你负责洗碗怎么样？'] }
          ] }
      ]
    },
    {
      id: 'm15', zh: '美发与穿搭', vi: 'Làm tóc & Thời trang', theme: 'style', tag: '美妆 · Làm đẹp',
      levels: [
        { id: 'm15v', zh: '高频词语跟读', vi: '10 từ & cụm từ cốt lõi', type: 'vocab', words: [
          { zh: '理发', py: 'lǐfà', hv: 'lý phát', vi: 'Cắt tóc', exZh: '头发有点儿长了，周末想去理发店修剪一下。', exPy: 'Tóufa yǒudiǎnr cháng le, zhōumò xiǎng qù lǐfàdiàn xiūjiǎn yíxià.', exVi: 'Tóc hơi dài rồi, cuối tuần tôi muốn ra tiệm cắt tóc tỉa lại chút.', tip: 'lǐ (nửa thanh 3) + fà (thanh 4 rõ ràng)' },
          { zh: '刘海', py: 'liúhǎi', vi: 'Tóc mái', exZh: '请帮我把刘海稍微剪短一点儿，不要遮住眼睛。', exPy: 'Qǐng bāng wǒ bǎ liúhǎi shāowēi jiǎnduǎn yìdiǎnr, bú yào zhēzhù yǎnjing.', exVi: 'Làm phiền cắt ngắn tóc mái giúp tôi một chút, đừng để che mắt.', tip: 'liú (thanh 2 đi lên) + hǎi (thanh 3 trầm)' },
          { zh: '染发', py: 'rǎnfà', vi: 'Nhuộm tóc', exZh: '我想染一个自然低调的棕色，显得更有精神。', exPy: 'Wǒ xiǎng rǎn yí ge zìrán dīdiào de zōngsè, xiǎnde gèng yǒu jīngshen.', hl: '染', exVi: 'Tôi muốn nhuộm một màu nâu tự nhiên nhẹ nhàng cho trông tươi tắn hơn.', tip: 'rǎn (r- cong lưỡi, nửa thanh 3) + fà (thanh 4). Khi nói cụ thể màu hay dùng động từ “染”' },
          { zh: '护理', py: 'hùlǐ', hv: 'hộ lý', vi: 'Chăm sóc, dưỡng (tóc/da)', exZh: '经常烫染容易伤头发，平时要注意做护理。', exPy: 'Jīngcháng tàngrǎn róngyì shāng tóufa, píngshí yào zhùyì zuò hùlǐ.', exVi: 'Thường xuyên uốn nhuộm dễ hại tóc, bình thường phải chú ý dưỡng tóc.', tip: 'hù (thanh 4) + lǐ (thanh 3 trầm)' },
          { zh: '发型', py: 'fàxíng', hv: 'phát hình', vi: 'Kiểu tóc', exZh: '换了一个清爽的新发型，整个人的气质都不一样了！', exPy: 'Huànle yí ge qīngshuǎng de xīn fàxíng, zhěnggè rén de qìzhì dōu bù yíyàng le!', exVi: 'Đổi sang kiểu tóc mới gọn gàng xong, khí chất cả người khác hẳn luôn!', tip: 'fà (thanh 4) + xíng (x- âm mặt lưỡi, thanh 2 đi lên)' },
          { zh: '搭配', py: 'dāpèi', vi: 'Phối đồ, kết hợp', exZh: '白色衬衫搭配浅蓝色牛仔裤永远不会过时。', exPy: 'Báisè chènshān dāpèi qiǎnlánsè niúzǎikù yǒngyuǎn bú huì guòshí.', exVi: 'Áo sơ mi trắng phối cùng quần bò xanh nhạt chẳng bao giờ lỗi mốt.', tip: 'dā (thanh 1 ngang cao) + pèi (p- bật hơi, thanh 4)' },
          { zh: '风格', py: 'fēnggé', hv: 'phong cách', vi: 'Phong cách', exZh: '比起太复杂的款式，我更喜欢温柔舒适的风格。', exPy: 'Bǐqǐ tài fùzá de kuǎnshì, wǒ gèng xǐhuan wēnróu shūshì de fēnggé.', exVi: 'So với kiểu cầu kỳ, tôi thích phong cách nhẹ nhàng thoải mái hơn.', tip: 'fēng (thanh 1) + gé (thanh 2 đi lên)' },
          { zh: '简约', py: 'jiǎnyuē', hv: 'giản ước', vi: 'Tối giản, thanh lịch', exZh: '她的穿搭风格非常简约，但细节很有品味。', exPy: 'Tā de chuāndā fēnggé fēicháng jiǎnyuē, dàn xìjié hěn yǒu pǐnwèi.', exVi: 'Phong cách phối đồ của cô ấy rất tối giản nhưng chi tiết lại vô cùng có gu.', tip: 'jiǎn (nửa thanh 3) + yuē (tròn môi, thanh 1 ngang cao)' },
          { zh: '防晒', py: 'fángshài', hv: 'phòng sái', vi: 'Chống nắng', exZh: '夏天太阳特别毒，出门前一定要涂好防晒霜。', exPy: 'Xiàtiān tàiyáng tèbié dú, chūmén qián yídìng yào túhǎo fángshàishuāng.', exVi: 'Mùa hè nắng rất gắt, trước khi ra ngoài nhất định phải bôi kem chống nắng.', tip: 'fáng (thanh 2) + shài (sh- cong lưỡi, thanh 4)' },
          { zh: '护肤', py: 'hùfū', hv: 'hộ phu', vi: 'Chăm sóc da (skincare)', exZh: '做好清洁和保湿，就是日常护肤最关键的步骤。', exPy: 'Zuòhǎo qīngjié hé bǎoshī, jiùshì rìcháng hùfū zuì guānjiàn de bùzhòu.', exVi: 'Làm sạch và dưỡng ẩm tốt chính là bước quan trọng nhất của việc chăm sóc da hàng ngày.', tip: 'hù (thanh 4) + fū (thanh 1 ngang cao)' }
        ] },
        { id: 'm15l1', zh: '沟通发型', vi: 'Trao đổi kiểu tóc', items: [
          ['头发有点儿长了，周末想去理发店修剪一下。', 'Tóufa yǒudiǎnr cháng le, zhōumò xiǎng qù lǐfàdiàn xiūjiǎn yíxià.', 'Tóc hơi dài rồi, cuối tuần tôi muốn ra tiệm cắt tóc tỉa lại chút.', '✂️'],
          ['请帮我把刘海稍微剪短一点儿，不要遮住眼睛。', 'Qǐng bāng wǒ bǎ liúhǎi shāowēi jiǎnduǎn yìdiǎnr, bú yào zhēzhù yǎnjing.', 'Làm phiền cắt ngắn tóc mái giúp tôi một chút, đừng để che mắt.', '💇'],
          ['后面的长度保留不动，只要打薄一点儿就行。', 'Hòumiàn de chángdù bǎoliú bú dòng, zhǐyào dǎbáo yìdiǎnr jiù xíng.', 'Độ dài phía sau giữ nguyên, chỉ cần tỉa mỏng đi một chút là được.', '📏'],
          ['我想剪成这张照片里的样子，您看适合我的脸型吗？', 'Wǒ xiǎng jiǎnchéng zhè zhāng zhàopiàn lǐ de yàngzi, nín kàn shìhé wǒ de liǎnxíng ma?', 'Tôi muốn cắt giống kiểu trong ảnh này, anh/chị xem có hợp khuôn mặt tôi không?', '📸'],
          ['换了一个清爽的新发型，整个人的气质都不一样了！', 'Huànle yí ge qīngshuǎng de xīn fàxíng, zhěnggè rén de qìzhì dōu bù yíyàng le!', 'Đổi sang kiểu tóc mới gọn gàng xong, khí chất cả người khác hẳn luôn!', '✨']] },
        { id: 'm15l2', zh: '洗剪与护理', vi: 'Gội cắt & dưỡng tóc', items: [
          ['洗头的水温刚刚好，力度稍微轻一点儿更舒服。', 'Xǐtóu de shuǐwēn gānggāng hǎo, lìdù shāowēi qīng yìdiǎnr gèng shūfu.', 'Nhiệt độ nước gội đầu vừa vặn rồi, lực tay nhẹ hơn chút nữa thì càng dễ chịu.', '🫧'],
          ['我想染一个自然低调的棕色，显得更有精神。', 'Wǒ xiǎng rǎn yí ge zìrán dīdiào de zōngsè, xiǎnde gèng yǒu jīngshen.', 'Tôi muốn nhuộm một màu nâu tự nhiên nhẹ nhàng cho trông tươi tắn hơn.', '🎨'],
          ['经常烫染容易伤头发，平时要注意做护理。', 'Jīngcháng tàngrǎn róngyì shāng tóufa, píngshí yào zhùyì zuò hùlǐ.', 'Thường xuyên uốn nhuộm dễ hại tóc, bình thường phải chú ý dưỡng tóc.', '💆'],
          ['吹头发的时候别离头皮太近，以免头发变毛躁。', 'Chuī tóufa de shíhou bié lí tóupí tài jìn, yǐmiǎn tóufa biàn máozào.', 'Lúc sấy tóc đừng để sát da đầu quá kẻo tóc bị khô xơ.', '🌬️'],
          ['请问洗剪吹一共多少钱，需要提前预约吗？', 'Qǐngwèn xǐjiǎnchuī yígòng duōshao qián, xūyào tíqián yùyuē ma?', 'Xin hỏi gội cắt sấy trọn gói bao nhiêu tiền, có cần đặt lịch trước không?', '💵']] },
        { id: 'm15l3', zh: '日常穿搭', vi: 'Phối đồ hàng ngày', items: [
          ['白色衬衫搭配浅蓝色牛仔裤永远不会过时。', 'Báisè chènshān dāpèi qiǎnlánsè niúzǎikù yǒngyuǎn bú huì guòshí.', 'Áo sơ mi trắng phối cùng quần bò xanh nhạt chẳng bao giờ lỗi mốt.', '👔'],
          ['比起太复杂的款式，我更喜欢温柔舒适的风格。', 'Bǐqǐ tài fùzá de kuǎnshì, wǒ gèng xǐhuan wēnróu shūshì de fēnggé.', 'So với kiểu cầu kỳ, tôi thích phong cách nhẹ nhàng thoải mái hơn.', '🎀'],
          ['她的穿搭风格非常简约，但细节很有品味。', 'Tā de chuāndā fēnggé fēicháng jiǎnyuē, dàn xìjié hěn yǒu pǐnwèi.', 'Phong cách phối đồ của cô ấy rất tối giản nhưng chi tiết lại vô cùng có gu.', '👗'],
          ['配上一条精致的小项链，整体造型立刻亮眼多了。', 'Pèishang yì tiáo jīngzhì de xiǎo xiàngliàn, zhěngtǐ zàoxíng lìkè liàngyǎn duō le.', 'Phối thêm một sợi dây chuyền tinh tế giúp tổng thể nổi bật hơn hẳn.', '📿'],
          ['穿衣服最重要的是穿得自信、穿得自在。', 'Chuān yīfu zuì zhòngyào de shì chuān de zìxìn, chuān de zìzài.', 'Mặc đồ quan trọng nhất là mặc sao cho tự tin và thoải mái.', '💃']] },
        { id: 'm15l4', zh: '护肤与防晒', vi: 'Dưỡng da & chống nắng', items: [
          ['夏天太阳特别毒，出门前一定要涂好防晒霜。', 'Xiàtiān tàiyáng tèbié dú, chūmén qián yídìng yào túhǎo fángshàishuāng.', 'Mùa hè nắng rất gắt, trước khi ra ngoài nhất định phải bôi kem chống nắng.', '☀️'],
          ['做好清洁和保湿，就是日常护肤最关键的步骤。', 'Zuòhǎo qīngjié hé bǎoshī, jiùshì rìcháng hùfū zuì guānjiàn de bùzhòu.', 'Làm sạch và dưỡng ẩm tốt chính là bước quan trọng nhất của việc chăm sóc da hàng ngày.', '🧴'],
          ['我的皮肤比较敏感，挑护肤品要看清楚成分。', 'Wǒ de pífū bǐjiào mǐngǎn, tiāo hùfūpǐn yào kàn qīngchu chéngfèn.', 'Da tôi khá nhạy cảm nên chọn mỹ phẩm phải xem kỹ bảng thành phần.', '🌿'],
          ['晚上回家再累也要认真卸妆，不能带妆睡觉。', 'Wǎnshang huíjiā zài lèi yě yào rènzhēn xièzhuāng, bù néng dàizhuāng shuìjiào.', 'Tối về nhà dù mệt mấy cũng phải tẩy trang kỹ, không được để nguyên lớp trang điểm đi ngủ.', '🌙'],
          ['多喝水少熬夜，皮肤状态自然就会变好！', 'Duō hēshuǐ shǎo áoyè, pífū zhuàngtài zìrán jiù huì biànhǎo!', 'Uống nhiều nước, ít thức khuya thì làn da tự nhiên sẽ đẹp lên thôi!', '💧']] },
        { id: 'm15l5', zh: '理发店对话', vi: 'Đối thoại tiệm tóc (BOSS)', type: 'dialogue', npc: { name: 'Tony老师 · Nhà tạo mẫu Tony' },
          lines: [
            { npcZh: '您好，欢迎光临！今天想修剪一下，还是想换个新发型？', npcPy: 'Nín hǎo, huānyíng guānglín! Jīntiān xiǎng xiūjiǎn yíxià, háishi xiǎng huàn ge xīn fàxíng?', npcVi: 'Chào anh/chị ạ! Hôm nay anh/chị muốn tỉa gọn lại hay đổi sang kiểu tóc mới ạ?',
              answerZh: '我想保留后面的长度，把刘海剪短一点儿，再稍微打薄。', answerPy: 'Wǒ xiǎng bǎoliú hòumiàn de chángdù, bǎ liúhǎi jiǎnduǎn yìdiǎnr, zài shāowēi dǎbáo.', answerVi: 'Tôi muốn giữ độ dài phía sau, cắt ngắn phần mái một chút và tỉa mỏng nhẹ.',
              distractors: ['我想剪成这张照片里的样子，您看适合我的脸型吗？', '换了一个清爽的新发型，整个人的气质都不一样了！', '配上一条精致的小项链，整体造型立刻亮眼多了。'] },
            { npcZh: '明白！先请这边洗头。水温还可以吗，会不会太烫？', npcPy: 'Míngbai! Xiān qǐng zhèbiān xǐtóu. Shuǐwēn hái kěyǐ ma, huì bu huì tài tàng?', npcVi: 'Dạ rõ ạ! Mời anh/chị qua đây gội đầu trước. Nhiệt độ nước ổn không ạ, có nóng quá không?',
              answerZh: '水温刚刚好，按摩力度稍微轻一点儿就更舒服了。', answerPy: 'Shuǐwēn gānggāng hǎo, ànmó lìdù shāowēi qīng yìdiǎnr jiù gèng shūfu le.', answerVi: 'Nước vừa vặn lắm rồi, lực mát-xa nhẹ hơn chút nữa thì càng thoải mái ạ.',
              distractors: ['我想剪成这张照片里的样子，您看适合我的脸型吗？', '换了一个清爽的新发型，整个人的气质都不一样了！', '做好清洁和保湿，就是日常护肤最关键的步骤。'] },
            { npcZh: '好的！您的发质偏干，剪完后要不要顺便做一次护理，或者染个温柔的棕色？', npcPy: 'Hǎo de! Nín de fàzhì piāngān, jiǎnwán hòu yào bu yào shùnbiàn zuò yí cì hùlǐ, huòzhě rǎn ge wēnróu de zōngsè?', npcVi: 'Dạ vâng! Tóc anh/chị hơi khô, cắt xong anh/chị có muốn hấp dưỡng một lần hay nhuộm nâu nhẹ không ạ?',
              answerZh: '这次先不染发，顺便做一次基础护理吧，平时也想好好保养。', answerPy: 'Zhè cì xiān bù rǎnfà, shùnbiàn zuò yí cì jīchǔ hùlǐ ba, píngshí yě xiǎng hǎohǎo bǎoyǎng.', answerVi: 'Lần này tôi chưa nhuộm đâu, làm một lần dưỡng cơ bản thôi vì tôi cũng muốn chăm tóc hơn.',
              distractors: ['不好意思，我刚才听清楚了，做好清洁和保湿，就是日常护肤最关键的步骤。', '其实我平时一直都很注意，请帮我把刘海稍微剪短一点儿，不要遮住眼睛。', '头发有点儿长了，周末想去理发店修剪一下。'] },
            { npcZh: '剪好了！您照照镜子看看，这个清爽的发型满意吗？', npcPy: 'Jiǎnhǎo le! Nín zhàozhao jìngzi kànkan, zhège qīngshuǎng de fàxíng mǎnyì ma?', npcVi: 'Cắt xong rồi ạ! Anh/chị soi gương xem thử kiểu tóc gọn gàng này đã ưng ý chưa ạ?',
              answerZh: '太好看了，特别显精神！请问洗剪吹加护理一共多少钱？', answerPy: 'Tài hǎokàn le, tèbié xiǎn jīngshen! Qǐngwèn xǐjiǎnchuī jiā hùlǐ yígòng duōshao qián?', answerVi: 'Đẹp quá, trông tươi tắn hẳn! Xin hỏi gội cắt sấy kèm dưỡng tổng cộng bao nhiêu tiền ạ?',
              distractors: ['其实我平时一直都很注意，夏天太阳特别毒，出门前一定要涂好防晒霜。', '谢谢您的热心提醒和帮助，我想染一个自然低调的棕色，显得更有精神。', '后面的长度保留不动，只要打薄一点儿就行。'] }
          ] }
      ]
    },
    {
      id: 'm16', zh: '电影与娱乐', vi: 'Điện ảnh & Giải trí', theme: 'cinema', tag: '娱乐 · Giải trí',
      levels: [
        { id: 'm16v', zh: '高频词语跟读', vi: '10 từ & cụm từ cốt lõi', type: 'vocab', words: [
          { zh: '剧情', py: 'jùqíng', hv: 'kịch tình', vi: 'Cốt truyện, tình tiết', exZh: '这部电影的剧情反转太精彩了，全程没有冷场。', exPy: 'Zhè bù diànyǐng de jùqíng fǎnzhuǎn tài jīngcǎi le, quánchéng méiyǒu lěngchǎng.', exVi: 'Tình tiết bẻ lái của bộ phim này quá xuất sắc, xem suốt không chán phút nào.', tip: 'jù (j- âm mặt lưỡi + ü tròn môi, thanh 4) + qíng (q- bật hơi, thanh 2)' },
          { zh: '主演', py: 'zhǔyǎn', hv: 'chủ diễn', vi: 'Diễn viên chính', exZh: '两位主演的演技都很自然，让观众很容易代入。', exPy: 'Liǎng wèi zhǔyǎn de yǎnjì dōu hěn zìrán, ràng guānzhòng hěn róngyì dàirù.', exVi: 'Diễn xuất của hai diễn viên chính đều rất tự nhiên, khiến khán giả dễ nhập tâm.', tip: '2 thanh 3 đi liền → đọc thành zhúyǎn (thanh 2 + thanh 3)' },
          { zh: '字幕', py: 'zìmù', hv: 'tự mạc', vi: 'Phụ đề', exZh: '看中文电影时打开中文字幕，对练听力特别有帮助。', exPy: 'Kàn Zhōngwén diànyǐng shí dǎkāi Zhōngwén zìmù, duì liàn tīnglì tèbié yǒu bāngzhù.', exVi: 'Xem phim Trung Quốc bật phụ đề tiếng Trung cực kỳ có ích cho việc luyện nghe.', tip: 'zì (z- đầu lưỡi thẳng, thanh 4) + mù (thanh 4 dứt khoát)' },
          { zh: '预告片', py: 'yùgàopiàn', vi: 'Trailer, đoạn giới thiệu phim', exZh: '我光看预告片就被这部动画电影的画风吸引住了。', exPy: 'Wǒ guāng kàn yùgàopiàn jiù bèi zhè bù dònghuà diànyǐng de huàfēng xīyǐn zhù le.', exVi: 'Tôi mới xem trailer thôi đã bị nét vẽ của bộ phim hoạt hình này thu hút rồi.', tip: 'yù (ü tròn môi, thanh 4) + gào (thanh 4) + piàn (p- bật hơi, thanh 4)' },
          { zh: '选座', py: 'xuǎnzuò', vi: 'Chọn chỗ ngồi', exZh: '周末观影人多，最好提前在手机上买票选座。', exPy: 'Zhōumò guānyǐng rén duō, zuìhǎo tíqián zài shǒujī shang mǎipiào xuǎnzuò.', exVi: 'Cuối tuần đi xem phim đông lắm, tốt nhất nên đặt vé chọn ghế trước trên điện thoại.', tip: 'xuǎn (x- âm mặt lưỡi + ü tròn môi, nửa thanh 3) + zuò (thanh 4)' },
          { zh: '演唱会', py: 'yǎnchànghuì', hv: 'diễn xướng hội', vi: 'Buổi hòa nhạc, concert', exZh: '我抢到了偶像演唱会的门票，开心得一晚上没睡着！', exPy: 'Wǒ qiǎngdào le ǒuxiàng yǎnchànghuì de ménpiào, kāixīn de yì wǎnshang méi shuìzháo!', exVi: 'Tôi săn được vé concert của thần tượng rồi, vui đến mức cả đêm không ngủ được!', tip: 'yǎn (nửa thanh 3) + chàng (ch- cong lưỡi bật hơi, thanh 4) + huì (thanh 4)' },
          { zh: '展览', py: 'zhǎnlǎn', hv: 'triển lãm', vi: 'Triển lãm', exZh: '美术馆最近新开了一个摄影展览，周末一起去逛逛吧！', exPy: 'Měishùguǎn zuìjìn xīnkāi le yí ge shèyǐng zhǎnlǎn, zhōumò yìqǐ qù guàngguang ba!', exVi: 'Bảo tàng mỹ thuật mới mở một triển lãm nhiếp ảnh, cuối tuần đi dạo xem cùng nhau nhé!', tip: '2 thanh 3 đi liền → đọc thành zhánlǎn (zh- cong lưỡi)' },
          { zh: '门票', py: 'ménpiào', hv: 'môn phiếu', vi: 'Vé vào cửa', exZh: '请问学生证买展览门票可以享受半价优惠吗？', exPy: 'Qǐngwèn xuéshengzhèng mǎi zhǎnlǎn ménpiào kěyǐ xiǎngshòu bànjià yōuhuì ma?', exVi: 'Xin hỏi dùng thẻ sinh viên mua vé vào cửa triển lãm có được giảm nửa giá không?', tip: 'mén (thanh 2 đi lên) + piào (p- bật hơi, thanh 4)' },
          { zh: '感动', py: 'gǎndòng', hv: 'cảm động', vi: 'Cảm động', exZh: '影片结尾的那段音乐响起时，全场观众都感动得鼓掌。', exPy: 'Yǐngpiàn jiéwěi de nà duàn yīnyuè xiǎngqǐ shí, quánchǎng guānzhòng dōu gǎndòng de gǔzhǎng.', exVi: 'Khi đoạn nhạc cuối phim vang lên, cả rạp đều cảm động vỗ tay rào rào.', tip: 'gǎn (nửa thanh 3) + dòng (thanh 4 rõ ràng)' },
          { zh: '推荐', py: 'tuījiàn', hv: 'thôi tiến', vi: 'Giới thiệu, đề xuất', exZh: '你最近有没有什么轻松有趣的中文综艺可以推荐给我？', exPy: 'Nǐ zuìjìn yǒu méiyǒu shénme qīngsōng yǒuqù de Zhōngwén zōngyì kěyǐ tuījiàn gěi wǒ?', exVi: 'Gần đây bạn có show giải trí tiếng Trung nào nhẹ nhàng thú vị để giới thiệu cho mình không?', tip: 'tuī (t- bật hơi, thanh 1) + jiàn (j- âm mặt lưỡi, thanh 4)' }
        ] },
        { id: 'm16l1', zh: '买票与选座', vi: 'Mua vé & chọn ghế', items: [
          ['周末观影人多，最好提前在手机上买票选座。', 'Zhōumò guānyǐng rén duō, zuìhǎo tíqián zài shǒujī shang mǎipiào xuǎnzuò.', 'Cuối tuần đi xem phim đông lắm, tốt nhất nên đặt vé chọn ghế trước trên điện thoại.', '🎟️'],
          ['我光看预告片就被这部动画电影的画风吸引住了。', 'Wǒ guāng kàn yùgàopiàn jiù bèi zhè bù dònghuà diànyǐng de huàfēng xīyǐn zhù le.', 'Tôi mới xem trailer thôi đã bị nét vẽ của bộ phim hoạt hình này thu hút rồi.', '🎬'],
          ['中间靠后一点儿的位置视野最好，脖子也不累。', 'Zhōngjiān kàohòu yìdiǎnr de wèizhi shìyě zuìhǎo, bózi yě bú lèi.', 'Ghế ở giữa hơi lùi về sau một chút tầm nhìn đẹp nhất mà cổ cũng đỡ mỏi.', '💺'],
          ['取票机就在大厅右侧，扫一下二维码就能出票。', 'Qǔpiàojī jiù zài dàtīng yòucè, sǎo yíxià èrwéimǎ jiù néng chūpiào.', 'Máy lấy vé nằm ngay bên phải sảnh, quét mã QR một cái là in vé ra ngay.', '📲'],
          ['开场前记得把手机调成静音，别影响别人看电影。', 'Kāichǎng qián jìde bǎ shǒujī tiáochéng jìngyīn, bié yǐngxiǎng biérén kàn diànyǐng.', 'Trước khi chiếu nhớ chuyển điện thoại sang im lặng để khỏi làm phiền người khác nhé.', '🔕']] },
        { id: 'm16l2', zh: '观影与评价', vi: 'Xem phim & cảm nhận', items: [
          ['这部电影的剧情反转太精彩了，全程没有冷场。', 'Zhè bù diànyǐng de jùqíng fǎnzhuǎn tài jīngcǎi le, quánchéng méiyǒu lěngchǎng.', 'Tình tiết bẻ lái của bộ phim này quá xuất sắc, xem suốt không chán phút nào.', '🍿'],
          ['两位主演的演技都很自然，让观众很容易代入。', 'Liǎng wèi zhǔyǎn de yǎnjì dōu hěn zìrán, ràng guānzhòng hěn róngyì dàirù.', 'Diễn xuất của hai diễn viên chính đều rất tự nhiên, khiến khán giả dễ nhập tâm.', '🎭'],
          ['看中文电影时打开中文字幕，对练听力特别有帮助。', 'Kàn Zhōngwén diànyǐng shí dǎkāi Zhōngwén zìmù, duì liàn tīnglì tèbié yǒu bāngzhù.', 'Xem phim Trung Quốc bật phụ đề tiếng Trung cực kỳ có ích cho việc luyện nghe.', '💬'],
          ['影片结尾的那段音乐响起时，全场观众都感动得鼓掌。', 'Yǐngpiàn jiéwěi de nà duàn yīnyuè xiǎngqǐ shí, quánchǎng guānzhòng dōu gǎndòng de gǔzhǎng.', 'Khi đoạn nhạc cuối phim vang lên, cả rạp đều cảm động vỗ tay rào rào.', '👏'],
          ['片尾还有彩蛋呢，先别着急走，再坐两分钟吧！', 'Piànwěi hái yǒu cǎidàn ne, xiān bié zháojí zǒu, zài zuò liǎng fēnzhōng ba!', 'Cuối phim còn có đoạn after-credit đấy, đừng vội về, ngồi thêm hai phút nữa nhé!', '🎁']] },
        { id: 'm16l3', zh: '音乐与演出', vi: 'Âm nhạc & biểu diễn', items: [
          ['我抢到了偶像演唱会的门票，开心得一晚上没睡着！', 'Wǒ qiǎngdào le ǒuxiàng yǎnchànghuì de ménpiào, kāixīn de yì wǎnshang méi shuìzháo!', 'Tôi săn được vé concert của thần tượng rồi, vui đến mức cả đêm không ngủ được!', '🎤'],
          ['现场音响效果特别震撼，大家跟着一起大合唱。', 'Xiànchǎng yīnxiǎng xiàoguǒ tèbié zhènhàn, dàjiā gēnzhe yìqǐ dàhéchàng.', 'Âm thanh trực tiếp cực kỳ đã tai, mọi người cùng hòa giọng hát theo.', '🎵'],
          ['音乐会散场的时候人流量大，我们提前约好集合点吧。', 'Yīnyuèhuì sànchǎng de shíhou rénliúliàng dà, wǒmen tíqián yuēhǎo jíhédiǎn ba.', 'Lúc tan buổi hòa nhạc đông người lắm, mình hẹn sẵn điểm tập trung trước nhé.', '📍'],
          ['这首插曲的旋律太温柔了，我单曲循环了一整天。', 'Zhè shǒu chāqǔ de xuánlǜ tài wēnróu le, wǒ dānqǔ xúnhuán le yì zhěngtiān.', 'Giai điệu bài nhạc phim này dịu dàng quá, mình nghe lặp đi lặp lại suốt cả ngày.', '🎧'],
          ['你最近有没有什么轻松有趣的中文综艺可以推荐给我？', 'Nǐ zuìjìn yǒu méiyǒu shénme qīngsōng yǒuqù de Zhōngwén zōngyì kěyǐ tuījiàn gěi wǒ?', 'Gần đây bạn có show giải trí tiếng Trung nào nhẹ nhàng thú vị để giới thiệu cho mình không?', '📺']] },
        { id: 'm16l4', zh: '看展与周末休闲', vi: 'Xem triển lãm & giải trí cuối tuần', items: [
          ['美术馆最近新开了一个摄影展览，周末一起去逛逛吧！', 'Měishùguǎn zuìjìn xīnkāi le yí ge shèyǐng zhǎnlǎn, zhōumò yìqǐ qù guàngguang ba!', 'Bảo tàng mỹ thuật mới mở một triển lãm nhiếp ảnh, cuối tuần đi dạo xem cùng nhau nhé!', '🖼️'],
          ['请问学生证买展览门票可以享受半价优惠吗？', 'Qǐngwèn xuéshengzhèng mǎi zhǎnlǎn ménpiào kěyǐ xiǎngshòu bànjià yōuhuì ma?', 'Xin hỏi dùng thẻ sinh viên mua vé vào cửa triển lãm có được giảm nửa giá không?', '🪪'],
          ['展厅里面可以拍照，不过请记得关闭闪光灯。', 'Zhǎntīng lǐmiàn kěyǐ pāizhào, búguò qǐng jìde guānbì shǎnguāngdēng.', 'Bên trong phòng triển lãm được chụp ảnh, nhưng xin nhớ tắt đèn flash ạ.', '📷'],
          ['和朋友们玩一局桌游，既能放松又能练中文表达。', 'Hé péngyoumen wán yì jú zhuōyóu, jì néng fàngsōng yòu néng liàn Zhōngwén biǎodá.', 'Chơi một ván boardgame cùng bạn bè vừa thư giãn vừa luyện diễn đạt tiếng Trung.', '🎲'],
          ['辛苦工作了一整周，周末好好看场电影犒劳自己吧！', 'Xīnkǔ gōngzuò le yì zhěngzhōu, zhōumò hǎohǎo kàn chǎng diànyǐng kàoláo zìjǐ ba!', 'Làm việc vất vả cả tuần rồi, cuối tuần đi xem một bộ phim hay tự thưởng cho bản thân thôi!', '🌟']] },
        { id: 'm16l5', zh: '影院购票对话', vi: 'Đối thoại rạp chiếu phim (BOSS)', type: 'dialogue', npc: { name: '售票员小晴 · Nhân viên rạp Tiểu Tình' },
          lines: [
            { npcZh: '您好！请问您想看哪部电影？今天下午三点还有一场新上映的动画片。', npcPy: 'Nín hǎo! Qǐngwèn nín xiǎng kàn nǎ bù diànyǐng? Jīntiān xiàwǔ sāndiǎn hái yǒu yì chǎng xīn shàngyìng de dònghuàpiàn.', npcVi: 'Chào anh/chị ạ! Anh/chị muốn xem phim nào ạ? 3 giờ chiều nay còn một suất phim hoạt hình mới ra mắt ạ.',
              answerZh: '我光看预告片就被吸引了，就买三点那场的两张票吧，有没有中文字幕？', answerPy: 'Wǒ guāng kàn yùgàopiàn jiù bèi xīyǐn le, jiù mǎi sāndiǎn nà chǎng de liǎng zhāng piào ba, yǒu méiyǒu Zhōngwén zìmù?', answerVi: 'Mới xem trailer tôi đã bị cuốn hút rồi, cho tôi mua hai vé suất 3 giờ nhé, phim có phụ đề tiếng Trung không ạ?',
              distractors: ['音乐会散场的时候人流量大，我们提前约好集合点吧。', '影片结尾的那段音乐响起时，全场观众都感动得鼓掌。', '美术馆最近新开了一个摄影展览，周末一起去逛逛吧！'] },
            { npcZh: '有的，全程都有清晰的中文字幕！您看屏幕上绿色的座位都可以选，想坐哪一排？', npcPy: 'Yǒu de, quánchéng dōu yǒu qīngxī de Zhōngwén zìmù! Nín kàn píngmù shang lǜsè de zuòwèi dōu kěyǐ xuǎn, xiǎng zuò nǎ yì pái?', npcVi: 'Dạ có ạ, suốt phim đều có phụ đề tiếng Trung rõ nét! Anh/chị xem các ghế màu xanh trên màn hình đều chọn được, anh/chị muốn ngồi hàng nào ạ?',
              answerZh: '请帮我选中间靠后一点儿的两个连座，视野最好，脖子也不累。', answerPy: 'Qǐng bāng wǒ xuǎn zhōngjiān kàohòu yìdiǎnr de liǎng ge liánzuò, shìyě zuìhǎo, bózi yě bú lèi.', answerVi: 'Nhờ bạn chọn giúp hai ghế liền nhau ở giữa hơi lùi về sau một chút, tầm nhìn đẹp nhất mà đỡ mỏi cổ.',
              distractors: ['对了，我还想顺便问一下，你最近有没有什么轻松有趣的中文综艺可以推荐给我？', '如果时间来得及的话，我觉得看中文电影时打开中文字幕，对练听力特别有帮助。', '我抢到了偶像演唱会的门票，开心得一晚上没睡着！'] },
            { npcZh: '选好了，七排八座和九座！需要配一份爆米花套餐吗？凭学生证门票还能打折哦。', npcPy: 'Xuǎnhǎo le, qī pái bā zuò hé jiǔ zuò! Xūyào pèi yí fèn bàomǐhuā tàocān ma? Píng xuéshengzhèng ménpiào hái néng dǎzhé o.', npcVi: 'Chọn xong rồi ạ, hàng 7 ghế 8 và 9! Anh/chị có muốn kèm một combo bắp rang không ạ? Có thẻ sinh viên vé còn được giảm giá nữa đấy ạ.',
              answerZh: '太好了，我正好带了学生证！再来一份中份爆米花和两杯可乐。', answerPy: 'Tài hǎo le, wǒ zhènghǎo dài le xuéshengzhèng! Zài lái yí fèn zhōngfèn bàomǐhuā hé liǎng bēi kělè.', answerVi: 'Tuyệt quá, tôi có mang sẵn thẻ sinh viên đây! Cho thêm một bắp cỡ vừa và hai ly nước ngọt nữa nhé.',
              distractors: ['如果时间来得及的话，我觉得辛苦工作了一整周，周末好好看场电影犒劳自己吧！', '没问题，今天正好有空，所以和朋友们玩一局桌游，既能放松又能练中文表达。', '我光看预告片就被这部动画电影的画风吸引住了。'] },
            { npcZh: '这是您的电影票和取餐号，在三号厅检票。这部片子口碑特别好，片尾还有彩蛋哦！', npcPy: 'Zhè shì nín de diànyǐngpiào hé qǔcānhào, zài sānhàotīng jiǎnpiào. Zhè bù piānzi kǒubēi tèbié hǎo, piànwěi hái yǒu cǎidàn o!', npcVi: 'Đây là vé phim và phiếu lấy đồ ăn của anh/chị, soát vé tại phòng chiếu số 3 ạ. Phim này được khen lắm, cuối phim còn có đoạn thưởng nữa đấy ạ!',
              answerZh: '谢谢提醒！那我一定看到最后，希望剧情和音乐都同样精彩。', answerPy: 'Xièxie tíxǐng! Nà wǒ yídìng kàndào zuìhòu, xīwàng jùqíng hé yīnyuè dōu tóngyàng jīngcǎi.', answerVi: 'Cảm ơn bạn đã nhắc nhé! Vậy chắc chắn tôi sẽ xem đến cuối cùng, hy vọng cả cốt truyện lẫn âm nhạc đều xuất sắc.',
              distractors: ['没问题，今天正好有空，所以这首插曲的旋律太温柔了，我单曲循环了一整天。', '不好意思，我刚才听清楚了，开场前记得把手机调成静音，别影响别人看电影。', '现场音响效果特别震撼，大家跟着一起大合唱。'] }
          ] }
      ]
    },
    {
      id: 'm17', zh: '宠物与自然', vi: 'Thú cưng & Thiên nhiên', theme: 'pet', tag: '自然 · Thiên nhiên',
      levels: [
        { id: 'm17v', zh: '高频词语跟读', vi: '10 từ & cụm từ cốt lõi', type: 'vocab', words: [
          { zh: '领养', py: 'lǐngyǎng', hv: 'lĩnh dưỡng', vi: 'Nhận nuôi (thú cưng)', exZh: '越来越多人支持用领养代替购买，给流浪动物一个家。', exPy: 'Yuèláiyuè duō rén zhīchí yòng lǐngyǎng dàitì gòumǎi, gěi liúlàng dòngwù yí ge jiā.', exVi: 'Ngày càng nhiều người ủng hộ nhận nuôi thay vì mua, cho động vật lang thang một mái nhà.', tip: '2 thanh 3 đi liền → đọc thành língyǎng (thanh 2 + thanh 3)' },
          { zh: '猫粮', py: 'māoliáng', vi: 'Thức ăn cho mèo', exZh: '家里的猫粮快吃完了，下班顺路去宠物店买一袋。', exPy: 'Jiālǐ de māoliáng kuài chīwán le, xiàbān shùnlù qù chǒngwùdiàn mǎi yí dài.', exVi: 'Hạt cho mèo ở nhà sắp hết rồi, tan làm tiện đường ghé tiệm thú cưng mua một túi.', tip: 'māo (thanh 1 ngang cao) + liáng (thanh 2 đi lên)' },
          { zh: '遛狗', py: 'liùgǒu', vi: 'Dắt chó đi dạo', exZh: '每天早晚下楼遛狗半小时，它就会特别开心。', exPy: 'Měitiān zǎowǎn xiàlóu liùgǒu bàn xiǎoshí, tā jiù huì tèbié kāixīn.', exVi: 'Mỗi ngày sáng tối dắt cún xuống nhà đi dạo nửa tiếng là nó vui lắm.', tip: 'liù (thanh 4 dứt khoát) + gǒu (thanh 3 trầm)' },
          { zh: '疫苗', py: 'yìmiáo', hv: 'dịch miêu', vi: 'Vắc-xin (tiêm phòng)', exZh: '养宠物一定要按时带它去医院打疫苗和驱虫。', exPy: 'Yǎng chǒngwù yídìng yào ànshí dài tā qù yīyuàn dǎ yìmiáo hé qūchóng.', exVi: 'Nuôi thú cưng nhất định phải đưa bé đi tiêm vắc-xin và tẩy giun đúng lịch.', tip: 'yì (thanh 4) + miáo (thanh 2 đi lên)' },
          { zh: '乖巧', py: 'guāiqiǎo', vi: 'Ngoan ngoãn, dễ thương', exZh: '这只小橘猫非常乖巧，从来不乱抓家里的沙发。', exPy: 'Zhè zhī xiǎo júmāo fēicháng guāiqiǎo, cónglái bú luàn zhuā jiālǐ de shāfā.', exVi: 'Bé mèo mướp vàng này cực kỳ ngoan ngoãn, chẳng bao giờ cào bậy sofa trong nhà.', tip: 'guāi (thanh 1) + qiǎo (q- âm mặt lưỡi bật hơi, thanh 3)' },
          { zh: '陪伴', py: 'péibàn', hv: 'bồi bạn', vi: 'Ở bên, bầu bạn', exZh: '下班回到家有小猫在门口迎接，它的陪伴特别治愈。', exPy: 'Xiàbān huídào jiā yǒu xiǎomāo zài ménkǒu yíngjiē, tā de péibàn tèbié zhìyù.', exVi: 'Tan làm về nhà có bé mèo ra cửa đón, sự bầu bạn của bé chữa lành vô cùng.', tip: 'péi (p- bật hơi, thanh 2) + bàn (thanh 4)' },
          { zh: '植物', py: 'zhíwù', hv: 'thực vật', vi: 'Cây cối, thực vật', exZh: '我在阳台上养了几盆绿色植物，整个房间都有生机。', exPy: 'Wǒ zài yángtái shang yǎngle jǐ pén lǜsè zhíwù, zhěnggè fángjiān dōu yǒu shēngjī.', exVi: 'Tôi trồng mấy chậu cây xanh ngoài ban công, cả căn phòng tràn đầy sức sống.', tip: 'zhí (zh- cong lưỡi, thanh 2) + wù (thanh 4)' },
          { zh: '浇水', py: 'jiāoshuǐ', vi: 'Tưới nước', exZh: '多肉植物不能天天浇水，等土壤干透了再浇更好。', exPy: 'Duōròu zhíwù bù néng tiāntiān jiāoshuǐ, děng tǔrǎng gāntòu le zài jiāo gèng hǎo.', exVi: 'Cây sen đá không được tưới nước mỗi ngày, đợi đất khô hẳn rồi tưới sẽ tốt hơn.', tip: 'jiāo (j- âm mặt lưỡi, thanh 1) + shuǐ (sh- cong lưỡi, thanh 3)' },
          { zh: '环保', py: 'huánbǎo', hv: 'hoàn bảo', vi: 'Bảo vệ môi trường', exZh: '逛超市时自带布袋，既方便又能为环保出份力。', exPy: 'Guàng chāoshì shí zìdài bùdài, jì fāngbiàn yòu néng wèi huánbǎo chū fèn lì.', exVi: 'Đi siêu thị tự mang túi vải vừa tiện lợi vừa góp phần bảo vệ môi trường.', tip: 'huán (thanh 2 đi lên) + bǎo (thanh 3 trầm)' },
          { zh: '分类', py: 'fēnlèi', hv: 'phân loại', vi: 'Phân loại (rác)', exZh: '把塑料瓶和厨余垃圾做好分类，其实一点儿都不麻烦。', exPy: 'Bǎ sùliàopíng hé chúyú lājī zuòhǎo fēnlèi, qíshí yìdiǎnr dōu bù máfan.', exVi: 'Phân loại chai nhựa và rác hữu cơ gọn gàng thật ra chẳng hề phiền phức chút nào.', tip: 'fēn (thanh 1 ngang cao) + lèi (thanh 4 dứt khoát)' }
        ] },
        { id: 'm17l1', zh: '萌宠日常', vi: 'Chăm sóc thú cưng', items: [
          ['越来越多人支持用领养代替购买，给流浪动物一个家。', 'Yuèláiyuè duō rén zhīchí yòng lǐngyǎng dàitì gòumǎi, gěi liúlàng dòngwù yí ge jiā.', 'Ngày càng nhiều người ủng hộ nhận nuôi thay vì mua, cho động vật lang thang một mái nhà.', '🏠'],
          ['家里的猫粮快吃完了，下班顺路去宠物店买一袋。', 'Jiālǐ de māoliáng kuài chīwán le, xiàbān shùnlù qù chǒngwùdiàn mǎi yí dài.', 'Hạt cho mèo ở nhà sắp hết rồi, tan làm tiện đường ghé tiệm thú cưng mua một túi.', '🐱'],
          ['这只小橘猫非常乖巧，从来不乱抓家里的沙发。', 'Zhè zhī xiǎo júmāo fēicháng guāiqiǎo, cónglái bú luàn zhuā jiālǐ de shāfā.', 'Bé mèo mướp vàng này cực kỳ ngoan ngoãn, chẳng bao giờ cào bậy sofa trong nhà.', '🐾'],
          ['下班回到家有小猫在门口迎接，它的陪伴特别治愈。', 'Xiàbān huídào jiā yǒu xiǎomāo zài ménkǒu yíngjiē, tā de péibàn tèbié zhìyù.', 'Tan làm về nhà có bé mèo ra cửa đón, sự bầu bạn của bé chữa lành vô cùng.', '💕'],
          ['每天帮它梳一梳毛，不仅能减少掉毛还能增进感情。', 'Měitiān bāng tā shū yì shū máo, bùjǐn néng jiǎnshǎo diàomáo hái néng zēngjìn gǎnqíng.', 'Mỗi ngày chải lông cho bé không chỉ giảm rụng lông mà còn giúp gắn kết tình cảm.', '🪮']] },
        { id: 'm17l2', zh: '遛狗与健康', vi: 'Dắt cún dạo & sức khỏe', items: [
          ['每天早晚下楼遛狗半小时，它就会特别开心。', 'Měitiān zǎowǎn xiàlóu liùgǒu bàn xiǎoshí, tā jiù huì tèbié kāixīn.', 'Mỗi ngày sáng tối dắt cún xuống nhà đi dạo nửa tiếng là nó vui lắm.', '🐶'],
          ['出门遛狗一定要系好牵引绳，既安全又文明。', 'Chūmén liùgǒu yídìng yào jìhǎo qiānyǐnshéng, jì ānquán yòu wénmíng.', 'Ra ngoài dắt chó đi dạo nhất định phải đeo dây dắt, vừa an toàn vừa văn minh.', '🦮'],
          ['养宠物一定要按时带它去医院打疫苗和驱虫。', 'Yǎng chǒngwù yídìng yào ànshí dài tā qù yīyuàn dǎ yìmiáo hé qūchóng.', 'Nuôi thú cưng nhất định phải đưa bé đi tiêm vắc-xin và tẩy giun đúng lịch.', '💉'],
          ['狗狗不能吃巧克力、葡萄和洋葱，平时要注意收好。', 'Gǒugou bù néng chī qiǎokèlì, pútao hé yángcōng, píngshí yào zhùyì shōuhǎo.', 'Chó không được ăn sô-cô-la, nho và hành tây, bình thường phải nhớ cất kỹ.', '🚫'],
          ['宠物生病时不会说话，主人要细心观察它的精神状态。', 'Chǒngwù shēngbìng shí bú huì shuōhuà, zhǔrén yào xìxīn guānchá tā de jīngshen zhuàngtài.', 'Thú cưng lúc ốm không biết nói, chủ nuôi phải tinh ý quan sát tinh thần của bé.', '🩺']] },
        { id: 'm17l3', zh: '阳台绿植', vi: 'Trồng cây ngoài ban công', items: [
          ['我在阳台上养了几盆绿色植物，整个房间都有生机。', 'Wǒ zài yángtái shang yǎngle jǐ pén lǜsè zhíwù, zhěnggè fángjiān dōu yǒu shēngjī.', 'Tôi trồng mấy chậu cây xanh ngoài ban công, cả căn phòng tràn đầy sức sống.', '🪴'],
          ['多肉植物不能天天浇水，等土壤干透了再浇更好。', 'Duōròu zhíwù bù néng tiāntiān jiāoshuǐ, děng tǔrǎng gāntòu le zài jiāo gèng hǎo.', 'Cây sen đá không được tưới nước mỗi ngày, đợi đất khô hẳn rồi tưới sẽ tốt hơn.', '💧'],
          ['这盆茉莉花晒够了太阳，今天早上终于开花了！', 'Zhè pén mòlìhuā shàigòu le tàiyáng, jīntiān zǎoshang zhōngyú kāihuā le!', 'Chậu hoa nhài này phơi đủ nắng nên sáng nay cuối cùng đã nở hoa rồi!', '🌼'],
          ['周末去公园散步，听听鸟叫声，呼吸一下新鲜空气。', 'Zhōumò qù gōngyuán sànbù, tīngting niǎojiàoshēng, hūxī yíxià xīnxiān kōngqì.', 'Cuối tuần ra công viên đi dạo, nghe tiếng chim hót và hít thở không khí trong lành.', '🌳'],
          ['亲近大自然总能让人忘掉烦恼，心情一下子变轻松。', 'Qīnjìn dàzìrán zǒng néng ràng rén wàngdiào fánnǎo, xīnqíng yíxiàzi biàn qīngsōng.', 'Gần gũi thiên nhiên luôn giúp người ta quên hết muộn phiền, tâm trạng nhẹ nhõm hẳn.', '🍃']] },
        { id: 'm17l4', zh: '绿色环保生活', vi: 'Sống xanh bảo vệ môi trường', items: [
          ['逛超市时自带布袋，既方便又能为环保出份力。', 'Guàng chāoshì shí zìdài bùdài, jì fāngbiàn yòu néng wèi huánbǎo chū fèn lì.', 'Đi siêu thị tự mang túi vải vừa tiện lợi vừa góp phần bảo vệ môi trường.', '🛍️'],
          ['把塑料瓶和厨余垃圾做好分类，其实一点儿都不麻烦。', 'Bǎ sùliàopíng hé chúyú lājī zuòhǎo fēnlèi, qíshí yìdiǎnr dōu bù máfan.', 'Phân loại chai nhựa và rác hữu cơ gọn gàng thật ra chẳng hề phiền phức chút nào.', '♻️'],
          ['离开房间随手关灯关空调，既节约电费又低碳。', 'Líkāi fángjiān suíshǒu guāndēng guān kōngtiáo, jì jiéyuē diànfèi yòu dītàn.', 'Rời khỏi phòng tiện tay tắt đèn tắt điều hòa vừa tiết kiệm tiền điện vừa giảm khí thải.', '💡'],
          ['带自己的保温杯去买咖啡，很多店还会立减几块钱呢！', 'Dài zìjǐ de bǎowēnbēi qù mǎi kāfēi, hěn duō diàn hái huì lìjiǎn jǐ kuài qián ne!', 'Mang bình giữ nhiệt của mình đi mua cà phê, nhiều quán còn giảm ngay mấy tệ đấy!', '🥤'],
          ['保护地球不是一句口号，而是从每天的小习惯做起。', 'Bǎohù dìqiú búshì yí jù kǒuhào, érshì cóng měitiān de xiǎo xíguàn zuòqǐ.', 'Bảo vệ Trái Đất không phải khẩu hiệu suông mà bắt đầu từ những thói quen nhỏ mỗi ngày.', '🌍']] },
        { id: 'm17l5', zh: '宠物店对话', vi: 'Đối thoại tiệm thú cưng (BOSS)', type: 'dialogue', npc: { name: '店长小安 · Chủ tiệm Tiểu An' },
          lines: [
            { npcZh: '欢迎光临小安宠物店！您是想来买宠物用品，还是咨询领养信息呀？', npcPy: 'Huānyíng guānglín Xiǎo Ān chǒngwùdiàn! Nín shì xiǎng lái mǎi chǒngwù yòngpǐn, háishi zīxún lǐngyǎng xìnxī ya?', npcVi: 'Chào mừng anh/chị ghé tiệm thú cưng Tiểu An! Anh/chị đến mua đồ cho thú cưng hay muốn tìm hiểu nhận nuôi ạ?',
              answerZh: '我刚领养了一只特别乖巧的小橘猫，想来挑一袋营养好一点儿的猫粮。', answerPy: 'Wǒ gāng lǐngyǎng le yì zhī tèbié guāiqiǎo de xiǎo júmāo, xiǎng lái tiāo yí dài yíngyǎng hǎo yìdiǎnr de māoliáng.', answerVi: 'Tôi mới nhận nuôi một bé mèo mướp vàng ngoan lắm, muốn chọn một túi hạt dinh dưỡng tốt một chút ạ.',
              distractors: ['宠物生病时不会说话，主人要细心观察它的精神状态。', '把塑料瓶和厨余垃圾做好分类，其实一点儿都不麻烦。', '带自己的保温杯去买咖啡，很多店还会立减几块钱呢！'] },
            { npcZh: '真有爱心！这款幼猫粮配料很干净，适合三个月以上的小猫。它打过疫苗了吗？', npcPy: 'Zhēn yǒu àixīn! Zhè kuǎn yòumāoliáng pèiliào hěn gānjìng, shìhé sān ge yuè yǐshàng de xiǎomāo. Tā dǎguo yìmiáo le ma?', npcVi: 'Anh/chị thật giàu tình thương! Loại hạt mèo con này thành phần sạch lắm, hợp cho bé trên 3 tháng. Bé đã tiêm vắc-xin chưa ạ?',
              answerZh: '第一针刚打完，下个月还要按时带它去医院打下一针疫苗和驱虫。', answerPy: 'Dì-yī zhēn gāng dǎwán, xià ge yuè hái yào ànshí dài tā qù yīyuàn dǎ xià yì zhēn yìmiáo hé qūchóng.', answerVi: 'Bé mới tiêm mũi đầu xong, tháng sau tôi còn phải đưa bé đi tiêm mũi tiếp theo và tẩy giun đúng hẹn.',
              distractors: ['其实我平时一直都很注意，越来越多人支持用领养代替购买，给流浪动物一个家。', '谢谢您的热心提醒和帮助，保护地球不是一句口号，而是从每天的小习惯做起。', '我在阳台上养了几盆绿色植物，整个房间都有生机。'] },
            { npcZh: '您照顾得太周到了！除了猫粮，要不要再拿一把梳子？换季时每天梳毛能减少掉毛。', npcPy: 'Nín zhàogu de tài zhōudào le! Chúle māoliáng, yào bu yào zài ná yì bǎ shūzi? Huànjì shí měitiān shūmáo néng jiǎnshǎo diàomáo.', npcVi: 'Anh/chị chăm bé chu đáo quá! Ngoài hạt mèo, anh/chị có muốn lấy thêm một cây lược không ạ? Giao mùa chải lông mỗi ngày sẽ đỡ rụng lắm ạ.',
              answerZh: '好主意，来一把温和一点儿的梳子吧，平时帮它梳毛还能增进感情。', answerPy: 'Hǎo zhǔyi, lái yì bǎ wēnhé yìdiǎnr de shūzi ba, píngshí bāng tā shūmáo hái néng zēngjìn gǎnqíng.', answerVi: 'Ý hay đấy, cho tôi một cây lược mềm nhẹ nhé, bình thường chải lông cho bé cũng gắn kết tình cảm hơn.',
              distractors: ['谢谢您的热心提醒和帮助，亲近大自然总能让人忘掉烦恼，心情一下子变轻松。', '对了，我还想顺便问一下，周末去公园散步，听听鸟叫声，呼吸一下新鲜空气。', '狗狗不能吃巧克力、葡萄和洋葱，平时要注意收好。'] },
            { npcZh: '好的，猫粮和梳子都装好了！对了，您有自带环保袋吗，还是需要我帮您打包？', npcPy: 'Hǎo de, māoliáng hé shūzi dōu zhuānghǎo le! Duìle, nín yǒu zìdài huánbǎodài ma, háishi xūyào wǒ bāng nín dǎbāo?', npcVi: 'Dạ xong rồi, hạt mèo và lược đều sẵn sàng ạ! À anh/chị có mang sẵn túi vải bảo vệ môi trường không hay để em đóng túi giúp ạ?',
              answerZh: '我自带布袋了，不用塑料袋，既方便又能为环保出份力，谢谢店长！', answerPy: 'Wǒ zìdài bùdài le, búyòng sùliàodài, jì fāngbiàn yòu néng wèi huánbǎo chū fèn lì, xièxie diànzhǎng!', answerVi: 'Tôi có mang sẵn túi vải rồi, không cần túi ni-lông đâu, vừa tiện vừa góp phần bảo vệ môi trường, cảm ơn chủ tiệm nhé!',
              distractors: ['对了，我还想顺便问一下，下班回到家有小猫在门口迎接，它的陪伴特别治愈。', '如果时间来得及的话，我觉得每天帮它梳一梳毛，不仅能减少掉毛还能增进感情。', '多肉植物不能天天浇水，等土壤干透了再浇更好。'] }
          ] }
      ]
    },
    {
      id: 'm18', zh: '节日与习俗', vi: 'Lễ hội & Phong tục', theme: 'festival', tag: '文化 · Văn hóa',
      levels: [
        { id: 'm18v', zh: '高频词语跟读', vi: '10 từ & cụm từ cốt lõi', type: 'vocab', words: [
          { zh: '春节', py: 'Chūnjié', hv: 'Xuân tiết', vi: 'Tết Nguyên Đán', exZh: '春节是中国和越南都很重视的传统大节，到处张灯结彩。', exPy: 'Chūnjié shì Zhōngguó hé Yuènán dōu hěn zhòngshì de chuántǒng dàjié, dàochù zhāngdēng-jiécǎi.', exVi: 'Tết Nguyên Đán là ngày lễ truyền thống lớn mà cả Trung Quốc và Việt Nam đều rất coi trọng, khắp nơi treo đèn kết hoa.', tip: 'Chūn (ch- cong lưỡi bật hơi, thanh 1) + jié (j- âm mặt lưỡi, thanh 2)' },
          { zh: '团圆', py: 'tuányuán', hv: 'đoàn viên', vi: 'Đoàn viên, sum họp', exZh: '不管平时工作多忙，过年大家都盼着回家吃顿团圆饭。', exPy: 'Bùguǎn píngshí gōngzuò duō máng, guònián dàjiā dōu pànzhe huíjiā chī dùn tuányuánfàn.', exVi: 'Dù bình thường công việc bận rộn đến đâu, dịp Tết ai cũng mong về nhà ăn bữa cơm đoàn viên.', tip: 'tuán (t- bật hơi, thanh 2) + yuán (tròn môi, thanh 2 đi lên)' },
          { zh: '红包', py: 'hóngbāo', vi: 'Lì xì, phong bao đỏ', exZh: '过年给长辈拜年时，小朋友最期待的就是收到红彤彤的红包。', exPy: 'Guònián gěi zhǎngbèi bàinián shí, xiǎopéngyou zuì qīdài de jiùshì shōudào hóngtōngtōng de hóngbāo.', exVi: 'Ngày Tết chúc Tết người lớn, các bạn nhỏ mong chờ nhất là được nhận phong bao lì xì đỏ thắm.', tip: 'hóng (thanh 2 đi lên) + bāo (thanh 1 ngang cao)' },
          { zh: '拜年', py: 'bàinián', hv: 'bái niên', vi: 'Chúc Tết', exZh: '大年初一早上，我们一家人换上新衣服去给爷爷奶奶拜年。', exPy: 'Dànián chūyī zǎoshang, wǒmen yìjiārén huànshang xīn yīfu qù gěi yéye nǎinai bàinián.', exVi: 'Sáng mùng Một Tết, cả nhà tôi mặc quần áo mới đi chúc Tết ông bà nội.', tip: 'bài (thanh 4) + nián (thanh 2 đi lên)' },
          { zh: '元宵', py: 'yuánxiāo', hv: 'Nguyên tiêu', vi: 'Tết Nguyên Tiêu; bánh trôi (tương tự chè trôi nước, ăn rằm tháng Giêng)', exZh: '正月十五元宵节，晚上大家一边赏花灯一边吃甜甜的元宵。', exPy: 'Zhēngyuè shíwǔ Yuánxiāojié, wǎnshang dàjiā yìbiān shǎng huādēng yìbiān chī tiántián de yuánxiāo.', exVi: 'Rằm tháng Giêng Tết Nguyên Tiêu, buổi tối mọi người vừa ngắm đèn hoa vừa ăn bánh trôi ngọt.', tip: 'yuán (tròn môi, thanh 2) + xiāo (x- âm mặt lưỡi, thanh 1)' },
          { zh: '端午', py: 'Duānwǔ', hv: 'Đoan ngọ', vi: 'Tết Đoan Ngọ (mùng 5/5 âm lịch)', exZh: '农历五月初五是端午节，很多地方都会举行热闹的赛龙舟。', exPy: 'Nónglì wǔyuè chūwǔ shì Duānwǔjié, hěn duō dìfang dōu huì jǔxíng rènao de sài lóngzhōu.', exVi: 'Mùng 5 tháng 5 âm lịch là Tết Đoan Ngọ, nhiều nơi đều tổ chức đua thuyền rồng rất náo nhiệt.', tip: 'Duān (thanh 1) + wǔ (thanh 3 trầm)' },
          { zh: '粽子', py: 'zòngzi', vi: 'Bánh ú (bánh nếp gói lá tre hình chóp, ăn dịp Tết Đoan Ngọ)', exZh: '你更喜欢吃咸口的蛋黄肉粽，还是甜口的蜜枣粽子？', exPy: 'Nǐ gèng xǐhuan chī xiánkǒu de dànhuáng ròuzòng, háishi tiánkǒu de mìzǎo zòngzi?', exVi: 'Bạn thích ăn bánh ú nhân thịt trứng muối vị mặn hay bánh ú nhân táo tàu vị ngọt hơn?', tip: 'zòng (z- đầu lưỡi thẳng, thanh 4) + zi (thanh nhẹ)' },
          { zh: '中秋', py: 'Zhōngqiū', hv: 'Trung thu', vi: 'Tết Trung Thu', exZh: '中秋节的月亮又圆又亮，全家人坐在院子里赏月聊天。', exPy: 'Zhōngqiūjié de yuèliang yòu yuán yòu liàng, quánjiārén zuò zài yuànzi lǐ shǎngyuè liáotiān.', exVi: 'Trăng Tết Trung Thu vừa tròn vừa sáng, cả nhà ngồi ngoài sân ngắm trăng trò chuyện.', tip: 'Zhōng (zh- cong lưỡi, thanh 1) + qiū (q- âm mặt lưỡi bật hơi, thanh 1)' },
          { zh: '月饼', py: 'yuèbǐng', vi: 'Bánh Trung Thu', exZh: '喝一杯清香的绿茶配上一块莲蓉月饼，一点儿也不觉得腻。', exPy: 'Hē yì bēi qīngxiāng de lǜchá pèishang yí kuài liánróng yuèbǐng, yìdiǎnr yě bù juéde nì.', exVi: 'Uống một tách trà xanh thơm dịu ăn kèm miếng bánh Trung Thu nhân hạt sen, chẳng thấy ngấy chút nào.', tip: 'yuè (tròn môi, thanh 4) + bǐng (thanh 3 trầm)' },
          { zh: '祝福', py: 'zhùfú', hv: 'chúc phúc', vi: 'Lời chúc phúc', exZh: '新年到了，祝您身体健康、工作顺利，把最美的祝福送给您！', exPy: 'Xīnnián dào le, zhù nín shēntǐ jiànkāng, gōngzuò shùnlì, bǎ zuìměi de zhùfú sònggěi nín!', exVi: 'Năm mới đến rồi, chúc anh/chị dồi dào sức khỏe, công việc thuận lợi, xin gửi những lời chúc đẹp nhất tới anh/chị!', tip: 'zhù (zh- cong lưỡi, thanh 4) + fú (thanh 2 đi lên)' }
        ] },
        { id: 'm18l1', zh: '热闹春节', vi: 'Không khí Tết Nguyên Đán', items: [
          ['春节是中国和越南都很重视的传统大节，到处张灯结彩。', 'Chūnjié shì Zhōngguó hé Yuènán dōu hěn zhòngshì de chuántǒng dàjié, dàochù zhāngdēng-jiécǎi.', 'Tết Nguyên Đán là ngày lễ truyền thống lớn mà cả Trung Quốc và Việt Nam đều rất coi trọng, khắp nơi treo đèn kết hoa.', '🏮'],
          ['除夕夜贴上红红的春联和福字，新年的仪式感满满的。', 'Chúxīyè tiēshang hónghóng de chūnlián hé fúzì, xīnnián de yíshìgǎn mǎnmǎn de.', 'Đêm Giao thừa dán câu đối đỏ và chữ Phúc, cảm giác đón năm mới tràn đầy.', '🧧'],
          ['不管平时工作多忙，过年大家都盼着回家吃顿团圆饭。', 'Bùguǎn píngshí gōngzuò duō máng, guònián dàjiā dōu pànzhe huíjiā chī dùn tuányuánfàn.', 'Dù bình thường công việc bận rộn đến đâu, dịp Tết ai cũng mong về nhà ăn bữa cơm đoàn viên.', '🍲'],
          ['大年初一早上，我们一家人换上新衣服去给爷爷奶奶拜年。', 'Dànián chūyī zǎoshang, wǒmen yìjiārén huànshang xīn yīfu qù gěi yéye nǎinai bàinián.', 'Sáng mùng Một Tết, cả nhà tôi mặc quần áo mới đi chúc Tết ông bà nội.', '🙏'],
          ['过年给长辈拜年时，小朋友最期待的就是收到红彤彤的红包。', 'Guònián gěi zhǎngbèi bàinián shí, xiǎopéngyou zuì qīdài de jiùshì shōudào hóngtōngtōng de hóngbāo.', 'Ngày Tết chúc Tết người lớn, các bạn nhỏ mong chờ nhất là được nhận phong bao lì xì đỏ thắm.', '💰']] },
        { id: 'm18l2', zh: '元宵与端午', vi: 'Tết Nguyên Tiêu & Đoan Ngọ', items: [
          ['正月十五元宵节，晚上大家一边赏花灯一边吃甜甜的元宵。', 'Zhēngyuè shíwǔ Yuánxiāojié, wǎnshang dàjiā yìbiān shǎng huādēng yìbiān chī tiántián de yuánxiāo.', 'Rằm tháng Giêng Tết Nguyên Tiêu, buổi tối mọi người vừa ngắm đèn hoa vừa ăn bánh trôi ngọt.', '🍡'],
          ['花灯上挂着好多有趣的灯谜，猜对了还能赢小奖品。', 'Huādēng shang guàzhe hǎo duō yǒuqù de dēngmí, cāiduì le hái néng yíng xiǎo jiǎngpǐn.', 'Trên đèn lồng treo bao nhiêu câu đố đèn thú vị, đoán trúng còn được nhận quà nhỏ.', '🎇'],
          ['农历五月初五是端午节，很多地方都会举行热闹的赛龙舟。', 'Nónglì wǔyuè chūwǔ shì Duānwǔjié, hěn duō dìfang dōu huì jǔxíng rènao de sài lóngzhōu.', 'Mùng 5 tháng 5 âm lịch là Tết Đoan Ngọ, nhiều nơi đều tổ chức đua thuyền rồng rất náo nhiệt.', '🐉'],
          ['你更喜欢吃咸口的蛋黄肉粽，还是甜口的蜜枣粽子？', 'Nǐ gèng xǐhuan chī xiánkǒu de dànhuáng ròuzòng, háishi tiánkǒu de mìzǎo zòngzi?', 'Bạn thích ăn bánh ú nhân thịt trứng muối vị mặn hay bánh ú nhân táo tàu vị ngọt hơn?', '🍙'],
          ['奶奶亲手包的粽子带着清香的竹叶味，比买的更好吃！', 'Nǎinai qīnshǒu bāo de zòngzi dàizhe qīngxiāng de zhúyèwèi, bǐ mǎi de gèng hǎochī!', 'Bánh ú do bà tự tay gói mang hương lá tre thanh mát, ngon hơn mua ngoài tiệm nhiều!', '🎋']] },
        { id: 'm18l3', zh: '中秋赏月', vi: 'Tết Trung Thu & ngắm trăng', items: [
          ['中秋节的月亮又圆又亮，全家人坐在院子里赏月聊天。', 'Zhōngqiūjié de yuèliang yòu yuán yòu liàng, quánjiārén zuò zài yuànzi lǐ shǎngyuè liáotiān.', 'Trăng Tết Trung Thu vừa tròn vừa sáng, cả nhà ngồi ngoài sân ngắm trăng trò chuyện.', '🌕'],
          ['喝一杯清香的绿茶配上一块莲蓉月饼，一点儿也不觉得腻。', 'Hē yì bēi qīngxiāng de lǜchá pèishang yí kuài liánróng yuèbǐng, yìdiǎnr yě bù juéde nì.', 'Uống một tách trà xanh thơm dịu ăn kèm miếng bánh Trung Thu nhân hạt sen, chẳng thấy ngấy chút nào.', '🥮'],
          ['中秋节寄托着人们对家乡和亲人深深的思念。', 'Zhōngqiūjié jìtuōzhe rénmen duì jiāxiāng hé qīnrén shēnshēn de sīniàn.', 'Tết Trung Thu gửi gắm nỗi nhớ sâu sắc của mọi người dành cho quê hương và người thân.', '💌'],
          ['小朋友提着五颜六色的小灯笼在街上开心地跑来跑去。', 'Xiǎopéngyou tízhe wǔyán-liùsè de xiǎo dēnglong zài jiēshang kāixīn de pǎolái-pǎoqù.', 'Các em nhỏ xách đèn lồng đủ sắc màu tung tăng chạy chơi ngoài phố.', '✨'],
          ['中越两国有很多相近的传统节日，交流起来特别有共鸣。', 'Zhōng-Yuè liǎngguó yǒu hěn duō xiāngjìn de chuántǒng jiérì, jiāoliú qǐlái tèbié yǒu gòngmíng.', 'Trung Quốc và Việt Nam có rất nhiều ngày lễ truyền thống gần gũi, trò chuyện với nhau cực kỳ đồng điệu.', '🤝']] },
        { id: 'm18l4', zh: '吉祥祝福语', vi: 'Lời chúc ngày lễ ý nghĩa', items: [
          ['新年到了，祝您身体健康、工作顺利，把最美的祝福送给您！', 'Xīnnián dào le, zhù nín shēntǐ jiànkāng, gōngzuò shùnlì, bǎ zuìměi de zhùfú sònggěi nín!', 'Năm mới đến rồi, chúc anh/chị dồi dào sức khỏe, công việc thuận lợi, xin gửi những lời chúc đẹp nhất tới anh/chị!', '🎉'],
          ['祝你新的一年学业进步、心想事成、每天都开开心心！', 'Zhù nǐ xīn de yì nián xuéyè jìnbù, xīnxiǎng-shìchéng, měitiān dōu kāikāi-xīnxīn!', 'Chúc bạn năm mới học hành tiến bộ, ước gì được nấy, mỗi ngày đều vui vẻ hạnh phúc!', '🌸'],
          ['恭喜发财、万事如意，愿我们的友谊长长久久！', 'Gōngxǐ fācái, wànshì rúyì, yuàn wǒmen de yǒuyì chángcháng-jiǔjiǔ!', 'Chúc mừng phát tài, vạn sự như ý, mong tình bạn của chúng ta mãi bền lâu!', '🥂'],
          ['逢年过节别忘了给远方的家人打个视频电话报平安。', 'Féngnián-guòjié bié wàngle gěi yuǎnfāng de jiārén dǎ ge shìpín diànhuà bào píng\'ān.', 'Dịp lễ Tết đừng quên gọi video cho người thân phương xa để báo bình an nhé.', '📱'],
          ['传承这些温暖的传统习俗，让生活更有仪式感和人情味。', 'Chuánchéng zhèxiē wēnnuǎn de chuántǒng xísú, ràng shēnghuó gèng yǒu yíshìgǎn hé rénqíngwèi.', 'Giữ gìn những phong tục truyền thống ấm áp này khiến cuộc sống thêm ý nghĩa và đậm tình người.', '❤️']] },
        { id: 'm18l5', zh: '过年拜年对话', vi: 'Đối thoại chúc Tết (BOSS)', type: 'dialogue', npc: { name: '王奶奶 · Bà nội Vương' },
          lines: [
            { npcZh: '哎呀，小客人们来啦！快进屋暖和暖和，大年初一辛苦你们跑一趟！', npcPy: 'Āiyā, xiǎo kèrénmen lái la! Kuài jìnwū nuǎnhuo nuǎnhuo, dànián chūyī xīnkǔ nǐmen pǎo yí tàng!', npcVi: 'Ôi chao, các cháu quý đến chơi rồi! Mau vào nhà cho ấm nào, sáng mùng Một các cháu chịu khó ghé thăm bà quá!',
              answerZh: '王奶奶过年好！我们来给您拜年啦，祝您身体健康、笑口常开！', answerPy: 'Wáng nǎinai guònián hǎo! Wǒmen lái gěi nín bàinián la, zhù nín shēntǐ jiànkāng, xiàokǒu chángkāi!', answerVi: 'Cháu chúc mừng năm mới bà Vương ạ! Chúng cháu đến chúc Tết bà, chúc bà luôn mạnh khỏe và vui tươi ạ!',
              distractors: ['过年给长辈拜年时，小朋友最期待的就是收到红彤彤的红包。', '新年到了，祝您身体健康、工作顺利，把最美的祝福送给您！', '农历五月初五是端午节，很多地方都会举行热闹的赛龙舟。'] },
            { npcZh: '谢谢好孩子，嘴巴真甜！来，这是奶奶包的新年红包，拿着图个吉利！', npcPy: 'Xièxie hǎo háizi, zuǐba zhēn tián! Lái, zhè shì nǎinai bāo de xīnnián hóngbāo, názhe tú ge jílì!', npcVi: 'Cảm ơn cháu ngoan, khéo nói quá! Nào, đây là phong bao lì xì năm mới bà chuẩn bị, cầm lấy để lấy may đầu năm nhé!',
              answerZh: '谢谢王奶奶的祝福！我们越南春节也有发红包和吃团圆饭的习俗呢。', answerPy: 'Xièxie Wáng nǎinai de zhùfú! Wǒmen Yuènán Chūnjié yě yǒu fā hóngbāo hé chī tuányuánfàn de xísú ne.', answerVi: 'Cháu cảm ơn lời chúc của bà Vương ạ! Tết Nguyên Đán ở Việt Nam chúng cháu cũng có tục lì xì và ăn cơm đoàn viên đấy ạ.',
              distractors: ['没问题，今天正好有空，所以正月十五元宵节，晚上大家一边赏花灯一边吃甜甜的元宵。', '不好意思，我刚才听清楚了，喝一杯清香的绿茶配上一块莲蓉月饼，一点儿也不觉得腻。', '大年初一早上，我们一家人换上新衣服去给爷爷奶奶拜年。'] },
            { npcZh: '真的呀？中越两国的节日文化真是太亲切了！桌上还有刚热好的饺子和汤圆，快尝尝！', npcPy: 'Zhēn de ya? Zhōng-Yuè liǎngguó de jiérì wénhuà zhēnshì tài qīnqiè le! Zhuōshang hái yǒu gāng rèhǎo de jiǎozi hé tāngyuán, kuài chángchang!', npcVi: 'Thật thế à? Văn hóa lễ Tết hai nước Trung - Việt gần gũi quá đi! Trên bàn còn có sủi cảo và bánh trôi vừa hâm nóng, mau nếm thử đi các cháu!',
              answerZh: '好香啊！过年最幸福的事就是一家人围在一起吃团圆饭聊天了。', answerPy: 'Hǎo xiāng a! Guònián zuì xìngfú de shì jiùshì yìjiārén wéi zài yìqǐ chī tuányuánfàn liáotiān le.', answerVi: 'Thơm quá ạ! Điều hạnh phúc nhất ngày Tết chính là cả nhà quây quần bên nhau ăn bữa cơm đoàn viên và trò chuyện ạ.',
              distractors: ['不好意思，我刚才听清楚了，中越两国有很多相近的传统节日，交流起来特别有共鸣。', '其实我平时一直都很注意，传承这些温暖的传统习俗，让生活更有仪式感和人情味。', '春节是中国和越南都很重视的传统大节，到处张灯结彩。'] },
            { npcZh: '说得太好了！等正月十五元宵节，晚上街上挂满花灯，你们一定要再来一起看灯猜谜呀！', npcPy: 'Shuō de tài hǎo le! Děng zhēngyuè shíwǔ Yuánxiāojié, wǎnshang jiēshang guàmǎn huādēng, nǐmen yídìng yào zàilái yìqǐ kàndēng cāimí ya!', npcVi: 'Cháu nói chí phải! Đến rằm tháng Giêng Tết Nguyên Tiêu, tối ngoài phố treo đầy đèn hoa, các cháu nhất định lại sang ngắm đèn đoán câu đố cùng bà nhé!',
              answerZh: '一言为定！到时候我们陪您赏花灯、吃元宵，祝您新的一年万事如意！', answerPy: 'Yìyán wéidìng! Dàoshíhou wǒmen péi nín shǎng huādēng, chī yuánxiāo, zhù nín xīn de yì nián wànshì rúyì!', answerVi: 'Cháu hứa chắc chắn ạ! Hôm đó chúng cháu sẽ đi ngắm đèn hoa, ăn bánh trôi cùng bà, chúc bà năm mới vạn sự như ý ạ!',
              distractors: ['其实我平时一直都很注意，奶奶亲手包的粽子带着清香的竹叶味，比买的更好吃！', '谢谢您的热心提醒和帮助，除夕夜贴上红红的春联和福字，新年的仪式感满满的。', '祝你新的一年学业进步、心想事成、每天都开开心心！'] }
          ] }
      ]
    },
    {
      id: 'm19', zh: '科技与数码', vi: 'Công nghệ & Số hóa', theme: 'tech', tag: '科技 · Công nghệ',
      levels: [
        { id: 'm19v', zh: '高频词语跟读', vi: '10 từ & cụm từ cốt lõi', type: 'vocab', words: [
          { zh: '系统', py: 'xìtǒng', hv: 'hệ thống', vi: 'Hệ điều hành, hệ thống', exZh: '手机提示有新系统可以升级，升级前记得先充好电。', exPy: 'Shǒujī tíshì yǒu xīn xìtǒng kěyǐ shēngjí, shēngjí qián jìde xiān chōnghǎo diàn.', exVi: 'Điện thoại báo có hệ điều hành mới để nâng cấp, trước khi cập nhật nhớ sạc đầy pin nhé.', tip: 'xì (x- âm mặt lưỡi, thanh 4) + tǒng (t- bật hơi, thanh 3)' },
          { zh: '更新', py: 'gēngxīn', hv: 'canh tân', vi: 'Cập nhật (update)', exZh: '这款学习软件最近刚更新了版本，界面比以前顺手多了。', exPy: 'Zhè kuǎn xuéxí ruǎnjiàn zuìjìn gāng gēngxīn le bǎnběn, jièmiàn bǐ yǐqián shùnshǒu duō le.', exVi: 'Ứng dụng học tập này mới vừa cập nhật phiên bản mới, giao diện dễ dùng hơn trước nhiều.', tip: 'gēng (thanh 1) + xīn (x- âm mặt lưỡi, thanh 1 ngang cao)' },
          { zh: '内存', py: 'nèicún', hv: 'nội tồn', vi: 'Bộ nhớ, dung lượng lưu trữ', exZh: '照片拍得太多，手机内存快满了，得清理一下缓存。', exPy: 'Zhàopiàn pāi de tài duō, shǒujī nèicún kuài mǎn le, děi qīnglǐ yíxià huǎncún.', exVi: 'Chụp ảnh nhiều quá nên bộ nhớ điện thoại sắp đầy rồi, phải dọn bộ nhớ đệm thôi.', tip: 'nèi (thanh 4) + cún (c- bật hơi, thanh 2 đi lên)' },
          { zh: '备份', py: 'bèifèn', hv: 'bị phận', vi: 'Sao lưu (backup)', exZh: '重要的工作文件和学习资料一定要定期备份到云端。', exPy: 'Zhòngyào de gōngzuò wénjiàn hé xuéxí zīliào yídìng yào dìngqī bèifèn dào yúnduān.', exVi: 'Tài liệu công việc và học tập quan trọng nhất định phải sao lưu lên đám mây định kỳ.', tip: 'bèi (thanh 4) + fèn (thanh 4 dứt khoát)' },
          { zh: '人工智能', py: 'réngōng zhìnéng', hv: 'nhân công trí năng', vi: 'Trí tuệ nhân tạo (AI)', exZh: '合理利用人工智能工具，可以让学外语的效率翻倍。', exPy: 'Hélǐ lìyòng réngōng zhìnéng gōngjù, kěyǐ ràng xué wàiyǔ de xiàolǜ fānbèi.', exVi: 'Sử dụng hợp lý các công cụ trí tuệ nhân tạo có thể giúp hiệu suất học ngoại ngữ tăng gấp đôi.', tip: 'rén (r- cong lưỡi, thanh 2) + gōng (1) + zhì (zh- cong lưỡi, 4) + néng (2)' },
          { zh: '软件', py: 'ruǎnjiàn', hv: 'nhuyễn kiện', vi: 'Phần mềm, ứng dụng', exZh: '我手机里装了好几个背单词和练口语的实用软件。', exPy: 'Wǒ shǒujī lǐ zhuāngle hǎo jǐ ge bèi dāncí hé liàn kǒuyǔ de shíyòng ruǎnjiàn.', exVi: 'Trong điện thoại tôi cài mấy ứng dụng học từ vựng và luyện nói rất hữu ích.', tip: 'ruǎn (r- cong lưỡi, nửa thanh 3) + jiàn (j- âm mặt lưỡi, thanh 4)' },
          { zh: '网速', py: 'wǎngsù', vi: 'Tốc độ mạng', exZh: '这里信号不太稳定，网速有点儿慢，视频一直在加载。', exPy: 'Zhèlǐ xìnhào bú tài wěndìng, wǎngsù yǒudiǎnr màn, shìpín yìzhí zài jiāzǎi.', exVi: 'Tín hiệu ở đây không ổn định lắm, tốc độ mạng hơi chậm nên video cứ xoay mãi.', tip: 'wǎng (nửa thanh 3) + sù (thanh 4 dứt khoát)' },
          { zh: '账号', py: 'zhànghào', hv: 'trướng hiệu', vi: 'Tài khoản', exZh: '换了新手机后，只要登录原来的账号就能同步数据。', exPy: 'Huànle xīn shǒujī hòu, zhǐyào dēnglù yuánlái de zhànghào jiù néng tóngbù shùjù.', exVi: 'Đổi sang điện thoại mới chỉ cần đăng nhập tài khoản cũ là đồng bộ lại được dữ liệu.', tip: 'zhàng (zh- cong lưỡi, thanh 4) + hào (thanh 4)' },
          { zh: '验证', py: 'yànzhèng', hv: 'nghiệm chứng', vi: 'Xác minh, xác thực', exZh: '为了保障安全，登录新设备时必须输入短信验证码。', exPy: 'Wèile bǎozhàng ānquán, dēnglù xīn shèbèi shí bìxū shūrù duǎnxìn yànzhèngmǎ.', exVi: 'Để đảm bảo an toàn, khi đăng nhập trên thiết bị mới bắt buộc phải nhập mã xác minh SMS.', tip: 'yàn (thanh 4) + zhèng (zh- cong lưỡi, thanh 4)' },
          { zh: '隐私', py: 'yǐnsī', hv: 'ẩn tư', vi: 'Quyền riêng tư', exZh: '上网时要注意保护个人隐私，不要随便点陌生链接。', exPy: 'Shàngwǎng shí yào zhùyì bǎohù gèrén yǐnsī, búyào suíbiàn diǎn mòshēng liànjiē.', exVi: 'Khi lên mạng phải chú ý bảo vệ quyền riêng tư cá nhân, đừng tùy tiện bấm vào đường link lạ.', tip: 'yǐn (nửa thanh 3) + sī (s- đầu lưỡi thẳng, thanh 1)' }
        ] },
        { id: 'm19l1', zh: '手机与电脑使用', vi: 'Sử dụng điện thoại & máy tính', items: [
          ['手机提示有新系统可以升级，升级前记得先充好电。', 'Shǒujī tíshì yǒu xīn xìtǒng kěyǐ shēngjí, shēngjí qián jìde xiān chōnghǎo diàn.', 'Điện thoại báo có hệ điều hành mới để nâng cấp, trước khi cập nhật nhớ sạc đầy pin nhé.', '📱'],
          ['照片拍得太多，手机内存快满了，得清理一下缓存。', 'Zhàopiàn pāi de tài duō, shǒujī nèicún kuài mǎn le, děi qīnglǐ yíxià huǎncún.', 'Chụp ảnh nhiều quá nên bộ nhớ điện thoại sắp đầy rồi, phải dọn bộ nhớ đệm thôi.', '💾'],
          ['电脑突然卡住了，先保存一下文档再重启试试看。', 'Diànnǎo tūrán kǎzhù le, xiān bǎocún yíxià wéndàng zài chóngqǐ shìshi kàn.', 'Máy tính tự dưng bị đơ rồi, lưu lại tài liệu trước rồi khởi động lại xem sao.', '💻'],
          ['这块屏幕开启了夜间护眼模式，晚上看久了也不刺眼。', 'Zhè kuài píngmù kāiqǐ le yèjiān hùyǎn móshì, wǎnshang kàn jiǔ le yě bú cìyǎn.', 'Màn hình này bật chế độ bảo vệ mắt ban đêm rồi, tối nhìn lâu cũng không bị chói.', '🌙'],
          ['无线耳机连上蓝牙以后，一边走路一边练听力太方便了。', 'Wúxiàn ěrjī liánshang lányá yǐhòu, yìbiān zǒulù yìbiān liàn tīnglì tài fāngbiàn le.', 'Tai nghe không dây kết nối Bluetooth xong vừa đi bộ vừa luyện nghe tiện vô cùng.', '🎧']] },
        { id: 'm19l2', zh: '软件与数据备份', vi: 'Ứng dụng & sao lưu dữ liệu', items: [
          ['这款学习软件最近刚更新了版本，界面比以前顺手多了。', 'Zhè kuǎn xuéxí ruǎnjiàn zuìjìn gāng gēngxīn le bǎnběn, jièmiàn bǐ yǐqián shùnshǒu duō le.', 'Ứng dụng học tập này mới vừa cập nhật phiên bản mới, giao diện dễ dùng hơn trước nhiều.', '🔄'],
          ['我手机里装了好几个背单词和练口语的实用软件。', 'Wǒ shǒujī lǐ zhuāngle hǎo jǐ ge bèi dāncí hé liàn kǒuyǔ de shíyòng ruǎnjiàn.', 'Trong điện thoại tôi cài mấy ứng dụng học từ vựng và luyện nói rất hữu ích.', '📲'],
          ['重要的工作文件和学习资料一定要定期备份到云端。', 'Zhòngyào de gōngzuò wénjiàn hé xuéxí zīliào yídìng yào dìngqī bèifèn dào yúnduān.', 'Tài liệu công việc và học tập quan trọng nhất định phải sao lưu lên đám mây định kỳ.', '☁️'],
          ['换了新手机后，只要登录原来的账号就能同步数据。', 'Huànle xīn shǒujī hòu, zhǐyào dēnglù yuánlái de zhànghào jiù néng tóngbù shùjù.', 'Đổi sang điện thoại mới chỉ cần đăng nhập tài khoản cũ là đồng bộ lại được dữ liệu.', '🔑'],
          ['我把学习进度导出成备份码保存好，换设备也不怕丢。', 'Wǒ bǎ xuéxí jìndù dǎochū chéng bèifènmǎ bǎocúnhǎo, huàn shèbèi yě bú pà diū.', 'Tôi xuất tiến độ học thành mã sao lưu cất kỹ, đổi máy cũng chẳng sợ mất.', '📋']] },
        { id: 'm19l3', zh: '网络与账号安全', vi: 'Mạng & bảo mật tài khoản', items: [
          ['这里信号不太稳定，网速有点儿慢，视频一直在加载。', 'Zhèlǐ xìnhào bú tài wěndìng, wǎngsù yǒudiǎnr màn, shìpín yìzhí zài jiāzǎi.', 'Tín hiệu ở đây không ổn định lắm, tốc độ mạng hơi chậm nên video cứ xoay mãi.', '📶'],
          ['为了保障安全，登录新设备时必须输入短信验证码。', 'Wèile bǎozhàng ānquán, dēnglù xīn shèbèi shí bìxū shūrù duǎnxìn yànzhèngmǎ.', 'Để đảm bảo an toàn, khi đăng nhập trên thiết bị mới bắt buộc phải nhập mã xác minh SMS.', '🔐'],
          ['上网时要注意保护个人隐私，不要随便点陌生链接。', 'Shàngwǎng shí yào zhùyì bǎohù gèrén yǐnsī, búyào suíbiàn diǎn mòshēng liànjiē.', 'Khi lên mạng phải chú ý bảo vệ quyền riêng tư cá nhân, đừng tùy tiện bấm vào đường link lạ.', '🛡️'],
          ['收到的验证码千万不要告诉陌生人，小心网络诈骗。', 'Shōudào de yànzhèngmǎ qiānwàn búyào gàosu mòshēngrén, xiǎoxīn wǎngluò zhàpiàn.', 'Mã xác minh nhận được tuyệt đối không nói cho người lạ, cẩn thận lừa đảo qua mạng.', '⚠️'],
          ['把不同网站的密码分开设置，账号才会更加安全可靠。', 'Bǎ bùtóng wǎngzhàn de mìmǎ fēnkāi shèzhì, zhànghào cái huì gèngjiā ānquán kěkào.', 'Đặt mật khẩu khác nhau cho từng trang web thì tài khoản mới an toàn đáng tin cậy hơn.', '🔒']] },
        { id: 'm19l4', zh: 'AI 与智慧生活', vi: 'AI & cuộc sống thông minh', items: [
          ['合理利用人工智能工具，可以让学外语的效率翻倍。', 'Hélǐ lìyòng réngōng zhìnéng gōngjù, kěyǐ ràng xué wàiyǔ de xiàolǜ fānbèi.', 'Sử dụng hợp lý các công cụ trí tuệ nhân tạo có thể giúp hiệu suất học ngoại ngữ tăng gấp đôi.', '🤖'],
          ['现在出门扫一扫就能付款，连钱包都很少带在身上了。', 'Xiànzài chūmén sǎo yì sǎo jiù néng fùkuǎn, lián qiánbāo dōu hěn shǎo dài zài shēnshang le.', 'Bây giờ ra ngoài quét mã một cái là thanh toán được, ngay cả ví tiền cũng ít mang theo.', '💳'],
          ['语音转文字功能特别好用，开会记笔记省了不少力气。', 'Yǔyīn zhuǎn wénzì gōngnéng tèbié hǎoyòng, kāihuì jì bǐjì shěngle bùshǎo lìqi.', 'Tính năng chuyển giọng nói thành văn bản cực kỳ tiện, họp ghi chú đỡ tốn bao nhiêu sức.', '🎙️'],
          ['科技给我们带来便利的同时，也要学会控制看屏幕的时间。', 'Kējì gěi wǒmen dàilái biànlì de tóngshí, yě yào xuéhuì kòngzhì kàn píngmù de shíjiān.', 'Công nghệ mang lại tiện ích nhưng đồng thời mình cũng phải biết kiểm soát thời gian nhìn màn hình.', '⏱️'],
          ['工具再聪明也只是助手，真正让人进步的还是独立思考。', 'Gōngjù zài cōngming yě zhǐshì zhùshǒu, zhēnzhèng ràng rén jìnbù de háishi dúlì sīkǎo.', 'Công cụ có thông minh đến mấy cũng chỉ là trợ thủ, điều thật sự giúp mình tiến bộ vẫn là tư duy độc lập.', '🧠']] },
        { id: 'm19l5', zh: '数码维修对话', vi: 'Đối thoại sửa chữa thiết bị (BOSS)', type: 'dialogue', npc: { name: '技术员小凯 · Kỹ thuật viên Tiểu Khải' },
          lines: [
            { npcZh: '您好，欢迎来到数码服务中心！您的手机最近遇到什么问题了吗？', npcPy: 'Nín hǎo, huānyíng láidào shùmǎ fúwù zhōngxīn! Nín de shǒujī zuìjìn yùdào shénme wèntí le ma?', npcVi: 'Chào anh/chị, chào mừng đến trung tâm dịch vụ kỹ thuật số! Điện thoại của anh/chị gần đây gặp vấn đề gì ạ?',
              answerZh: '最近运行越来越慢，而且一直提示内存不足，升级新系统也失败了。', answerPy: 'Zuìjìn yùnxíng yuèláiyuè màn, érqiě yìzhí tíshì nèicún bùzú, shēngjí xīn xìtǒng yě shībài le.', answerVi: 'Gần đây máy chạy ngày càng chậm, lại cứ báo thiếu bộ nhớ, nâng cấp hệ điều hành mới cũng không được.',
              distractors: ['科技给我们带来便利的同时，也要学会控制看屏幕的时间。', '无线耳机连上蓝牙以后，一边走路一边练听力太方便了。', '这款学习软件最近刚更新了版本，界面比以前顺手多了。'] },
            { npcZh: '我帮您检测了一下，缓存文件和旧照片占了九成空间。处理前您的资料都备份好了吗？', npcPy: 'Wǒ bāng nín jiǎncè le yíxià, huǎncún wénjiàn hé jiù zhàopiàn zhànle jiǔchéng kōngjiān. Chǔlǐ qián nín de zīliào dōu bèifènhǎo le ma?', npcVi: 'Em kiểm tra giúp anh/chị rồi ạ, bộ nhớ đệm và ảnh cũ chiếm tới 90% dung lượng. Trước khi xử lý anh/chị đã sao lưu hết dữ liệu chưa ạ?',
              answerZh: '重要照片和文件我都已经备份到云端账号里了，可以放心清理缓存。', answerPy: 'Zhòngyào zhàopiàn hé wénjiàn wǒ dōu yǐjīng bèifèn dào yúnduān zhànghào lǐ le, kěyǐ fàngxīn qīnglǐ huǎncún.', answerVi: 'Ảnh và tài liệu quan trọng tôi đều sao lưu lên tài khoản đám mây rồi, bạn cứ yên tâm dọn bộ nhớ đệm nhé.',
              distractors: ['对了，我还想顺便问一下，工具再聪明也只是助手，真正让人进步的还是独立思考。', '如果时间来得及的话，我觉得这里信号不太稳定，网速有点儿慢，视频一直在加载。', '我把学习进度导出成备份码保存好，换设备也不怕丢。'] },
            { npcZh: '太规范了！现在需要您本人输入锁屏密码和短信验证码，我们严格保护您的隐私。', npcPy: 'Tài guīfàn le! Xiànzài xūyào nín běnrén shūrù suǒpíng mìmǎ hé duǎnxìn yànzhèngmǎ, wǒmen yángé bǎohù nín de yǐnsī.', npcVi: 'Anh/chị cẩn thận quá ạ! Giờ nhờ chính anh/chị nhập mật khẩu khóa màn hình và mã xác minh SMS nhé, bên em bảo mật quyền riêng tư nghiêm ngặt ạ.',
              answerZh: '好的，我输入完了。顺便帮我看看学习软件能不能一起更新到最新版。', answerPy: 'Hǎo de, wǒ shūrùwán le. Shùnbiàn bāng wǒ kànkan xuéxí ruǎnjiàn néng bu néng yìqǐ gēngxīn dào zuìxīnbǎn.', answerVi: 'Được rồi, tôi nhập xong rồi nhé. Tiện thể kiểm tra giúp tôi xem ứng dụng học tập có cập nhật lên bản mới nhất cùng lúc được không.',
              distractors: ['如果时间来得及的话，我觉得把不同网站的密码分开设置，账号才会更加安全可靠。', '没问题，今天正好有空，所以语音转文字功能特别好用，开会记笔记省了不少力气。', '现在出门扫一扫就能付款，连钱包都很少带在身上了。'] },
            { npcZh: '已经全部清理并升级完成啦！现在空出了一大半内存，运行流畅多了，您试一下？', npcPy: 'Yǐjīng quánbù qīnglǐ bìng shēngjí wánchéng la! Xiànzài kōngchū le yídàbàn nèicún, yùnxíng liúchàng duō le, nín shì yíxià?', npcVi: 'Đã dọn sạch và nâng cấp xong hết rồi ạ! Giờ trống hẳn hơn nửa bộ nhớ, chạy mượt hơn nhiều rồi, anh/chị dùng thử xem ạ?',
              answerZh: '哇，打开软件快了好多！多亏您帮忙，以后我会定期清理和备份的！', answerPy: 'Wa, dǎkāi ruǎnjiàn kuài le hǎo duō! Duōkuī nín bāngmáng, yǐhòu wǒ huì dìngqī qīnglǐ hé bèifèn de!', answerVi: 'Ồ, mở ứng dụng nhanh hơn hẳn rồi! Nhờ có bạn giúp đỡ, sau này tôi sẽ dọn dẹp và sao lưu định kỳ!',
              distractors: ['没问题，今天正好有空，所以这块屏幕开启了夜间护眼模式，晚上看久了也不刺眼。', '不好意思，我刚才听清楚了，手机提示有新系统可以升级，升级前记得先充好电。', '合理利用人工智能工具，可以让学外语的效率翻倍。'] }
          ] }
      ]
    },
    {
      id: 'm20', zh: '梦想与成长', vi: 'Ước mơ & Trưởng thành', theme: 'dream', tag: '成长 · Trưởng thành',
      levels: [
        { id: 'm20v', zh: '高频词语跟读', vi: '10 từ & cụm từ cốt lõi', type: 'vocab', words: [
          { zh: '梦想', py: 'mèngxiǎng', hv: 'mộng tưởng', vi: 'Ước mơ', exZh: '只要每天往前迈出一小步，离自己的梦想就会更近一步。', exPy: 'Zhǐyào měitiān wǎngqián màichū yì xiǎo bù, lí zìjǐ de mèngxiǎng jiù huì gèng jìn yí bù.', exVi: 'Chỉ cần mỗi ngày tiến lên một bước nhỏ, ta sẽ càng gần ước mơ của mình thêm một bước.', tip: 'mèng (thanh 4) + xiǎng (x- âm mặt lưỡi, thanh 3 trầm)' },
          { zh: '自信', py: 'zìxìn', hv: 'tự tín', vi: 'Tự tin', exZh: '大声开口说中文不要怕出错，越练就会越自信！', exPy: 'Dàshēng kāikǒu shuō Zhōngwén búyào pà chūcuò, yuè liàn jiù huì yuè zìxìn!', exVi: 'Cứ mạnh dạn mở miệng nói tiếng Trung đừng sợ sai, càng luyện sẽ càng tự tin!', tip: 'zì (z- đầu lưỡi thẳng, thanh 4) + xìn (x- âm mặt lưỡi, thanh 4)' },
          { zh: '挑战', py: 'tiǎozhàn', hv: 'khiêu chiến', vi: 'Thử thách', exZh: '学习一门新语言充满挑战，但突破自己的感觉太棒了。', exPy: 'Xuéxí yì mén xīn yǔyán chōngmǎn tiǎozhàn, dàn tūpò zìjǐ de gǎnjué tài bàng le.', exVi: 'Học một ngôn ngữ mới đầy thử thách, nhưng cảm giác vượt qua chính mình thật tuyệt vời.', tip: 'tiǎo (t- bật hơi, nửa thanh 3) + zhàn (zh- cong lưỡi, thanh 4)' },
          { zh: '收获', py: 'shōuhuò', hv: 'thu hoạch', vi: 'Thu hoạch, gặt hái', exZh: '回过头看这一年坚持打卡的日子，我真的收获了太多。', exPy: 'Huíguotóu kàn zhè yì nián jiānchí dǎkǎ de rìzi, wǒ zhēnde shōuhuò le tài duō.', exVi: 'Nhìn lại một năm kiên trì điểm danh học mỗi ngày, tôi thật sự đã gặt hái được quá nhiều.', tip: 'shōu (sh- cong lưỡi, thanh 1) + huò (thanh 4 rõ ràng)' },
          { zh: '独立', py: 'dúlì', hv: 'độc lập', vi: 'Độc lập, tự chủ', exZh: '学会独立解决生活和工作中的难题，是成长的重要标志。', exPy: 'Xuéhuì dúlì jiějué shēnghuó hé gōngzuò zhōng de nántí, shì chéngzhǎng de zhòngyào biāozhì.', exVi: 'Học cách độc lập giải quyết khó khăn trong cuộc sống và công việc là dấu mốc quan trọng của sự trưởng thành.', tip: 'dú (thanh 2 đi lên) + lì (thanh 4 dứt khoát)' },
          { zh: '勇敢', py: 'yǒnggǎn', hv: 'dũng cảm', vi: 'Dũng cảm', exZh: '别被害怕拖住脚步，勇敢去尝试你一直想做的事吧！', exPy: 'Bié bèi hàipà tuōzhù jiǎobù, yǒnggǎn qù chángshì nǐ yìzhí xiǎng zuò de shì ba!', exVi: 'Đừng để nỗi sợ níu chân bạn, hãy dũng cảm thử làm điều bạn luôn ấp ủ nhé!', tip: '2 thanh 3 đi liền → đọc thành yónggǎn (thanh 2 + thanh 3)' },
          { zh: '心态', py: 'xīntài', hv: 'tâm thái', vi: 'Tâm thế, thái độ tinh thần', exZh: '遇到挫折时调整好心态，把失败当成下次成功的经验。', exPy: 'Yùdào cuòzhé shí tiáozhěnghǎo xīntài, bǎ shībài dàngchéng xiàcì chénggōng de jīngyàn.', exVi: 'Khi gặp trắc trở hãy điều chỉnh tốt tâm thế, coi thất bại là kinh nghiệm cho lần thành công tới.', tip: 'xīn (x- âm mặt lưỡi, thanh 1) + tài (t- bật hơi, thanh 4)' },
          { zh: '规划', py: 'guīhuà', hv: 'quy hoạch', vi: 'Kế hoạch, định hướng', exZh: '我已经做好了明年的学习规划，准备冲刺更高的汉语等级。', exPy: 'Wǒ yǐjīng zuòhǎo le míngnián de xuéxí guīhuà, zhǔnbèi chōngcì gèng gāo de Hànyǔ děngjí.', exVi: 'Tôi đã lập xong kế hoạch học tập cho năm tới, chuẩn bị bứt phá lên trình độ Hán ngữ cao hơn.', tip: 'guī (thanh 1 ngang cao) + huà (thanh 4)' },
          { zh: '感恩', py: 'gǎn\'ēn', hv: 'cảm ân', vi: 'Biết ơn', exZh: '感恩一路上鼓励我的老师和朋友，也感谢没有放弃的自己。', exPy: 'Gǎn\'ēn yílù shang gǔlì wǒ de lǎoshī hé péngyou, yě gǎnxiè méiyǒu fàngqì de zìjǐ.', exVi: 'Biết ơn thầy cô và bạn bè đã động viên suốt chặng đường, và cũng cảm ơn chính mình vì đã không bỏ cuộc.', tip: 'gǎn (nửa thanh 3) + ēn (thanh 1 ngang cao)' },
          { zh: '未来', py: 'wèilái', hv: 'vị lai', vi: 'Tương lai', exZh: '多掌握一门语言就像多打开一扇窗，让未来拥有更多可能！', exPy: 'Duō zhǎngwò yì mén yǔyán jiù xiàng duō dǎkāi yí shàn chuāng, ràng wèilái yōngyǒu gèng duō kěnéng!', exVi: 'Nắm vững thêm một ngôn ngữ giống như mở thêm một khung cửa sổ, giúp tương lai có thêm bao cơ hội!', tip: 'wèi (thanh 4) + lái (thanh 2 đi lên)' }
        ] },
        { id: 'm20l1', zh: '自信开口', vi: 'Tự tin mở lời', items: [
          ['大声开口说中文不要怕出错，越练就会越自信！', 'Dàshēng kāikǒu shuō Zhōngwén búyào pà chūcuò, yuè liàn jiù huì yuè zìxìn!', 'Cứ mạnh dạn mở miệng nói tiếng Trung đừng sợ sai, càng luyện sẽ càng tự tin!', '🗣️'],
          ['学习一门新语言充满挑战，但突破自己的感觉太棒了。', 'Xuéxí yì mén xīn yǔyán chōngmǎn tiǎozhàn, dàn tūpò zìjǐ de gǎnjué tài bàng le.', 'Học một ngôn ngữ mới đầy thử thách, nhưng cảm giác vượt qua chính mình thật tuyệt vời.', '⛰️'],
          ['别被害怕拖住脚步，勇敢去尝试你一直想做的事吧！', 'Bié bèi hàipà tuōzhù jiǎobù, yǒnggǎn qù chángshì nǐ yìzhí xiǎng zuò de shì ba!', 'Đừng để nỗi sợ níu chân bạn, hãy dũng cảm thử làm điều bạn luôn ấp ủ nhé!', '🦁'],
          ['从不敢开口到流畅对话，每一次练习都在悄悄发光。', 'Cóng bù gǎn kāikǒu dào liúchàng duìhuà, měi yí cì liànxí dōu zài qiāoqiāo fāguāng.', 'Từ rụt rè không dám nói đến trò chuyện trôi chảy, mỗi lần luyện tập đều đang âm thầm tỏa sáng.', '✨'],
          ['别急着和别人比较，只要今天的你比昨天进步就值得鼓掌。', 'Bié jízhe hé biérén bǐjiào, zhǐyào jīntiān de nǐ bǐ zuótiān jìnbù jiù zhídé gǔzhǎng.', 'Đừng vội so sánh với người khác, chỉ cần bạn của hôm nay tiến bộ hơn hôm qua là đã đáng khen rồi.', '👏']] },
        { id: 'm20l2', zh: '心态与独立', vi: 'Tâm thế vững vàng & độc lập', items: [
          ['遇到挫折时调整好心态，把失败当成下次成功的经验。', 'Yùdào cuòzhé shí tiáozhěnghǎo xīntài, bǎ shībài dàngchéng xiàcì chénggōng de jīngyàn.', 'Khi gặp trắc trở hãy điều chỉnh tốt tâm thế, coi thất bại là kinh nghiệm cho lần thành công tới.', '🧘'],
          ['学会独立解决生活和工作中的难题，是成长的重要标志。', 'Xuéhuì dúlì jiějué shēnghuó hé gōngzuò zhōng de nántí, shì chéngzhǎng de zhòngyào biāozhì.', 'Học cách độc lập giải quyết khó khăn trong cuộc sống và công việc là dấu mốc quan trọng của sự trưởng thành.', '🧭'],
          ['压力大的时候允许自己暂停休息一会儿，再重新出发。', 'Yālì dà de shíhou yǔnxǔ zìjǐ zàntíng xiūxi yìhuìr, zài chóngxīn chūfā.', 'Khi áp lực quá hãy cho phép bản thân dừng lại nghỉ ngơi một lát rồi lại lên đường tiếp.', '☕'],
          ['真正的成熟不是没有烦恼，而是懂得温柔地接纳不完美。', 'Zhēnzhèng de chéngshú búshì méiyǒu fánnǎo, érshì dǒngde wēnróu de jiēnà bù wánměi.', 'Trưởng thành thật sự không phải không còn phiền muộn, mà là biết dịu dàng đón nhận sự chưa hoàn hảo.', '🌷'],
          ['保持好奇心和学习热情，走到哪里都能闪闪发光！', 'Bǎochí hàoqíxīn hé xuéxí rèqíng, zǒudào nǎlǐ dōu néng shǎnshǎn fāguāng!', 'Giữ vững sự tò mò và niềm say mê học hỏi thì đi đến đâu bạn cũng tỏa sáng rực rỡ!', '🌞']] },
        { id: 'm20l3', zh: '规划与梦想', vi: 'Định hướng & ước mơ', items: [
          ['只要每天往前迈出一小步，离自己的梦想就会更近一步。', 'Zhǐyào měitiān wǎngqián màichū yì xiǎo bù, lí zìjǐ de mèngxiǎng jiù huì gèng jìn yí bù.', 'Chỉ cần mỗi ngày tiến lên một bước nhỏ, ta sẽ càng gần ước mơ của mình thêm một bước.', '🚀'],
          ['我已经做好了明年的学习规划，准备冲刺更高的汉语等级。', 'Wǒ yǐjīng zuòhǎo le míngnián de xuéxí guīhuà, zhǔnbèi chōngcì gèng gāo de Hànyǔ děngjí.', 'Tôi đã lập xong kế hoạch học tập cho năm tới, chuẩn bị bứt phá lên trình độ Hán ngữ cao hơn.', '📅'],
          ['把大目标拆成一个个能完成的小任务，执行起来更有动力。', 'Bǎ dà mùbiāo chāichéng yígègè néng wánchéng de xiǎo rènwu, zhíxíng qǐlái gèng yǒu dònglì.', 'Chia mục tiêu lớn thành từng nhiệm vụ nhỏ vừa sức sẽ giúp thực hiện có động lực hơn nhiều.', '🎯'],
          ['多掌握一门语言就像多打开一扇窗，让未来拥有更多可能！', 'Duō zhǎngwò yì mén yǔyán jiù xiàng duō dǎkāi yí shàn chuāng, ràng wèilái yōngyǒu gèng duō kěnéng!', 'Nắm vững thêm một ngôn ngữ giống như mở thêm một khung cửa sổ, giúp tương lai có thêm bao cơ hội!', '🪟'],
          ['种一棵树最好的时间是十年前，其次就是现在！', 'Zhòng yì kē shù zuìhǎo de shíjiān shì shí nián qián, qícì jiùshì xiànzài!', 'Thời điểm tốt nhất để trồng một cái cây là mười năm trước, và thời điểm tốt thứ hai chính là ngay bây giờ!', '🌱']] },
        { id: 'm20l4', zh: '感恩与收获', vi: 'Biết ơn & gặt hái thành quả', items: [
          ['回过头看这一年坚持打卡的日子，我真的收获了太多。', 'Huíguotóu kàn zhè yì nián jiānchí dǎkǎ de rìzi, wǒ zhēnde shōuhuò le tài duō.', 'Nhìn lại một năm kiên trì điểm danh học mỗi ngày, tôi thật sự đã gặt hái được quá nhiều.', '🏆'],
          ['感恩一路上鼓励我的老师和朋友，也感谢没有放弃的自己。', 'Gǎn\'ēn yílù shang gǔlì wǒ de lǎoshī hé péngyou, yě gǎnxiè méiyǒu fàngqì de zìjǐ.', 'Biết ơn thầy cô và bạn bè đã động viên suốt chặng đường, và cũng cảm ơn chính mình vì đã không bỏ cuộc.', '💐'],
          ['走完这二十张冒险地图，你已经拥有了扎实的汉语沟通力！', 'Zǒuwán zhè èrshí zhāng màoxiǎn dìtú, nǐ yǐjīng yōngyǒu le zhāshi de Hànyǔ gōutōnglì!', 'Đi hết hai mươi bản đồ phiêu lưu này, bạn đã sở hữu năng lực giao tiếp tiếng Trung vững vàng rồi!', '🗺️'],
          ['每一次用心听、大声说，都在悄悄改变你的世界。', 'Měi yí cì yòngxīn tīng, dàshēng shuō, dōu zài qiāoqiāo gǎibiàn nǐ de shìjiè.', 'Mỗi lần chăm chú lắng nghe và mạnh dạn cất lời đều đang âm thầm thay đổi thế giới của bạn.', '🌈'],
          ['愿你带着这份勇气和热爱，奔向更加闪亮的未来！', 'Yuàn nǐ dàizhe zhè fèn yǒngqì hé rè\'ài, bēnxiàng gèngjiā shǎnliàng de wèilái!', 'Chúc bạn mang theo lòng dũng cảm và niềm đam mê này tiến bước tới một tương lai rực rỡ hơn nữa!', '🌟']] },
        { id: 'm20l5', zh: '毕业与未来对话', vi: 'Đối thoại trưởng thành & ước mơ (BOSS)', type: 'dialogue', npc: { name: '学姐小雅 · Chị khóa trên Tiểu Nhã' },
          lines: [
            { npcZh: '恭喜你一路闯到第二十张地图啦！回想刚开始学中文的时候，你觉得自己最大的变化是什么？', npcPy: 'Gōngxǐ nǐ yílù chuǎngdào dì-èrshí zhāng dìtú la! Huíxiǎng gāng kāishǐ xué Zhōngwén de shíhou, nǐ juéde zìjǐ zuìdà de biànhuà shì shénme?', npcVi: 'Chúc mừng em đã vượt ải đến tận bản đồ thứ 20 rồi! Nhớ lại lúc mới bắt đầu học tiếng Trung, em thấy thay đổi lớn nhất của mình là gì?',
              answerZh: '以前总怕说错不敢开口，现在越来越自信，也真的收获了好多实用的表达！', answerPy: 'Yǐqián zǒng pà shuōcuò bù gǎn kāikǒu, xiànzài yuèláiyuè zìxìn, yě zhēnde shōuhuò le hǎo duō shíyòng de biǎodá!', answerVi: 'Trước đây em cứ sợ nói sai không dám mở lời, giờ ngày càng tự tin hơn và thật sự thu hoạch được bao nhiêu cách diễn đạt thực tế!',
              distractors: ['别急着和别人比较，只要今天的你比昨天进步就值得鼓掌。', '把大目标拆成一个个能完成的小任务，执行起来更有动力。', '我已经做好了明年的学习规划，准备冲刺更高的汉语等级。'] },
            { npcZh: '听到你这么说真替你开心！不过学到高级阶段肯定还会有新挑战，你会怎么保持动力呢？', npcPy: 'Tīngdào nǐ zhème shuō zhēn tì nǐ kāixīn! Búguò xuédào gāojí jiēduàn kěndìng hái huì yǒu xīn tiǎozhàn, nǐ huì zěnme bǎochí dònglì ne?', npcVi: 'Nghe em nói vậy chị vui thay cho em quá! Nhưng học lên cao hơn chắc chắn vẫn còn thử thách mới, em sẽ giữ động lực thế nào?',
              answerZh: '我会调整好心态，把大目标拆成每天的小打卡，勇敢迎接每一次新挑战！', answerPy: 'Wǒ huì tiáozhěnghǎo xīntài, bǎ dà mùbiāo chāichéng měitiān de xiǎo dǎkǎ, yǒnggǎn yíngjiē měi yí cì xīn tiǎozhàn!', answerVi: 'Em sẽ giữ tâm thế thật tốt, chia mục tiêu lớn thành những lần điểm danh nhỏ mỗi ngày và dũng cảm đón nhận mọi thử thách mới!',
              distractors: ['其实我平时一直都很注意，多掌握一门语言就像多打开一扇窗，让未来拥有更多可能！', '谢谢您的热心提醒和帮助，感恩一路上鼓励我的老师和朋友，也感谢没有放弃的自己。', '走完这二十张冒险地图，你已经拥有了扎实的汉语沟通力！'] },
            { npcZh: '这个方法特别靠谱！那关于接下来一年的学习规划和梦想，你有什么小打算吗？', npcPy: 'Zhège fāngfǎ tèbié kàopǔ! Nà guānyú jiēxiàlái yì nián de xuéxí guīhuà hé mèngxiǎng, nǐ yǒu shénme xiǎo dǎsuàn ma?', npcVi: 'Cách này cực kỳ đáng tin đấy! Thế còn về kế hoạch học tập và ước mơ trong năm tới, em có dự định nho nhỏ nào chưa?',
              answerZh: '我想先拿下 HSK 4 级证书，再用中文交更多朋友，让自己的未来有更多可能！', answerPy: 'Wǒ xiǎng xiān náxià HSK sì jí zhèngshū, zài yòng Zhōngwén jiāo gèng duō péngyou, ràng zìjǐ de wèilái yǒu gèng duō kěnéng!', answerVi: 'Em muốn chinh phục chứng chỉ HSK 4 trước, rồi dùng tiếng Trung kết thêm nhiều bạn mới để tương lai có thật nhiều cơ hội hơn!',
              distractors: ['谢谢您的热心提醒和帮助，只要每天往前迈出一小步，离自己的梦想就会更近一步。', '对了，我还想顺便问一下，真正的成熟不是没有烦恼，而是懂得温柔地接纳不完美。', '学会独立解决生活和工作中的难题，是成长的重要标志。'] },
            { npcZh: '太棒的规划了！最后有什么话，想对一路坚持到今天的自己说吗？', npcPy: 'Tài bàng de guīhuà le! Zuìhòu yǒu shénme huà, xiǎng duì yílù jiānchí dào jīntiān de zìjǐ shuō ma?', npcVi: 'Kế hoạch tuyệt vời quá! Cuối cùng em có lời nào muốn nhắn nhủ với chính bản thân mình vì đã kiên trì đến hôm nay không?',
              answerZh: '感恩所有帮助过我的人，更要感谢一直没有放弃的自己，未来我们继续加油！', answerPy: 'Gǎn\'ēn suǒyǒu bāngzhùguo wǒ de rén, gèng yào gǎnxiè yìzhí méiyǒu fàngqì de zìjǐ, wèilái wǒmen jìxù jiāyóu!', answerVi: 'Em biết ơn tất cả những người đã giúp đỡ mình, và càng cảm ơn chính mình đã không bỏ cuộc, tương lai cùng cố gắng tiếp nhé!',
              distractors: ['对了，我还想顺便问一下，回过头看这一年坚持打卡的日子，我真的收获了太多。', '如果时间来得及的话，我觉得学习一门新语言充满挑战，但突破自己的感觉太棒了。', '压力大的时候允许自己暂停休息一会儿，再重新出发。'] }
          ] }
      ]
    }
  ];
  root.GAME_DATA.maps = root.GAME_DATA.maps.concat(EXTRA_MAPS);
})(typeof window !== 'undefined' ? window : this);
