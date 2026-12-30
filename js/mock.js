// mock.js — Đề thi thử chuẩn HSK 3 & HSK 4 (听力 · 阅读 · 书写, thang 300 điểm, đạt ≥ 180)
(function (root) {
  const EXAMS = {
    hsk3: {
      id: 'hsk3',
      title: 'HSK 3 模拟真题',
      viTitle: 'Đề thi thử HSK 3',
      mins: 15,
      desc: '15 câu chuẩn cấu trúc HSK 3 (Nghe · Đọc · Viết) · Thang 300 điểm (Đạt ≥ 180)',
      questions: [
        // ---- 听力 Listening (5 câu = 100 điểm) ----
        { sec: 'listen', kind: 'tf', audio: '明天去爬山，我准备了一些面包和水果，还带了两瓶矿泉水。',
          statement: '他明天打算带面包、水果和水去爬山。', statementPy: 'Tā míngtiān dǎsuàn dài miànbāo, shuǐguǒ hé shuǐ qù páshān.',
          answer: true, exp: 'Đúng — Trong bài nghe nói đã chuẩn bị bánh mì, hoa quả và 2 chai nước khoáng.' },
        { sec: 'listen', kind: 'tf', audio: '虽然这家医院离我家有点儿远，但是那里的医生都非常认真负责。',
          statement: '这家医院离他家很近。', statementPy: 'Zhè jiā yīyuàn lí tā jiā hěn jìn.',
          answer: false, exp: 'Sai — Bài nghe nói “虽然离我家有点儿远” (tuy hơi xa nhà), không phải rất gần.' },
        { sec: 'listen', kind: 'mcq',
          audio: '男：你的手机怎么一直响？快接吧。 女：别管了，肯定是推销电话，我正忙着写作业呢。 问：女的为什么不接电话？',
          turns: [
            { role: 'M', text: '你的手机怎么一直响？快接吧。' },
            { role: 'F', text: '别管了，肯定是推销电话，我正忙着写作业呢。' },
            { role: 'Q', text: '女的为什么不接电话？' }
          ],
          q: '女的为什么不接电话？', qPy: 'Nǚ de wèishénme bù jiē diànhuà?',
          opts: ['手机快没电了，她怕接了会关机', '她正在洗澡，根本没听见手机响', '她把手机忘在图书馆的教室里了', '她觉得是推销电话，而且正忙着'],
          answer: 3, exp: 'Đáp án D — Cô ấy nói chắc là điện thoại quảng cáo (推销电话) và đang bận làm bài tập.' },
        { sec: 'listen', kind: 'mcq',
          audio: '女：周末我们去看那部新电影吧，听说评价特别高。 男：好啊，不过我周六上午得去机场接朋友，下午才有空。 问：他们可能什么时候去看电影？',
          turns: [
            { role: 'F', text: '周末我们去看那部新电影吧，听说评价特别高。' },
            { role: 'M', text: '好啊，不过我周六上午得去机场接朋友，下午才有空。' },
            { role: 'Q', text: '他们可能什么时候去看电影？' }
          ],
          q: '他们可能什么时候去看电影？', qPy: 'Tāmen kěnéng shénme shíhou qù kàn diànyǐng?',
          opts: ['周六上午', '周五晚上', '周六下午', '下周一'],
          answer: 2, exp: 'Đáp án C — Sáng thứ Bảy anh ấy ra sân bay đón bạn, buổi chiều mới rảnh (下午才有空).' },
        { sec: 'listen', kind: 'mcq',
          audio: '男：请问，图书馆几点关门？ 女：平时晚上九点关门，不过今天是周末，会提前一个小时。 问：今天图书馆几点关门？',
          turns: [
            { role: 'M', text: '请问，图书馆几点关门？' },
            { role: 'F', text: '平时晚上九点关门，不过今天是周末，会提前一个小时。' },
            { role: 'Q', text: '今天图书馆几点关门？' }
          ],
          q: '今天图书馆几点关门？', qPy: 'Jīntiān túshūguǎn jǐ diǎn guānmén?',
          opts: ['晚上八点', '晚上七点', '晚上九点', '晚上十点'],
          answer: 0, exp: 'Đáp án A — Bình thường 9h đóng cửa, cuối tuần đóng sớm hơn 1 tiếng → 8h tối (晚上八点).' },

        // ---- 阅读 Reading (5 câu = 100 điểm) ----
        { sec: 'read', kind: 'mcq',
          q: '别看他年纪小，但他对电脑非常（ ）。', qPy: 'Bié kàn tā niánjì xiǎo, dàn tā duì diànnǎo fēicháng ( ).',
          opts: ['满意', '了解', '关心', '认真'],
          answer: 1, exp: 'Đáp án B (了解) — “对……非常了解” nghĩa là rất am hiểu về máy tính.' },
        { sec: 'read', kind: 'mcq',
          q: '今天天气突然降温了，出门前（ ）多穿一件毛衣。', qPy: 'Jīntiān tiānqì tūrán jiàngwēn le, chūmén qián ( ) duō chuān yí jiàn máoyī.',
          opts: ['忘记', '刚才', '终于', '记得'],
          answer: 3, exp: 'Đáp án D (记得) — Nhắc nhở “nhớ mặc thêm một chiếc áo len”.' },
        { sec: 'read', kind: 'mcq',
          q: '除了唱歌和跳舞以外，小王（ ）喜欢画画和旅游。', qPy: 'Chúle chànggē hé tiàowǔ yǐwài, Xiǎo Wáng ( ) xǐhuan huàhuà hé lǚyóu.',
          opts: ['才', '还', '就', '把'],
          answer: 1, exp: 'Đáp án B (还) — Cấu trúc HSK 3 chuẩn: “除了……以外，还……” (Ngoài ... ra, còn ...).' },
        { sec: 'read', kind: 'mcq',
          passage: '以前我很少锻炼身体，总是觉得容易累。从上个月开始，我每天早起半小时去公园跑步，现在不但精神好了很多，而且晚上睡得也更香了。',
          q: '根据这段话，作者现在怎么样？', qPy: 'Gēnjù zhè duàn huà, zuòzhě xiànzài zěnmeyàng?',
          opts: ['每天晚上睡不着觉', '觉得跑步太累想放弃', '精神更好，睡得也更香', '依然很少锻炼身体'],
          answer: 2, exp: 'Đáp án C — Nhờ chạy bộ mỗi sáng, tinh thần tốt hơn nhiều và ngủ ngon hơn.' },
        { sec: 'read', kind: 'mcq',
          passage: '买东西的时候，很多人只看价格便宜不便宜，其实质量才是最重要的。如果质量不好，用不了几天就坏了，反而更花钱。',
          q: '这段话主要想告诉我们什么？', qPy: 'Zhè duàn huà zhǔyào xiǎng gàosu wǒmen shénme?',
          opts: ['买东西时质量比价格更重要', '买东西时先看价格是否便宜', '价格便宜的商品通常很实用', '平时尽量少去商店买东西'],
          answer: 0, exp: 'Đáp án A — Đoạn văn nhấn mạnh “其实质量才是最重要的” (Chất lượng quan trọng hơn giá rẻ).' },

        // ---- 书写 Writing: 连词成句 (5 câu = 100 điểm, chuẩn HSK 3 với 被/把/已经/比/一边) ----
        { sec: 'write', kind: 'order',
          words: ['这个', '问题', '被', '他', '解决了'],
          shuffled: ['被', '问题', '解决了', '这个', '他'],
          endPunc: '。',
          answer: '这个问题被他解决了。',
          answers: ['这个问题被他解决了'],
          py: 'Zhège wèntí bèi tā jiějué le.',
          exp: 'Câu chữ 被 (chuẩn HSK 3): Chủ ngữ (这个问题) + 被 + Tác nhân (他) + Động từ (解决了) — Vấn đề này đã được anh ấy giải quyết rồi.' },
        { sec: 'write', kind: 'order',
          words: ['他', '把', '房间', '打扫得', '很干净'],
          shuffled: ['打扫得', '房间', '他', '很干净', '把'],
          endPunc: '。',
          answer: '他把房间打扫得很干净。',
          answers: ['他把房间打扫得很干净'],
          py: 'Tā bǎ fángjiān dǎsǎo de hěn gānjìng.',
          exp: 'Câu chữ 把: Chủ ngữ + 把 + Tân ngữ (房间) + Động từ + 得 + Bổ ngữ (很干净) — Anh ấy dọn phòng rất sạch sẽ.' },
        { sec: 'write', kind: 'order',
          words: ['我', '已经', '来中国', '学习中文', '两年了'],
          shuffled: ['两年了', '已经', '学习中文', '我', '来中国'],
          endPunc: '。',
          answer: '我已经来中国学习中文两年了。',
          answers: ['我已经来中国学习中文两年了', '我来中国学习中文已经两年了', '我来中国已经学习中文两年了'],
          py: 'Wǒ yǐjīng lái Zhōngguó xuéxí Zhōngwén liǎng nián le.',
          exp: 'Tôi đã đến Trung Quốc học tiếng Trung 2 năm rồi. (Cả “我已经来中国学习中文两年了” và “我来中国学习中文已经两年了” đều đúng ngữ pháp.)' },
        { sec: 'write', kind: 'order',
          words: ['今天', '比', '昨天', '暖和', '多了'],
          shuffled: ['昨天', '暖和', '今天', '多了', '比'],
          endPunc: '。',
          answer: '今天比昨天暖和多了。',
          answers: ['今天比昨天暖和多了', '昨天比今天暖和多了'],
          py: 'Jīntiān bǐ zuótiān nuǎnhuo duō le.',
          exp: 'Câu so sánh 比: A + 比 + B + Tính từ + 多了 — Hôm nay ấm hơn hôm qua nhiều (đảo A/B vẫn đúng ngữ pháp).' },
        { sec: 'write', kind: 'order',
          words: ['她', '一边', '听音乐', '一边', '做饭'],
          shuffled: ['做饭', '一边', '听音乐', '她', '一边'],
          endPunc: '。',
          answer: '她一边听音乐一边做饭。',
          answers: ['她一边听音乐一边做饭', '她一边做饭一边听音乐'],
          py: 'Tā yìbiān tīng yīnyuè yìbiān zuòfàn.',
          exp: 'Cấu trúc 一边……一边…… (vừa ... vừa ...): Cô ấy vừa nghe nhạc vừa nấu ăn (đổi thứ tự 2 động tác đều đúng).' }
      ]
    },

    hsk4: {
      id: 'hsk4',
      title: 'HSK 4 模拟真题',
      viTitle: 'Đề thi thử HSK 4',
      mins: 20,
      desc: '15 câu chuẩn cấu trúc HSK 4 (Nghe · Đọc · Viết) · Thang 300 điểm (Đạt ≥ 180)',
      questions: [
        // ---- 听力 Listening (5 câu = 100 điểm) ----
        { sec: 'listen', kind: 'tf', audio: '现在越来越多的人喜欢在网上购物，因为不但选择多、价格透明，而且还能直接送到家门口，非常省时间。',
          statement: '很多人觉得网购既方便又省时间。', statementPy: 'Hěn duō rén juéde wǎnggòu jì fāngbiàn yòu shěng shíjiān.',
          answer: true, exp: 'Đúng — Bài nghe nêu rõ mua sắm online nhiều lựa chọn, giao tận cửa và rất tiết kiệm thời gian.' },
        { sec: 'listen', kind: 'tf', audio: '这次演讲比赛我本来以为自己会非常紧张，没想到一走上台，看见台下朋友们鼓励的眼神，我反而冷静了下来。',
          statement: '他上台以后紧张得说不出话来。', statementPy: 'Tā shàngtái yǐhòu jǐnzhāng de shuō bu chū huà lái.',
          answer: false, exp: 'Sai — Trái lại, thấy ánh mắt cổ vũ của bạn bè, anh ấy bình tĩnh lại (反而冷静了下来).' },
        { sec: 'listen', kind: 'mcq',
          audio: '女：今天的会议记录你整理好了吗？下午经理开会要用。 男：快了，还剩最后一段总结，再给我十分钟就发到你邮箱。 问：男的正在做什么？',
          turns: [
            { role: 'F', text: '今天的会议记录你整理好了吗？下午经理开会要用。' },
            { role: 'M', text: '快了，还剩最后一段总结，再给我十分钟就发到你邮箱。' },
            { role: 'Q', text: '男的正在做什么？' }
          ],
          q: '男的正在做什么？', qPy: 'Nán de zhèngzài zuò shénme?',
          opts: ['整理会议记录', '和经理开会', '检查电子邮箱', '准备出差材料'],
          answer: 0, exp: 'Đáp án A — Anh ấy đang hoàn thiện đoạn cuối của biên bản cuộc họp (整理会议记录).' },
        { sec: 'listen', kind: 'mcq',
          audio: '男：咱们晚上去市中心那家新开的川菜馆吃饭吧？ 女：那家店味道是不错，但是周末排队至少要等一个小时，要不然咱们提前在网上取个号？ 问：女的是什么意思？',
          turns: [
            { role: 'M', text: '咱们晚上去市中心那家新开的川菜馆吃饭吧？' },
            { role: 'F', text: '那家店味道是不错，但是周末排队至少要等一个小时，要不然咱们提前在网上取个号？' },
            { role: 'Q', text: '女的是什么意思？' }
          ],
          q: '女的是什么意思？', qPy: 'Nǚ de shì shénme yìsi?',
          opts: ['她不太喜欢吃太辣的川菜', '她觉得那家店味道不够好', '她晚上加班没有时间吃饭', '她建议先在网上排队取个号'],
          answer: 3, exp: 'Đáp án D — Cô ấy gợi ý lấy số xếp hàng online trước (提前在网上取个号) để đỡ phải chờ lâu.' },
        { sec: 'listen', kind: 'mcq',
          audio: '女：你刚搬来这个城市不到半年，怎么对这里的交通这么熟悉？ 男：我平时喜欢周末到处逛逛，坐地铁、骑共享单车，走得多了自然就记住了。 问：男的为什么对交通很熟悉？',
          turns: [
            { role: 'F', text: '你刚搬来这个城市不到半年，怎么对这里的交通这么熟悉？' },
            { role: 'M', text: '我平时喜欢周末到处逛逛，坐地铁、骑共享单车，走得多了自然就记住了。' },
            { role: 'Q', text: '男的为什么对交通很熟悉？' }
          ],
          q: '男的为什么对交通很熟悉？', qPy: 'Nán de wèishénme duì jiāotōng hěn shúxī?',
          opts: ['他是一名出租车司机', '他周末经常到处逛', '他在这里住了十几年', '他每天都在背地图'],
          answer: 1, exp: 'Đáp án B — Cuối tuần anh ấy hay đi dạo khắp nơi bằng tàu điện và xe đạp công cộng.' },

        // ---- 阅读 Reading (5 câu = 100 điểm) ----
        { sec: 'read', kind: 'mcq',
          q: '这里的自然风景非常优美，每年都（ ）大量的国内外游客前来参观。',
          qPy: 'Zhèlǐ de zìrán fēngjǐng fēicháng yōuměi, měinián dōu ( ) dàliàng de guónèiwài yóukè qiánlái cānguān.',
          opts: ['决定', '坚持', '吸引', '安排'],
          answer: 2, exp: 'Đáp án C (吸引) — “吸引大量的游客” nghĩa là thu hút lượng lớn du khách.' },
        { sec: 'read', kind: 'mcq',
          q: '无论遇到什么困难，只要我们互相鼓励、不轻易放弃，就一定能够（ ）它。',
          qPy: 'Wúlùn yùdào shénme kùnnan, zhǐyào wǒmen hùxiāng gǔlì, bù qīngyì fàngqì, jiù yídìng nénggòu ( ) tā.',
          opts: ['克服', '适应', '批评', '浪费'],
          answer: 0, exp: 'Đáp án A (克服) — Cụm từ chuẩn HSK 4: “克服困难” (khắc phục / vượt qua khó khăn).' },
        { sec: 'read', kind: 'mcq',
          q: '这份工作（ ）工资待遇不错，而且发展空间也很大，我决定接受邀请。',
          qPy: 'Zhè fèn gōngzuò ( ) gōngzī dàiyù búcuò, érqiě fāzhǎn kōngjiān yě hěn dà, wǒ juédìng jiēshòu yāoqǐng.',
          opts: ['即使', '尽管', '否则', '不仅'],
          answer: 3, exp: 'Đáp án D (不仅) — Cấu trúc “不仅……，而且……” (Không những ... mà còn ...).' },
        { sec: 'read', kind: 'mcq',
          passage: '研究表明，人在面对压力时，适当听一些舒缓的音乐或者去户外散步二十分钟，比一直坐在电脑前硬撑更能提高工作效率。',
          q: '根据这段话，压力大时怎么做更好？', qPy: 'Gēnjù zhè duàn huà, yālì dà shí zěnme zuò gèng hǎo?',
          opts: ['一直坐在电脑前加班', '适当听音乐或外出散步', '多喝几杯浓咖啡提神', '先放下手头所有工作'],
          answer: 1, exp: 'Đáp án B — Nghe nhạc nhẹ hoặc đi dạo ngoài trời 20 phút giúp nâng cao hiệu suất tốt hơn.' },
        { sec: 'read', kind: 'mcq',
          passage: '与人沟通时，学会“倾听”往往比急着表达自己的观点更重要。认真听对方把话说完，不仅是一种礼貌，也能帮你更准确地理解对方的真实想法。',
          q: '这段话主要强调沟通中什么很重要？', qPy: 'Zhè duàn huà zhǔyào qiángdiào gōutōng zhōng shénme hěn zhòngyào?',
          opts: ['表达观点时语气坚定', '先表达自己的观点', '认真倾听对方说话', '尽量简短地和人交流'],
          answer: 2, exp: 'Đáp án C — Nhấn mạnh việc lắng nghe nghiêm túc (学会倾听) vừa lịch sự vừa giúp hiểu đúng ý đối phương.' },

        // ---- 书写 Writing: 连词成句 (5 câu = 100 điểm) ----
        { sec: 'write', kind: 'order',
          words: ['适应', '这种气候', '需要', '几天', '时间'],
          shuffled: ['需要', '这种气候', '时间', '适应', '几天'],
          endPunc: '。',
          answer: '适应这种气候需要几天时间。',
          answers: ['适应这种气候需要几天时间'],
          py: 'Shìyìng zhè zhǒng qìhòu xūyào jǐ tiān shíjiān.',
          exp: 'Thích nghi với khí hậu này cần vài ngày. (适应这种气候 làm chủ ngữ + 需要几天时间)' },
        { sec: 'write', kind: 'order',
          words: ['由于', '突然下起大雨', '足球比赛', '只好', '推迟了'],
          shuffled: ['只好', '足球比赛', '推迟了', '由于', '突然下起大雨'],
          endPunc: '。',
          answer: '由于突然下起大雨，足球比赛只好推迟了。',
          answers: ['由于突然下起大雨足球比赛只好推迟了', '足球比赛由于突然下起大雨只好推迟了'],
          py: 'Yóuyú tūrán xià qǐ dàyǔ, zúqiú bǐsài zhǐhǎo tuīchí le.',
          exp: 'Cấu trúc 由于……，只好…… (Do ... nên đành phải ...): Do trời đột ngột mưa to, trận bóng đành phải hoãn.' },
        { sec: 'write', kind: 'order',
          words: ['他', '终于', '通过了', '今年的', 'HSK四级考试'],
          shuffled: ['通过了', '今年的', '他', 'HSK四级考试', '终于'],
          endPunc: '。',
          answer: '他终于通过了今年的HSK四级考试。',
          answers: ['他终于通过了今年的HSK四级考试', '今年的HSK四级考试他终于通过了'],
          py: 'Tā zhōngyú tōngguò le jīnnián de HSK sìjí kǎoshì.',
          exp: 'Phó từ 终于 (cuối cùng) đứng trước động từ 通过了 — Anh ấy cuối cùng đã thi đỗ kỳ thi HSK 4 năm nay.' },
        { sec: 'write', kind: 'order',
          words: ['这个问题', '虽然', '很复杂', '但并不是', '没有办法解决'],
          shuffled: ['很复杂', '没有办法解决', '虽然', '这个问题', '但并不是'],
          endPunc: '。',
          answer: '这个问题虽然很复杂，但并不是没有办法解决。',
          answers: ['这个问题虽然很复杂但并不是没有办法解决', '虽然这个问题很复杂但并不是没有办法解决'],
          py: 'Zhège wèntí suīrán hěn fùzá, dàn bìng bú shì méiyǒu bànfǎ jiějué.',
          exp: 'Cấu trúc 虽然……，但并不是…… (Tuy ... nhưng không phải là ...): Vấn đề này tuy phức tạp nhưng không phải không có cách giải quyết.' },
        { sec: 'write', kind: 'order',
          words: ['我们', '应该', '珍惜', '身边', '每一位朋友'],
          shuffled: ['珍惜', '每一位朋友', '我们', '身边', '应该'],
          endPunc: '。',
          answer: '我们应该珍惜身边每一位朋友。',
          answers: ['我们应该珍惜身边每一位朋友'],
          py: 'Wǒmen yīnggāi zhēnxī shēnbiān měi yí wèi péngyou.',
          exp: 'Chúng ta nên trân trọng từng người bạn bên cạnh mình.' }
      ]
    }
  };

  function normZh(s) {
    return String(s || '').replace(/[，。？！、,.?!\s]/g, '');
  }

  function gradeExam(exam, answers) {
    const counts = { listen: { ok: 0, tot: 0 }, read: { ok: 0, tot: 0 }, write: { ok: 0, tot: 0 } };
    const details = exam.questions.map(function (q, idx) {
      const a = Array.isArray(answers) ? answers[idx] : undefined;
      counts[q.sec].tot++;
      let good = false;
      if (q.kind === 'tf') good = a === q.answer;
      else if (q.kind === 'mcq') good = a === q.answer;
      else if (q.kind === 'order') {
        const joined = Array.isArray(a) ? normZh(a.join('')) : '';
        const validList = (q.answers || [q.answer]).map(normZh);
        good = joined.length > 0 && validList.indexOf(joined) >= 0;
      }
      if (good) counts[q.sec].ok++;
      return { q: q, user: a, good: good, idx: idx };
    });
    const listen = counts.listen.tot ? Math.round((counts.listen.ok / counts.listen.tot) * 100) : 0;
    const read = counts.read.tot ? Math.round((counts.read.ok / counts.read.tot) * 100) : 0;
    const write = counts.write.tot ? Math.round((counts.write.ok / counts.write.tot) * 100) : 0;
    const total = listen + read + write;
    return { listen: listen, read: read, write: write, total: total, passed: total >= 180, details: details };
  }

  const KEY = 'hanyuquest_mock_best', HIST_KEY = 'hanyuquest_mock_hist';
  function loadBest() {
    try {
      const r = JSON.parse(localStorage.getItem(KEY));
      return (r && typeof r === 'object' && !Array.isArray(r)) ? r : {};
    } catch (e) { return {}; }
  }
  function saveBest(examId, score) {
    const b = loadBest();
    if (typeof b[examId] !== 'number' || !Number.isFinite(b[examId]) || score > b[examId]) {
      b[examId] = score;
      try { localStorage.setItem(KEY, JSON.stringify(b)); } catch (e) {}
    }
    return b;
  }
  function loadHistory() {
    try {
      const r = JSON.parse(localStorage.getItem(HIST_KEY));
      return Array.isArray(r) ? r.filter(function (x) { return x && typeof x.score === 'number'; }).slice(0, 5) : [];
    } catch (e) { return []; }
  }
  function pushHistory(examId, score, date) {
    const h = loadHistory();
    h.unshift({ examId: examId, score: score, date: date || '' });
    const trimmed = h.slice(0, 5);
    try { localStorage.setItem(HIST_KEY, JSON.stringify(trimmed)); } catch (e) {}
    return trimmed;
  }
  function clearBest() {
    try { localStorage.removeItem(KEY); localStorage.removeItem(HIST_KEY); } catch (e) {}
  }

  root.MockExam = {
    EXAMS: EXAMS, gradeExam: gradeExam,
    loadBest: loadBest, saveBest: saveBest,
    loadHistory: loadHistory, pushHistory: pushHistory, clearBest: clearBest
  };
})(typeof window !== 'undefined' ? window : this);
