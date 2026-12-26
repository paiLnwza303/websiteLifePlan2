
        // --- 30 Questions for Self-Awareness ---
        const selfAwarenessQuestions = [
            "1. ปัจจุบันในชีวิตประจำวัน อะไรคือสิ่งที่คุณควบคุมได้จริงๆ และอะไรคือสิ่งที่คุณควบคุมไม่ได้เลย?",
            "2. หากวันนี้เป็นวันสุดท้ายของชีวิต คุณจะเสียดายอะไรมากที่สุดเพราะยังไม่ได้ทำ?",
            "3. ความสุขที่แท้จริงของคุณในตอนนี้หน้าตาเป็นอย่างไร (ไม่ใช่สิ่งที่คนอื่นคาดหวัง)?",
            "4. ความกลัวหรือความกังวลใดที่ฉุดรั้งคุณไว้มากที่สุดในขณะนี้?",
            "5. คุณมักจะใช้เวลาส่วนใหญ่ไปกับเรื่องที่มีคุณค่าจริงๆ หรือเรื่องไร้สาระมากกว่ากัน?",
            "6. จุดแข็งหรือความสามารถพิเศษใดในตัวคุณที่โดดเด่นที่สุดแต่ยังไม่ได้ถูกดึงศักยภาพออกมาใช้?",
            "7. นิสัยหรือพฤติกรรมเดิมๆ ข้อไหนที่คุณอยากเลิกมากที่สุดเพราะมันทำลายโอกาสในชีวิต?",
            "8. ใครคือ 3 คนในชีวิตที่ส่งผลกระทบเชิงบวกกับคุณมากที่สุด และคุณได้แสดงความขอบคุณพวกเขาครั้งสุดท้ายเมื่อไหร่?",
            "9. คุณนิยามคำว่า 'ความสำเร็จ' ว่าอย่างไรสำหรับตัวคุณเอง?",
            "10. ความล้มเหลวครั้งใหญ่ที่สุดในอดีตสอนบทเรียนอะไรที่มีค่าที่สุดให้กับคุณ?",
            "11. ในช่วง 6 เดือนที่ผ่านมา คุณได้เรียนรู้ทักษะหรือแนวคิดใหม่อะไรที่เปลี่ยนมุมมองชีวิตไปเลย?",
            "12. อะไรคือเสียงวิจารณ์ในหัวของคุณเองที่บั่นทอนกำลังใจคุณบ่อยที่สุด?",
            "13. คุณรู้สึกมีพลังงานเต็มเปี่ยมและมีความสุขที่สุดเมื่อได้ทำกิจกรรมอะไร?",
            "14. ขอบเขต (Boundaries) ในชีวิตด้านไหนที่คุณควรขีดเส้นให้ชัดเจนยิ่งขึ้นเพื่อปกป้องความสงบสุขของจิตใจ?",
            "15. ถ้าเงินไม่ใช่ปัญหาและคุณไม่ต้องกังวลเรื่องรายได้ คุณจะเลือกใช้ชีวิตแต่ละวันอย่างไร?",
            "16. สุขภาพร่างกายและจิตใจของคุณในตอนนี้กำลังบอกอะไรกับคุณ?",
            "17. ความเชื่อหรือค่านิยม (Core Values) สูงสุด 3 ข้อในการดำเนินชีวิตของคุณคืออะไร?",
            "18. คุณมักจะเปรียบเทียบตัวเองกับคนอื่นในเรื่องใดบ่อยที่สุด และวิธีแก้คืออะไร?",
            "19. มีความลับหรือความจริงอะไรที่คุณยังไม่กล้าเผชิญหน้ากับตัวเอง?",
            "20. ถ้าคุณสามารถเขียนจดหมายถึงตัวคุณเองในอีก 10 ปีข้างหน้า คุณอยากบอกอะไรเขา?",
            "21. ความสัมพันธ์รอบตัวคุณตอนนี้หล่อเลี้ยงหรือสูบพลังงานชีวิตคุณไปมากกว่ากัน?",
            "22. งานหรือหน้าที่ที่คุณทำอยู่ทุกวันนี้ สะท้อนตัวตนที่แท้จริงของคุณมากแค่ไหน?",
            "23. คุณมีความใจดีกับตัวเองมากพอไหม หรือคุณมักจะตำหนิตัวเองรุนแรงเกินไป?",
            "24. หากพรุ่งนี้คุณต้องเริ่มต้นชีวิตใหม่จากศูนย์ คุณจะเริ่มทำสิ่งแรกจากอะไร?",
            "25. ความคาดหวังของสังคมหรือครอบครัวข้อใดที่คุณรู้สึกอึดอัดมากที่สุด?",
            "26. คุณใช้เวลาอยู่กับความเงียบและความสงบเพื่อฟังเสียงหัวใจตัวเองบ่อยแค่ไหน?",
            "27. อารมณ์ความรู้สึกด้านลบ (เช่น โกรธ อิจฉา น้อยใจ) อะไรที่คุณมักเก็บไว้และควรปล่อยวาง?",
            "28. คุณได้ทำตามคำสัญญาที่เคยให้ไว้กับตัวเองครั้งล่าสุดเมื่อไหร่?",
            "29. โลกใบนี้จะจดจำคุณในฐานะอะไร หากวันนี้คุณต้องจากไป?",
            "30. ก้าวเล็กๆ 1 ก้าวที่คุณสามารถเริ่มต้นทำได้ทันทีในวันนี้ เพื่อชีวิตที่ดีขึ้นคืออะไร?"
        ];

        // My Thoughts sub-views + guided (one question per screen) mode
        let thoughtSubView = null;   // null | 'questions'
        let guidedIndex = null;      // null = off, otherwise index into PROFILE_QUESTIONS
        let guidedError = '';
        let quizWarn = false;
        // To add a new guided question, just add an object here (type: text | number | choice)
        const PROFILE_QUESTIONS = [
            { key: 'name', type: 'text', label: 'คุณชื่ออะไร', placeholder: 'พิมพ์ชื่อหรือชื่อเล่นของคุณ' },
            { key: 'gender', type: 'choice', label: 'เพศอะไร', options: ['ชาย', 'หญิง', 'อื่นๆ', 'ไม่ต้องการระบุ'] },
            { key: 'age', type: 'number', label: 'อายุเท่าไหร่', placeholder: 'เช่น 30', min: 1, max: 120, unit: 'ปี' },
            { key: 'lifespan', type: 'number', label: 'อยากมีชีวิตถึงอายุเท่าไหร่', placeholder: 'เช่น 90', min: 1, max: 150, unit: 'ปี' }
        ];

        const QUIZ_QUESTIONS = {
            physical: [
                'ฉันพอใจกับระดับพลังงานในแต่ละวันของตัวเอง',
                'ฉันพอใจกับคุณภาพการนอนหลับของตัวเอง',
                'ฉันพอใจกับความสม่ำเสมอในการออกกำลังกาย',
                'ฉันพอใจกับอาหารการกินของตัวเองในแต่ละวัน',
                'ฉันพอใจกับสภาพร่างกายโดยรวม (ไม่เจ็บป่วยง่าย)',
                'ฉันพอใจกับรูปร่าง/น้ำหนักตัวตอนนี้',
                'ฉันพอใจกับการตรวจสุขภาพ/ดูแลป้องกันโรคของตัวเอง',
                'ฉันพอใจกับความสามารถในการทำกิจกรรมทางกายที่อยากทำ',
                'ฉันพอใจกับการพักผ่อนและผ่อนคลายร่างกาย',
                'โดยรวมแล้วฉันพอใจกับสุขภาพกายของตัวเองตอนนี้'
            ],
            mind: [
                'ฉันพอใจกับความสามารถในการจัดการความเครียดของตัวเอง',
                'ฉันพอใจกับความมั่นคงทางอารมณ์ของตัวเอง',
                'ฉันพอใจกับการที่ตัวเองมองโลกในแง่บวก',
                'ฉันพอใจกับความสามารถในการพักผ่อนทางใจ (ไม่คิดมากเกินไป)',
                'ฉันพอใจกับการรับมือกับความผิดหวัง/ความล้มเหลว',
                'ฉันพอใจกับความมั่นใจในตัวเอง',
                'ฉันพอใจกับการที่ตัวเองรู้จักและเข้าใจอารมณ์ตนเอง',
                'ฉันพอใจกับความสงบสุขภายในใจโดยทั่วไป',
                'ฉันพอใจกับการให้อภัยตัวเองและผู้อื่น',
                'โดยรวมแล้วฉันพอใจกับสุขภาพจิตและอารมณ์ของตัวเองตอนนี้'
            ],
            spiritual: [
                'ฉันพอใจกับความรู้สึกว่าชีวิตมีความหมาย',
                'ฉันพอใจกับการใช้เวลาทบทวน/ไตร่ตรองชีวิตตัวเอง',
                'ฉันพอใจกับความเชื่อมโยงกับสิ่งที่ยิ่งใหญ่กว่าตัวเอง (ศรัทธา/ธรรมชาติ/จักรวาล)',
                'ฉันพอใจกับการใช้ชีวิตให้สอดคล้องกับคุณค่าที่ตัวเองเชื่อ',
                'ฉันพอใจกับความสงบและการอยู่กับปัจจุบันขณะ',
                'ฉันพอใจกับการฝึกฝนจิตใจ (สมาธิ/สวดมนต์/การไตร่ตรอง)',
                'ฉันพอใจกับความรู้สึกขอบคุณต่อสิ่งต่างๆ ในชีวิต',
                'ฉันพอใจกับการค้นหาเป้าหมาย/จุดมุ่งหมายของชีวิต',
                'ฉันพอใจกับการให้อภัยและปล่อยวาง',
                'โดยรวมแล้วฉันพอใจกับมิติจิตวิญญาณของชีวิตตัวเองตอนนี้'
            ],
            finance: [
                'ฉันพอใจกับรายได้ของตัวเองตอนนี้',
                'ฉันพอใจกับการควบคุมรายจ่ายของตัวเอง',
                'ฉันพอใจกับจำนวนเงินออมที่มีอยู่',
                'ฉันพอใจกับการวางแผนการลงทุนเพื่ออนาคต',
                'ฉันพอใจกับระดับหนี้สิน (หรือการไม่มีหนี้) ของตัวเอง',
                'ฉันพอใจกับความมั่นคงทางการเงินในระยะยาว',
                'ฉันพอใจกับความรู้ความเข้าใจด้านการเงินของตัวเอง',
                'ฉันพอใจกับการมีเงินสำรองฉุกเฉิน',
                'ฉันพอใจกับความสามารถในการใช้เงินเพื่อสิ่งที่มีคุณค่ากับตัวเอง',
                'โดยรวมแล้วฉันพอใจกับสถานะการเงินของตัวเองตอนนี้'
            ],
            relationship: [
                'ฉันพอใจกับความสัมพันธ์กับคนในครอบครัว',
                'ฉันพอใจกับความสัมพันธ์กับคนรัก/คู่ชีวิต (ถ้ามี)',
                'ฉันพอใจกับเวลาที่ได้ใช้ร่วมกับคนที่รัก',
                'ฉันพอใจกับการสื่อสารในความสัมพันธ์ใกล้ชิดของตัวเอง',
                'ฉันพอใจกับความไว้วางใจที่มีต่อคนใกล้ชิด',
                'ฉันพอใจกับการได้รับการสนับสนุนจากคนใกล้ชิดยามต้องการ',
                'ฉันพอใจกับความสามารถในการแสดงความรักและความห่วงใย',
                'ฉันพอใจกับการแก้ไขความขัดแย้งในความสัมพันธ์',
                'ฉันพอใจกับความสมดุลระหว่างการให้พื้นที่และความใกล้ชิด',
                'โดยรวมแล้วฉันพอใจกับความสัมพันธ์ใกล้ชิดในชีวิตตัวเองตอนนี้'
            ],
            social: [
                'ฉันพอใจกับจำนวนเพื่อนและความสัมพันธ์ทางสังคมที่มี',
                'ฉันพอใจกับคุณภาพของมิตรภาพที่มี',
                'ฉันพอใจกับการมีส่วนร่วมในชุมชน/กลุ่มที่สนใจร่วมกัน',
                'ฉันพอใจกับเครือข่ายทางสังคม/การงานที่มี',
                'ฉันพอใจกับความรู้สึกเป็นส่วนหนึ่งของกลุ่ม/สังคม',
                'ฉันพอใจกับเวลาที่ได้ใช้ทำกิจกรรมทางสังคม',
                'ฉันพอใจกับความสามารถในการสร้างมิตรภาพใหม่ๆ',
                'ฉันพอใจกับการได้ช่วยเหลือหรือตอบแทนสังคม',
                'ฉันพอใจกับความสมดุลระหว่างเวลาส่วนตัวและเวลาสังคม',
                'โดยรวมแล้วฉันพอใจกับชีวิตทางสังคมของตัวเองตอนนี้'
            ],
            career: [
                'ฉันพอใจกับงาน/อาชีพที่ทำอยู่ตอนนี้',
                'ฉันพอใจกับความก้าวหน้าในสายอาชีพของตัวเอง',
                'ฉันพอใจกับทักษะและความสามารถที่ตัวเองมีในการทำงาน',
                'ฉันพอใจกับความสมดุลระหว่างงานกับชีวิตส่วนตัว',
                'ฉันพอใจกับความหมาย/คุณค่าที่ได้จากงานที่ทำ',
                'ฉันพอใจกับความสัมพันธ์กับเพื่อนร่วมงาน/หัวหน้า',
                'ฉันพอใจกับโอกาสในการเรียนรู้และพัฒนาตัวเองในสายงาน',
                'ฉันพอใจกับผลตอบแทน/การยอมรับที่ได้จากงาน',
                'ฉันพอใจกับทิศทาง/เป้าหมายในสายอาชีพของตัวเอง',
                'โดยรวมแล้วฉันพอใจกับการงาน/ธุรกิจของตัวเองตอนนี้'
            ]
        };

        const QUIZ_ADVICE = {
            physical: {
                low: 'คะแนนด้านร่างกายค่อนข้างต่ำ ลองเริ่มจากสิ่งเล็กๆ เช่น นอนให้เป็นเวลา ดื่มน้ำให้พอ และเดินออกกำลังกายวันละ 10-15 นาที ก่อนขยับไปทำเป้าหมายใหญ่',
                mid: 'สุขภาพกายยังมีช่องว่างให้ปรับปรุง ลองตั้งเป้าหมายออกกำลังกายสม่ำเสมอ 2-3 ครั้ง/สัปดาห์ และจัดระเบียบการกินการนอนให้เป็นระบบมากขึ้น',
                good: 'สุขภาพกายอยู่ในเกณฑ์ดี ลองต่อยอดด้วยการตรวจสุขภาพประจำปีและหาความท้าทายใหม่ๆ เช่น กิจกรรมกีฬาที่ไม่เคยลอง',
                great: 'สุขภาพกายอยู่ในระดับดีเยี่ยม! รักษาความสม่ำเสมอนี้ไว้ และอาจช่วยส่งต่อแรงบันดาลใจให้คนรอบตัวดูแลสุขภาพด้วย'
            },
            mind: {
                low: 'จิตใจและอารมณ์กำลังต้องการการดูแล ลองหาเวลาพักผ่อนทางใจ พูดคุยกับคนที่ไว้ใจได้ หรือปรึกษาผู้เชี่ยวชาญถ้ารู้สึกหนักเกินจะรับมือคนเดียว',
                mid: 'สภาพจิตใจยังผันผวนบ้าง ลองฝึกจัดการความเครียดด้วยการหายใจ/สมาธิสั้นๆ ทุกวัน และหาเวลาทำกิจกรรมที่ทำให้ใจสงบ',
                good: 'สุขภาพจิตอยู่ในเกณฑ์ดี ลองรักษาสมดุลนี้ด้วยการหมั่นสังเกตอารมณ์ตัวเองและหาพื้นที่ผ่อนคลายสม่ำเสมอ',
                great: 'จิตใจแข็งแรงและมั่นคงมาก! ใช้จุดแข็งนี้เป็นฐานสนับสนุนด้านอื่นๆ ของชีวิต และแบ่งปันพลังบวกให้คนรอบข้าง'
            },
            spiritual: {
                low: 'มิติจิตวิญญาณยังรู้สึกห่างไกล ลองเริ่มจากการใช้เวลาเงียบๆ ทบทวนตัวเองวันละ 5-10 นาที หรือเขียนบันทึกสิ่งที่รู้สึกขอบคุณ',
                mid: 'เริ่มมีความเชื่อมโยงกับความหมายของชีวิตบ้างแล้ว ลองหากิจกรรมที่ช่วยให้ใจสงบมากขึ้น เช่น การทำสมาธิ อยู่กับธรรมชาติ หรืออ่านหนังสือที่สร้างแรงบันดาลใจ',
                good: 'มีความเชื่อมโยงกับคุณค่าและความหมายของชีวิตดี ลองต่อยอดด้วยการใช้ชีวิตให้สอดคล้องกับคุณค่านั้นมากขึ้นในการตัดสินใจประจำวัน',
                great: 'มิติจิตวิญญาณแข็งแรงมาก ใช้ความชัดเจนด้านคุณค่าและความหมายนี้นำทางการตัดสินใจใหญ่ๆ ในชีวิตต่อไป'
            },
            finance: {
                low: 'สถานะการเงินกำลังต้องการความใส่ใจ ลองเริ่มจากการจดบันทึกรายรับ-รายจ่าย และตั้งเป้าออมเล็กๆ ที่ทำได้จริงก่อน',
                mid: 'การเงินเริ่มมีโครงสร้างแล้ว ลองวางแผนเงินสำรองฉุกเฉินให้ครอบคลุม 3-6 เดือน และศึกษาการลงทุนเบื้องต้นเพิ่มเติม',
                good: 'สถานะการเงินอยู่ในเกณฑ์ดี ลองทบทวนแผนการลงทุนระยะยาวและเป้าหมายทางการเงินให้ชัดเจนขึ้นอีกขั้น',
                great: 'การเงินมั่นคงมาก! รักษาวินัยนี้ไว้ และอาจพิจารณาต่อยอดสู่เป้าหมายใหญ่ เช่น อิสรภาพทางการเงินหรือการให้กลับคืนสังคม'
            },
            relationship: {
                low: 'ความสัมพันธ์ใกล้ชิดกำลังต้องการความใส่ใจ ลองหาเวลาพูดคุยอย่างตั้งใจฟังกับคนสำคัญในชีวิต แม้เพียงไม่กี่นาทีต่อวัน',
                mid: 'ความสัมพันธ์มีพื้นฐานที่ดีอยู่แล้ว ลองสร้างช่วงเวลาคุณภาพร่วมกันให้สม่ำเสมอมากขึ้น และฝึกสื่อสารความรู้สึกอย่างตรงไปตรงมา',
                good: 'ความสัมพันธ์ใกล้ชิดอยู่ในเกณฑ์ดี ลองรักษาความสม่ำเสมอนี้และหาวิธีสร้างความประทับใจเล็กๆ ให้กันอยู่เสมอ',
                great: 'ความสัมพันธ์ใกล้ชิดแข็งแรงมาก! เป็นฐานที่ดีมากสำหรับชีวิต ลองส่งต่อความรักและการสนับสนุนนี้ไปยังคนรอบข้างอื่นๆ ด้วย'
            },
            social: {
                low: 'ชีวิตทางสังคมยังค่อนข้างห่างเหิน ลองเริ่มจากการติดต่อเพื่อนเก่าหรือเข้าร่วมกิจกรรม/กลุ่มที่สนใจสักหนึ่งอย่าง',
                mid: 'มีเครือข่ายทางสังคมอยู่บ้างแล้ว ลองขยายวงด้วยการเข้าร่วมกิจกรรมใหม่ๆ หรือนัดเจอเพื่อนให้สม่ำเสมอขึ้น',
                good: 'ชีวิตทางสังคมอยู่ในเกณฑ์ดี ลองรักษาความสัมพันธ์เหล่านี้ไว้และหาโอกาสช่วยเหลือหรือตอบแทนชุมชนบ้าง',
                great: 'ชีวิตทางสังคมแข็งแรงมาก! ใช้เครือข่ายที่ดีนี้สร้างคุณค่าให้ทั้งตัวเองและคนรอบข้างต่อไป'
            },
            career: {
                low: 'เส้นทางอาชีพกำลังต้องการการทบทวน ลองตั้งคำถามว่าอะไรที่ทำให้ไม่พอใจ และเริ่มมองหาทักษะหรือโอกาสใหม่ๆ ทีละก้าว',
                mid: 'งานและอาชีพมีพื้นฐานที่ใช้ได้ ลองตั้งเป้าหมายพัฒนาทักษะหรือหาความหมายในงานที่ทำให้ชัดเจนขึ้น',
                good: 'การงานอยู่ในเกณฑ์ดี ลองวางแผนก้าวต่อไปในสายอาชีพ และหาสมดุลระหว่างงานกับชีวิตด้านอื่นให้ดียิ่งขึ้น',
                great: 'การงานและธุรกิจไปได้สวยมาก! ใช้โมเมนตัมนี้ต่อยอดสู่เป้าหมายใหญ่ หรือแบ่งปันประสบการณ์ให้คนอื่นต่อไป'
            }
        };

        const AREA_COLOR_HEX = {
            rose: '#f43f5e', amber: '#f59e0b', violet: '#8b5cf6', emerald: '#10b981',
            pink: '#ec4899', cyan: '#06b6d4', blue: '#3b82f6',
            orange: '#f97316', teal: '#14b8a6', indigo: '#6366f1', lime: '#84cc16', sky: '#0ea5e9', fuchsia: '#d946ef'
        };

        // --- Default Life Areas ---
        // --- Application State ---
        let appState = {
            currentTab: 'home',
            birthYear: null,
            plans: [],
            lifeChapters: [],
            quotes: [],
            todayQuote: '',
            darkMode: false,
            areas: [
                { id: 'physical', name: 'ร่างกาย', description: 'สุขภาพกาย การออกกำลังกาย การพักผ่อน และโภชนาการ', icon: 'fa-heart-pulse', color: 'rose' },
                { id: 'mind', name: 'จิตใจและอารมณ์', description: 'สุขภาพจิต อารมณ์ และความสงบภายใน', icon: 'fa-brain', color: 'amber' },
                { id: 'spiritual', name: 'จิตวิญญาณ', description: 'ความหมายของชีวิต ศรัทธา และการเชื่อมโยงกับสิ่งที่ยิ่งใหญ่กว่าตัวเอง', icon: 'fa-om', color: 'violet' },
                { id: 'finance', name: 'การเงิน', description: 'รายได้ การออม การลงทุน และความมั่นคงทางการเงิน', icon: 'fa-wallet', color: 'emerald' },
                { id: 'relationship', name: 'ความสัมพันธ์', description: 'ครอบครัว คนรัก และคนใกล้ชิด', icon: 'fa-users', color: 'pink' },
                { id: 'social', name: 'สังคม', description: 'เพื่อน ชุมชน และเครือข่ายทางสังคม', icon: 'fa-people-group', color: 'cyan' },
                { id: 'career', name: 'การงานและธุรกิจ', description: 'งาน อาชีพ ธุรกิจ และการเติบโตในสายอาชีพ', icon: 'fa-briefcase', color: 'blue' }
            ],
            isAllCollapsed: false,
            collapsedGroups: {
                tools: false,
                overviews: false,
                areasGroup: false
            },
            collapsedAreas: {},
            collapsedSteps: {},
            thoughtAnswers: {},
            profile: { name: '', gender: '', age: null, lifespan: null },
            areaTasks: [],
            trash: [],
            smartLists: [],
            qualityQuizDraft: {},
            qualityQuizHistory: [],
            reflectionGroups: [
                { id: 1, name: 'มองย้อนกลับไปในอดีต', questions: [
                    'มีอะไรที่ฉันทำได้ดีในช่วงที่ผ่านมา?',
                    'ความสำเร็จเล็กๆ ที่ฉันมองข้ามไปคืออะไร?',
                    'ถ้าให้คำแนะนำตัวเองเมื่อ 1 ปีก่อน จะพูดว่าอะไร?'
                ]},
                { id: 2, name: 'มองเข้ามาที่ตัวตนและความรู้สึกปัจจุบัน', questions: [
                    'ตอนนี้ฉันรู้สึกอย่างไรกับชีวิตตัวเองบ้าง?',
                    'ตอนนี้ฉันกำลังหลีกเลี่ยงอะไรอยู่หรือเปล่า?',
                    'ฉันดูแลตัวเองดีพอหรือยัง?'
                ]},
                { id: 3, name: 'มองออกไปรอบตัว', questions: [
                    'ใครคือคนที่ฉันอยากขอบคุณตอนนี้?',
                    'ความสัมพันธ์ไหนที่ฉันอยากให้เวลามากขึ้น?',
                    'สภาพแวดล้อมรอบตัวตอนนี้ส่งผลต่อฉันอย่างไรบ้าง?'
                ]},
                { id: 4, name: 'มองไปข้างหน้า', questions: [
                    'มีอะไรที่ฉันอยากปรับปรุงหรือทำให้ดีขึ้น?',
                    'ภาพชีวิตที่ฉันอยากเห็นในอีก 1 ปีข้างหน้าเป็นอย่างไร?',
                    'มีอะไรที่ฉันอยากเริ่มทำแต่ยังไม่ได้เริ่มสักที?'
                ]},
                { id: 5, name: 'ด้านคุณค่าและเป้าหมาย', questions: [
                    'ถ้าวันนี้เป็นวันสุดท้าย ฉันจะเสียดายอะไรที่ยังไม่ได้ทำ?',
                    'คุณค่าอะไรที่สำคัญที่สุดสำหรับฉันตอนนี้?',
                    'ฉันกำลังใช้ชีวิตสอดคล้องกับสิ่งที่ให้คุณค่าอยู่หรือเปล่า?'
                ]},
                { id: 6, name: 'อื่นๆ', questions: [] }
            ],
            vision: {
                dreamLife: '',
                longTermView: '',
                roleModel: '',
                coreValues: [],
                whyThisMatters: ''
            },
            odysseyGoals: [],
            timeline100: [
                { range: '0-5', title: 'ปฐมวัยและการเรียนรู้พื้นฐาน', goals: [] },
                { range: '6-10', title: 'วัยเด็กและการค้นพบความชอบ', goals: [] },
                { range: '11-15', title: 'วัยรุ่นตอนต้นและการสร้างเพื่อน', goals: [] },
                { range: '16-20', title: 'วัยรุ่นตอนปลายและการศึกษาต่อ', goals: [] },
                { range: '21-25', title: 'เริ่มต้นทำงานและเก็บเงินก้อนแรก', goals: [] },
                { range: '26-30', title: 'สร้างธุรกิจส่วนตัวและอิสรภาพทางการเงิน', goals: [] },
                { range: '31-35', title: 'สร้างครอบครัวที่อบอุ่นและท่องเที่ยว', goals: [] },
                { range: '36-40', title: 'พอร์ตลงทุน Passive Income', goals: [] },
                { range: '41-45', title: 'ขยายธุรกิจและสร้างมูลค่าเพิ่ม', goals: [] },
                { range: '46-50', title: 'เกษียณก่อนกำหนดและทำมูลนิธิ', goals: [] },
                { range: '51-55', title: 'ช่วงอายุ 51-55 ปี', goals: [] },
                { range: '56-60', title: 'ช่วงอายุ 56-60 ปี', goals: [] },
                { range: '61-65', title: 'ช่วงอายุ 61-65 ปี', goals: [] },
                { range: '66-70', title: 'ช่วงอายุ 66-70 ปี', goals: [] },
                { range: '71-75', title: 'ช่วงอายุ 71-75 ปี', goals: [] },
                { range: '76-80', title: 'ช่วงอายุ 76-80 ปี', goals: [] },
                { range: '81-85', title: 'ช่วงอายุ 81-85 ปี', goals: [] },
                { range: '86-90', title: 'ช่วงอายุ 86-90 ปี', goals: [] },
                { range: '91-95', title: 'ช่วงอายุ 91-95 ปี', goals: [] },
                { range: '96-100', title: 'ช่วงอายุ 96-100 ปี', goals: [] }
            ]
        };

        // --- A goal can belong to several Areas of Life (areaIds); areaId stays as the primary one ---
        function goalAreaIds(g) {
            if (Array.isArray(g.areaIds)) return g.areaIds;
            return g.areaId ? [g.areaId] : [];
        }
        // Sub goals are goal records with parentGoalId; the parent keeps their order in subGoalIds
        function subGoalsOf(g) {
            const all = appState.odysseyGoals.filter(x => x.parentGoalId !== undefined && x.parentGoalId !== '' && String(x.parentGoalId) === String(g.id));
            const order = Array.isArray(g.subGoalIds) ? g.subGoalIds : [];
            const ordered = order.map(id => all.find(x => String(x.id) === String(id))).filter(Boolean);
            return ordered.concat(all.filter(x => !ordered.includes(x)));
        }
        function goalAncestors(g) {
            const chain = [];
            let cur = g, guard = 0;
            while (cur && cur.parentGoalId && guard++ < 20) {
                cur = appState.odysseyGoals.find(x => String(x.id) === String(cur.parentGoalId));
                if (cur) chain.unshift(cur);
            }
            return chain;
        }
        function rootGoalOf(g) { const a = goalAncestors(g); return a.length ? a[0] : g; }
        function milestoneOptionsHtml(areaIds, selected) {
            const areas = (areaIds || []).map(id => appState.areas.find(a => a.id === id)).filter(Boolean);
            const usable = m => !m.draft && ((!m.achieved && !m.missed) || String(m.id) === String(selected));
            const opt = m => `<option value="${m.id}" ${String(m.id) === String(selected) ? 'selected' : ''}>${escapeHtml(m.title)}</option>`;
            let html = '<option value="">None</option>';
            areas.forEach(a => {
                const ms = areaMilestones(a).filter(usable);
                if (!ms.length) return;
                html += areas.length > 1 ? `<optgroup label="${escapeHtml(a.name)}">${ms.map(opt).join('')}</optgroup>` : ms.map(opt).join('');
            });
            return html;
        }
        // Goal tasks live in appState.areaTasks (same store as Area tasks), linked by goalId
        function goalTasks(g) {
            if (!g || g.id === undefined || g.id === null) return [];
            return appState.areaTasks.filter(t => t.goalId !== undefined && t.goalId !== null && t.goalId !== '' && String(t.goalId) === String(g.id));
        }
        function goalInArea(g, areaId) {
            return goalAreaIds(g).includes(areaId);
        }
        // Area used to colour a goal in list/summary views: its first existing Area, or a grey "No Area" placeholder
        const NO_AREA_DISPLAY = { id: '', name: 'No-Area', color: 'slate', icon: 'fa-inbox' };
        function goalDisplayArea(g) {
            const id = goalAreaIds(g).find(i => appState.areas.some(a => a.id === i));
            return appState.areas.find(a => a.id === id) || NO_AREA_DISPLAY;
        }

        // --- Escape user-provided text before injecting into innerHTML (XSS safety) ---
        function escapeHtml(str) {
            if (str === null || str === undefined) return '';
            const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
            return String(str).replace(/[&<>"']/g, ch => map[ch]);
        }

        // --- Helper Function: Format Date DD/MM/YYYY ---
        function formatDate(dateStr) {
            if (!dateStr) return '';
            const parts = dateStr.split('-');
            if (parts.length !== 3) return dateStr;
            return cfg().dateFmt === 'mdy' ? `${parts[1]}/${parts[2]}/${parts[0]}` : `${parts[2]}/${parts[1]}/${parts[0]}`;
        }

        // --- Helper Function: Format Date Range DD/MM/YYYY - DD/MM/YYYY ---
        function formatDateRange(startStr, endStr) {
            if (!startStr && !endStr) return 'ไม่ระบุช่วงเวลา';
            const fStart = formatDate(startStr);
            const fEnd = formatDate(endStr);
            if (fStart && fEnd) return `${fStart} - ${fEnd}`;
            return fStart || fEnd;
        }

        // --- Helper Function: Calculate Duration ---
        // Goal status is only ever stored as 'completed' or 'in-progress'; "not started" is
        // derived automatically from today vs. the goal's start date, so there's no manual
        // status field for it to get out of sync.
        function getGoalDisplayStatus(goal) {
            if (goal.status === 'completed') return 'completed';
            if (goal.startDate && new Date(goal.startDate) > new Date()) return 'not-started';
            return 'in-progress';
        }
        function goalStatusBadge(goal) {
            const s = getGoalDisplayStatus(goal);
            if (s === 'completed') return { label: 'สำเร็จแล้ว', cls: 'bg-emerald-100 text-emerald-700' };
            if (s === 'not-started') return { label: 'ยังไม่เริ่ม', cls: 'bg-slate-100 text-slate-500' };
            return { label: 'กำลังดำเนินการ', cls: 'bg-amber-100 text-amber-700' };
        }

        function calculateDuration(startStr, endStr) {
            if (!startStr || !endStr) return 'ไม่ระบุ';
            const start = new Date(startStr);
            const end = new Date(endStr);
            if (isNaN(start) || isNaN(end) || end < start) return '0 วัน';
            
            let months = (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth());
            const days = Math.floor((end - new Date(start.getFullYear(), start.getMonth() + months, start.getDate())) / (1000 * 60 * 60 * 24));
            
            let result = '';
            if (months > 0) result += `${months} เดือน `;
            if (days > 0 || months === 0) result += `${days} วัน`;
            return result.trim();
        }

        // Load from LocalStorage
        function loadData() {
            const saved = localStorage.getItem('life_planner_state_th_v3');
            if (saved) {
                try {
                    const parsed = JSON.parse(saved);
                    appState = { ...appState, ...parsed };
                    if (!Array.isArray(appState.trash)) appState.trash = [];
                    if (!Array.isArray(appState.smartLists)) appState.smartLists = [];
                } catch (e) {
                    console.error("Failed to load save", e);
                }
            }
            // Migrate legacy flat plans (pre-Life Chapters) into a Chapter 1, and
            // make sure there is always exactly one 'current' chapter to work with.
            if (!appState.lifeChapters || appState.lifeChapters.length === 0) {
                const migratedPlans = appState.plans && appState.plans.length > 0 ? appState.plans : [];
                const defaultChapter = {
                    id: Date.now(),
                    chapterNumber: 1,
                    name: 'Chapter 1',
                    goal: '',
                    startAge: 0,
                    endAge: migratedPlans.length > 0 ? (migratedPlans[0].years || 3) : 3,
                    status: 'current',
                    selectedPlanId: migratedPlans.length > 0 ? migratedPlans[0].id : null,
                    plans: migratedPlans
                };
                if (migratedPlans.length === 0) {
                    // Fresh start: Chapter 1 comes with an empty Plan A covering the whole chapter (last year included)
                    const r = getChapterYearRange(defaultChapter);
                    defaultChapter.startYear = r.startYear;
                    defaultChapter.endYear = r.endYear;
                    const ms = [];
                    for (let y = r.startYear; y <= r.endYear; y++) ms.push({ year: y, goalIds: [], text: '' });
                    const planA = {
                        id: Date.now() + 1,
                        planNumber: 1,
                        name: 'ยังไม่ตั้งชื่อแผน',
                        startYear: r.startYear,
                        years: ms.length,
                        areaIds: [],
                        description: '',
                        coreValue: '',
                        skillsResources: '',
                        obstacles: '',
                        milestones: ms
                    };
                    defaultChapter.plans = [planA];
                    defaultChapter.selectedPlanId = planA.id;
                }
                appState.lifeChapters = [defaultChapter];
            }
            if (!appState.lifeChapters.some(c => c.status === 'current')) {
                appState.lifeChapters[0].status = 'current';
            }
            if (!Array.isArray(appState.areaTasks)) appState.areaTasks = [];
            if (appState.currentTab === 'breakdown') appState.currentTab = 'home';
            // Chapters keep an explicit year range, and every plan includes the chapter's last year as a milestone
            appState.lifeChapters.forEach(ch => {
                ch.plans = ch.plans || [];
                if (typeof ch.goal !== 'string') ch.goal = '';
                if (typeof ch.startYear !== 'number' || typeof ch.endYear !== 'number') {
                    if (ch.plans.length > 0 && typeof ch.plans[0].startYear === 'number') {
                        ch.startYear = ch.plans[0].startYear;
                        ch.endYear = ch.plans[0].startYear + (ch.plans[0].years || 1);
                    } else {
                        const r = getChapterYearRange(ch);
                        ch.startYear = r.startYear;
                        ch.endYear = r.endYear;
                    }
                }
                ch.plans.forEach(p => {
                    if (!Array.isArray(p.milestones) || p.milestones.length === 0) return;
                    const last = p.milestones[p.milestones.length - 1].year;
                    if (p.startYear === ch.startYear && last === ch.endYear - 1) {
                        p.milestones.push({ year: ch.endYear, goalIds: [], text: '' });
                        p.years = p.milestones.length;
                    }
                });
            });
            // Cleanup: the 4-axis plan assessment feature was removed — drop any leftover saved scores
            appState.lifeChapters.forEach(ch => (ch.plans || []).forEach(p => { delete p.assessment; }));
            // Migrate: goal.actionSteps -> unified task store (areaTasks with goalId)
            appState.odysseyGoals.forEach(g => {
                if (Array.isArray(g.actionSteps) && g.actionSteps.length) {
                    g.actionSteps.forEach(st => {
                        const id = appState.areaTasks.some(t => t.id === st.id) ? Date.now() + Math.floor(Math.random() * 100000) : st.id;
                        appState.areaTasks.push(Object.assign({}, st, { id: id, areaId: (Array.isArray(g.areaIds) && g.areaIds.length ? g.areaIds[0] : g.areaId) || '', goalId: g.id }));
                    });
                }
                delete g.actionSteps;
            });
            // Migrate: goal.subGoals (text rows) -> real sub goal records (goals with parentGoalId)
            appState.odysseyGoals.slice().forEach(g => {
                if (Array.isArray(g.subGoals)) {
                    if (!Array.isArray(g.subGoalIds)) g.subGoalIds = [];
                    const today = new Date().toISOString().split('T')[0];
                    g.subGoals.forEach(sg => {
                        if (!appState.odysseyGoals.some(x => x.id === sg.id)) {
                            appState.odysseyGoals.push(Object.assign({}, sg, { startDate: sg.startDate || today, endDate: sg.endDate || today, parentGoalId: g.id, areaId: '', areaIds: [], status: 'not-started', isCoreGoal: !!g.isCoreGoal, isStepsCollapsed: false }));
                        }
                        if (!g.subGoalIds.includes(sg.id)) g.subGoalIds.push(sg.id);
                    });
                    delete g.subGoals;
                }
            });
            // Migrate: sub goals nested under another sub goal -> moved up to the root goal (nesting is not supported)
            const byId = id => appState.odysseyGoals.find(x => String(x.id) === String(id));
            appState.odysseyGoals.forEach(g => {
                const par = g.parentGoalId ? byId(g.parentGoalId) : null;
                if (par && par.parentGoalId) {
                    let root = par, guard = 0;
                    while (root && root.parentGoalId && guard++ < 20) root = byId(root.parentGoalId);
                    if (root) {
                        g.parentGoalId = root.id;
                        if (!Array.isArray(root.subGoalIds)) root.subGoalIds = [];
                        if (!root.subGoalIds.includes(g.id)) root.subGoalIds.push(g.id);
                        if (Array.isArray(par.subGoalIds)) par.subGoalIds = par.subGoalIds.filter(x => String(x) !== String(g.id));
                    }
                }
            });
            // Migrate: every goal gets an areaIds list (multi-area goals)
            appState.odysseyGoals.forEach(g => { if (g.parentGoalId) { g.areaIds = []; return; } if (!Array.isArray(g.areaIds)) g.areaIds = g.areaId ? [g.areaId] : []; });
            // Migrate: ensure quality-quiz fields exist (Round 2), and upgrade from the old
            // "1 question per area" format (score was a single number) to the new 10-questions-per-area
            // format (score is an array of 10 numbers). Old single-number data can't be mapped onto
            // specific new questions, so it is safely reset rather than guessed.
            if (!appState.qualityQuizDraft) appState.qualityQuizDraft = {};
            if (!Array.isArray(appState.qualityQuizHistory)) appState.qualityQuizHistory = [];
            const isOldQuizFormat =
                Object.values(appState.qualityQuizDraft).some(v => typeof v === 'number') ||
                appState.qualityQuizHistory.some(v => Object.values(v.scores || {}).some(s => typeof s === 'number'));
            if (isOldQuizFormat) {
                appState.qualityQuizDraft = {};
                appState.qualityQuizHistory = [];
            }
            // Migrate: upgrade Reflection from a flat question list (Round 2) to named groups (Round 3).
            // Any custom questions the user already added are preserved in an "อื่นๆ (จากของเดิม)" group.
            if (!Array.isArray(appState.reflectionGroups)) {
                const defaultGroups = [
                    { id: 1, name: 'มองย้อนกลับไปในอดีต', questions: [
                        'มีอะไรที่ฉันทำได้ดีในช่วงที่ผ่านมา?',
                        'ความสำเร็จเล็กๆ ที่ฉันมองข้ามไปคืออะไร?',
                        'ถ้าให้คำแนะนำตัวเองเมื่อ 1 ปีก่อน จะพูดว่าอะไร?'
                    ]},
                    { id: 2, name: 'มองเข้ามาที่ตัวตนและความรู้สึกปัจจุบัน', questions: [
                        'ตอนนี้ฉันรู้สึกอย่างไรกับชีวิตตัวเองบ้าง?',
                        'ตอนนี้ฉันกำลังหลีกเลี่ยงอะไรอยู่หรือเปล่า?',
                        'ฉันดูแลตัวเองดีพอหรือยัง?'
                    ]},
                    { id: 3, name: 'มองออกไปรอบตัว', questions: [
                        'ใครคือคนที่ฉันอยากขอบคุณตอนนี้?',
                        'ความสัมพันธ์ไหนที่ฉันอยากให้เวลามากขึ้น?',
                        'สภาพแวดล้อมรอบตัวตอนนี้ส่งผลต่อฉันอย่างไรบ้าง?'
                    ]},
                    { id: 4, name: 'มองไปข้างหน้า', questions: [
                        'มีอะไรที่ฉันอยากปรับปรุงหรือทำให้ดีขึ้น?',
                        'ภาพชีวิตที่ฉันอยากเห็นในอีก 1 ปีข้างหน้าเป็นอย่างไร?',
                        'มีอะไรที่ฉันอยากเริ่มทำแต่ยังไม่ได้เริ่มสักที?'
                    ]},
                    { id: 5, name: 'ด้านคุณค่าและเป้าหมาย', questions: [
                        'ถ้าวันนี้เป็นวันสุดท้าย ฉันจะเสียดายอะไรที่ยังไม่ได้ทำ?',
                        'คุณค่าอะไรที่สำคัญที่สุดสำหรับฉันตอนนี้?',
                        'ฉันกำลังใช้ชีวิตสอดคล้องกับสิ่งที่ให้คุณค่าอยู่หรือเปล่า?'
                    ]},
                    { id: 6, name: 'อื่นๆ', questions: [] }
                ];
                if (Array.isArray(appState.reflectionQuestions) && appState.reflectionQuestions.length > 0) {
                    const allSeedTexts = defaultGroups.reduce((acc, g) => acc.concat(g.questions), []);
                    const leftover = appState.reflectionQuestions.filter(q => !allSeedTexts.includes(q));
                    if (leftover.length > 0) {
                        defaultGroups.push({ id: Date.now() + 999, name: 'อื่นๆ (จากของเดิม)', questions: leftover });
                    }
                }
                appState.reflectionGroups = defaultGroups;
            }
            delete appState.reflectionQuestions;
            // Migrate the timeline from 5-year chunks into 1-year chunks (one entry per age),
            // carrying over any goals that were already linked to the old chunk's start age.
            if (!appState.timeline100 || appState.timeline100.length !== 100 || appState.timeline100.some(t => !t.range || parseInt(t.range.split('-')[0]) !== appState.timeline100.indexOf(t))) {
                const oldGoalsByStartAge = {};
                (appState.timeline100 || []).forEach(item => {
                    const startAge = parseInt((item.range || '0').split('-')[0]);
                    if (!isNaN(startAge)) oldGoalsByStartAge[startAge] = item.goals || [];
                });
                const newTimeline = [];
                for (let age = 0; age < 100; age++) {
                    newTimeline.push({
                        range: `${age}-${age + 1}`,
                        title: `ช่วงอายุ ${age} ปี`,
                        goals: oldGoalsByStartAge[age] || []
                    });
                }
                appState.timeline100 = newTimeline;
            }
            activeChapterViewId = appState.lifeChapters.find(c => c.status === 'current').id;
        }

        function saveData() {
            try {
                localStorage.setItem('life_planner_state_th_v3', JSON.stringify(appState));
                showToast("บันทึกข้อมูลเรียบร้อยแล้ว");
            } catch (e) {
                console.error("Failed to save data", e);
                if (e && (e.name === 'QuotaExceededError' || e.code === 22 || e.code === 1014)) {
                    showToast("บันทึกไม่สำเร็จ: พื้นที่เก็บข้อมูลเต็ม กรุณา Export ข้อมูลเก็บไว้ก่อน");
                } else {
                    showToast("บันทึกข้อมูลไม่สำเร็จ กรุณาลองใหม่อีกครั้ง");
                }
            }
        }

        // Show Toast Notification
        function showToast(msg) {
            const toast = document.getElementById('toast');
            const toastMsg = document.getElementById('toast-msg');
            toastMsg.innerText = msg;
            toast.classList.remove('translate-y-20', 'opacity-0');
            setTimeout(() => {
                toast.classList.add('translate-y-20', 'opacity-0');
            }, 2500);
        }

        // --- Open the native date picker from a custom calendar-icon button ---
        function openDatePicker(inputId) {
            const el = document.getElementById(inputId);
            if (!el) return;
            if (typeof el.showPicker === 'function') {
                try { el.showPicker(); } catch (e) { el.focus(); }
            } else {
                el.focus();
            }
        }

        // Generic confirm modal (window.confirm() is blocked in this sandboxed artifact environment,
        // so anything that needs a yes/no confirmation uses this instead)
        let confirmModalCallback = null;
        // --- New life area (user-created Areas live in appState.areas like the built-in ones) ---
        const NEW_AREA_COLORS = ['rose', 'amber', 'violet', 'emerald', 'pink', 'cyan', 'blue', 'orange', 'teal', 'indigo', 'lime', 'sky', 'fuchsia'];
        const NEW_AREA_ICONS = ['fa-star', 'fa-book-open', 'fa-graduation-cap', 'fa-house', 'fa-palette', 'fa-plane', 'fa-dumbbell', 'fa-seedling', 'fa-lightbulb', 'fa-music'];
        let newAreaDraft = { color: 'indigo', icon: 'fa-star' };
        function renderNewAreaPickers() {
            document.getElementById('new-area-colors').innerHTML = NEW_AREA_COLORS.map(c =>
                `<button type="button" onclick="pickNewAreaColor('${c}')" title="${c}" class="w-7 h-7 rounded-full bg-${c}-500 ${newAreaDraft.color === c ? 'ring-2 ring-offset-2 ring-slate-700' : ''}"></button>`).join('');
            const c = newAreaDraft.color;
            document.getElementById('new-area-icons').innerHTML = NEW_AREA_ICONS.map(ic =>
                `<button type="button" onclick="pickNewAreaIcon('${ic}')" class="w-9 h-9 rounded-xl flex items-center justify-center text-sm ${newAreaDraft.icon === ic ? `bg-${c}-100 text-${c}-700 ring-2 ring-${c}-400` : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}"><i class="fa-solid ${ic}"></i></button>`).join('');
        }
        function pickNewAreaColor(c) { newAreaDraft.color = c; renderNewAreaPickers(); }
        function pickNewAreaIcon(ic) { newAreaDraft.icon = ic; renderNewAreaPickers(); }
        function openNewAreaModal() {
            newAreaDraft = { color: 'indigo', icon: 'fa-star' };
            document.getElementById('new-area-name').value = '';
            document.getElementById('new-area-desc').value = '';
            document.getElementById('new-area-error').classList.add('hidden');
            renderNewAreaPickers();
            document.getElementById('new-area-modal').classList.remove('hidden');
            setTimeout(() => document.getElementById('new-area-name').focus(), 50);
        }
        function closeNewAreaModal() {
            document.getElementById('new-area-modal').classList.add('hidden');
        }
        function saveNewArea() {
            const name = document.getElementById('new-area-name').value.trim();
            const err = document.getElementById('new-area-error');
            if (!name) { err.innerText = 'กรุณาใส่ชื่อ Area'; err.classList.remove('hidden'); return; }
            if (appState.areas.some(a => a.name.trim().toLowerCase() === name.toLowerCase())) { err.innerText = 'มี Area ชื่อนี้แล้ว'; err.classList.remove('hidden'); return; }
            appState.areas.push({
                id: 'a' + Date.now(),
                name,
                description: document.getElementById('new-area-desc').value.trim(),
                icon: newAreaDraft.icon,
                color: newAreaDraft.color
            });
            saveData();
            closeNewAreaModal();
            renderSidebarAreas();
            renderCurrentWorkspace();
            showToast('เพิ่ม Area ใหม่แล้ว');
        }

        function showConfirmModal(message, onConfirm) {
            document.getElementById('confirm-modal-text').innerText = message;
            confirmModalCallback = onConfirm;
            document.getElementById('confirm-modal').classList.remove('hidden');
        }
        function closeConfirmModal() {
            document.getElementById('confirm-modal').classList.add('hidden');
            confirmModalCallback = null;
        }
        function execConfirmModal() {
            const cb = confirmModalCallback;
            closeConfirmModal();
            if (cb) cb();
        }

        // --- Settings (appState.settings) ---
        const cfg = () => appState.settings || (appState.settings = {});
        const wsDay = def => cfg().weekStart ?? def;
        const wkHead = () => [0, 1, 2, 3, 4, 5, 6].map(i => TL_WEEKDAYS[(i + wsDay(0)) % 7]);
        const darkMq = window.matchMedia('(prefers-color-scheme: dark)');
        const ACCENTS = { indigo: '#4f46e5', sky: '#0284c7', emerald: '#059669', violet: '#7c3aed', rose: '#e11d48', amber: '#d97706' };
        function fmtTime(h, m) {
            const mm = String(m).padStart(2, '0');
            return cfg().timeFmt === '12' ? `${h % 12 || 12}:${mm} ${h < 12 ? 'am' : 'pm'}` : `${String(h).padStart(2, '0')}:${mm}`;
        }
        function fmtTimeStr(v) { const x = /^(\d{1,2}):(\d{2})$/.exec(v || ''); return x ? fmtTime(+x[1], +x[2]) : (v || ''); }
        const themeNow = () => cfg().theme || (appState.darkMode ? 'dark' : 'light');
        function applyPrefs() {
            const t = themeNow(), root = document.documentElement;
            appState.darkMode = t === 'dark' || (t === 'auto' && darkMq.matches);
            root.classList.toggle('dark', appState.darkMode);
            ['dark-mode-icon', 'dark-mode-icon-mobile', 'dark-mode-icon-collapsed'].forEach(id => {
                const el = document.getElementById(id);
                if (el) el.setAttribute('class', appState.darkMode ? 'fa-solid fa-sun' : 'fa-solid fa-moon');
            });
            root.dataset.fs = cfg().font || 'm';
            const a = cfg().accent, hex = a !== 'indigo' && ACCENTS[a];
            Object.entries({ 50: [8, 'white'], 100: [16, 'white'], 200: [30, 'white'], 300: [50, 'white'], 400: [72, 'white'], 500: [86, 'white'], 600: [100, 'white'], 700: [85, 'black'], 800: [70, 'black'], 900: [55, 'black'] }).forEach(([k, [p, to]]) => {
                if (hex) root.style.setProperty(`--color-indigo-${k}`, `color-mix(in oklab, ${hex} ${p}%, ${to})`);
                else root.style.removeProperty(`--color-indigo-${k}`);
            });
        }
        darkMq.addEventListener('change', () => { if (themeNow() === 'auto') applyPrefs(); });

        // วันเกิดใน Profile เป็นแหล่งหลักของอายุและปีเกิด
        function ageFromBirth(iso) {
            const b = tlParse(iso), t = tlToday();
            if (!b) return null;
            return t.getFullYear() - b.getFullYear() - (t < new Date(t.getFullYear(), b.getMonth(), b.getDate()) ? 1 : 0);
        }
        function syncProfileAge() {
            const p = appState.profile, age = p && ageFromBirth(p.birthDate);
            if (age === null || age === undefined) return;
            p.age = age;
            appState.birthYear = +p.birthDate.slice(0, 4);
        }

        const oldTrash = days => trashList().filter(x => x.deletedAt < Date.now() - days * 86400000);
        function purgeOldTrash() {
            const old = cfg().trashDays ? oldTrash(cfg().trashDays) : [];
            if (!old.length) return;
            appState.trash = trashList().filter(x => !old.includes(x));
            saveQuiet();
        }

        let setSection = 'profile';
        const SET_SECTIONS = [['profile', 'fa-user', 'Profile'], ['look', 'fa-palette', 'Appearance'], ['time', 'fa-calendar-days', 'Timeline & Calendar'], ['data', 'fa-database', 'Data & Backup'], ['account', 'fa-circle-user', 'บัญชี']];
        function openSettings() {
            const sb = document.getElementById('sidebar');
            if (window.innerWidth < 768 && !sb.classList.contains('-translate-x-full')) toggleMobileSidebar();
            renderSettings();
            document.getElementById('settings-modal').classList.remove('hidden');
        }
        function closeSettings() { document.getElementById('settings-modal').classList.add('hidden'); }
        function setPref(key, value) {
            const apply = () => {
                cfg()[key] = value;
                applyPrefs();
                purgeOldTrash();
                saveData();
                renderCurrentWorkspace();
                renderSettings();
            };
            const n = key === 'trashDays' && value ? oldTrash(value).length : 0;
            if (n) showConfirmModal(`มี ${n} รายการในถังขยะเก่ากว่า ${value} วัน จะถูกลบถาวรทันที ดำเนินการต่อหรือไม่?`, apply);
            else apply();
        }
        function setProfile(key, value) {
            if (key === 'birthDate' && value && (value < '1900-01-01' || value > tdIso(new Date()))) return;
            profileData()[key] = value;
            syncProfileAge();
            saveData();
            renderCurrentWorkspace();
            if (key === 'birthDate') renderSettings();
        }
        function renderSettings() {
            const inp = 'w-full rounded-xl border border-slate-200 p-2 text-sm focus:outline-none focus:border-indigo-500';
            const btn = 'px-3 py-2 rounded-xl border text-xs font-semibold transition-all';
            const plain = `${btn} border-slate-200 text-slate-600 hover:border-indigo-300 hover:text-indigo-600`;
            const danger = `${btn} border-slate-200 text-rose-600 hover:bg-rose-50`;
            const field = (label, html) => `<div class="space-y-1.5"><p class="text-xs font-semibold text-slate-600">${label}</p>${html}</div>`;
            const seg = (key, cur, opts) => `<div class="flex flex-wrap gap-2">${opts.map(([v, l]) => `<button onclick="setPref('${key}', ${typeof v === 'string' ? `'${v}'` : v})" class="${cur === v ? `${btn} bg-indigo-600 border-indigo-600 text-white` : plain}">${l}</button>`).join('')}</div>`;
            const p = profileData(), age = ageFromBirth(p.birthDate);
            const off = (label, cls = plain) => `<button disabled class="${cls} opacity-50 cursor-not-allowed">${label}</button>`;
            const views = {
                profile: () => field('ชื่อเล่น', `<input class="${inp}" value="${escapeHtml(p.name || '')}" onchange="setProfile('name', this.value.trim())">`)
                    + field('เพศ', `<select class="${inp}" onchange="setProfile('gender', this.value)">${['', 'ชาย', 'หญิง', 'อื่นๆ', 'ไม่ต้องการระบุ'].map(g => `<option value="${g}" ${(p.gender || '') === g ? 'selected' : ''}>${g || 'เลือก'}</option>`).join('')}</select>`)
                    + field('วัน/เดือน/ปีเกิด', `<input type="date" class="${inp}" min="1900-01-01" max="${tdIso(new Date())}" value="${p.birthDate || ''}" onchange="setProfile('birthDate', this.value)"><p class="text-xs text-slate-400">${age === null ? 'ใช้คำนวณอายุใน Milestone และ Timeline ชีวิต' : `อายุ ${age} ปี`}</p>`),
                look: () => field('Theme', seg('theme', themeNow(), [['light', 'Light'], ['dark', 'Dark'], ['auto', 'Auto']]))
                    + field('โทนสี', `<div class="flex flex-wrap gap-3">${Object.entries(ACCENTS).map(([k, hex]) => `<button onclick="setPref('accent', '${k}')" title="${k === 'indigo' ? 'สีเริ่มต้น' : k}" class="w-8 h-8 rounded-full text-white text-xs" style="background:${hex}">${(cfg().accent || 'indigo') === k ? '✓' : ''}</button>`).join('')}</div>`)
                    + field('ขนาดตัวอักษร', seg('font', cfg().font || 'm', [['s', 'เล็ก'], ['m', 'กลาง'], ['l', 'ใหญ่']])),
                time: () => field('Date format', seg('dateFmt', cfg().dateFmt || 'dmy', [['dmy', 'dd/mm/yy'], ['mdy', 'mm/dd/yy']]))
                    + field('Time format', seg('timeFmt', cfg().timeFmt || '24', [['12', '12 ชม. (1:00 pm)'], ['24', '24 ชม. (13:00)']]))
                    + field('Week start', seg('weekStart', wsDay(0), [[1, 'จันทร์'], [2, 'อังคาร'], [3, 'พุธ'], [4, 'พฤหัส'], [5, 'ศุกร์'], [6, 'เสาร์'], [0, 'อาทิตย์']])),
                data: () => field('สำรองข้อมูล', `<div class="flex flex-wrap gap-2"><button onclick="exportData()" class="${plain}">Export data (.json)</button><button onclick="triggerImportFile()" class="${plain}">Import data (.json)</button></div>`)
                    + field('ถังขยะ', `<button onclick="emptyTrash()" class="${danger}">Clear trash (${trashList().length})</button><p class="text-xs text-slate-400 pt-1">ลบอัตโนมัติ</p>${seg('trashDays', cfg().trashDays || 0, [[0, 'ปิด'], [30, '30 วัน'], [90, '90 วัน']])}`)
                    + field('รีเซ็ต', `<button onclick="resetDataModal()" class="${danger}">Reset data</button>`),
                account: () => field('สถานะการซิงก์', '<p class="text-sm text-slate-500">ยังไม่ได้เข้าสู่ระบบ · ข้อมูลเก็บในเครื่องนี้เท่านั้น (เร็วๆ นี้)</p>' + off('เข้าสู่ระบบด้วย Gmail'))
                    + field('Email', `<input disabled class="${inp} opacity-50" placeholder="เร็วๆ นี้">`)
                    + field('Password', off('เปลี่ยน Password'))
                    + `<div class="flex flex-wrap gap-2">${off('Log out')}${off('Delete account', danger)}</div>`
            };
            document.getElementById('set-menu').innerHTML = SET_SECTIONS.map(([k, ic, l]) => `<button onclick="setSection='${k}'; renderSettings()" title="${l}" class="w-full flex items-center justify-center sm:justify-start gap-2 px-3 py-2 rounded-xl text-xs font-semibold ${setSection === k ? 'bg-indigo-50 text-indigo-600' : 'text-slate-600 hover:bg-slate-50'}"><i class="fa-solid ${ic} w-4"></i><span class="hidden sm:inline">${l}</span></button>`).join('');
            document.getElementById('set-body').innerHTML = views[setSection]();
        }

        // --- Favorite / Archive / Move to ---
        var secScopeNow = null, archOpen = {};
        const taskById = id => appState.areaTasks.find(t => t.id === id);
        const favStar = t => t.favorite ? '<i class="fa-solid fa-star text-[10px] text-amber-500 mr-1"></i>' : '';
        function secFits(t) {
            const s = secScopeNow;
            if (!s) return false;
            if (s.startsWith('area:')) return t.areaId === s.slice(5);
            if (s.startsWith('goal:')) return String(t.goalId) === s.slice(5);
            return tpBase(s).includes(t);
        }
        function tdExtra(t) {
            const box = document.getElementById('task-detail-extra');
            if (!box) return;
            if (!t) { box.innerHTML = ''; return; }
            const secs = secFits(t) ? sectionsOf(secScopeNow) : [];
            const btn = (fn, title, icon, color) => `<button type="button" onclick="${fn}(${t.id})" title="${title}" class="w-9 h-9 rounded-xl hover:bg-slate-100 ${color}"><i class="${icon}"></i></button>`;
            box.innerHTML = btn('taskFav', 'Favorite', `fa-${t.favorite ? 'solid' : 'regular'} fa-star`, t.favorite ? 'text-amber-500' : 'text-slate-400')
                + btn('taskArchive', t.archived ? 'กู้คืน' : 'Archive', `fa-solid ${t.archived ? 'fa-box-open' : 'fa-box-archive'}`, 'text-slate-400')
                + (secs.length ? `<select onchange="taskMove(${t.id}, this.value)" title="Move to" class="max-w-[10rem] rounded-lg border border-slate-200 bg-white p-1.5 text-xs text-slate-600"><option value="">Move to: ไม่มี Section</option>${secs.map(x => `<option value="${x.id}" ${x.taskIds.includes(t.id) ? 'selected' : ''}>Move to: ${escapeHtml(x.name)}</option>`).join('')}</select>` : '');
        }
        function taskFav(id) { const t = taskById(id); t.favorite = !t.favorite; saveData(); renderCurrentWorkspace(); tdExtra(t); }
        function taskMove(id, sid) {
            sectionsOf(secScopeNow).forEach(x => { x.taskIds = x.taskIds.filter(i => i !== id); if (String(x.id) === sid) x.taskIds.push(id); });
            saveData(); renderCurrentWorkspace(); tdExtra(taskById(id));
        }
        function taskArchive(id) {
            const t = taskById(id); t.archived = !t.archived; saveData();
            closeTaskDetailModal(); renderCurrentWorkspace();
            showToast(t.archived ? 'Archive แล้ว' : 'กู้คืนแล้ว');
        }
        function taskRestore(id) { taskById(id).archived = false; saveData(); renderCurrentWorkspace(); }
        function taskOpen(id) { if (tdMode === 'panel') closeTaskDetailModal(); openEditAreaTaskModal(id); }
        function archHtml(key, list) {
            if (!list.length) return '';
            const open = archOpen[key];
            return `<div class="pt-3"><button type="button" onclick="archOpen['${key}'] = !archOpen['${key}']; renderCurrentWorkspace()" class="text-xs font-semibold text-slate-400 hover:text-indigo-600"><i class="fa-solid fa-box-archive mr-1.5"></i>${open ? 'ซ่อน' : 'แสดง'} Archive (${list.length})</button>${open ? list.map(t => `<div class="flex items-center gap-2 py-1.5 border-b border-slate-100"><button onclick="taskOpen(${t.id})" class="flex-1 min-w-0 truncate text-left text-sm text-slate-400">${escapeHtml(t.title)}</button><button onclick="taskRestore(${t.id})" class="text-[11px] font-semibold text-indigo-600 hover:underline">กู้คืน</button></div>`).join('') : ''}</div>`;
        }
        function renderFavorites() {
            const el = document.getElementById('group-content-favorites');
            if (!el) return;
            const list = (appState.areaTasks || []).filter(t => t.favorite && !t.archived);
            el.innerHTML = list.map(t => `<button onclick="taskOpen(${t.id})" class="w-full flex items-center gap-2 px-3 py-1 rounded-lg hover:bg-slate-50 text-left"><span class="w-6 h-6 text-xs text-amber-500 flex items-center justify-center shrink-0"><i class="fa-solid fa-star"></i></span><span class="nav-sub truncate ${t.completed ? 'line-through text-slate-400' : ''}">${escapeHtml(t.title)}</span></button>`).join('') || '<p class="px-3 py-1 text-xs text-slate-400">ยังไม่มีรายการโปรด</p>';
        }

        // --- Sections (appState.sections) ---
        const sectionsOf = scope => (appState.sections || []).filter(x => x.scope === scope);
        const secBtn = id => `<button onclick="openSectionModal(null, ${id})" title="จัดการ Section" class="text-slate-300 hover:text-indigo-600"><i class="fa-solid fa-pen text-[10px]"></i></button>`;
        function sectionGroups(items, scope) {
            secScopeNow = scope;
            const secs = sectionsOf(scope), used = new Set(secs.flatMap(x => x.taskIds));
            const rest = items.filter(t => !used.has(t.id));
            return (rest.length ? [{ label: '', items: rest }] : []).concat(secs.map(x => ({ label: x.name, sid: x.id, items: items.filter(t => x.taskIds.includes(t.id)) })));
        }
        // --- Task section ในกล่อง Task ของ Area ---
        let secRename = null, secAddTo = null, secMenu = null;
        const secScopeList = scope => (appState.sections || []).filter(x => x.scope === scope);
        function sectionAddNow(scope, refId, after) {
            const list = appState.sections || (appState.sections = []), x = { id: Date.now(), scope, name: 'Section', taskIds: [] };
            const i = list.findIndex(y => y.id === refId);
            if (i < 0) list.push(x); else list.splice(i + (after ? 1 : 0), 0, x);
            secRename = x.id; secMenu = null;
            saveData(); renderCurrentWorkspace();
            setTimeout(() => { const el = document.getElementById('sec-rename'); if (el) { el.focus(); el.select(); } }, 0);
        }
        function sectionRenameStart(id) { secRename = id; secMenu = null; renderCurrentWorkspace(); setTimeout(() => { const el = document.getElementById('sec-rename'); if (el) { el.focus(); el.select(); } }, 0); }
        function sectionRenameDone(el, id) {
            if (secRename !== id) return;
            const x = appState.sections.find(y => y.id === id), v = el.value.trim();
            if (x && v) x.name = v;
            secRename = null; saveData(); renderCurrentWorkspace();
        }
        function sectionToggle(id) { const x = appState.sections.find(y => y.id === id); x.collapsed = !x.collapsed; saveData(); renderCurrentWorkspace(); }
        function sectionMenuToggle(id) { secMenu = secMenu === id ? null : id; renderCurrentWorkspace(); }
        function sectionAddTaskStart(id) {
            const x = appState.sections.find(y => y.id === id); x.collapsed = false;
            secAddTo = id; secMenu = null; renderCurrentWorkspace();
            setTimeout(() => { const el = document.getElementById('sec-task-input'); if (el) el.focus(); }, 0);
        }
        function sectionAddTask(el, id) {
            const title = el.value.trim(), x = appState.sections.find(y => y.id === id);
            if (!title || !x) return;
            const goal = x.scope.startsWith('goal:') ? appState.odysseyGoals.find(o => o.id === Number(x.scope.slice(5))) : null;
            const areaId = goal ? (goalAreaIds(goal)[0] || '') : x.scope.startsWith('area:') ? x.scope.slice(5) : '';
            const t = { id: Date.now(), areaId, goalId: goal ? goal.id : '', title, deadline: '', completed: false, hasSubtasks: false, subtasks: [] };
            appState.areaTasks.push(t); x.taskIds.push(t.id);
            afterTaskChange('a:' + t.areaId, t.goalId);
            setTimeout(() => { const i = document.getElementById('sec-task-input'); if (i) i.focus(); }, 0);
        }
        function sectionDeleteOpen(id) {
            const x = appState.sections.find(y => y.id === id), others = secScopeList(x.scope).filter(y => y.id !== id);
            secMenu = null; renderCurrentWorkspace();
            document.getElementById('habit-box').innerHTML = `<h3 class="font-bold text-slate-900">Delete task section</h3>
                <label class="flex items-start gap-2 text-sm text-slate-700"><input type="radio" name="sec-del" value="all" checked class="mt-1">Delete the section and all tasks</label>
                <label class="flex items-start gap-2 text-sm ${others.length ? 'text-slate-700' : 'text-slate-300'}"><input type="radio" name="sec-del" value="move" ${others.length ? '' : 'disabled'} class="mt-1"><span class="flex flex-wrap items-center gap-2">Delete only section and move all tasks to...<select id="sec-del-to" ${others.length ? '' : 'disabled'} class="rounded-lg border border-slate-200 p-1 text-xs bg-white" onfocus="document.querySelector('[name=sec-del][value=move]').checked = true">${others.map(y => `<option value="${y.id}">${escapeHtml(y.name)}</option>`).join('')}</select></span></label>
                <div class="flex justify-end gap-2 pt-2"><button onclick="closeHabitModal()" class="text-xs text-slate-500 px-3 py-2">Cancel</button><button onclick="sectionDeleteDo(${id})" class="text-xs bg-rose-600 text-white px-4 py-2 rounded-xl font-semibold">Delete</button></div>`;
            document.getElementById('habit-modal').classList.remove('hidden');
        }
        function sectionDeleteDo(id) {
            const x = appState.sections.find(y => y.id === id), mode = document.querySelector('[name=sec-del]:checked').value;
            if (mode === 'move') {
                const to = appState.sections.find(y => y.id === Number(document.getElementById('sec-del-to').value));
                if (to) to.taskIds = to.taskIds.concat(x.taskIds);
            } else {
                x.taskIds = x.taskIds.filter(i => !(taskById(i) || {}).archived);
                x.taskIds.forEach(tid => {
                    const t = appState.areaTasks.find(y => y.id === tid);
                    if (t) trashPush({ type: 'task', title: t.title, data: JSON.parse(JSON.stringify(t)) });
                });
                appState.areaTasks = appState.areaTasks.filter(t => !x.taskIds.includes(t.id));
            }
            appState.sections = appState.sections.filter(y => y.id !== id);
            (appState.odysseyGoals || []).forEach(g => refreshGoalStatusById(g.id));
            closeHabitModal(); saveData(); renderSidebarAreas(); renderCurrentWorkspace();
        }
        document.addEventListener('click', e => { if (secMenu && !e.target.closest('[data-secmenu]')) { secMenu = null; renderCurrentWorkspace(); } });
        function secParts(sid, count) {
            const hov = 'opacity-0 group-hover:opacity-100 focus-within:opacity-100 [@media(hover:none)]:opacity-60 transition-opacity';
            const mi = (call, label, cls = 'text-slate-700') => `<button onclick="${call}" class="w-full text-left px-3 py-1.5 text-xs font-medium ${cls} hover:bg-slate-50">${label}</button>`;
                const x = appState.sections.find(y => y.id === sid);
                const name = secRename === sid
                    ? `<input id="sec-rename" value="${escapeHtml(x.name)}" onblur="sectionRenameDone(this, ${sid})" onkeydown="if(event.key==='Enter')this.blur(); if(event.key==='Escape'){secRename=null; renderCurrentWorkspace();}" class="min-w-0 flex-1 rounded border border-slate-200 px-1.5 py-0.5 text-xs font-bold focus:outline-none focus:border-indigo-500">`
                    : `<span class="truncate text-[11px] font-bold text-slate-600 uppercase tracking-wider">${escapeHtml(x.name)}</span>`;
                const menu = secMenu === sid ? `<div data-secmenu class="absolute right-0 top-full mt-1 w-44 bg-white border border-slate-200 rounded-xl shadow-lg z-20 py-1">${mi(`sectionRenameStart(${sid})`, 'Rename')}${mi(`sectionAddNow('${x.scope}', ${sid}, false)`, 'Add section above')}${mi(`sectionAddNow('${x.scope}', ${sid}, true)`, 'Add section below')}${mi(`sectionDeleteOpen(${sid})`, 'Delete', 'text-rose-600')}</div>` : '';
                const addRow = secAddTo === sid ? `<div class="flex items-center gap-2 py-1.5 border-b border-slate-100"><i class="fa-solid fa-plus text-[10px] text-slate-300 w-4 text-center"></i><input id="sec-task-input" type="text" placeholder="เพิ่ม Task" onkeydown="if(event.key==='Enter'){event.preventDefault(); sectionAddTask(this, ${sid});} if(event.key==='Escape'){secAddTo=null; renderCurrentWorkspace();}" onblur="if(!this.value.trim()){secAddTo=null; renderCurrentWorkspace();}" class="flex-1 min-w-0 bg-transparent border-0 p-0 text-sm text-slate-700 placeholder-slate-300 focus:outline-none focus:ring-0"></div>` : '';
                const head = `<div class="group flex items-center gap-1.5 pt-3 pb-1"><button onclick="sectionToggle(${sid})" class="w-4 text-slate-400 hover:text-slate-700"><i class="fa-solid fa-chevron-${x.collapsed ? 'right' : 'down'} text-[9px]"></i></button>${name}<span class="text-[11px] text-slate-400 shrink-0">${count}</span>
                    <span class="ml-auto flex items-center gap-1 ${secMenu === sid ? 'opacity-100' : hov}"><button onclick="sectionAddTaskStart(${sid})" title="เพิ่ม Task" class="w-6 h-6 rounded-md text-slate-400 hover:bg-slate-100"><i class="fa-solid fa-plus text-[10px]"></i></button><span class="relative" data-secmenu><button onclick="sectionMenuToggle(${sid})" title="เมนู" class="w-6 h-6 rounded-md text-slate-400 hover:bg-slate-100"><i class="fa-solid fa-ellipsis text-[11px]"></i></button>${menu}</span></span></div>`;
                return { head, addRow, collapsed: !!x.collapsed };
        }
        function areaSectionRows(area, list, rows) {
            const scope = /^(goal:|inbox$|all-tasks$)/.test(area) ? area : 'area:' + area;
            return sectionGroups(list, scope).map(g => {
                if (!g.sid) return rows(g.items);
                const p = secParts(g.sid, g.items.length);
                return p.head + (p.collapsed ? '' : p.addRow + rows(g.items));
            }).join('');
        }
        let secDraft = null;
        function openSectionModal(scope, id) {
            const x = (appState.sections || []).find(s => s.id === id);
            secDraft = x ? { ...x, taskIds: [...x.taskIds] } : { id: null, scope, name: '', taskIds: [] };
            const sc = secDraft.scope;
            const tasks = (sc.startsWith('area:') ? appState.areaTasks.filter(t => t.areaId === sc.slice(5)) : tpBase(sc)).filter(t => !t.completed || secDraft.taskIds.includes(t.id));
            document.getElementById('habit-box').innerHTML = `<h3 class="font-bold text-slate-900">${x ? 'แก้ไข Section' : 'Add section'}</h3>
                <input id="sec-name" value="${escapeHtml(secDraft.name)}" placeholder="ชื่อ Section" class="w-full rounded-xl border border-slate-200 p-2 text-sm focus:outline-none focus:border-indigo-500">
                <div class="space-y-1">${tasks.map(t => `<label class="flex items-center gap-2 text-sm text-slate-700"><input type="checkbox" data-sec value="${t.id}" ${secDraft.taskIds.includes(t.id) ? 'checked' : ''}>${escapeHtml(t.title)}</label>`).join('') || '<p class="text-xs text-slate-400">ยังไม่มี Task ให้เลือก</p>'}</div>
                <div class="flex items-center gap-2 pt-2">${x ? '<button onclick="sectionDelete()" class="text-xs text-rose-600 px-2 py-2">ลบ Section</button>' : ''}<button onclick="closeHabitModal()" class="ml-auto text-xs text-slate-500 px-3 py-2">Cancel</button><button onclick="sectionSave()" class="text-xs bg-indigo-600 text-white px-4 py-2 rounded-xl font-semibold">Save</button></div>`;
            document.getElementById('habit-modal').classList.remove('hidden');
        }
        function sectionSave() {
            const name = document.getElementById('sec-name').value.trim();
            if (!name) return showToast('กรุณาใส่ชื่อ Section');
            const ids = [...document.querySelectorAll('[data-sec]:checked')].map(el => Number(el.value));
            const list = appState.sections || (appState.sections = []);
            list.filter(x => x.scope === secDraft.scope).forEach(x => { x.taskIds = x.taskIds.filter(i => !ids.includes(i)); });
            const old = list.find(x => x.id === secDraft.id);
            if (old) Object.assign(old, { name, taskIds: ids }); else list.push({ id: Date.now(), scope: secDraft.scope, name, taskIds: ids });
            habitSave();
        }
        function sectionDelete() {
            showConfirmModal('ลบ Section นี้? Task ข้างในจะไม่ถูกลบ', () => { appState.sections = appState.sections.filter(x => x.id !== secDraft.id); habitSave(); });
        }
        let areaAddOpen = false;
        function areaAddMenuHtml(areaId, goalId) {
            const item = (call, icon, label) => `<button onclick="areaAddOpen = false; renderCurrentWorkspace(); ${call}" class="w-full text-left px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"><i class="fa-solid ${icon} w-4 mr-1.5 text-slate-400"></i>${label}</button>`;
            return `<span class="relative"><button onclick="areaAddOpen = !areaAddOpen; renderCurrentWorkspace()" title="เพิ่ม" class="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-600 hover:bg-emerald-100 flex items-center justify-center shrink-0"><i class="fa-solid fa-plus text-xs"></i></button>${areaAddOpen ? `<div class="absolute right-0 top-full mt-1 w-40 bg-white border border-slate-200 rounded-xl shadow-lg z-20 py-1">${item(goalId ? `openGoalTaskModal(${goalId}, '${areaId}')` : `openAreaTaskModal('${areaId}')`, 'fa-square-check', 'Add task')}${item(`sectionAddNow('${goalId ? 'goal:' + goalId : 'area:' + areaId}')`, 'fa-layer-group', 'Add task section')}${item(`openHabitModal(null, '${areaId}'${goalId ? ', ' + goalId : ''})`, 'fa-repeat', 'Add habit')}</div>` : ''}</span>`;
        }

        // --- Habits (appState.habits) ---
        const habitList = () => appState.habits || (appState.habits = []);
        let hf = null;
        const H_DAYS = [[1, 'จ'], [2, 'อ'], [3, 'พ'], [4, 'พฤ'], [5, 'ศ'], [6, 'ส'], [0, 'อา']];
        const H_UNITS = [['day', 'Day'], ['week', 'Week'], ['month', 'Month'], ['year', 'Year']];
        // ลำดับรอบที่ของวันที่ d นับจากวันเริ่ม (หน่วยตาม unit)
        function habitSpan(h, d) {
            const s = tlParse(h.start), days = (a, b) => Math.round((a - b) / 86400000);
            if (h.unit === 'day') return days(d, s);
            if (h.unit === 'week') return Math.round(days(tlWeekStart(d), tlWeekStart(s)) / 7);
            const y = d.getFullYear() - s.getFullYear();
            return h.unit === 'year' ? y : y * 12 + d.getMonth() - s.getMonth();
        }
        function habitNth(h, d) {
            const match = x => h.kind === 'day' ? true : h.kind === 'weekday' ? x % 6 !== 0 : h.kind === 'weekend' ? x % 6 === 0 : x === +h.kind;
            const found = [], y = d.getFullYear(), m = d.getMonth();
            for (let i = 1; i <= new Date(y, m + 1, 0).getDate(); i++) if (match(new Date(y, m, i).getDay())) found.push(i);
            return d.getDate() === (+h.nth === -1 ? found[found.length - 1] : found[h.nth - 1]);
        }
        const habitInPeriod = (h, d) => Object.entries(h.log || {}).filter(([iso]) => Math.floor(habitSpan(h, tlParse(iso)) / h.every) === Math.floor(habitSpan(h, d) / h.every)).reduce((n, [, v]) => n + v, 0);
        function habitDue(h, d) {
            const iso = tdIso(d);
            if (iso < h.start || (h.end && iso > h.end)) return false;
            if (h.mode === 'count') return !!(h.log || {})[iso] || habitInPeriod(h, d) < h.times;
            if (habitSpan(h, d) % h.every) return false;
            if (h.unit === 'day') return true;
            if (h.unit === 'week') return h.weekDays.includes(d.getDay());
            if (h.unit === 'year' && !(h.rule === 'on' ? +h.month === d.getMonth() : h.months.includes(d.getMonth()))) return false;
            return h.rule === 'on' ? habitNth(h, d) : h.monthDays.includes(d.getDate());
        }
        function habitRowHtml(h) {
            const T = tlToday(), due = habitDue(h, T), n = (h.log || {})[tdIso(T)] || 0, done = n >= h.perDay;
            const area = appState.areas.find(a => a.id === h.areaId);
            const info = [area ? area.name : '', h.timeOn ? `${fmtTimeStr(h.timeStart)}–${fmtTimeStr(h.timeEnd)}` : '', h.mode === 'count' ? `${habitInPeriod(h, T)}/${h.times} ครั้งในรอบนี้` : '', due ? `วันนี้ ${n}/${h.perDay}` : 'ไม่ใช่รอบวันนี้'].filter(Boolean).join(' · ');
            return `<div onclick="openHabitModal(${h.id})" class="flex items-center gap-3 py-2 px-1 rounded-lg cursor-pointer hover:bg-slate-50 ${due ? '' : 'opacity-60'}">
                <button ${due ? `onclick="event.stopPropagation(); habitDo(${h.id})"` : 'disabled'} title="ทำ Habit" class="w-7 h-7 shrink-0 rounded-full border text-xs ${done ? 'bg-indigo-600 border-indigo-600 text-white' : 'border-slate-300 text-slate-400'}">${done ? '✓' : '+'}</button>
                <div class="min-w-0"><p class="text-sm truncate ${done ? 'line-through text-slate-400' : 'text-slate-700'}">${escapeHtml(h.name)}</p><p class="text-[11px] text-slate-400 truncate">${escapeHtml(info)}</p></div></div>`;
        }
        function renderHabitsView() {
            return `<div class="bg-white rounded-2xl border border-slate-200 p-4">${habitList().map(habitRowHtml).join('') || '<p class="py-8 text-center text-sm text-slate-400">ยังไม่มี Habit กด New habit เพื่อเริ่ม</p>'}</div>`;
        }
        function habitBonus(g) {
            return habitList().filter(h => h.onComplete === 'goal' && String(h.goalId) === String(g.id))
                .reduce((sum, h) => sum + Object.entries(h.log || {}).filter(([iso, n]) => iso >= (h.goalFrom || h.start) && n >= h.perDay).length * (+h.goalStep || 0), 0);
        }
        const goalAdd = (g, pct) => Math.min(100, Math.round((pct + habitBonus(g)) * 10) / 10);
        function habitTodayHtml() {
            const due = habitList().filter(h => habitDue(h, tlToday()));
            return `<div class="pt-4 mt-2 border-t border-slate-100"><p class="text-[11px] font-bold text-slate-500 uppercase tracking-wider pb-1">Habits</p>${due.map(habitRowHtml).join('') || '<p class="text-xs text-slate-400">ยังไม่มี Habit ที่ต้องทำวันนี้</p>'}</div>`;
        }
        const closeHabitModal = () => document.getElementById('habit-modal').classList.add('hidden');
        function habitSave() { saveData(); closeHabitModal(); renderCurrentWorkspace(); }
        function habitDo(id) {
            const h = habitList().find(x => x.id === id), iso = tdIso(tlToday()), n = (h.log || (h.log = {}))[iso] || 0;
            if (h.onComplete !== 'log') {
                if (n >= h.perDay) delete h.log[iso]; else h.log[iso] = n + 1;
                saveData(); renderCurrentWorkspace(); return;
            }
            document.getElementById('habit-box').innerHTML = `<h3 class="font-bold text-slate-900">${escapeHtml(h.name)}</h3>
                <label class="block text-xs font-semibold text-slate-600">ทำได้กี่ครั้งวันนี้<input id="habit-log" type="number" min="0" value="${n || h.perDay}" class="mt-1 w-full rounded-xl border border-slate-200 p-2 text-sm"></label>
                <div class="flex justify-end gap-2"><button onclick="closeHabitModal()" class="text-xs text-slate-500 px-3 py-2">Cancel</button><button onclick="habitLog(${id})" class="text-xs bg-indigo-600 text-white px-4 py-2 rounded-xl font-semibold">Save</button></div>`;
            document.getElementById('habit-modal').classList.remove('hidden');
        }
        function habitLog(id) {
            const h = habitList().find(x => x.id === id), v = Math.max(0, parseInt(document.getElementById('habit-log').value) || 0), iso = tdIso(tlToday());
            if (v) h.log[iso] = v; else delete h.log[iso];
            habitSave();
        }
        function openHabitModal(id, areaId, goalId) {
            const T = tlToday(), tab = appState.currentTab, h = habitList().find(x => x.id === id);
            const here = areaId || (appState.areas.find(a => 'area-' + a.id === tab) || {}).id || '';
            hf = JSON.parse(JSON.stringify(h || { name: '', mode: 'days', every: 1, unit: 'day', rule: 'each', weekDays: [T.getDay()], monthDays: [T.getDate()], months: [T.getMonth()], month: T.getMonth(), nth: 1, kind: 1, times: 1, perDay: 1, start: tdIso(T), end: '', timeOn: false, timeStart: '09:00', timeEnd: '10:00', areaId: here, onComplete: '' }));
            if (goalId && !h) hf.goalId = goalId;
            renderHabitModal();
            document.getElementById('habit-modal').classList.remove('hidden');
        }
        function hSet(k, v) { hf[k] = v; renderHabitModal(); }
        function hStep(k, d) { hSet(k, Math.max(1, (parseInt(hf[k]) || 1) + d)); }
        function hTog(k, v) { hSet(k, hf[k].includes(v) ? hf[k].filter(x => x !== v) : hf[k].concat(v)); }
        function renderHabitModal() {
            const inp = 'rounded-xl border border-slate-200 p-2 text-sm bg-white focus:outline-none focus:border-indigo-500';
            const pill = on => `rounded-lg border text-xs font-semibold ${on ? 'bg-indigo-600 border-indigo-600 text-white' : 'border-slate-200 text-slate-600'}`;
            const row = (label, html) => `<div class="flex flex-wrap items-center gap-2"><span class="text-xs font-semibold text-slate-600 w-24 shrink-0">${label}</span>${html}</div>`;
            const step = k => `<span class="inline-flex items-center border border-slate-200 rounded-xl"><button onclick="hStep('${k}', -1)" class="px-2.5 py-1.5">−</button><input type="number" min="1" value="${hf[k]}" onchange="hSet('${k}', Math.max(1, parseInt(this.value) || 1))" class="w-12 text-center text-sm bg-transparent focus:outline-none"><button onclick="hStep('${k}', 1)" class="px-2.5 py-1.5">+</button></span>`;
            const sel = (k, opts) => `<select onchange="hSet('${k}', this.value)" class="${inp}">${opts.map(([v, l]) => `<option value="${v}" ${String(hf[k]) === String(v) ? 'selected' : ''}>${l}</option>`).join('')}</select>`;
            const date = k => `<input type="date" value="${hf[k]}" onchange="hf.${k} = this.value" class="${inp}">`;
            const chips = (k, opts, cols) => `<div class="grid ${cols} gap-1 w-full">${opts.map(([v, l]) => `<button onclick="hTog('${k}', ${v})" class="py-1.5 ${pill(hf[k].includes(v))}">${l}</button>`).join('')}</div>`;
            const dayGrid = () => chips('monthDays', Array.from({ length: 31 }, (_, i) => [i + 1, i + 1]), 'grid-cols-7');
            const months = overviewMonthNamesFull.map((n, i) => [i, n]);
            let repeat = row('Repeat every', step('every') + sel('unit', H_UNITS));
            if (hf.mode === 'count') repeat = row('X times', step('times')) + repeat;
            else if (hf.unit === 'week') repeat += row('Each:', chips('weekDays', H_DAYS, 'grid-cols-7'));
            else if (hf.unit !== 'day') {
                repeat += `<div class="flex gap-2">${[['each', 'Each:'], ['on', 'On the']].map(([v, l]) => `<button onclick="hSet('rule', '${v}')" class="px-3 py-1.5 ${pill(hf.rule === v)}">${l}</button>`).join('')}</div>`;
                if (hf.rule === 'each') repeat += (hf.unit === 'year' ? chips('months', overviewMonthNamesShort.map((n, i) => [i, n]), 'grid-cols-4') : '') + dayGrid();
                else repeat += `<div class="flex flex-wrap gap-2">${sel('nth', [[1, 'First'], [2, 'Second'], [3, 'Third'], [4, 'Fourth'], [5, 'Fifth'], [-1, 'Last']])}${sel('kind', [[1, 'Monday'], [2, 'Tuesday'], [3, 'Wednesday'], [4, 'Thursday'], [5, 'Friday'], [6, 'Saturday'], [0, 'Sunday'], ['day', 'Day'], ['weekday', 'Weekday'], ['weekend', 'Weekend']])}${hf.unit === 'year' ? sel('month', months) : ''}</div>`;
            }
            const box = document.getElementById('habit-box'), top = box.scrollTop;
            box.innerHTML = `<input value="${escapeHtml(hf.name)}" oninput="hf.name = this.value" placeholder="Habit name" class="w-full text-lg font-bold border-0 border-b border-slate-200 pb-2 bg-transparent focus:outline-none focus:border-indigo-500">
                ${row('Schedule', sel('mode', [['days', 'On specific days'], ['count', 'Complete X-times per period']]))}
                ${repeat}
                <hr class="border-slate-200">
                ${hf.mode === 'count' ? '' : row('Complete', step('perDay') + '<span class="text-xs text-slate-500">times per day</span>')}
                ${row('Start date', date('start'))}
                ${row('Time', `<input type="checkbox" ${hf.timeOn ? 'checked' : ''} onchange="hSet('timeOn', this.checked)" class="w-4 h-4">` + (hf.timeOn ? ['timeStart', 'timeEnd'].map(k => `<input type="time" value="${hf[k]}" onchange="hf.${k} = this.value" class="${inp}">`).join('–') : ''))}
                ${row('End date', date('end'))}
                ${row('Area of life', sel('areaId', [['', 'ไม่ระบุ']].concat(appState.areas.map(a => [a.id, escapeHtml(a.name)]))))}
                ${row('On complete', sel('onComplete', [['', 'ไม่มี'], ['log', 'Log value'], ['goal', 'Update goal']]))}
                ${hf.onComplete !== 'goal' ? '' : row('Goal', sel('goalId', [['', 'เลือก Goal']].concat((appState.odysseyGoals || []).map(g => [g.id, escapeHtml(g.title)])))) + row('เพิ่มครั้งละ', `<input type="number" min="0.1" step="0.1" value="${hf.goalStep || ''}" oninput="hf.goalStep = this.value" class="${inp} w-24"><span class="text-xs text-slate-500">% ต่อวันที่ทำครบ</span>`)}
                <div class="flex items-center gap-2 pt-2">${hf.id ? '<button onclick="habitDelete()" class="text-xs text-rose-600 px-2 py-2">ลบ</button>' : ''}<button onclick="closeHabitModal()" class="ml-auto text-xs text-slate-500 px-3 py-2">Cancel</button><button onclick="habitCommit()" class="text-xs bg-indigo-600 text-white px-4 py-2 rounded-xl font-semibold">Save</button></div>`;
            box.scrollTop = top;
        }
        function habitCommit() {
            const h = hf;
            h.name = h.name.trim(); h.every = +h.every; h.start = h.start || tdIso(tlToday());
            const noDay = h.mode === 'days' && ((h.unit === 'week' && !h.weekDays.length) || (h.rule === 'each' && (h.unit === 'month' || h.unit === 'year') && (!h.monthDays.length || (h.unit === 'year' && !h.months.length))));
            const error = !h.name ? 'กรุณาใส่ชื่อ Habit' : noDay ? 'กรุณาเลือกวันหรือเดือนอย่างน้อย 1 รายการ' : h.end && h.end < h.start ? 'End date ต้องไม่ก่อน Start date' : '';
            if (error) return showToast(error);
            const list = habitList(), i = list.findIndex(x => x.id === h.id);
            if (h.onComplete === 'goal') {
                h.goalStep = +h.goalStep;
                if (!h.goalId || !(h.goalStep > 0)) return showToast('กรุณาเลือก Goal และใส่ % ที่จะเพิ่ม');
                const old = list[i];
                if (!old || old.onComplete !== 'goal' || String(old.goalId) !== String(h.goalId)) h.goalFrom = tdIso(tlToday());
            }
            if (i < 0) list.push(Object.assign(h, { id: Date.now(), log: {} })); else list[i] = h;
            habitSave();
        }
        function habitDelete() {
            showConfirmModal('ลบ Habit นี้ถาวรพร้อมประวัติการทำ?', () => { appState.habits = habitList().filter(x => x.id !== hf.id); habitSave(); });
        }

        // Reset Data
        function resetDataModal() {
            document.getElementById('reset-modal').classList.remove('hidden');
        }
        function closeResetModal() {
            document.getElementById('reset-modal').classList.add('hidden');
        }
        function executeResetData() {
            closeResetModal();
            showConfirmModal('ยืนยันครั้งสุดท้าย: ข้อมูลทั้งหมดจะถูกลบถาวรและกู้คืนไม่ได้', () => {
                localStorage.removeItem('life_planner_state_th_v3');
                location.reload();
            });
        }

        // --- Export / Import data as JSON (backup & restore) ---
        async function exportData() {
            const dataStr = JSON.stringify(appState, null, 2);
            const blob = new Blob([dataStr], { type: 'application/json' });
            const today = new Date().toISOString().split('T')[0];
            const dl = window.claude && window.claude.use ? await window.claude.use('downloads') : null;
            if (dl) {
                try {
                    await dl.save({ filename: `life-planner-backup-${today}.json`, data: blob });
                    showToast("ดาวน์โหลดไฟล์สำรองข้อมูลแล้ว");
                } catch (e) { showToast("ยังไม่ได้บันทึกไฟล์สำรอง"); }
                return;
            }
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `life-planner-backup-${today}.json`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            showToast("ดาวน์โหลดไฟล์สำรองข้อมูลแล้ว");
        }

        function triggerImportFile() {
            document.getElementById('import-file-input').click();
        }

        function importData(event) {
            const file = event.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = function(e) {
                let parsed;
                try {
                    parsed = JSON.parse(e.target.result);
                } catch (err) {
                    showToast("ไฟล์ไม่ถูกต้อง ไม่สามารถอ่านเป็น JSON ได้");
                    event.target.value = '';
                    return;
                }
                if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.areas) || !Array.isArray(parsed.odysseyGoals)) {
                    showToast("ไฟล์นี้ไม่ใช่ไฟล์สำรองข้อมูลของ Life Planner");
                    event.target.value = '';
                    return;
                }
                showConfirmModal("นำเข้าข้อมูลนี้จะทับข้อมูลปัจจุบันทั้งหมด ต้องการดำเนินการต่อหรือไม่?", function() {
                    localStorage.setItem('life_planner_state_th_v3', JSON.stringify(parsed));
                    location.reload();
                });
                event.target.value = '';
            };
            reader.onerror = function() {
                showToast("อ่านไฟล์ไม่สำเร็จ");
                event.target.value = '';
            };
            reader.readAsText(file);
        }

        // --- Sidebar Group Toggle Functions (Global) ---
        function toggleSidebarGroup(groupKey) {
            appState.collapsedGroups[groupKey] = !appState.collapsedGroups[groupKey];
            saveData();
            renderSidebarGroupsState();
        }

        function renderSidebarGroupsState() {
            ['tools', 'overviews', 'areasGroup', 'lifeCompress', 'bigPicture', 'favorites', 'todo'].forEach(groupKey => {
                const isCollapsed = appState.collapsedGroups[groupKey];
                const contentEl = document.getElementById(`group-content-${groupKey}`);
                const iconEl = document.getElementById(`group-icon-${groupKey}`);
                if (contentEl && iconEl) {
                    if (isCollapsed) {
                        contentEl.classList.add('hidden');
                        iconEl.className = "fa-solid fa-chevron-up";
                    } else {
                        contentEl.classList.remove('hidden');
                        iconEl.className = "fa-solid fa-chevron-down";
                    }
                }
            });
        }

        // --- Navigation & Sidebar Rendering ---
        function initApp() {
            loadData();
            migrateBurnedTasks();
            applyPrefs();
            syncProfileAge();
            purgeOldTrash();
            renderSidebarGroupsState();
            renderSidebarAreas();
            switchTab(appState.currentTab);
        }

        function toggleDarkMode() {
            cfg().theme = appState.darkMode ? 'light' : 'dark';
            applyPrefs();
            saveData();
        }

        let sidebarCollapsed = false;
        function toggleSidebarCollapse() {
            sidebarCollapsed = !sidebarCollapsed;
            document.getElementById('sidebar').classList.toggle('md:w-[70px]', sidebarCollapsed);
            document.getElementById('sidebar-logo-label').classList.toggle('hidden', sidebarCollapsed);
            document.getElementById('sidebar-chapter-status').classList.toggle('hidden', sidebarCollapsed);
            document.getElementById('sidebar-header-actions').classList.toggle('hidden', sidebarCollapsed);
            document.getElementById('sidebar-nav-full').classList.toggle('hidden', sidebarCollapsed);
            document.getElementById('sidebar-nav-collapsed').classList.toggle('hidden', !sidebarCollapsed);
            document.getElementById('sidebar-footer-full').classList.toggle('hidden', sidebarCollapsed);
            document.getElementById('sidebar-footer-collapsed').classList.toggle('hidden', !sidebarCollapsed);
        }

        function toggleMobileSidebar() {
            const sidebar = document.getElementById('sidebar');
            const overlay = document.getElementById('sidebar-overlay');
            sidebar.classList.toggle('-translate-x-full');
            overlay.classList.toggle('hidden');
        }

        function renderSidebarAreas() {
            const container = document.getElementById('sidebar-areas-container');
            if (!container) return;
            let html = '';

            appState.areas.filter(a => a.showInNav !== false).forEach(area => {
                const activeClass = appState.currentTab === `area-${area.id}` ? 'bg-indigo-50 text-indigo-600 font-semibold shadow-xs' : 'nav-sub hover:bg-slate-100 hover:text-slate-900';
                const areaGoals = appState.odysseyGoals.filter(g => goalInArea(g, area.id));

                html += `
                    <div onclick="switchTab('area-${area.id}')" class="flex items-center justify-between px-2 py-0.5 rounded-xl transition-all cursor-pointer ${activeClass}">
                        <div class="flex items-center space-x-2 flex-1 truncate">
                            <span class="w-6 h-6 text-${area.color}-600 flex items-center justify-center shrink-0 text-xs">
                                <i class="fa-solid ${area.icon}"></i>
                            </span>
                            <span class="text-[11px] truncate">${escapeHtml(area.name)}</span>
                        </div>
                        <span class="text-[10px] px-1.5 py-0.5 rounded-full bg-slate-100 text-slate-500 font-medium shrink-0" title="จำนวนเป้าหมาย">${areaGoals.length}</span>
                    </div>
                `;
            });

            container.innerHTML = html;
        }

        function switchTab(tab) {
            appState.currentTab = tab;
            activeGoalDetailId = null;
            thoughtSubView = null; guidedIndex = null; guidedError = '';
            if (tab.startsWith('area-') && tab !== 'area-main') areaTabState[tab.slice(5)] = 'overview';
            tvPop = null;
            
            // Highlight active tab buttons
            document.querySelectorAll('.tab-btn').forEach(btn => {
                const btnTab = btn.getAttribute('data-tab');
                if (btnTab === tab) {
                    btn.classList.add('bg-indigo-50', 'text-indigo-600');
                    btn.classList.remove('text-slate-700');
                } else {
                    btn.classList.remove('bg-indigo-50', 'text-indigo-600');
                    btn.classList.add('text-slate-700');
                }
            });

            // Close mobile sidebar if open
            const sidebar = document.getElementById('sidebar');
            const overlay = document.getElementById('sidebar-overlay');
            if (sidebar && overlay && !sidebar.classList.contains('-translate-x-full') && window.innerWidth < 768) {
                toggleMobileSidebar();
            }

            renderCurrentWorkspace();
        }

        // --- Render Current Workspace Content ---
        let activeGoalDetailId = null;
        function updateSidebarChapterStatus() {
            const el = document.getElementById('sidebar-chapter-status');
            if (!el) return;
            const chapter = getCurrentChapter();
            if (!chapter) { el.innerText = 'คลิกเพื่อดูหน้าแดชบอร์ดรวม'; return; }
            let planText = '';
            if (chapter.selectedPlanId) {
                const plan = chapter.plans.find(p => p.id === chapter.selectedPlanId);
                if (plan) planText = ` · Plan ${String.fromCharCode(64 + plan.planNumber)}`;
            }
            el.innerText = `Chapter ${chapter.chapterNumber} · อายุ ${chapter.startAge}-${chapter.endAge}${planText}`;
        }

        function renderCurrentWorkspace() {
            const container = document.getElementById('workspace-content');
            const titleEl = document.getElementById('current-page-title');
            const titleWrapper = document.getElementById('page-title-wrapper');
            syncProfileAge();
            msSync();
            secScopeNow = null;
            renderFavorites();
            updateTrashBadge();
            updateReflectionBadge();
            updateNavTaskCounts();
            if (!container || !titleEl) return;
            if (titleWrapper) titleWrapper.classList.remove('hidden');
            container.style.paddingTop = '';
            container.style.paddingRight = '';
            container.style.paddingLeft = '';
            container.style.padding = '';
            {
                const hdrWrap = document.getElementById('page-header-wrapper');
                const hdr = pageHeaderHtml(appState.currentTab);
                if (hdrWrap) { hdrWrap.innerHTML = hdr; hdrWrap.classList.toggle('hidden', !hdr); }
                if (hdr) { if (titleWrapper) titleWrapper.classList.add('hidden'); container.style.paddingTop = '5px'; }
            }
            container.classList.toggle('ws-tight', ['thought', 'vision', 'odyssey', 'overview-1y', 'reflection', 'home', 'dashboard', 'area-main', 'goals', 'habits', 'insights'].includes(appState.currentTab));
            tdUndock();
            if (tdMode === 'panel' && tdPanelPage !== appState.currentTab) { tf = null; tdMode = 'modal'; inboxSel = null; }
            if (!['inbox', 'all-tasks', 'today'].includes(appState.currentTab)) { tvPop = null; tvSmart = null; tvListPop = false; }
            {
                const act = document.getElementById('page-title-actions');
                if (act) act.innerHTML = ['inbox', 'all-tasks', 'today'].includes(appState.currentTab) ? renderTvToolbar(appState.currentTab) : '';
            }
            if (titleWrapper) {
                const flush = ['inbox', 'all-tasks', 'today'].includes(appState.currentTab);
                titleWrapper.classList.toggle('border-b', flush);
                titleWrapper.classList.toggle('border-slate-200', flush);
                titleWrapper.classList.toggle('pb-3', flush);
            }
            updateSidebarChapterStatus();

            if (appState.currentTab === 'home') {
                titleEl.innerText = "หน้าแรก";
                container.innerHTML = renderHomeView();
            } else if (appState.currentTab === 'dashboard') {
                titleEl.innerText = "ภาพรวมเป้าหมายทั้งหมด";
                container.innerHTML = renderDashboardView();
            } else if (appState.currentTab === 'thought') {
                titleEl.innerText = "ทบทวนตัวเองและสร้างความตระหนักรู้";
                container.innerHTML = renderThoughtView();
            } else if (appState.currentTab === 'vision') {
                titleEl.innerText = "ภาพชีวิตในฝันและแรงบันดาลใจระยะยาว";
                container.innerHTML = renderVisionView();
            } else if (appState.currentTab === 'odyssey') {
                titleEl.innerText = "ออกแบบและต่ออายุแผนชีวิตในแต่ละช่วงวัย";
                container.innerHTML = renderOdysseyView();
            } else if (appState.currentTab === 'overview-1y') {
                titleEl.innerText = "ภาพรวมเป้าหมายในรอบ 1 ปี";
                container.innerHTML = renderOverview1YearView();
            } else if (appState.currentTab === 'overview-100y') {
                titleEl.innerText = "เส้นทางชีวิตตลอด 100 ปี";
                container.innerHTML = renderOverview100YearView();
            } else if (appState.currentTab === 'reflection') {
                titleEl.innerText = "คลังคำถามทบทวนตัวเอง";
                container.innerHTML = renderReflectionView();
            } else if (appState.currentTab === 'inbox') {
                titleEl.innerText = "Inbox";
                container.style.padding = '0';
                container.innerHTML = renderInboxView();
                tdDock();
            } else if (appState.currentTab === 'all-tasks') {
                titleEl.innerHTML = tvAllTasksTitleHtml();
                container.style.padding = '0';
                container.innerHTML = renderAllTasksView();
                tdDock();
            } else if (appState.currentTab === 'today') {
                titleEl.innerText = "Today";
                container.style.padding = '0';
                container.innerHTML = renderTodayView();
                tdDock();
            } else if (appState.currentTab === 'goals') {
                titleEl.innerText = "Goals";
                container.innerHTML = renderGoalsView();
            } else if (appState.currentTab === 'habits') {
                titleEl.innerText = 'Habits';
                container.innerHTML = renderHabitsView();
            } else if (['habits', 'insights'].includes(appState.currentTab)) {
                const blankTitles = { habits: 'Habits', insights: 'Insights' };
                titleEl.innerText = blankTitles[appState.currentTab];
                container.innerHTML = `<div class="bg-white rounded-2xl border border-slate-200 p-12 text-center text-sm text-slate-400">หน้านี้ยังว่างอยู่</div>`;
            } else if (appState.currentTab === 'area-main') {
                titleEl.innerText = "Area of Life";
                container.innerHTML = renderAreaMainView();
            } else if (appState.currentTab.startsWith('area-')) {
                if (titleWrapper) titleWrapper.classList.add('hidden');
                const areaId = appState.currentTab.replace('area-', '');
                const area = appState.areas.find(a => a.id === areaId);
                if (area) {
                    const goal = activeGoalDetailId ? appState.odysseyGoals.find(g => g.id === activeGoalDetailId) : null;
                    if (goal) {
                        container.style.paddingTop = '5px';
                        container.style.paddingRight = '5px';
                        container.style.paddingLeft = '5px';
                        container.innerHTML = renderGoalDetailView(goal, area);
                    } else {
                        activeGoalDetailId = null;
                        container.style.paddingTop = '5px';
                        container.style.paddingRight = '5px';
                        container.style.paddingLeft = '5px';
                        container.innerHTML = renderAreaDetailView(area);
                    }
                }
            }
        }

        // --- Goals page (Big picture): every Core Goal + Plan Goal, with or without an Area ---
        function openGoalFromList(goalId, areaId) {
            switchTab('area-' + areaId);
            openGoalDetailPage(goalId);
        }
        let goalsMenuOpen = false;
        function goalsViewMenuHtml() {
            const cur = cfg().goalsView || 'list';
            const vb = (v, ic, l) => `<button onclick="setGoalsView('${v}')" class="flex flex-col items-center gap-1 py-2 rounded-lg border text-[11px] font-semibold ${cur === v ? 'border-indigo-500 bg-indigo-50 text-indigo-700' : 'border-slate-200 text-slate-600'}"><i class="fa-solid ${ic}"></i>${l}</button>`;
            return `<button onclick="goalsMenuOpen = !goalsMenuOpen; renderCurrentWorkspace()" title="ตั้งค่า" class="w-7 h-7 rounded-lg text-slate-500 hover:bg-slate-100 text-xs"><i class="fa-solid fa-sliders"></i></button>${goalsMenuOpen ? `<div class="absolute right-0 top-full mt-1 w-64 bg-white border border-slate-200 rounded-xl shadow-lg z-20 p-3 space-y-2"><p class="text-[11px] font-bold text-slate-500 uppercase tracking-wider">View</p><div class="grid grid-cols-3 gap-2">${vb('list', 'fa-list', 'List')}${vb('kanban', 'fa-table-columns', 'Kanban')}${vb('grid', 'fa-table-cells-large', 'Grid')}</div></div>` : ''}`;
        }
        function setGoalsView(v) { cfg().goalsView = v; goalsMenuOpen = false; saveData(); renderCurrentWorkspace(); }
        function goalCardsHtml(list, view) {
            const card = g => {
                const t = goalTasks(g), pct = g.status === 'completed' ? 100 : goalAdd(g, t.length ? Math.round(t.filter(x => x.completed).length / t.length * 100) : 0), badge = goalStatusBadge(g);
                return `<div onclick="openEditGoalModal(${g.id})" class="bg-white border border-slate-200 rounded-xl p-3 space-y-2 cursor-pointer hover:border-indigo-300"><p class="text-sm font-semibold text-slate-800"><i class="fa-solid fa-bullseye text-indigo-500 mr-1.5 text-xs"></i>${escapeHtml(g.title)}</p><p class="text-[11px] text-slate-400">${formatDateRange(g.startDate, g.endDate)}</p><div class="flex items-center justify-between gap-2"><span class="text-[10px] font-semibold px-2 py-0.5 rounded-full ${badge.cls}">${badge.label}</span><span class="text-xs font-semibold text-slate-600">${pct}%</span></div></div>`;
            };
            if (!list.length) return '<p class="py-10 text-center text-sm text-slate-400">ยังไม่มี Goal</p>';
            if (view === 'grid') return `<div class="grid grid-cols-2 lg:grid-cols-3 gap-2 pt-2">${list.map(card).join('')}</div>`;
            const cols = [...new Set(list.map(g => goalStatusBadge(g).label))];
            return `<div class="flex gap-3 overflow-x-auto items-start pt-2">${cols.map(c => `<div class="w-64 shrink-0 bg-slate-50 rounded-xl p-2 space-y-2"><p class="text-[11px] font-bold text-slate-600">${c}</p>${list.filter(g => goalStatusBadge(g).label === c).map(card).join('')}</div>`).join('')}</div>`;
        }
        function renderGoalsView() {
            const TASK_TYPE_LABEL = { 'burden': 'ภาระ', 'life-goal': 'เป้าหมายชีวิต', 'personal': 'ความต้องการส่วนตัว', 'responsibility': 'ความรับผิดชอบ/หน้าที่' };
            const LEVEL_LABEL = { low: 'ต่ำ', medium: 'ปานกลาง', high: 'สูง', none: 'ไม่มี', easy: 'ต่ำ', hard: 'สูง' };
            const all = appState.odysseyGoals
                .filter(g => !g.parentGoalId)
                .sort((a, b) => (a.status === 'completed' ? 1 : 0) - (b.status === 'completed' ? 1 : 0));
            const areasOf = g => goalAreaIds(g).map(id => appState.areas.find(a => a.id === id)).filter(Boolean);
            const coreCount = all.filter(g => g.isCoreGoal).length;
            const noAreaCount = all.filter(g => areasOf(g).length === 0).length;
            const view = cfg().goalsView || 'list';
            if (view !== 'list') return `<div class="w-full pb-12">${goalCardsHtml(all, view)}</div>`;
            const rows = all.map(goal => {
                const areas = areasOf(goal);
                const stepsTotal = goalTasks(goal).length;
                const stepsDone = goalTasks(goal).filter(s => s.completed).length;
                const pct = goal.status === 'completed' ? 100 : goalAdd(goal, stepsTotal > 0 ? Math.round((stepsDone / stepsTotal) * 100) : 0);
                const sBadge = goalStatusBadge(goal);
                const titleCls = goal.status === 'completed' ? 'line-through text-slate-400' : 'text-slate-800';
                const titleHtml = areas.length
                    ? `<button onclick="openGoalFromList(${goal.id}, '${areas[0].id}')" class="text-left font-semibold hover:text-indigo-600 ${titleCls}">${escapeHtml(goal.title)}</button>`
                    : `<span class="font-semibold ${titleCls}">${escapeHtml(goal.title)}</span>`;
                const areaHtml = areas.length
                    ? areas.map(a => `<span class="mr-1 text-[10px] px-1.5 py-0.5 rounded bg-${a.color}-50 text-${a.color}-700 border border-${a.color}-200 whitespace-nowrap">${escapeHtml(a.name)}</span>`).join('')
                    : '<span class="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-500 border border-slate-200">No Area</span>';
                return `
                    <tr class="border-b border-slate-100 hover:bg-slate-50/60">
                        <td class="py-2.5 px-3 max-w-[18rem]">${titleHtml}</td>
                        <td class="py-2.5 px-3 whitespace-nowrap">${goal.isCoreGoal
                            ? '<span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-700">Core</span>'
                            : '<span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700">Plan</span>'}</td>
                        <td class="py-2.5 px-3">${areaHtml}</td>
                        <td class="py-2.5 px-3 text-xs text-slate-600 whitespace-nowrap">${TASK_TYPE_LABEL[goal.taskType] || '-'}</td>
                        <td class="py-2.5 px-3 text-xs text-slate-500 whitespace-nowrap">${formatDateRange(goal.startDate, goal.endDate)}</td>
                        <td class="py-2.5 px-3 text-xs text-slate-600 whitespace-nowrap">${impText(goal.importance, LEVEL_LABEL)}</td>
                        <td class="py-2.5 px-3"><span class="text-[10px] font-semibold px-2 py-0.5 rounded-full whitespace-nowrap ${sBadge.cls}">${sBadge.label}</span></td>
                        <td class="py-2.5 px-3">
                            <div class="flex items-center gap-2">
                                <div class="w-20 bg-slate-100 rounded-full h-1.5 overflow-hidden"><div class="bg-indigo-500 h-1.5 rounded-full" style="width:${pct}%"></div></div>
                                <span class="text-xs font-semibold text-slate-600 w-9 text-right">${pct}%</span>
                            </div>
                        </td>
                        <td class="py-2.5 px-3 whitespace-nowrap text-right"><button onclick="openEditGoalModal(${goal.id})" class="text-slate-300 hover:text-indigo-600" title="แก้ไข"><i class="fa-solid fa-pen text-xs"></i></button></td>
                    </tr>`;
            }).join('');
            return `
                <div class="w-full pb-12">
                    <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4">
                        <div class="flex items-center justify-between flex-wrap gap-2">
                            <div class="flex items-center gap-2"><i class="fa-solid fa-bullseye text-indigo-500 text-sm"></i><h4 class="text-sm font-bold text-slate-800">Goal ทั้งหมด</h4></div>
                            <p class="text-[11px] text-slate-400">ทั้งหมด ${all.length} · Core ${coreCount} · Plan ${all.length - coreCount} · No Area ${noAreaCount}</p>
                        </div>
                        ${all.length === 0 ? '<p class="text-sm text-slate-400 text-center py-8">ยังไม่มี Goal</p>' : `
                        <div class="overflow-x-auto">
                            <table class="w-full text-sm">
                                <thead>
                                    <tr class="border-b border-slate-200 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                                        <th class="py-2.5 px-3">ชื่อเป้าหมาย</th>
                                        <th class="py-2.5 px-3">ชนิด</th>
                                        <th class="py-2.5 px-3">Area</th>
                                        <th class="py-2.5 px-3">ประเภทงาน</th>
                                        <th class="py-2.5 px-3">วันที่</th>
                                        <th class="py-2.5 px-3">สำคัญ</th>
                                        <th class="py-2.5 px-3">สถานะ</th>
                                        <th class="py-2.5 px-3">ความคืบหน้า</th>
                                        <th class="py-2.5 px-3"></th>
                                    </tr>
                                </thead>
                                <tbody>${rows}</tbody>
                            </table>
                        </div>`}
                    </div>
                </div>`;
        }

        // --- Dashboard View Generator ---
        // --- Daily Quote ---
        function addQuote(text) {
            const t = (text || '').trim();
            if (!t) return;
            appState.quotes.push(t);
            if (!appState.todayQuote) appState.todayQuote = t;
            saveData();
            renderCurrentWorkspace();
        }
        function shuffleQuote() {
            if (!appState.quotes || appState.quotes.length === 0) { showToast("ยังไม่มี Quote ให้สุ่ม — เพิ่มข้อความก่อนนะ"); return; }
            let pick = appState.quotes[Math.floor(Math.random() * appState.quotes.length)];
            if (appState.quotes.length > 1) {
                let tries = 0;
                while (pick === appState.todayQuote && tries < 10) {
                    pick = appState.quotes[Math.floor(Math.random() * appState.quotes.length)];
                    tries++;
                }
            }
            appState.todayQuote = pick;
            saveData();
            renderCurrentWorkspace();
        }
        function deleteQuote(index) {
            appState.quotes.splice(index, 1);
            if (!appState.quotes.includes(appState.todayQuote)) {
                appState.todayQuote = appState.quotes.length > 0 ? appState.quotes[0] : '';
            }
            saveData();
            renderCurrentWorkspace();
        }
        function editQuote(index, value) {
            const v = (value || '').trim();
            if (!v) return;
            const old = appState.quotes[index];
            appState.quotes[index] = v;
            if (appState.todayQuote === old) appState.todayQuote = v;
            saveData();
        }
        function openQuoteManageModal() {
            renderQuoteManageList();
            document.getElementById('quote-manage-modal').classList.remove('hidden');
        }
        function closeQuoteManageModal() {
            document.getElementById('quote-manage-modal').classList.add('hidden');
        }
        function renderQuoteManageList() {
            const listEl = document.getElementById('quote-manage-list');
            if (!listEl) return;
            if (appState.quotes.length === 0) {
                listEl.innerHTML = `<p class="text-xs text-slate-400 text-center py-4">ยังไม่มี Quote ที่บันทึกไว้</p>`;
                return;
            }
            listEl.innerHTML = appState.quotes.map((q, i) => `
                <div class="flex items-center gap-2">
                    <input type="text" value="${escapeHtml(q)}" onchange="editQuote(${i}, this.value)" class="flex-1 text-sm rounded-lg border border-slate-200 p-2 focus:outline-none focus:border-indigo-500">
                    <button onclick="deleteQuote(${i}); renderQuoteManageList();" class="text-slate-300 hover:text-rose-600 p-2 shrink-0"><i class="fa-solid fa-trash text-xs"></i></button>
                </div>
            `).join('');
        }

        // --- Home View: due today/this week + quick add ---
        function formatDueText(diffDays) {
            if (diffDays < 0) return `เลยกำหนดแล้ว ${Math.abs(diffDays)} วัน`;
            if (diffDays === 0) return 'ครบกำหนดวันนี้!';
            if (diffDays === 1) return 'พรุ่งนี้';
            return `อีก ${diffDays} วัน`;
        }

        // --- Home: greeting, quote, check-in ---
        const HOME_QUOTES = ['ก้าวเล็กๆ ที่ทำทุกวัน พาไปได้ไกลกว่าที่คิด', 'ไม่ต้องสมบูรณ์แบบ แค่ลงมือเริ่มก็พอ', 'รู้ว่าอะไรสำคัญ แล้วทำสิ่งนั้นก่อน', 'พักได้ แต่อย่าลืมว่ากำลังไปไหน', 'วันนี้ดีกว่าเมื่อวานนิดเดียวก็นับ', 'ความสม่ำเสมอชนะความหักโหม', 'ดูแลตัวเองก็เป็นงานสำคัญ', 'สิ่งที่ควบคุมได้คือการกระทำของเราวันนี้', 'หลงทางได้ ขอแค่กลับมาดูแผนที่', 'ทำทีละเรื่อง ใจจะเบาขึ้น', 'ความคืบหน้าช้าๆ ก็ยังเป็นความคืบหน้า', 'ขอบคุณตัวเองที่ยังพยายามอยู่', 'สมดุลไม่ใช่ทำทุกอย่างเท่ากัน แต่ไม่ทิ้งสิ่งสำคัญ', 'เลือกหนึ่งสิ่ง แล้วทำให้เสร็จ'];
        function homePeriod(h) {
            return h < 4 || h >= 21 ? 'ดึก' : h < 6 ? 'เช้าตรู่' : h < 10 ? 'เช้า' : h < 11 ? 'สาย' : h < 13 ? 'เที่ยง' : h < 17 ? 'บ่าย' : 'เย็น';
        }
        function homeGreet(now) {
            const name = profileData().name;
            return `สวัสดี${name ? ' ' + escapeHtml(name) + ' ' : ''}ตอน${homePeriod(now.getHours())}`;
        }
        const homeClock = now => now.toLocaleDateString('th-TH', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) + ' · ' + now.toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' }) + ' น.';
        function homeStreak() {
            const days = new Set(appState.checkins || []), d = new Date();
            if (!days.has(tdIso(d))) d.setDate(d.getDate() - 1);
            let n = 0;
            while (days.has(tdIso(d))) { n++; d.setDate(d.getDate() - 1); }
            return n;
        }
        function homeCheckin() {
            appState.checkins = [...new Set([...(appState.checkins || []), tdIso(new Date())])];
            saveData(); renderCurrentWorkspace();
        }
        function homeFocusHtml() {
            const today = tdIso(new Date());
            const todo = tpBase('today').filter(t => !t.completed).length;
            const late = appState.areaTasks.filter(t => !t.archived && !t.completed && t.deadline && t.deadline < today && t.date !== today).length;
            const core = appState.odysseyGoals.filter(g => g.isCoreGoal && isGoalGloballyVisible(g));
            const pct = core.length ? Math.round(core.reduce((sum, g) => {
                const t = goalTasks(g);
                return sum + (g.status === 'completed' ? 100 : goalAdd(g, t.length ? t.filter(x => x.completed).length / t.length * 100 : 0));
            }, 0) / core.length) : 0;
            const card = 'bg-white rounded-2xl p-5 border border-slate-200 shadow-sm';
            const habits = habitList().filter(h => habitDue(h, tlToday()));
            return `<div class="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
                <div class="${card} space-y-2"><p class="text-sm font-bold text-slate-900">โฟกัสวันนี้</p>
                    <p class="text-sm text-slate-700">${todo ? `วันนี้คุณมี <b class="text-indigo-600">${todo}</b> งานที่ต้องทำ` : 'วันนี้ไม่มีงานค้างแล้ว'}</p>
                    ${late ? `<p class="text-sm text-rose-600">มีงานเลยกำหนด ${late} งาน</p>` : ''}
                    ${core.length ? `<p class="text-sm text-slate-700">เป้าหมายหลักคืบหน้าไปแล้ว <b class="text-indigo-600">${pct}%</b></p>` : ''}</div>
                <div class="${card}"><p class="text-sm font-bold text-slate-900 pb-2">Habit วันนี้</p>${habits.map(habitRowHtml).join('') || '<p class="text-xs text-slate-400">วันนี้ไม่มี Habit</p>'}</div>
            </div>`;
        }
        setInterval(() => {
            const g = document.getElementById('home-greet'), c = document.getElementById('home-clock'), now = new Date();
            if (g) g.innerHTML = homeGreet(now);
            if (c) c.textContent = homeClock(now);
        }, 10000);

        function renderHomeView() {
            const now = new Date();
            const today0 = new Date(now.getFullYear(), now.getMonth(), now.getDate());
            const visibleGoals = appState.odysseyGoals.filter(isGoalGloballyVisible);

            let dueItems = [];
            visibleGoals.forEach(goal => {
                const area = goalDisplayArea(goal);
                if (goal.status !== 'completed' && goal.endDate) {
                    const diffDays = Math.ceil((new Date(goal.endDate) - today0) / (1000 * 60 * 60 * 24));
                    if (diffDays <= 7) {
                        dueItems.push({ kind: 'goal', goal, area, diffDays });
                    }
                }
                goalTasks(goal).forEach(step => {
                    if (step.archived || step.completed || !step.deadline) return;
                    const diffDays = Math.ceil((new Date(step.deadline) - today0) / (1000 * 60 * 60 * 24));
                    if (diffDays <= 7) {
                        dueItems.push({ kind: 'step', step, goal, area, diffDays });
                    }
                });
            });
            appState.areaTasks.forEach(task => {
                if (task.archived || task.completed || !task.deadline) return;
                if (task.goalId && appState.odysseyGoals.some(g => String(g.id) === String(task.goalId) && !g.parentGoalId)) return;
                const area = appState.areas.find(a => a.id === task.areaId) || { id: '', name: 'ไม่ระบุ Area', color: 'slate', icon: 'fa-inbox' };
                const diffDays = Math.ceil((new Date(task.deadline) - today0) / (1000 * 60 * 60 * 24));
                if (diffDays <= 7) dueItems.push({ kind: 'areatask', task, area, diffDays });
            });
            dueItems.sort((a, b) => a.diffDays - b.diffDays);

            let html = `
                <div class="space-y-6 pb-12 w-full">
                    <div class="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div>
                            <h3 id="home-greet" class="text-lg font-bold text-slate-900">${homeGreet(now)}</h3>
                            <p class="text-xs text-slate-500 italic">“${HOME_QUOTES[[...tdIso(now)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 9973, 7) % HOME_QUOTES.length]}”</p>
                            <p id="home-clock" class="text-xs text-slate-400 mt-1">${homeClock(now)}</p>
                        </div>
                        <div class="flex flex-wrap items-center gap-3">
                        <span title="ใช้งานต่อเนื่อง (วัน)" class="flex items-center gap-1.5 text-lg font-bold ${homeStreak() ? 'text-orange-500' : 'text-slate-300'}"><i class="fa-solid fa-fire"></i>${homeStreak()}</span>
                        ${(appState.checkins || []).includes(tdIso(now))
                            ? '<span class="px-4 py-2.5 rounded-xl bg-emerald-50 text-emerald-600 font-bold text-sm"><i class="fa-solid fa-check mr-1.5"></i>เช็คอินแล้ว</span>'
                            : '<button onclick="homeCheckin()" class="px-8 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-xl font-bold text-base shadow-lg shadow-orange-200"><i class="fa-solid fa-fire mr-2"></i>Check-in</button>'}
                        <button onclick="openQuickAddGoalFromHome()" class="px-5 py-2.5 bg-indigo-600 text-white rounded-xl font-bold text-sm shadow-md shadow-indigo-200 hover:bg-indigo-700 transition-all flex items-center space-x-2 shrink-0">
                            <i class="fa-solid fa-plus"></i>
                            <span>เพิ่มเป้าหมาย</span>
                        </button>
                        </div>
                    </div>

                    ${(appState.checkins || []).includes(tdIso(now)) ? homeFocusHtml() : ''}

                    <p class="text-xs text-slate-500">นี่คือเป้าหมายและงานที่ due ภายในวันนี้ถึง 7 วันข้างหน้า</p>
                    <div class="bg-white rounded-2xl border border-slate-200 shadow-sm divide-y divide-slate-100">
            `;

            if (dueItems.length === 0) {
                html += `<p class="text-sm text-slate-400 text-center py-10">ไม่มีเป้าหมายหรืองานที่ due ในช่วง 7 วันนี้ 🎉</p>`;
            } else {
                dueItems.forEach(item => {
                    const overdue = item.diffDays < 0;
                    const dueCls = overdue ? 'text-rose-600' : (item.diffDays === 0 ? 'text-amber-600' : 'text-slate-400');
                    if (item.kind === 'goal') {
                        html += `
                            <div class="flex items-center justify-between gap-3 p-4 hover:bg-slate-50 transition-colors cursor-pointer" onclick="switchTab('${item.area.id ? 'area-' + item.area.id : 'goals'}')">
                                <div class="flex items-center gap-3 min-w-0">
                                    <span class="w-8 h-8 rounded-lg bg-${item.area.color}-50 text-${item.area.color}-600 flex items-center justify-center shrink-0 text-xs"><i class="fa-solid ${item.area.icon}"></i></span>
                                    <div class="min-w-0">
                                        <p class="text-sm font-semibold text-slate-800 truncate">${escapeHtml(item.goal.title)}</p>
                                        <p class="text-[11px] text-slate-400 truncate">เป้าหมาย · ${escapeHtml(item.area.name)}</p>
                                    </div>
                                </div>
                                <span class="text-xs font-semibold ${dueCls} shrink-0">${formatDueText(item.diffDays)}</span>
                            </div>
                        `;
                    } else if (item.kind === 'areatask') {
                        html += `
                            <div class="flex items-center justify-between gap-3 p-4 hover:bg-slate-50 transition-colors">
                                <label class="flex items-center gap-3 min-w-0 flex-1 cursor-pointer">
                                    <input type="checkbox" onchange="toggleTask('a:${item.area.id}', ${item.task.id})" class="rounded text-indigo-600 w-4 h-4 shrink-0">
                                    <div class="min-w-0">
                                        <p class="text-sm font-semibold text-slate-800 truncate">${escapeHtml(item.task.title)}</p>
                                        <p class="text-[11px] text-slate-400 truncate">Task ของด้าน · ${escapeHtml(item.area.name)}</p>
                                    </div>
                                </label>
                                <span class="text-xs font-semibold ${dueCls} shrink-0">${formatDueText(item.diffDays)}</span>
                            </div>
                        `;
                    } else {
                        html += `
                            <div class="flex items-center justify-between gap-3 p-4 hover:bg-slate-50 transition-colors">
                                <label class="flex items-center gap-3 min-w-0 flex-1 cursor-pointer">
                                    <input type="checkbox" onchange="toggleStepCompleted(${item.goal.id}, ${item.step.id})" class="rounded text-indigo-600 w-4 h-4 shrink-0">
                                    <div class="min-w-0">
                                        <p class="text-sm font-semibold text-slate-800 truncate">${escapeHtml(item.step.title)}</p>
                                        <p class="text-[11px] text-slate-400 truncate">Task · ${escapeHtml(item.goal.title)} · ${escapeHtml(item.area.name)}</p>
                                    </div>
                                </label>
                                <span class="text-xs font-semibold ${dueCls} shrink-0">${formatDueText(item.diffDays)}</span>
                            </div>
                        `;
                    }
                });
            }

            html += `
                    </div>
                </div>
            `;
            return html;
        }

        function openQuickAddGoalFromHome() {
            openGoalModal(false);
        }

        function renderDashboardView() {
            const now = new Date();
            const visibleGoals = appState.odysseyGoals.filter(isGoalGloballyVisible);
            const totalGoals = visibleGoals.length;
            let countCompleted = 0, countOverdue = 0, countNotStarted = 0, countInProgress = 0;
            visibleGoals.forEach(g => {
                if (g.status === 'completed') { countCompleted++; return; }
                const start = new Date(g.startDate), end = new Date(g.endDate);
                if (end < now) countOverdue++;
                else if (start > now) countNotStarted++;
                else countInProgress++;
            });

            // Donut chart (goal status overview) — kept small
            const donutSize = 112, donutStroke = 15;
            const donutR = (donutSize - donutStroke) / 2;
            const donutC = 2 * Math.PI * donutR;
            const segments = [
                { value: countCompleted, color: '#10b981' },
                { value: countInProgress, color: '#f59e0b' },
                { value: countNotStarted, color: '#94a3b8' },
                { value: countOverdue, color: '#f43f5e' }
            ];
            const donutTotal = segments.reduce((s, x) => s + x.value, 0) || 1;
            let donutOffset = 0, donutCircles = '';
            segments.forEach(seg => {
                if (seg.value <= 0) return;
                const len = (seg.value / donutTotal) * donutC;
                donutCircles += `<circle cx="${donutSize / 2}" cy="${donutSize / 2}" r="${donutR}" fill="none" stroke="${seg.color}" stroke-width="${donutStroke}" stroke-dasharray="${len} ${donutC - len}" stroke-dashoffset="${-donutOffset}"></circle>`;
                donutOffset += len;
            });

            // Radial bar chart — Area of Life balance (concentric rings, one per area)
            const areas = appState.areas;
            const n = areas.length;
            const radialSize = 260;
            const radialC = radialSize / 2;
            const radialStroke = 13, radialStep = 16;
            const radialOuterR = (radialSize - radialStroke) / 2;
            const areaStats = areas.map((area, i) => {
                const goals = visibleGoals.filter(g => goalInArea(g, area.id));
                const completed = goals.filter(g => g.status === 'completed').length;
                const pct = goals.length > 0 ? Math.round((completed / goals.length) * 100) : 0;
                const r = radialOuterR - i * radialStep;
                const circumference = 2 * Math.PI * r;
                return { area, pct, total: goals.length, completed, r, circumference };
            });
            let radialRingsSvg = '';
            areaStats.forEach(s => {
                const len = (Math.max(s.pct, 2) / 100) * s.circumference;
                radialRingsSvg += `
                    <circle cx="${radialC}" cy="${radialC}" r="${s.r}" fill="none" stroke="#e2e8f0" stroke-width="${radialStroke}"></circle>
                    <circle cx="${radialC}" cy="${radialC}" r="${s.r}" fill="none" stroke="currentColor" stroke-width="${radialStroke}" stroke-linecap="round" stroke-dasharray="${s.circumference}" stroke-dashoffset="${s.circumference - len}" class="text-${s.area.color}-500" transform="rotate(-90 ${radialC} ${radialC})"></circle>
                `;
            });
            const lowestArea = areaStats.length > 0 ? [...areaStats].sort((a, b) => a.pct - b.pct)[0] : null;
            function pctOf(n) { return totalGoals > 0 ? Math.round((n / totalGoals) * 100) : 0; }

            // Core values (from Life Vision)
            const coreValuesArr = Array.isArray(appState.vision.coreValues) ? appState.vision.coreValues : (appState.vision.coreValues ? [appState.vision.coreValues] : []);

            // Pending action steps split into upcoming vs overdue
            let allPendingSteps = [];
            visibleGoals.forEach(goal => {
                const area = goalDisplayArea(goal);
                if (goalTasks(goal).length) {
                    goalTasks(goal).forEach(step => {
                        if (!step.completed && !step.archived) {
                            let remainingText = 'ไม่ระบุวันกำหนด';
                            let diffDays = 999999;
                            if (step.deadline) {
                                diffDays = Math.ceil((new Date(step.deadline) - now) / (1000 * 60 * 60 * 24));
                                if (diffDays < 0) remainingText = `เลยกำหนดแล้ว ${Math.abs(diffDays)} วัน`;
                                else if (diffDays === 0) remainingText = 'ครบกำหนดวันนี้!';
                                else {
                                    const months = Math.floor(diffDays / 30);
                                    const days = diffDays % 30;
                                    let parts = [];
                                    if (months > 0) parts.push(`${months} เดือน`);
                                    if (days > 0 || months === 0) parts.push(`${days} วัน`);
                                    remainingText = `เหลืออีก ${parts.join(' ')}`;
                                }
                            }
                            allPendingSteps.push({ ...step, goalTitle: goal.title, goalId: goal.id, area: area, diffDays: diffDays, remainingText: remainingText });
                        }
                    });
                }
            });
            allPendingSteps.sort((a, b) => a.diffDays - b.diffDays);
            const upcomingSteps = allPendingSteps.filter(s => s.diffDays >= 0).slice(0, 6);
            const overdueSteps = allPendingSteps.filter(s => s.diffDays < 0).slice(0, 6);

            function stepRowHtml(step, isOverdue) {
                const badgeColor = isOverdue ? 'bg-rose-50 text-rose-700 border-rose-200' : 'bg-indigo-50 text-indigo-700 border-indigo-200';
                return `
                        <div class="flex flex-col sm:flex-row sm:items-center justify-between bg-slate-50 p-3.5 rounded-xl border border-slate-100 hover:bg-slate-100/50 transition-colors gap-3">
                            <div class="flex items-center space-x-3 truncate flex-1">
                                <input type="checkbox" onchange="toggleStepCompleted(${step.goalId}, ${step.id})" class="rounded text-indigo-600 w-4 h-4 shrink-0 cursor-pointer">
                                <div class="truncate">
                                    <p class="text-sm font-semibold text-slate-800 truncate">${escapeHtml(step.title)}</p>
                                    <p class="text-xs text-slate-400 truncate">เป้าหมาย: ${step.goalTitle}</p>
                                </div>
                            </div>
                            <div class="flex items-center space-x-3 shrink-0 self-end sm:self-center">
                                <span class="text-xs bg-${step.area.color}-50 text-${step.area.color}-700 px-2.5 py-1 rounded-lg font-medium border border-${step.area.color}-200">${step.area.name.split(' ')[0]}</span>
                                <span class="text-xs px-2.5 py-1 rounded-lg font-semibold border ${badgeColor}"><i class="fa-regular fa-clock mr-1"></i>${step.remainingText}</span>
                            </div>
                        </div>
                `;
            }

            let html = `
                <div class="space-y-8 pb-12 w-full">
                    <div class="bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 rounded-2xl p-6 md:p-8 text-white shadow-xl shadow-indigo-100 space-y-2 text-center md:text-left">
                        <span class="inline-block px-3 py-1 rounded-full bg-white/20 text-xs font-semibold backdrop-blur-md">ภาพรวมชีวิตของคุณ</span>
                        <h3 class="text-2xl font-bold">ยินดีต้อนรับสู่ Life Planner</h3>
                        <p class="text-indigo-100 text-sm max-w-2xl">บริหารจัดการชีวิตในทุกมิติ ทั้ง My Thought, Life Vision, Life Chapters และไทม์ไลน์ตลอด 100 ปี ด้วยพื้นที่กว้างขวางเต็มตา</p>
                    </div>

                    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-2">
                            <div class="flex items-center justify-between">
                                <h4 class="text-xs font-bold text-slate-600 uppercase tracking-wide">Core Values</h4>
                                <button onclick="switchTab('vision')" class="text-[11px] text-amber-600 hover:underline font-semibold">แก้ไข</button>
                            </div>
                            ${coreValuesArr.length === 0 ? `<p class="text-xs text-slate-400">ยังไม่ได้ตั้งค่านิยมหลักใน Life Vision</p>` : `
                            <div class="flex flex-wrap gap-1.5">
                                ${coreValuesArr.map(cv => `<span class="text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200 px-2.5 py-1 rounded-full">${escapeHtml(cv)}</span>`).join('')}
                            </div>
                            `}
                        </div>

                        <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-2">
                            <div class="flex items-center justify-between">
                                <h4 class="text-xs font-bold text-slate-600 uppercase tracking-wide">Quote ประจำวัน</h4>
                                <div class="flex items-center gap-1">
                                    <button onclick="shuffleQuote()" class="text-slate-400 hover:text-indigo-600 p-1" title="สุ่มใหม่"><i class="fa-solid fa-shuffle text-xs"></i></button>
                                    <button onclick="openQuoteManageModal()" class="text-slate-400 hover:text-indigo-600 p-1" title="จัดการ Quote"><i class="fa-solid fa-list-ul text-xs"></i></button>
                                </div>
                            </div>
                            ${appState.todayQuote ? `<p class="text-sm text-slate-700 italic">"${escapeHtml(appState.todayQuote)}"</p>` : `<p class="text-xs text-slate-400">ยังไม่มี Quote — กดไอคอนจัดการ Quote เพื่อเพิ่มข้อความโปรดของคุณ</p>`}
                        </div>
                    </div>

                    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div class="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-5">
                            <h4 class="font-bold text-slate-900 text-base flex items-center gap-2"><i class="fa-solid fa-chart-pie text-indigo-500"></i>สัดส่วนงานทั้งหมด</h4>
                            <div class="flex items-center gap-6 flex-wrap justify-center">
                                <div class="w-56 h-56 shrink-0">
                                    <svg viewBox="0 0 ${donutSize} ${donutSize}" class="w-full h-full -rotate-90">
                                        <circle cx="${donutSize / 2}" cy="${donutSize / 2}" r="${donutR}" fill="none" stroke="#e2e8f0" stroke-width="${donutStroke}"></circle>
                                        ${donutCircles}
                                    </svg>
                                </div>
                                <div class="flex-1 min-w-[220px] space-y-2.5">
                                    <div class="flex items-center gap-2"><span class="w-3 h-3 rounded-full bg-indigo-400 shrink-0"></span><span class="text-sm text-slate-500 flex-1">ทั้งหมด</span><span class="text-2xl font-bold text-slate-800">${totalGoals}</span></div>
                                    <div class="flex items-center gap-2"><span class="w-3 h-3 rounded-full shrink-0" style="background:#10b981"></span><span class="text-sm text-slate-500 flex-1">เสร็จแล้ว</span><span class="text-2xl font-bold text-slate-800">${countCompleted}</span><span class="text-xs text-slate-400 w-10 text-right">${pctOf(countCompleted)}%</span></div>
                                    <div class="flex items-center gap-2"><span class="w-3 h-3 rounded-full shrink-0" style="background:#f59e0b"></span><span class="text-sm text-slate-500 flex-1">กำลังทำ</span><span class="text-2xl font-bold text-slate-800">${countInProgress}</span><span class="text-xs text-slate-400 w-10 text-right">${pctOf(countInProgress)}%</span></div>
                                    <div class="flex items-center gap-2"><span class="w-3 h-3 rounded-full shrink-0" style="background:#94a3b8"></span><span class="text-sm text-slate-500 flex-1">ยังไม่เริ่ม</span><span class="text-2xl font-bold text-slate-800">${countNotStarted}</span><span class="text-xs text-slate-400 w-10 text-right">${pctOf(countNotStarted)}%</span></div>
                                    <div class="flex items-center gap-2"><span class="w-3 h-3 rounded-full shrink-0" style="background:#f43f5e"></span><span class="text-sm text-slate-500 flex-1">เกินกำหนด</span><span class="text-2xl font-bold text-slate-800">${countOverdue}</span><span class="text-xs text-slate-400 w-10 text-right">${pctOf(countOverdue)}%</span></div>
                                </div>
                            </div>
                        </div>

                        <div class="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-5">
                            <div class="flex items-center justify-between">
                                <h4 class="font-bold text-slate-900 text-base flex items-center gap-2"><i class="fa-solid fa-chart-area text-violet-500"></i>สมดุลชีวิตแต่ละด้าน</h4>
                                <button onclick="switchTab('odyssey')" class="text-[11px] text-indigo-600 hover:underline font-semibold">Life Chapters</button>
                            </div>
                            <div class="flex items-center gap-6 flex-wrap justify-center">
                                <div class="w-56 h-56 shrink-0">
                                    <svg viewBox="0 0 ${radialSize} ${radialSize}" class="w-full h-full">
                                        ${radialRingsSvg}
                                    </svg>
                                </div>
                                <div class="flex-1 min-w-[180px] space-y-2">
            `;
            areaStats.forEach(s => {
                html += `<div class="flex items-center gap-2"><span class="w-3 h-3 rounded-full shrink-0 bg-${s.area.color}-500"></span><span class="text-xs text-slate-500 flex-1 truncate">${s.area.name.split(' ')[0]}</span><span class="text-sm font-bold text-slate-800">${s.pct}%</span></div>`;
            });
            html += `
                                </div>
                            </div>
                            ${lowestArea ? `<p class="text-center text-xs text-slate-400">ด้านที่สมดุลน้อยที่สุด: <span class="font-bold text-rose-500">${lowestArea.area.name.split(' ')[0]} (${lowestArea.pct}%)</span></p>` : ''}
                        </div>
                    </div>

                    <div class="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                        <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            `;
            areaStats.forEach(s => {
                html += `
                            <div onclick="switchTab('area-${s.area.id}')" class="flex flex-col items-center text-center gap-2 p-3 rounded-2xl hover:bg-slate-50 transition-colors cursor-pointer group">
                                <div class="w-9 h-9 rounded-xl bg-${s.area.color}-50 text-${s.area.color}-600 flex items-center justify-center">
                                    <i class="fa-solid ${s.area.icon}"></i>
                                </div>
                                <div>
                                    <p class="text-xs font-bold text-slate-800 group-hover:text-indigo-600 truncate max-w-[90px]">${s.area.name.split(' ')[0]}</p>
                                    <p class="text-[10px] text-slate-400">${s.pct}% · ${s.completed}/${s.total}</p>
                                </div>
                            </div>
                `;
            });
            html += `
                        </div>
                    </div>

                    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div class="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
                            <div class="flex items-center space-x-3 border-b border-slate-100 pb-3">
                                <div class="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center"><i class="fa-solid fa-list-check"></i></div>
                                <h4 class="font-bold text-slate-900 text-base">งานที่ต้องส่งเร็วๆ นี้</h4>
                            </div>
                            ${upcomingSteps.length === 0 ? `<div class="text-center py-8 text-slate-400 text-sm"><i class="fa-solid fa-circle-check text-emerald-500 text-2xl mb-2 block"></i>ไม่มีงานที่ใกล้ถึงกำหนด</div>` : `<div class="space-y-2.5">${upcomingSteps.map(s => stepRowHtml(s, false)).join('')}</div>`}
                        </div>
                        <div class="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
                            <div class="flex items-center space-x-3 border-b border-slate-100 pb-3">
                                <div class="w-9 h-9 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center"><i class="fa-solid fa-triangle-exclamation"></i></div>
                                <h4 class="font-bold text-slate-900 text-base">งานค้างที่เลยกำหนดแล้ว</h4>
                            </div>
                            ${overdueSteps.length === 0 ? `<div class="text-center py-8 text-slate-400 text-sm"><i class="fa-solid fa-circle-check text-emerald-500 text-2xl mb-2 block"></i>ไม่มีงานค้าง เยี่ยมมาก!</div>` : `<div class="space-y-2.5">${overdueSteps.map(s => stepRowHtml(s, true)).join('')}</div>`}
                        </div>
                    </div>
                </div>
            `;
            return html;
        }

        // --- 1. My Thought View Generator ---
        // --- Quality-of-Life Quiz (7 Areas x 10 questions) ---
        let thoughtQuizMode = false;
        let quizActiveAreaIndex = 0;
        let qualityQuizHistoryExpanded = false;

        // Only Areas that have a question set take part in the assessment (user-created Areas have none)
        function quizAreas() { return appState.areas.filter(a => QUIZ_QUESTIONS[a.id]); }

        function startQualityQuiz() {
            thoughtQuizMode = true;
            quizWarn = false;
            // resume at the first area that is not fully answered yet (fresh start -> first area)
            const firstOpen = quizAreas().findIndex(a => !isQuizAreaAnswered(a));
            quizActiveAreaIndex = firstOpen < 0 ? 0 : firstOpen;
            renderCurrentWorkspace();
        }

        function exitQualityQuiz() {
            thoughtQuizMode = false;
            renderCurrentWorkspace();
        }

        function isQuizAreaAnswered(area) {
            const arr = appState.qualityQuizDraft[area.id] || [];
            return QUIZ_QUESTIONS[area.id].every((q, i) => !!arr[i]);
        }

        function quizGoToArea(index) {
            if (index < 0 || index >= quizAreas().length) return;
            if (index > quizActiveAreaIndex && !isQuizAreaAnswered(quizAreas()[quizActiveAreaIndex])) {
                quizWarn = true;
                showToast('กรุณาตอบให้ครบทุกข้อในด้านนี้ก่อนไปด้านถัดไป');
                renderCurrentWorkspace();
                return;
            }
            quizWarn = false;
            quizActiveAreaIndex = index;
            renderCurrentWorkspace();
        }

        function setQualityQuizAnswer(areaId, qIndex, score) {
            if (!appState.qualityQuizDraft[areaId]) appState.qualityQuizDraft[areaId] = [];
            appState.qualityQuizDraft[areaId][qIndex] = score;
            saveData();
            renderCurrentWorkspace();
        }

        function isQuizFullyAnswered() {
            return quizAreas().every(a => {
                const arr = appState.qualityQuizDraft[a.id] || [];
                return QUIZ_QUESTIONS[a.id].every((q, i) => !!arr[i]);
            });
        }

        function saveQualityQuizVersion() {
            const scores = {};
            quizAreas().forEach(a => { scores[a.id] = [...(appState.qualityQuizDraft[a.id] || [])]; });
            appState.qualityQuizHistory.unshift({ id: Date.now(), date: new Date().toISOString(), scores });
            appState.qualityQuizDraft = {};
            thoughtQuizMode = false;
            saveData();
            showToast("บันทึกผลประเมินชุดใหม่แล้ว");
            renderCurrentWorkspace();
        }

        function deleteQualityQuizVersion(versionId) {
            showConfirmModal("ลบผลประเมินชุดนี้? การกระทำนี้ย้อนกลับไม่ได้", function() {
                appState.qualityQuizHistory = appState.qualityQuizHistory.filter(v => v.id !== versionId);
                saveData();
                renderCurrentWorkspace();
            });
        }

        function clearQualityQuizHistory() {
            showConfirmModal("ล้างประวัติผลประเมินทั้งหมด? การกระทำนี้ย้อนกลับไม่ได้", function() {
                appState.qualityQuizHistory = [];
                saveData();
                renderCurrentWorkspace();
            });
        }

        function toggleQuizHistoryExpanded() {
            qualityQuizHistoryExpanded = !qualityQuizHistoryExpanded;
            renderCurrentWorkspace();
        }

        function quizAreaPct(scoresArr) {
            if (!scoresArr) return 0;
            const valid = scoresArr.filter(v => v);
            if (valid.length === 0) return 0;
            return Math.round((valid.reduce((a, b) => a + b, 0) / (valid.length * 5)) * 100);
        }

        function getQuizAdvice(areaId, pct) {
            const band = pct <= 25 ? 'low' : pct <= 50 ? 'mid' : pct <= 75 ? 'good' : 'great';
            return (QUIZ_ADVICE[areaId] && QUIZ_ADVICE[areaId][band]) || '';
        }

        function renderQuizTakingView() {
            const area = quizAreas()[quizActiveAreaIndex];
            const draftArr = appState.qualityQuizDraft[area.id] || [];
            const areaQuestions = QUIZ_QUESTIONS[area.id];
            const answeredInArea = areaQuestions.filter((q, i) => !!draftArr[i]).length;
            let totalAnswered = 0, totalQuestions = 0;
            quizAreas().forEach(a => {
                const arr = appState.qualityQuizDraft[a.id] || [];
                totalQuestions += QUIZ_QUESTIONS[a.id].length;
                totalAnswered += QUIZ_QUESTIONS[a.id].filter((q, i) => !!arr[i]).length;
            });
            const allAnswered = isQuizFullyAnswered();

            let html = `
                <div class="space-y-6 pb-12 w-full max-w-3xl mx-auto">
                    <div class="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
                        <div class="flex items-center justify-between gap-3 flex-wrap">
                            <div class="flex items-center gap-3">
                                <span class="w-10 h-10 rounded-xl bg-${area.color}-50 text-${area.color}-600 flex items-center justify-center"><i class="fa-solid ${area.icon}"></i></span>
                                <div>
                                    <h3 class="font-bold text-slate-900">${escapeHtml(area.name)}</h3>
                                    <p class="text-[11px] text-slate-400">ด้าน ${quizActiveAreaIndex + 1}/${quizAreas().length} · ${answeredInArea}/${areaQuestions.length} ข้อ · รวม ${totalAnswered}/${totalQuestions} ข้อ</p>
                                </div>
                            </div>
                            <button onclick="exitQualityQuiz()" class="text-xs text-slate-400 hover:text-rose-600 font-semibold shrink-0">ออกจากแบบประเมิน</button>
                        </div>
                        <div class="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                            <div class="bg-${area.color}-500 h-1.5 rounded-full transition-all" style="width:${Math.round(totalAnswered / totalQuestions * 100)}%"></div>
                        </div>
                    </div>

                    <div class="bg-white rounded-2xl p-4 md:p-6 border border-slate-200 shadow-sm space-y-1">
            `;

            const QUIZ_OPTIONS = [
                { score: 5, label: 'มากที่สุด' },
                { score: 4, label: 'มาก' },
                { score: 3, label: 'ปานกลาง' },
                { score: 2, label: 'เล็กน้อย' },
                { score: 1, label: 'ไม่เลย' }
            ];
            areaQuestions.forEach((q, qIndex) => {
                const current = draftArr[qIndex] || 0;
                html += `
                        <div class="flex items-center justify-between gap-2 flex-wrap py-2.5 border-b border-slate-100 last:border-b-0">
                            <p class="text-sm ${quizWarn && !current ? 'text-rose-600 font-semibold' : 'text-slate-700'} flex-1 min-w-[180px]">${qIndex + 1}. ${escapeHtml(q)}</p>
                            <div class="flex items-center gap-1 flex-wrap">
                `;
                QUIZ_OPTIONS.forEach(opt => {
                    const active = current === opt.score;
                    html += `<button onclick="setQualityQuizAnswer('${area.id}', ${qIndex}, ${opt.score})" class="px-2.5 py-1.5 rounded-lg text-[11px] font-bold whitespace-nowrap transition-all ${active ? 'bg-rose-600 text-white' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}">${opt.label}</button>`;
                });
                html += `
                            </div>
                        </div>
                `;
            });

            html += `
                    </div>

                    ${quizWarn && !isQuizAreaAnswered(area) ? '<div class="rounded-xl border border-rose-200 bg-rose-50 text-rose-700 text-xs font-semibold px-4 py-3"><i class="fa-solid fa-triangle-exclamation mr-1.5"></i>ยังตอบไม่ครบ กรุณาตอบทุกข้อ (ข้อที่ยังไม่ได้ตอบแสดงเป็นสีแดง) ก่อนไปด้านถัดไป</div>' : ''}

                    <div class="flex items-center justify-between gap-3">
                        <button onclick="quizGoToArea(${quizActiveAreaIndex - 1})" class="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-medium hover:bg-slate-50 text-sm ${quizActiveAreaIndex === 0 ? 'invisible' : ''}">
                            <i class="fa-solid fa-chevron-left"></i> ด้านก่อนหน้า
                        </button>
            `;
            if (allAnswered) {
                html += `<button onclick="saveQualityQuizVersion()" class="px-5 py-2.5 bg-emerald-600 text-white rounded-xl font-bold text-sm shadow-md shadow-emerald-200 hover:bg-emerald-700 transition-all">บันทึกผลทั้งหมด</button>`;
            } else if (quizActiveAreaIndex < quizAreas().length - 1) {
                html += `<button onclick="quizGoToArea(${quizActiveAreaIndex + 1})" class="px-4 py-2.5 rounded-xl bg-rose-600 text-white font-medium hover:bg-rose-700 text-sm transition-all ${answeredInArea < areaQuestions.length ? 'opacity-60' : ''}">ด้านถัดไป <i class="fa-solid fa-chevron-right"></i></button>`;
            } else {
                html += `<span class="text-[11px] text-slate-400 text-right">ตอบให้ครบทุกข้อทุกด้านก่อน<br>เพื่อบันทึกผล</span>`;
            }
            html += `
                    </div>
                </div>
            `;
            return html;
        }

        let qualityQuizResultsExpanded = false;
        function toggleQuizResultsExpanded() {
            qualityQuizResultsExpanded = !qualityQuizResultsExpanded;
            renderCurrentWorkspace();
        }

        function renderQuizResultsSummary() {
            const latest = appState.qualityQuizHistory[0];
            let html = '';

            if (latest) {
                let overallPctQuick = Math.round(quizAreas().reduce((sum, a) => sum + quizAreaPct(latest.scores[a.id]), 0) / quizAreas().length);
                html += `
                    <button onclick="toggleQuizResultsExpanded()" class="w-full flex items-center justify-between gap-2 text-xs font-semibold text-slate-500 hover:text-rose-600 border-t border-slate-100 pt-3">
                        <span>เฉลี่ยรวมทุกด้าน ${overallPctQuick}% — ${qualityQuizResultsExpanded ? 'ซ่อนรายละเอียด' : 'ดูรายละเอียดผลประเมิน'}</span>
                        <i class="fa-solid fa-chevron-${qualityQuizResultsExpanded ? 'up' : 'down'} text-[10px]"></i>
                    </button>
                `;
            }
            if (latest && qualityQuizResultsExpanded) {
                const barW = 32, gap = 16, chartH = 100;
                const svgW = quizAreas().length * (barW + gap) + gap;
                let bars = '';
                let overallSum = 0;
                quizAreas().forEach((a, i) => {
                    const pct = quizAreaPct(latest.scores[a.id]);
                    overallSum += pct;
                    const h = Math.max(2, Math.round(chartH * pct / 100));
                    const x = gap + i * (barW + gap);
                    const color = AREA_COLOR_HEX[a.color] || '#6366f1';
                    bars += `<rect x="${x}" y="${chartH - h}" width="${barW}" height="${h}" rx="6" fill="${color}"></rect>`;
                    bars += `<text x="${x + barW / 2}" y="${chartH - h - 6}" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">${pct}%</text>`;
                });
                const overallPct = Math.round(overallSum / quizAreas().length);
                html += `
                    <div class="overflow-x-auto">
                        <svg viewBox="0 0 ${svgW} ${chartH + 10}" width="100%" height="130" style="min-width:${svgW}px">${bars}</svg>
                    </div>
                    <p class="text-center text-xs font-semibold text-slate-500">เฉลี่ยรวมทุกด้าน ${overallPct}%</p>
                    <div class="divide-y divide-slate-100">
                `;
                quizAreas().forEach(a => {
                    const pct = quizAreaPct(latest.scores[a.id]);
                    const advice = getQuizAdvice(a.id, pct);
                    html += `
                        <div class="flex items-start gap-3 py-2.5">
                            <span class="w-7 h-7 rounded-lg bg-${a.color}-50 text-${a.color}-600 flex items-center justify-center text-xs shrink-0"><i class="fa-solid ${a.icon}"></i></span>
                            <div class="min-w-0 flex-1">
                                <div class="flex items-center justify-between gap-2">
                                    <span class="text-xs font-semibold text-slate-700">${escapeHtml(a.name)}</span>
                                    <span class="text-xs font-bold text-slate-500 shrink-0">${pct}%</span>
                                </div>
                                <p class="text-[11px] text-slate-400 mt-0.5">${escapeHtml(advice)}</p>
                            </div>
                        </div>
                    `;
                });
                html += `</div>`;
            }

            if (appState.qualityQuizHistory.length > 0) {
                html += `
                    <div class="pt-3 border-t border-slate-100">
                        <button onclick="toggleQuizHistoryExpanded()" class="text-xs font-semibold text-slate-500 hover:text-rose-600 flex items-center gap-1.5">
                            <i class="fa-solid fa-chevron-${qualityQuizHistoryExpanded ? 'up' : 'down'} text-[10px]"></i>
                            <span>ประวัติที่ผ่านมา (${appState.qualityQuizHistory.length})</span>
                        </button>
                `;
                if (qualityQuizHistoryExpanded) {
                    html += `<div class="space-y-2 pt-3">`;
                    if (appState.qualityQuizHistory.length > 1) {
                        html += `<div class="flex justify-end"><button onclick="clearQualityQuizHistory()" class="text-[11px] text-slate-400 hover:text-rose-600 font-semibold">ล้างประวัติทั้งหมด</button></div>`;
                    }
                    appState.qualityQuizHistory.forEach(v => {
                        const pct = Math.round(quizAreas().reduce((sum, a) => sum + quizAreaPct(v.scores[a.id]), 0) / quizAreas().length);
                        html += `
                            <div class="flex items-center justify-between gap-3 bg-slate-50 rounded-xl p-3">
                                <p class="text-xs font-semibold text-slate-700">${formatDate((v.date || '').split('T')[0])} — เฉลี่ย ${pct}%</p>
                                <button onclick="deleteQualityQuizVersion(${v.id})" class="text-slate-400 hover:text-rose-600 p-1.5 shrink-0" title="ลบชุดนี้"><i class="fa-solid fa-trash text-xs"></i></button>
                            </div>
                        `;
                    });
                    html += `</div>`;
                }
                html += `</div>`;
            }

            return html;
        }

        // --- Reflection View (grouped question bank with search; answers are never persisted) ---
        let reflectionEditingGroupId = null;
        let reflectionEditingQuestion = null;
        let reflectionSearchQuery = '';

        function updateReflectionSearch(val) {
            reflectionSearchQuery = val;
            renderCurrentWorkspace();
        }

        function addReflectionGroup(name) {
            const val = (name || '').trim();
            if (!val) return;
            appState.reflectionGroups.push({ id: Date.now(), name: val, questions: [] });
            saveData();
            renderCurrentWorkspace();
        }

        function startEditReflectionGroupName(groupId) {
            reflectionEditingGroupId = groupId;
            renderCurrentWorkspace();
        }

        function cancelEditReflectionGroupName() {
            reflectionEditingGroupId = null;
            renderCurrentWorkspace();
        }

        function saveReflectionGroupName(groupId) {
            const input = document.getElementById(`reflection-group-name-input-${groupId}`);
            const val = (input ? input.value : '').trim();
            const group = appState.reflectionGroups.find(g => g.id === groupId);
            if (group && val) group.name = val;
            reflectionEditingGroupId = null;
            saveData();
            renderCurrentWorkspace();
        }

        function deleteReflectionGroup(groupId) {
            showConfirmModal("ลบกลุ่มคำถามนี้ทั้งหมด (รวมคำถามข้างใน)? การกระทำนี้ย้อนกลับไม่ได้", function() {
                appState.reflectionGroups = appState.reflectionGroups.filter(g => g.id !== groupId);
                saveData();
                renderCurrentWorkspace();
            });
        }

        function addReflectionQuestion(groupId, text) {
            const val = (text || '').trim();
            if (!val) return;
            const group = appState.reflectionGroups.find(g => g.id === groupId);
            if (group) group.questions.push(val);
            saveData();
            renderCurrentWorkspace();
        }

        function startEditReflectionQuestion(groupId, index) {
            reflectionEditingQuestion = { groupId, index };
            renderCurrentWorkspace();
        }

        function cancelReflectionQuestionEdit() {
            reflectionEditingQuestion = null;
            renderCurrentWorkspace();
        }

        function saveReflectionQuestionEdit(groupId, index) {
            const input = document.getElementById(`reflection-edit-input-${groupId}-${index}`);
            const val = (input ? input.value : '').trim();
            const group = appState.reflectionGroups.find(g => g.id === groupId);
            if (group && val) {
                const all = appState.reflectionAnswers || {}, oldKey = reflKey(groupId, group.questions[index]), ans = all[oldKey];
                if (ans !== undefined) { delete all[oldKey]; all[reflKey(groupId, val)] = ans; }
                group.questions[index] = val;
            }
            reflectionEditingQuestion = null;
            saveData();
            renderCurrentWorkspace();
        }

        function deleteReflectionQuestion(groupId, index) {
            showConfirmModal("ลบคำถามนี้? การกระทำนี้ย้อนกลับไม่ได้", function() {
                const group = appState.reflectionGroups.find(g => g.id === groupId);
                if (group) group.questions.splice(index, 1);
                saveData();
                renderCurrentWorkspace();
            });
        }

        let reflectionSidebarCollapsed = false;
        let reflectionGroupSidebarOpen = {};
        function toggleReflectionSidebar() {
            reflectionSidebarCollapsed = !reflectionSidebarCollapsed;
            renderCurrentWorkspace();
        }
        function toggleReflectionGroupSidebarSection(groupId) {
            reflectionGroupSidebarOpen[groupId] = reflectionGroupSidebarOpen[groupId] === false ? true : false;
            renderCurrentWorkspace();
        }
        function scrollToReflectionGroup(groupId) {
            const el = document.getElementById('reflection-group-' + groupId);
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        let reflectionAddingQuestionToGroup = null;
        function showAddReflectionQuestionInput(groupId) {
            reflectionAddingQuestionToGroup = groupId;
            renderCurrentWorkspace();
        }
        function cancelAddReflectionQuestionInput() {
            reflectionAddingQuestionToGroup = null;
            renderCurrentWorkspace();
        }
        function submitAddReflectionQuestion(groupId) {
            const input = document.getElementById('new-reflection-question-' + groupId);
            const val = input ? input.value : '';
            reflectionAddingQuestionToGroup = null;
            addReflectionQuestion(groupId, val);
        }

        function reflKey(groupId, q) { return groupId + '|' + q; }
        function reflAnswer(groupId, index, val) {
            const g = appState.reflectionGroups.find(g => g.id === groupId);
            if (!g) return;
            (appState.reflectionAnswers || (appState.reflectionAnswers = {}))[reflKey(groupId, g.questions[index])] = val;
            saveQuietDebounced();
        }
        const reflMonths = () => appState.reflectionRemind ?? 3;
        function reflDue() {
            if (appState.reflectionPlanDue) return true;
            if (!reflMonths()) return false;
            if (!appState.reflectionLastReview) return true;
            const next = new Date(appState.reflectionLastReview);
            next.setMonth(next.getMonth() + reflMonths());
            return Date.now() >= next.getTime();
        }
        function reflDone() { appState.reflectionLastReview = new Date().toISOString(); appState.reflectionPlanDue = false; saveData(); renderCurrentWorkspace(); }
        function reflSetRemind(v) { appState.reflectionRemind = Number(v); saveData(); renderCurrentWorkspace(); }
        function updateReflectionBadge() {
            document.querySelectorAll(`button[onclick="switchTab('reflection')"]`).forEach(b => {
                let dot = b.querySelector('.refl-badge');
                if (!dot) { dot = document.createElement('span'); dot.className = 'refl-badge w-2 h-2 rounded-full bg-rose-500 shrink-0'; dot.title = 'ถึงเวลาทบทวน'; b.appendChild(dot); }
                dot.style.display = reflDue() ? '' : 'none';
            });
        }
        function reflBarHtml() {
            const last = appState.reflectionLastReview;
            const msg = appState.reflectionPlanDue ? 'คุณเพิ่งสลับ Plan ลองทบทวนอีกครั้ง' : reflDue() ? 'ถึงเวลาทบทวนแล้ว' : 'ทบทวนเรียบร้อย';
            return `<div class="bg-white rounded-2xl border ${reflDue() ? 'border-rose-200' : 'border-slate-200'} shadow-sm p-4 flex flex-wrap items-center justify-between gap-3 text-sm">
                <div><p class="font-bold text-slate-800">${msg}</p><p class="text-xs text-slate-500">ทบทวนล่าสุด: ${last ? new Date(last).toLocaleDateString('th-TH') : 'ยังไม่เคย'}</p></div>
                <div class="flex items-center gap-2"><select onchange="reflSetRemind(this.value)" class="text-xs rounded-lg border border-slate-200 px-2 py-2">${[[1, 'เตือนทุก 1 เดือน'], [3, 'เตือนทุก 3 เดือน'], [6, 'เตือนทุก 6 เดือน'], [0, 'ปิดเตือนตามรอบ']].map(([v, t]) => `<option value="${v}" ${reflMonths() === v ? 'selected' : ''}>${t}</option>`).join('')}</select>
                <button onclick="reflDone()" class="px-3 py-2 rounded-lg bg-teal-600 text-white text-xs font-bold hover:bg-teal-700">ทบทวนแล้ว</button></div></div>`;
        }

        function renderReflectionView() {
            const query = reflectionSearchQuery.trim().toLowerCase();

            const reflectionSidebar = reflectionSidebarCollapsed ? `
                <aside class="hidden md:flex md:flex-col w-14 shrink-0 bg-white border border-slate-200 rounded-2xl shadow-sm sticky top-0 self-start p-2 items-center space-y-1.5">
                    <button onclick="toggleReflectionSidebar()" class="w-9 h-9 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600 flex items-center justify-center transition-all" title="ขยายแถบนี้">
                        <i class="fa-solid fa-bars text-sm"></i>
                    </button>
                    <div class="w-6 border-t border-slate-100 my-1"></div>
                    <button onclick="toggleReflectionSidebar()" class="w-9 h-9 rounded-lg hover:bg-teal-50 text-teal-600 flex items-center justify-center transition-all" title="ขยายแถบเพื่อเพิ่มกลุ่มคำถาม">
                        <i class="fa-solid fa-plus text-xs"></i>
                    </button>
                </aside>
            ` : `
                <aside class="hidden md:flex md:flex-col w-64 shrink-0 bg-white border border-slate-200 rounded-2xl shadow-sm sticky top-0 self-start p-4 space-y-3 max-h-[85vh]">
                    <div class="flex items-center justify-between -mt-1 -mr-1 shrink-0">
                        <p class="text-xs font-semibold text-slate-400 uppercase tracking-wider px-1">กลุ่มคำถาม</p>
                        <button onclick="toggleReflectionSidebar()" class="text-slate-400 hover:text-slate-600 p-2 rounded-lg hover:bg-slate-100 transition-all shrink-0" title="ย่อแถบนี้">
                            <i class="fa-solid fa-bars text-sm"></i>
                        </button>
                    </div>
                    <div class="shrink-0 flex items-center gap-1.5">
                        <input type="text" id="new-reflection-group" placeholder="ชื่อกลุ่มใหม่..." class="flex-1 min-w-0 rounded-lg border border-slate-200 p-2 text-xs focus:outline-none focus:border-teal-500" onkeydown="if(event.key==='Enter'){event.preventDefault(); const v=this.value; this.value=''; addReflectionGroup(v);}">
                        <button onclick="addReflectionGroup(document.getElementById('new-reflection-group').value); document.getElementById('new-reflection-group').value='';" class="w-8 h-8 shrink-0 rounded-lg bg-teal-600 text-white hover:bg-teal-700 flex items-center justify-center" title="เพิ่มกลุ่ม"><i class="fa-solid fa-plus text-xs"></i></button>
                    </div>
                    <div class="space-y-3 overflow-y-auto">
            `;

            let html = '';
            const sidebarBody = appState.reflectionGroups.length === 0
                ? `<p class="text-[11px] text-slate-400 px-1">ยังไม่มีกลุ่มคำถาม</p>`
                : appState.reflectionGroups.map(group => {
                    const isOpen = reflectionGroupSidebarOpen[group.id] !== false;
                    let inner = `
                        <div>
                            <button onclick="toggleReflectionGroupSidebarSection(${group.id})" class="w-full flex items-center justify-between gap-2 px-1 py-1 text-left hover:text-teal-600 transition-colors group">
                                <span class="text-xs font-semibold text-slate-700 group-hover:text-teal-600 truncate">${escapeHtml(group.name)} <span class="text-slate-400 font-normal">(${group.questions.length})</span></span>
                                <i class="fa-solid fa-chevron-${isOpen ? 'down' : 'right'} text-[10px] text-slate-400 shrink-0"></i>
                            </button>
                    `;
                    if (isOpen) {
                        inner += `<div class="pl-2 space-y-0.5 mt-0.5">`;
                        if (group.questions.length === 0) {
                            inner += `<p class="text-[11px] text-slate-300 px-2 py-1">ยังไม่มีคำถาม</p>`;
                        } else {
                            group.questions.forEach(q => {
                                inner += `<button onclick="scrollToReflectionGroup(${group.id})" class="w-full text-left px-2 py-1 rounded-lg text-[11px] text-slate-500 hover:bg-teal-50 hover:text-teal-700 truncate block transition-colors">${escapeHtml(q)}</button>`;
                            });
                        }
                        if (reflectionAddingQuestionToGroup === group.id) {
                            inner += `
                                <div class="flex items-center gap-1 px-1 pt-1">
                                    <input type="text" id="new-reflection-question-${group.id}" placeholder="คำถามใหม่..." autofocus class="flex-1 min-w-0 rounded-lg border border-slate-200 p-1.5 text-[11px] focus:outline-none focus:border-teal-500" onkeydown="if(event.key==='Enter'){event.preventDefault(); submitAddReflectionQuestion(${group.id});}">
                                    <button onclick="submitAddReflectionQuestion(${group.id})" class="text-emerald-600 hover:text-emerald-800 p-1 shrink-0"><i class="fa-solid fa-check text-xs"></i></button>
                                    <button onclick="cancelAddReflectionQuestionInput()" class="text-slate-400 hover:text-slate-600 p-1 shrink-0"><i class="fa-solid fa-xmark text-xs"></i></button>
                                </div>
                            `;
                        } else {
                            inner += `<button onclick="showAddReflectionQuestionInput(${group.id})" class="w-full text-left px-2 py-1 rounded-lg text-[11px] text-teal-600 hover:bg-teal-50 font-semibold block transition-colors"><i class="fa-solid fa-plus text-[9px]"></i> เพิ่มคำถาม</button>`;
                        }
                        inner += `</div>`;
                    }
                    inner += `</div>`;
                    return inner;
                }).join('');

            const reflectionSidebarFull = reflectionSidebarCollapsed ? reflectionSidebar : (reflectionSidebar + sidebarBody + `
                    </div>
                </aside>
            `);

            html += `
                <div class="flex items-start gap-6 w-full pb-12">
                    ${reflectionSidebarFull}
                    <div class="flex-1 min-w-0 ws-col">
                    <div class="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-sm space-y-3">
                        <div class="flex items-center space-x-3">
                            <div class="w-12 h-12 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center text-xl">
                                <i class="fa-solid fa-feather-pointed"></i>
                            </div>
                            <div>
                                <h3 class="text-xl font-bold text-slate-900">คลังคำถามทบทวนตัวเอง</h3>
                                <p class="text-xs text-slate-500">จัดกลุ่มคำถามเอง ค้นหาได้ เพิ่ม/แก้/ลบได้เอง — คำตอบที่พิมพ์จะไม่ถูกบันทึก ใช้ทบทวนในใจขณะนั้นเท่านั้น</p>
                            </div>
                        </div>
                        <div class="relative">
                            <i class="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-slate-300 text-xs"></i>
                            <input type="text" value="${escapeHtml(reflectionSearchQuery)}" oninput="updateReflectionSearch(this.value)" placeholder="ค้นหาคำถาม..." class="w-full rounded-xl border border-slate-200 pl-9 pr-3 py-2.5 text-sm focus:outline-none focus:border-teal-500">
                        </div>
                    </div>
            `;

            html += reflBarHtml();
            if (query) {
                let matches = [];
                appState.reflectionGroups.forEach(g => {
                    g.questions.forEach((q, i) => {
                        if (q.toLowerCase().includes(query)) matches.push({ group: g, text: q });
                    });
                });
                html += `<div class="bg-white rounded-2xl border border-slate-200 shadow-sm divide-y divide-slate-100">`;
                if (matches.length === 0) {
                    html += `<p class="text-sm text-slate-400 text-center py-8">ไม่พบคำถามที่ตรงกับ "${escapeHtml(reflectionSearchQuery)}"</p>`;
                } else {
                    matches.forEach(m => {
                        html += `
                            <div class="p-4">
                                <p class="text-sm text-slate-800">${escapeHtml(m.text)}</p>
                                <p class="text-[11px] text-teal-600 font-semibold mt-0.5">${escapeHtml(m.group.name)}</p>
                            </div>
                        `;
                    });
                }
                html += `</div>`;
            } else if (appState.reflectionGroups.length === 0) {
                html += `<p class="text-sm text-slate-400 text-center py-8">ยังไม่มีกลุ่มคำถาม ลองเพิ่มกลุ่มแรกจากแถบด้านซ้าย</p>`;
            } else {
                appState.reflectionGroups.forEach(group => {
                    const isEditingName = reflectionEditingGroupId === group.id;
                    html += `
                        <div id="reflection-group-${group.id}" class="bg-white rounded-2xl border border-slate-200 shadow-sm scroll-mt-6">
                            <div class="flex items-center justify-between gap-3 p-4 border-b border-slate-100">
                    `;
                    if (isEditingName) {
                        html += `
                                <input type="text" id="reflection-group-name-input-${group.id}" value="${escapeHtml(group.name)}" class="flex-1 rounded-lg border border-slate-200 p-2 text-sm font-bold focus:outline-none focus:border-teal-500">
                                <div class="flex items-center gap-1.5 shrink-0">
                                    <button onclick="saveReflectionGroupName(${group.id})" class="text-emerald-600 hover:text-emerald-800 p-1.5"><i class="fa-solid fa-check"></i></button>
                                    <button onclick="cancelEditReflectionGroupName()" class="text-slate-400 hover:text-slate-600 p-1.5"><i class="fa-solid fa-xmark"></i></button>
                                </div>
                        `;
                    } else {
                        html += `
                                <h4 class="text-sm font-bold text-slate-800 flex items-center gap-2"><i class="fa-solid fa-layer-group text-teal-500 text-xs"></i>${escapeHtml(group.name)} <span class="text-slate-400 font-normal">(${group.questions.length})</span></h4>
                                <div class="flex items-center gap-1.5 shrink-0">
                                    <button onclick="startEditReflectionGroupName(${group.id})" class="text-slate-400 hover:text-indigo-600 p-1.5" title="แก้ไขชื่อกลุ่ม"><i class="fa-solid fa-pen text-xs"></i></button>
                                    <button onclick="deleteReflectionGroup(${group.id})" class="text-slate-400 hover:text-rose-600 p-1.5" title="ลบกลุ่ม"><i class="fa-solid fa-trash text-xs"></i></button>
                                </div>
                        `;
                    }
                    html += `
                            </div>
                            <div class="p-4 space-y-3">
                    `;
                    if (group.questions.length === 0) {
                        html += `<p class="text-xs text-slate-400">ยังไม่มีคำถามในกลุ่มนี้ — เพิ่มได้จากแถบด้านซ้าย</p>`;
                    }
                    group.questions.forEach((q, index) => {
                        const isEditingQ = reflectionEditingQuestion && reflectionEditingQuestion.groupId === group.id && reflectionEditingQuestion.index === index;
                        html += `<div class="space-y-2 pb-3 border-b border-slate-100 last:border-b-0 last:pb-0">`;
                        html += `<div class="flex items-start justify-between gap-3">`;
                        if (isEditingQ) {
                            html += `<input type="text" id="reflection-edit-input-${group.id}-${index}" value="${escapeHtml(q)}" class="flex-1 rounded-lg border border-slate-200 p-2 text-sm focus:outline-none focus:border-teal-500">`;
                            html += `
                                <div class="flex items-center gap-1.5 shrink-0">
                                    <button onclick="saveReflectionQuestionEdit(${group.id}, ${index})" class="text-emerald-600 hover:text-emerald-800 p-1.5"><i class="fa-solid fa-check"></i></button>
                                    <button onclick="cancelReflectionQuestionEdit()" class="text-slate-400 hover:text-slate-600 p-1.5"><i class="fa-solid fa-xmark"></i></button>
                                </div>
                            `;
                        } else {
                            html += `<label class="block text-sm font-semibold text-slate-800 flex-1">${escapeHtml(q)}</label>`;
                            html += `
                                <div class="flex items-center gap-1.5 shrink-0">
                                    <button onclick="startEditReflectionQuestion(${group.id}, ${index})" class="text-slate-400 hover:text-indigo-600 p-1.5"><i class="fa-solid fa-pen text-xs"></i></button>
                                    <button onclick="deleteReflectionQuestion(${group.id}, ${index})" class="text-slate-400 hover:text-rose-600 p-1.5"><i class="fa-solid fa-trash text-xs"></i></button>
                                </div>
                            `;
                        }
                        html += `</div>`;
                        html += `<textarea rows="2" oninput="reflAnswer(${group.id}, ${index}, this.value)" placeholder="พิมพ์คำตอบหรือทบทวนในใจที่นี่... (บันทึกอัตโนมัติ)" class="w-full rounded-xl border border-slate-200 p-3 text-sm focus:outline-none focus:border-teal-500 transition-colors">${escapeHtml((appState.reflectionAnswers || {})[reflKey(group.id, q)] || '')}</textarea>`;
                        html += `</div>`;
                    });
                    html += `
                            </div>
                        </div>
                    `;
                });
            }

            html += `
                    </div>
                </div>
            `;
            return html;
        }

        // --- My Thoughts: 6 layouts, self exploration, free writing, quiz games ---
        const SE_CH = ['Core identity', 'Personality', 'Ability', 'Passion', 'Social dynamics', 'Self creation'];
        const SE_Q = ['ช่วงนี้อะไรสำคัญกับคุณที่สุด', 'ถ้าให้บรรยายตัวเองตอนนี้ด้วย 3 คำ จะเป็นคำว่าอะไร',
            'ช่วงนี้อารมณ์ส่วนใหญ่ของคุณเป็นแบบไหน', 'สัปดาห์นี้มีตอนไหนที่รู้สึกเป็นตัวเอง',
            'ช่วงนี้คุณทำอะไรได้ดี', 'ตอนนี้กำลังอยากลองหรือฝึกอะไร',
            'ช่วงนี้อะไรทำให้คุณสนุกหรือมีแรง', 'ถ้าพรุ่งนี้ว่างทั้งวัน อยากทำอะไร',
            'ช่วงนี้อยู่กับใครแล้วสบายใจ', 'มีเรื่องอะไรที่อยากบอกใครสักคน',
            'ตอนนี้อยากดูแลตัวเองเรื่องไหน', 'สัปดาห์นี้อยากลองก้าวเล็กๆ เรื่องอะไร'];
        const SE_SUM = ['สิ่งที่ฉันเข้าใจเกี่ยวกับตัวเองมากขึ้น', 'สิ่งที่ฉันให้ความสำคัญ', 'สิ่งที่ฉันยังสงสัย', 'สิ่งที่ฉันอยากนำไปทำต่อ'];
        const SE_GAMES = [
            { k: 'strength', name: 'ตามหาจุดแข็ง', icon: 'fa-bolt', color: 'amber', n: 5, min: 1 },
            { k: 'decide', name: 'สไตล์การตัดสินใจ', icon: 'fa-signs-post', color: 'violet', n: 10, min: 2 },
            { k: 'energy', name: 'แบตเตอรี่พลังชีวิต', icon: 'fa-battery-half', color: 'emerald', n: 15, min: 3 }];
        let seStep = 0, gameKey = null, gameDone = false;
        const seRender = () => { renderCurrentWorkspace(); window.scrollTo(0, 0); };
        const seDate = d => new Date(d).toLocaleDateString('th-TH', { day: 'numeric', month: 'short', year: 'numeric' });
        const seData = () => {
            const d = appState.selfExplore || (appState.selfExplore = { a: {}, sum: {}, history: [], v: 2 });
            if (d.v !== 2) { d.oldA = d.a; d.a = {}; d.v = 2; }
            return d;
        };
        const seAns = i => (seData().a[i] || '').trim();
        const seChDone = c => [0, 1].filter(j => seAns(c * 2 + j)).length;
        const seChapters = () => SE_CH.filter((n, c) => seChDone(c) === 2).length;
        function seOpen(i) { thoughtSubView = 'explore'; seStep = i; seRender(); }
        function seStart() { const i = SE_Q.findIndex((q, k) => !seAns(k)); if (i < 0) { thoughtSubView = 'summary'; seRender(); } else seOpen(i); }
        function seChapter(c) { seOpen(c * 2 + (seAns(c * 2) && !seAns(c * 2 + 1) ? 1 : 0)); }
        function seExit() { saveQuiet(); thoughtSubView = null; seRender(); }
        function seNext(skip) {
            if (!skip && !seAns(seStep)) { showToast('พิมพ์คำตอบก่อน หรือกด Skip'); return; }
            saveQuiet();
            if (SE_Q.every((q, k) => seAns(k))) { thoughtSubView = 'summary'; seRender(); return; }
            let i = seStep + 1;
            if (i >= SE_Q.length) {
                i = SE_Q.findIndex((q, k) => !seAns(k));
                if (i < 0) { thoughtSubView = 'summary'; seRender(); return; }
                showToast('พาไปข้อที่ข้ามไว้');
            }
            seOpen(i);
        }
        function seReset() {
            showConfirmModal('ล้างคำตอบรอบนี้แล้วเริ่มใหม่? (ประวัติที่บันทึกไว้ยังอยู่)', () => { Object.assign(seData(), { a: {}, sum: {} }); saveQuiet(); seOpen(0); });
        }
        function seSave() {
            const d = seData();
            d.history.unshift({ id: Date.now(), date: new Date().toISOString(), a: { ...d.a }, sum: { ...d.sum } });
            saveData(); showToast('บันทึกลงประวัติแล้ว'); renderCurrentWorkspace();
        }
        const seBtn = (fn, label, main) => `<button onclick="${fn}" class="px-4 py-2.5 rounded-xl text-sm font-bold ${main ? 'bg-rose-600 text-white hover:bg-rose-700' : 'border border-slate-200 text-slate-600 hover:bg-slate-50'}">${label}</button>`;
        const seArea = (val, oninput, rows, ph, id) => `<textarea ${id ? `id="${id}"` : ''} rows="${rows}" oninput="${oninput}" placeholder="${ph}" class="w-full rounded-2xl border border-slate-200 bg-white p-4 text-base focus:outline-none focus:border-rose-500">${escapeHtml(val || '')}</textarea>`;

        function seExploreHtml() {
            const c = Math.floor(seStep / 2);
            const steps = SE_CH.map((n, k) => `<div class="flex gap-1" title="${n}">${[0, 1].map(j => { const i = k * 2 + j; return `<button onclick="seOpen(${i})" aria-label="${n} ข้อ ${j + 1}" class="w-3.5 h-3.5 rounded-full ${seAns(i) ? 'bg-rose-500' : 'bg-slate-200'} ${i === seStep ? 'ring-2 ring-offset-1 ring-rose-600' : ''}"></button>`; }).join('')}</div>`).join('');
            return `<div class="w-full max-w-2xl mx-auto min-h-[60vh] flex flex-col justify-center gap-5 pt-6 pb-28">
                <div class="flex items-center justify-between gap-2 text-sm"><span class="font-semibold text-rose-600">บทที่ ${c + 1} · ${SE_CH[c]} <span class="text-slate-400">ตอบแล้ว ${seChDone(c)}/2</span></span>
                    <span class="flex gap-3 text-slate-400 font-semibold"><button onclick="seReset()" class="hover:text-rose-600">เริ่มใหม่</button><button onclick="seExit()" class="hover:text-rose-600">ออก</button></span></div>
                <h3 class="text-2xl font-bold text-slate-900">${SE_Q[seStep]}</h3>
                ${seArea(seData().a[seStep], `seData().a[${seStep}] = this.value; saveQuietDebounced()`, 8, 'เขียนได้ตามสบาย...')}
                <div class="flex justify-between gap-2">${seStep ? seBtn(`seOpen(${seStep - 1})`, 'ย้อนกลับ') : '<span></span>'}<span class="flex gap-2">${seBtn('seNext(true)', 'Skip')}${seBtn('seNext(false)', 'ถัดไป', true)}</span></div>
                <div class="fixed bottom-4 left-1/2 -translate-x-1/2 z-10 flex gap-3 bg-white border border-slate-200 shadow-lg rounded-full px-4 py-3">${steps}</div>
            </div>`;
        }
        function seHistoryHtml() {
            const h = seData().history;
            return `<section class="space-y-1"><h4 class="text-base font-bold text-slate-800">ประวัติการสำรวจ</h4>${h.map(x => `<details class="border-b border-slate-200 py-2 text-sm"><summary class="cursor-pointer font-semibold text-slate-700">${seDate(x.date)}</summary>${SE_SUM.map((t, i) => `<p class="mt-2 font-semibold text-slate-600">${t}</p><p class="text-slate-500 whitespace-pre-wrap">${escapeHtml(x.sum[i] || '-')}</p>`).join('')}</details>`).join('') || '<p class="text-sm text-slate-400">ยังไม่มีรายการที่บันทึก</p>'}</section>`;
        }
        function seSummaryHtml() {
            return `<div class="w-full max-w-3xl mx-auto space-y-5 py-6">
                <div class="flex justify-between items-center"><h3 class="text-xl font-bold text-slate-900">สรุปด้วยตัวเอง</h3><button onclick="seExit()" class="text-sm font-semibold text-slate-400 hover:text-rose-600">กลับ My Thoughts</button></div>
                <details class="text-sm"><summary class="cursor-pointer font-semibold text-rose-600">ดูคำตอบทั้งหมด</summary>${SE_Q.map((q, i) => `<button onclick="seOpen(${i})" class="block w-full text-left mt-3"><span class="font-semibold text-slate-700">${q} <i class="fa-solid fa-pen text-xs text-slate-400"></i></span><span class="block text-slate-500 whitespace-pre-wrap">${escapeHtml(seAns(i) || '-')}</span></button>`).join('')}</details>
                ${SE_SUM.map((t, i) => `<label class="block space-y-1.5"><span class="text-base font-bold text-slate-800">${i + 1}) ${t}</span>${seArea(seData().sum[i], `seData().sum[${i}] = this.value; saveQuietDebounced()`, 3, 'สรุปด้วยคำของคุณ...')}</label>`).join('')}
                <div class="flex flex-wrap gap-2 justify-end">${seBtn('seReset()', 'เริ่มใหม่')}${seBtn('seSave()', 'บันทึก', true)}${seBtn("switchTab('vision')", 'ไปหน้า Life Vision →')}</div>
                ${seHistoryHtml()}</div>`;
        }

        // Free writing
        const seNotes = () => appState.thoughtNotes || (appState.thoughtNotes = []);
        function seNoteSave() {
            const body = (appState.thoughtDraft || '').trim();
            if (!body) { showToast('ยังไม่ได้เขียนอะไร'); return; }
            seNotes().unshift({ id: Date.now(), body }); appState.thoughtDraft = ''; saveData(); showToast('เก็บเป็น Note แล้ว'); renderCurrentWorkspace();
        }
        function seNoteDelete(id) { showConfirmModal('ลบ Note นี้?', () => { appState.thoughtNotes = seNotes().filter(n => n.id !== id); saveData(); renderCurrentWorkspace(); }); }
        function seWriteHtml(rows) {
            return `<section class="space-y-2"><h4 class="text-base font-bold text-slate-800"><i class="fa-solid fa-feather text-rose-500 mr-2"></i>Free Writing</h4>
                ${seArea(appState.thoughtDraft, 'appState.thoughtDraft = this.value; saveQuietDebounced()', rows, 'ตอนนี้ในหัวมีอะไรอยู่...')}
                <div class="flex justify-end">${seBtn('seNoteSave()', 'บันทึกเป็น Note', true)}</div>
                ${seNotes().slice(0, 20).map(n => `<details class="border-b border-slate-200 py-2 text-sm"><summary class="cursor-pointer text-slate-700">${seDate(n.id)} · ${escapeHtml(n.body.slice(0, 40))}</summary><p class="my-2 whitespace-pre-wrap text-slate-600">${escapeHtml(n.body)}</p><button onclick="seNoteDelete(${n.id})" class="text-rose-600 font-semibold">ลบ</button></details>`).join('')}</section>`;
        }

        // Quiz games
        const seGame = k => { const all = appState.quizGames || (appState.quizGames = {}); return all[k] || (all[k] = { ans: [], times: 0 }); };
        function gameOpen(k) { gameKey = k; gameDone = false; thoughtSubView = 'game'; seRender(); }
        function gamePick(v) {
            const q = SE_GAMES.find(x => x.k === gameKey), s = seGame(gameKey);
            s.ans.push(v);
            if (s.ans.length >= q.n) { s.times++; s.ans = []; gameDone = true; }
            saveQuiet(); renderCurrentWorkspace();
        }
        function gameHtml() {
            const q = SE_GAMES.find(x => x.k === gameKey), s = seGame(gameKey), i = s.ans.length;
            if (gameDone) return `<div class="max-w-md mx-auto text-center space-y-4 py-16"><div class="text-6xl">🎉</div><h3 class="text-2xl font-bold text-slate-900">${q.name} สำเร็จ!</h3><p class="text-slate-500">+${q.n * 10} แต้ม · ทำแล้ว ${s.times} ครั้ง</p><div class="flex justify-center gap-2">${seBtn(`gameOpen('${q.k}')`, 'ทำใหม่อีกครั้ง', true)}${seBtn('seExit()', 'กลับ')}</div></div>`;
            return `<div class="max-w-xl mx-auto space-y-5 py-8">
                <div class="flex justify-between text-sm font-bold"><span class="text-slate-500">${q.name} · ข้อ ${i + 1}/${q.n}</span><span class="text-amber-500">⭐ ${i * 10} แต้ม</span></div>
                <div class="h-3 rounded-full bg-slate-200"><div class="h-3 rounded-full bg-${q.color}-500 transition-all" style="width:${i / q.n * 100}%"></div></div>
                <h3 class="text-2xl font-bold text-center text-slate-900 py-4">คำถามตัวอย่างข้อที่ ${i + 1}</h3>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">${['A', 'B', 'C', 'D'].map((c, k) => `<button onclick="gamePick(${k})" class="p-5 rounded-2xl border-2 border-b-4 border-slate-200 bg-white text-base font-bold text-slate-700 hover:border-rose-400 active:border-b-2">${c}. ตัวเลือก ${k + 1}</button>`).join('')}</div>
                <div class="flex justify-between">${i ? seBtn(`seGame('${q.k}').ans.pop(); saveQuiet(); renderCurrentWorkspace()`, 'ย้อนกลับ') : '<span></span>'}${seBtn('seExit()', 'พักไว้ก่อน')}</div></div>`;
        }
        function seGamesHtml(extra) {
            const items = SE_GAMES.map(q => {
                const s = seGame(q.k), i = s.ans.length;
                const icon = `<span class="w-12 h-12 shrink-0 rounded-2xl bg-${q.color}-50 text-${q.color}-500 flex items-center justify-center text-xl"><i class="fa-solid ${q.icon}"></i></span>`;
                const info = `<span class="min-w-0 flex-1"><span class="block text-base font-bold text-slate-800">${q.name}</span><span class="block text-xs text-slate-500">${q.n} ข้อ · ~${q.min} นาที · ทำแล้ว ${s.times} ครั้ง</span></span>`;
                const cta = `<span class="text-sm font-bold text-rose-600 whitespace-nowrap">${i ? `ทำต่อ ${i}/${q.n}` : s.times ? 'ทำใหม่' : 'เริ่มเล่น'} ▶</span>`;
                return `<button onclick="gameOpen('${q.k}')" class="w-full text-left bg-white rounded-2xl border border-b-4 border-slate-200 p-4 flex gap-3 hover:border-rose-300 items-center">${icon}${info}${cta}</button>`;
            }).join('');
            return `<section class="space-y-2"><h4 class="text-base font-bold text-slate-800"><i class="fa-solid fa-gamepad text-violet-500 mr-2"></i>แบบสอบถามอื่นๆ</h4><div class="grid gap-3">${items}${extra}</div></section>`;
        }

        function seRowHtml(onclick, color, icon, name, meta, cta) {
            return `<button onclick="${onclick}" class="w-full text-left flex items-center gap-3"><span class="w-12 h-12 shrink-0 rounded-2xl bg-${color}-50 text-${color}-500 flex items-center justify-center text-xl"><i class="fa-solid ${icon}"></i></span><span class="min-w-0 flex-1"><span class="block text-base font-bold text-slate-800">${name}</span><span class="block text-xs text-slate-500">${meta}</span></span><span class="text-sm font-bold text-rose-600 whitespace-nowrap">${cta} ▶</span></button>`;
        }
        function seLayoutHtml() {
            const total = quizAreas().length * 10, done = quizAreas().reduce((n, a) => n + (appState.qualityQuizDraft[a.id] || []).filter(Boolean).length, 0);
            const times = appState.qualityQuizHistory.length;
            const n30 = selfAwarenessQuestions.length, a30 = selfAwarenessQuestions.filter((q, i) => (appState.thoughtAnswers['q_' + i] || '').trim()).length;
            const card = x => `<div class="bg-white rounded-2xl border border-b-4 border-slate-200 p-4 space-y-3">${x}</div>`;
            const extra = card(seRowHtml('startQualityQuiz()', 'rose', 'fa-clipboard-list', 'แบบประเมินคุณภาพชีวิต 7 ด้าน', `${total} ข้อ · ~${Math.ceil(total / 10)} นาที · ทำแล้ว ${times} ครั้ง`, done ? `ทำต่อ ${done}/${total}` : times ? 'ทำใหม่' : 'เริ่มทำ') + renderQuizResultsSummary())
                + card(seRowHtml('openThoughtQuestions()', 'sky', 'fa-pen-to-square', '30 คำถามเชิงลึก', `${n30} ข้อ · ~${n30} นาที · ตอบแล้ว ${a30}/${n30}`, a30 === n30 ? 'แก้คำตอบ' : a30 ? 'ทำต่อ' : 'เริ่มทำ'));
            return `<div class="grid lg:grid-cols-2 gap-8"><div class="min-w-0">${seGamesHtml(extra)}</div><div class="min-w-0 space-y-8">${seHistoryHtml()}${seWriteHtml(8)}</div></div>`;
        }

        function renderThoughtView() {
            if (thoughtQuizMode) {
                return renderQuizTakingView();
            }
            if (guidedIndex !== null) return renderGuidedView();
            if (thoughtSubView === 'questions') return renderThoughtQuestionsView();
            if (thoughtSubView === 'explore') return seExploreHtml();
            if (thoughtSubView === 'summary') return seSummaryHtml();
            if (thoughtSubView === 'game') return gameHtml();
            return `
            <div class="space-y-6 pb-12 w-full max-w-7xl mx-auto">
            <div class="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-sm flex items-center justify-between flex-wrap gap-4">
                        <div class="flex items-center space-x-3">
                            <div class="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center text-xl">
                                <i class="fa-solid fa-brain"></i>
                            </div>
                            <div>
                                <h3 class="text-xl font-bold text-slate-900">พื้นที่ทบทวนตัวเอง & สร้าง Self-Awareness</h3>
                                <p class="text-xs text-slate-500">สำรวจความคิด ความรู้สึก สิ่งที่ควบคุมได้และไม่ได้ ผ่าน 30 คำถามเชิงลึก ขยายพื้นที่กว้างขึ้นเพื่อให้พิมพ์ได้สะดวก</p>
                            </div>
                        </div>
                        <div class="flex items-center gap-3 flex-wrap shrink-0"><button onclick="startGuidedQuestions()" class="text-sm font-semibold text-slate-500 hover:text-rose-600">ข้อมูลพื้นฐาน</button><button onclick="seStart()" class="px-5 py-3 bg-rose-600 text-white rounded-xl font-bold text-sm shadow-md shadow-rose-200 hover:bg-rose-700 transition-all flex items-center gap-2 shrink-0">
                            <span>${seChapters() === 6 ? 'ดูสรุป' : SE_Q.some((q, k) => seAns(k)) ? 'สำรวจตัวเองต่อ' : 'เริ่มต้นสำรวจตัวเอง'}</span><i class="fa-solid fa-arrow-right"></i>
                        </button></div>
                    </div>
            <div class="pt-4">${seLayoutHtml()}</div>
            </div>`;
        }

        function openThoughtQuestions() { thoughtSubView = 'questions'; renderCurrentWorkspace(); window.scrollTo(0, 0); }
        function closeThoughtQuestions() { saveQuiet(); thoughtSubView = null; renderCurrentWorkspace(); }

        function renderThoughtQuestionsView() {
            let html = `
                <div class="space-y-6 pb-12 w-full max-w-7xl mx-auto">
                    <div class="flex items-center justify-between gap-3 flex-wrap">
                        <button onclick="closeThoughtQuestions()" class="text-sm font-semibold text-slate-500 hover:text-rose-600 flex items-center gap-2"><i class="fa-solid fa-chevron-left text-xs"></i>กลับไป My Thoughts</button>
                        <h3 class="text-lg font-bold text-slate-900">30 คำถามเชิงลึก</h3>
                    </div>
                    <div class="grid grid-cols-1 gap-6">
            `;
            selfAwarenessQuestions.forEach((q, index) => {
                const qKey = `q_${index}`;
                const val = appState.thoughtAnswers[qKey] || '';
                html += `
                    <div class="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-3">
                        <label class="block text-sm font-semibold text-slate-800">${q}</label>
                        <textarea rows="3" oninput="updateThoughtAnswer('${qKey}', this.value)" placeholder="พิมพ์คำตอบหรือบันทึกความคิดของคุณที่นี่..." class="w-full rounded-xl border border-slate-200 p-3 text-sm focus:outline-none focus:border-rose-500 transition-colors">${escapeHtml(val)}</textarea>
                    </div>
                `;
            });
            html += `
                    </div>
                    <div class="flex justify-end pt-4">
                        <button onclick="saveData()" class="px-6 py-3 bg-rose-600 text-white rounded-xl font-bold text-sm shadow-lg shadow-rose-200 hover:bg-rose-700 transition-all flex items-center space-x-2">
                            <i class="fa-solid fa-floppy-disk"></i>
                            <span>บันทึกข้อมูล My Thought</span>
                        </button>
                    </div>
                </div>
            `;
            return html;
        }

        // --- Guided questions (one per screen). Data lives in PROFILE_QUESTIONS, answers in appState.profile ---
        function profileData() {
            if (!appState.profile || typeof appState.profile !== 'object') appState.profile = {};
            return appState.profile;
        }
        function focusGuided() { setTimeout(() => { const i = document.getElementById('guided-input'); if (i) i.focus(); }, 0); }
        function startGuidedQuestions() { guidedIndex = 0; guidedError = ''; renderCurrentWorkspace(); focusGuided(); }
        function guidedInput(el) {
            const q = PROFILE_QUESTIONS[guidedIndex];
            profileData()[q.key] = q.type === 'number' ? (el.value === '' ? null : Number(el.value)) : el.value;
        }
        function guidedChoose(i) {
            const q = PROFILE_QUESTIONS[guidedIndex];
            profileData()[q.key] = q.options[i];
            guidedError = '';
            renderCurrentWorkspace();
        }
        function guidedValidate() {
            const q = PROFILE_QUESTIONS[guidedIndex];
            const v = profileData()[q.key];
            if (q.type === 'text') {
                if (!String(v || '').trim()) return 'กรุณาตอบก่อนไปข้อถัดไป';
                profileData()[q.key] = String(v).trim();
            } else if (q.type === 'choice') {
                if (!q.options.includes(v)) return 'กรุณาเลือกคำตอบก่อนไปข้อถัดไป';
            } else if (q.type === 'number') {
                if (v === null || v === undefined || !isFinite(v)) return 'กรุณากรอกตัวเลขก่อนไปข้อถัดไป';
                if (v < q.min || v > q.max) return `กรุณากรอกตัวเลขระหว่าง ${q.min}-${q.max}`;
                if (q.key === 'lifespan' && profileData().age && v <= profileData().age) return 'อายุที่อยากมีชีวิตถึงต้องมากกว่าอายุปัจจุบัน';
            }
            return '';
        }
        function guidedNext() {
            const err = guidedValidate();
            if (err) { guidedError = err; renderCurrentWorkspace(); focusGuided(); return; }
            guidedError = '';
            saveQuiet();
            if (guidedIndex < PROFILE_QUESTIONS.length - 1) {
                guidedIndex++;
                renderCurrentWorkspace();
                focusGuided();
            } else {
                guidedIndex = null;
                saveData();
                showToast('บันทึกข้อมูลของคุณแล้ว');
                renderCurrentWorkspace();
            }
        }
        function guidedBack() {
            if (guidedIndex > 0) { guidedIndex--; guidedError = ''; renderCurrentWorkspace(); focusGuided(); }
        }
        function exitGuided() { saveQuiet(); guidedIndex = null; guidedError = ''; renderCurrentWorkspace(); }
        function renderGuidedView() {
            const q = PROFILE_QUESTIONS[guidedIndex];
            const n = PROFILE_QUESTIONS.length;
            const val = profileData()[q.key];
            let field = '';
            if (q.type === 'choice') {
                field = '<div class="grid grid-cols-2 gap-3">' + q.options.map((o, i) => `<button onclick="guidedChoose(${i})" class="px-4 py-3 rounded-xl border text-sm font-semibold transition-all ${val === o ? 'bg-rose-600 border-rose-600 text-white' : 'bg-white border-slate-200 text-slate-600 hover:border-rose-300'}">${escapeHtml(o)}</button>`).join('') + '</div>';
            } else {
                const isNum = q.type === 'number';
                field = `<div class="flex items-end gap-3"><input id="guided-input" type="${isNum ? 'number' : 'text'}" ${isNum ? `min="${q.min}" max="${q.max}" inputmode="numeric"` : ''} value="${val === null || val === undefined ? '' : escapeHtml(String(val))}" placeholder="${escapeHtml(q.placeholder || '')}" oninput="guidedInput(this)" onkeydown="if(event.key==='Enter'){event.preventDefault();guidedNext();}" class="flex-1 min-w-0 bg-transparent border-b-2 border-slate-300 focus:border-rose-500 focus:outline-none text-2xl py-2 text-slate-800 placeholder-slate-300">${q.unit ? `<span class="text-slate-400 text-lg pb-2">${escapeHtml(q.unit)}</span>` : ''}</div>`;
            }
            return `
                <div class="w-full max-w-2xl mx-auto min-h-[60vh] flex flex-col justify-center gap-6 py-8">
                    <div class="space-y-2">
                        <div class="flex items-center justify-between text-xs text-slate-400">
                            <span class="font-semibold">ข้อ ${guidedIndex + 1} / ${n}</span>
                            <button onclick="exitGuided()" class="hover:text-rose-600 font-semibold">ออก</button>
                        </div>
                        <div class="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden"><div class="bg-rose-500 h-1.5 rounded-full transition-all" style="width:${Math.round((guidedIndex + 1) / n * 100)}%"></div></div>
                    </div>
                    <div class="bg-white rounded-2xl p-6 md:p-10 border border-slate-200 shadow-sm space-y-6">
                        <h3 class="text-2xl font-bold text-slate-900">${escapeHtml(q.label)}</h3>
                        ${field}
                        ${guidedError ? `<p class="text-sm font-semibold text-rose-600"><i class="fa-solid fa-triangle-exclamation mr-1.5"></i>${escapeHtml(guidedError)}</p>` : ''}
                    </div>
                    <div class="flex items-center justify-between gap-3">
                        <button onclick="guidedBack()" class="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-medium hover:bg-slate-50 text-sm ${guidedIndex === 0 ? 'invisible' : ''}"><i class="fa-solid fa-chevron-left"></i> ย้อนกลับ</button>
                        <button onclick="guidedNext()" class="px-5 py-2.5 rounded-xl bg-rose-600 text-white font-bold text-sm shadow-md shadow-rose-200 hover:bg-rose-700 transition-all">${guidedIndex === n - 1 ? 'เสร็จสิ้น' : 'ถัดไป'} <i class="fa-solid fa-chevron-right"></i></button>
                    </div>
                </div>`;
        }

        function updateThoughtAnswer(qKey, val) {
            appState.thoughtAnswers[qKey] = val;
        }

        // --- 2. Life Vision View Generator ---
        function addCoreValue(value) {
            const v = appState.vision;
            if (!Array.isArray(v.coreValues)) v.coreValues = v.coreValues ? [v.coreValues] : [];
            const val = (value || '').trim();
            if (!val) return;
            if (v.coreValues.length >= 3) { showToast("เลือกได้สูงสุด 3 อย่าง"); return; }
            if (v.coreValues.includes(val)) { showToast("มีค่านิยมนี้อยู่แล้ว"); return; }
            v.coreValues.push(val);
            saveData();
            renderCurrentWorkspace();
        }
        function removeCoreValue(index) {
            const v = appState.vision;
            if (!Array.isArray(v.coreValues)) return;
            v.coreValues.splice(index, 1);
            saveData();
            renderCurrentWorkspace();
        }

        function renderVisionView() {
            const v = appState.vision;
            const qs = [
                ['roleModel', 'คนที่ฉันอยากเป็น (Be)', 'นิสัย ตัวตน วิธีใช้ชีวิต ที่อยากเป็นในอนาคต', 'ฉันอยากเป็นคนที่...'],
                ['dreamLife', 'สิ่งที่ฉันอยากได้ (Have)', 'ผลลัพธ์ สิ่งของ หรือสภาพชีวิตที่อยากมีในอนาคต', 'ฉันอยากมี...'],
                ['longTermView', 'มุมมองระยะยาว', 'อีก 5-10 ปีข้างหน้า คุณมองเห็นทิศทางชีวิตตัวเองอย่างไร', 'มุมมองระยะยาว...'],
                ['whyThisMatters', 'ทำไมนี่คือสิ่งที่ฉันต้องการ?', 'เหตุผลที่ลึกที่สุดว่าทำไมชีวิตแบบนี้จึงมีความหมายกับคุณ', 'เพราะ...']];
            const box = 'w-full rounded-xl border border-slate-200 p-3 text-base focus:outline-none focus:border-amber-500';
            const left = qs.map(([key, title, hint, ph], i) => `<div>
                <button onclick="visionToggle(${i})" aria-expanded="${visionOpen === i}" class="w-full flex items-center gap-3 py-4 text-left">
                    <span class="w-7 h-7 shrink-0 rounded-full text-xs font-bold flex items-center justify-center ${(v[key] || '').trim() ? 'bg-amber-500 text-white' : 'bg-amber-50 text-amber-600'}">${i + 1}</span>
                    <span class="flex-1 text-sm font-bold text-slate-800">${title}</span>
                    <i class="fa-solid fa-chevron-${visionOpen === i ? 'up' : 'down'} text-xs text-slate-400"></i></button>
                ${visionOpen === i ? `<div class="pb-4 space-y-2"><p class="text-xs text-slate-500">${hint}</p><textarea rows="9" oninput="updateVision('${key}', this.value)" placeholder="${ph}" class="${box}">${escapeHtml(v[key] || '')}</textarea></div>` : ''}
            </div>`).join('');
            const right = appState.areas.map(a => `<label class="block py-4 space-y-2">
                <span class="flex items-center gap-2 text-sm font-bold text-slate-800"><i class="fa-solid ${a.icon} text-${a.color}-500 w-5 text-center"></i>${escapeHtml(a.name)}</span>
                <textarea rows="3" oninput="areaTextInput('${a.id}', 'visionText', this)" placeholder="ภาพในอนาคตของด้านนี้..." class="${box}">${escapeHtml(a.visionText || '')}</textarea></label>`).join('');
            return `
            <div class="space-y-6 pb-12 w-full max-w-7xl mx-auto">
                <div class="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-sm flex items-center space-x-3">
                    <div class="w-12 h-12 shrink-0 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center text-xl"><i class="fa-solid fa-eye"></i></div>
                    <div><h3 class="text-xl font-bold text-slate-900">Life Vision & Achievement Overview</h3>
                    <p class="text-xs text-slate-500">ตกผลึกสิ่งที่อยากเป็นและอยากได้ บันทึกอัตโนมัติขณะพิมพ์</p></div>
                </div>
                <div class="grid grid-cols-1 lg:grid-cols-5 gap-5 items-start">
                    <div class="lg:col-span-2 bg-white rounded-2xl px-5 border border-slate-200 shadow-sm divide-y divide-slate-100">${left}</div>
                    <div class="lg:col-span-3 bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
                        <h4 class="text-base font-bold text-slate-900">Vision รายด้าน</h4>
                        <p class="text-xs text-slate-500">ตรงกับช่อง “ภาพในอนาคตของด้านนี้” ในหน้า Area</p>
                        <div class="divide-y divide-slate-100">${right}</div>
                    </div>
                </div>
            </div>`;
        }

        let visionOpen = 0;
        function visionToggle(i) { visionOpen = visionOpen === i ? null : i; renderCurrentWorkspace(); }

        
function updateVision(field, val) {
            appState.vision[field] = val;
            saveQuietDebounced();
        }

        // --- 3. Odyssey Plan View Generator (sortable + filterable table) ---
        let odysseyFilterArea = '';
        let odysseyFilterDifficulty = '';
        let odysseyFilterImportance = '';
        let odysseyFilterTaskType = '';
        function setOdysseyFilter(dimension, value) {
            if (dimension === 'area') odysseyFilterArea = value;
            else if (dimension === 'difficulty') odysseyFilterDifficulty = value;
            else if (dimension === 'importance') odysseyFilterImportance = value;
            else if (dimension === 'taskType') odysseyFilterTaskType = value;
            renderCurrentWorkspace();
        }
        function clearOdysseyFilters() {
            odysseyFilterArea = '';
            odysseyFilterDifficulty = '';
            odysseyFilterImportance = '';
            odysseyFilterTaskType = '';
            renderCurrentWorkspace();
        }
        const odysseyTaskTypeLabels = { burden: 'ภาระ', 'life-goal': 'เป้าหมายชีวิต', personal: 'ความต้องการส่วนตัว', responsibility: 'ความรับผิดชอบ/หน้าที่' };

        function formatStepRemaining(deadline, now) {
            if (!deadline) return { text: 'ไม่ระบุ', cls: 'text-slate-400' };
            const d = Math.ceil((new Date(deadline) - now) / (1000 * 60 * 60 * 24));
            if (d < 0) return { text: `เลยกำหนด ${Math.abs(d)} วัน`, cls: 'text-rose-600 font-semibold' };
            if (d === 0) return { text: 'วันนี้', cls: 'text-amber-600 font-semibold' };
            return { text: `อีก ${d} วัน`, cls: 'text-slate-500' };
        }

        // --- Life Chapters (life-stage containers that each hold their own Plan A/B/C) ---
        let activeChapterViewId = null;
        function getCurrentChapter() {
            return appState.lifeChapters.find(c => c.status === 'current');
        }
        function getViewChapter() {
            return appState.lifeChapters.find(c => c.id === activeChapterViewId) || getCurrentChapter();
        }
        function selectChapterView(chapterId) {
            chapterMenuOpen = false;
            activeChapterViewId = chapterId;
            activeOdysseyPlanId = null;
            renderCurrentWorkspace();
        }
        function getChapterYearRange(ch) {
            if (typeof ch.startYear === 'number' && typeof ch.endYear === 'number') {
                return { startYear: ch.startYear, endYear: ch.endYear };
            }
            const span = Math.max(1, (ch.endAge || 0) - (ch.startAge || 0));
            if (appState.birthYear) {
                return { startYear: appState.birthYear + (ch.startAge || 0), endYear: appState.birthYear + (ch.endAge || 0) };
            }
            const y = new Date().getFullYear();
            return { startYear: y, endYear: y + span };
        }
        let chapterMenuOpen = false;
        function toggleChapterMenu() {
            chapterMenuOpen = !chapterMenuOpen;
            renderCurrentWorkspace();
        }
        function canDeleteChapter(ch) {
            const cur = getCurrentChapter();
            return !!cur && ch.chapterNumber > cur.chapterNumber;
        }
        function getPlanPercent(plan) {
            if (!plan) return 0;
            const ch = appState.lifeChapters.find(c => (c.plans || []).includes(plan));
            const gs = ch ? appState.odysseyGoals.filter(g => !g.parentGoalId && goalChapterId(g) === ch.id) : [];
            if (gs.length === 0) return 0;
            return Math.round((gs.filter(g => g.status === 'completed').length / gs.length) * 100);
        }
        function chapterInfoBarHtml(chapter, currentChapter) {
            const isCurrent = chapter.id === currentChapter.id;
            const canDelete = canDeleteChapter(chapter);
            const activePlan = (chapter.plans || []).find(p => p.id === chapter.selectedPlanId);
            const pct = getPlanPercent(activePlan);
            const activeLetter = activePlan ? String.fromCharCode(64 + activePlan.planNumber) : '';
            return `
                        <div class="bg-slate-50 rounded-xl px-4 py-3 space-y-3">
                            <div class="flex items-center justify-between gap-3 flex-wrap">
                                <div class="min-w-0">
                                    <p class="text-[10px] font-bold text-emerald-600">Chapter ${chapter.chapterNumber}${isCurrent ? ' · ปัจจุบัน' : ''} · ${formatChapterSpan(chapter)}</p>
                                    <p class="font-bold text-sm text-slate-800 truncate">${escapeHtml(chapter.name)}</p>
                                </div>
                                <div class="relative shrink-0">
                                    <button onclick="toggleChapterMenu()" class="w-9 h-9 rounded-lg border border-slate-200 bg-white text-slate-500 hover:bg-slate-100 flex items-center justify-center" title="จัดการ Chapter"><i class="fa-solid fa-ellipsis-vertical"></i></button>
                                    ${chapterMenuOpen ? `
                                    <button onclick="toggleChapterMenu()" class="fixed inset-0 z-10 cursor-default" aria-label="ปิดเมนู"></button>
                                    <div class="absolute right-0 top-full mt-1 w-56 bg-white border border-slate-200 rounded-xl shadow-lg z-20 py-1">
                                        <button onclick="openEditChapterModal(${chapter.id})" class="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2"><i class="fa-solid fa-pen text-xs text-slate-400 w-4"></i>แก้ไข Chapter</button>
                                        ${canDelete
                                            ? `<button onclick="deleteChapter(${chapter.id})" class="w-full text-left px-4 py-2 text-sm text-rose-600 hover:bg-rose-50 flex items-center gap-2"><i class="fa-solid fa-trash text-xs w-4"></i>ลบ Chapter</button>`
                                            : `<div class="px-4 py-2 text-xs text-slate-400 flex items-start gap-2"><i class="fa-solid fa-lock text-[10px] w-4 mt-0.5"></i><span>ลบไม่ได้ (Chapter ปัจจุบัน หรือที่ผ่านมาแล้ว)</span></div>`}
                                    </div>` : ''}
                                </div>
                            </div>
                            <div class="space-y-1.5">
                                <div class="flex items-center justify-between gap-3">
                                    <p class="text-xs font-semibold ${chapter.goal ? 'text-slate-700' : 'text-slate-400'} min-w-0 truncate"><i class="fa-solid fa-bullseye text-emerald-500 mr-1.5"></i>${chapter.goal ? escapeHtml(chapter.goal) : 'ยังไม่ได้ตั้ง Chapter Goal'}</p>
                                    <span class="text-xs font-bold text-emerald-600 shrink-0" title="${activePlan ? 'อิงจาก Plan ' + activeLetter + ' ที่ Active' : 'ยังไม่มี Plan ที่ Active'}">${pct}%</span>
                                </div>
                                <div class="h-1.5 bg-slate-200 rounded-full overflow-hidden"><div class="h-full bg-emerald-500 rounded-full" style="width:${pct}%"></div></div>
                            </div>
                        </div>`;
        }
        function openEditChapterModal(chapterId) {
            const ch = appState.lifeChapters.find(c => c.id === chapterId);
            if (!ch) return;
            chapterMenuOpen = false;
            const range = getChapterYearRange(ch);
            const g = id => document.getElementById(id);
            g('next-chapter-edit-id').value = chapterId;
            g('next-chapter-modal-title').innerText = 'แก้ไข Chapter';
            g('next-chapter-name').value = ch.name;
            g('next-chapter-goal').value = ch.goal || '';
            g('next-chapter-start-age').value = ch.startAge || 0;
            g('next-chapter-end-age').value = ch.endAge || 0;
            g('next-chapter-start-year').value = range.startYear;
            g('next-chapter-end-year').value = range.endYear;
            g('next-chapter-modal').classList.remove('hidden');
            renderCurrentWorkspace();
        }
        function deleteChapter(chapterId) {
            const ch = appState.lifeChapters.find(c => c.id === chapterId);
            if (!ch || !canDeleteChapter(ch)) { showToast("ลบ Chapter นี้ไม่ได้"); return; }
            chapterMenuOpen = false;
            const planIds = (ch.plans || []).map(p => p.id);
            const linked = appState.odysseyGoals.filter(g => planIds.includes(g.planId));
            showConfirmModal(`ยืนยันลบ ${ch.name}? Plan ทั้งหมดใน Chapter นี้ (${planIds.length} แผน) จะถูกลบ ส่วนเป้าหมายที่ผูกอยู่ (${linked.length} รายการ) จะไม่ถูกลบ แต่จะถูกปลดออกจาก Plan`, () => {
                linked.forEach(g => { delete g.planId; delete g.planYear; delete g.chapterId; });
                appState.lifeChapters = appState.lifeChapters.filter(c => c.id !== chapterId);
                [...appState.lifeChapters].sort((a, b) => a.chapterNumber - b.chapterNumber).forEach((c, i) => { c.chapterNumber = i + 1; });
                saveData();
                selectChapterView(getCurrentChapter().id);
            });
        }
        function nextChapter() {
            const maxNum = Math.max(...appState.lifeChapters.map(c => c.chapterNumber));
            const latest = appState.lifeChapters.find(c => c.chapterNumber === maxNum);
            const startAge = latest && typeof latest.endAge === 'number' ? latest.endAge : 0;
            const startYear = latest ? getChapterYearRange(latest).endYear : new Date().getFullYear();
            document.getElementById('next-chapter-edit-id').value = '';
            document.getElementById('next-chapter-modal-title').innerText = 'Next Chapter';
            document.getElementById('next-chapter-name').value = `Chapter ${maxNum + 1}`;
            document.getElementById('next-chapter-goal').value = '';
            document.getElementById('next-chapter-start-age').value = startAge;
            document.getElementById('next-chapter-end-age').value = startAge + 3;
            document.getElementById('next-chapter-start-year').value = startYear;
            document.getElementById('next-chapter-end-year').value = startYear + 3;
            document.getElementById('next-chapter-modal').classList.remove('hidden');
        }
        function closeNextChapterModal() {
            document.getElementById('next-chapter-modal').classList.add('hidden');
        }
        function syncNextChapterYears(from) {
            if (!appState.birthYear) return;
            const g = id => document.getElementById(id);
            if (from === 'age') {
                g('next-chapter-start-year').value = appState.birthYear + (parseInt(g('next-chapter-start-age').value) || 0);
                g('next-chapter-end-year').value = appState.birthYear + (parseInt(g('next-chapter-end-age').value) || 0);
            } else {
                g('next-chapter-start-age').value = (parseInt(g('next-chapter-start-year').value) || appState.birthYear) - appState.birthYear;
                g('next-chapter-end-age').value = (parseInt(g('next-chapter-end-year').value) || appState.birthYear) - appState.birthYear;
            }
        }
        function saveNextChapter() {
            const g = id => document.getElementById(id);
            const editId = g('next-chapter-edit-id').value;
            const maxNum = Math.max(...appState.lifeChapters.map(c => c.chapterNumber));
            const startAge = parseInt(g('next-chapter-start-age').value) || 0;
            const endAge = parseInt(g('next-chapter-end-age').value) || startAge;
            const startYear = parseInt(g('next-chapter-start-year').value) || new Date().getFullYear();
            const endYear = parseInt(g('next-chapter-end-year').value) || startYear;
            if (endAge < startAge) { showToast("อายุสิ้นสุดต้องไม่น้อยกว่าอายุเริ่มต้น"); return; }
            if (endYear < startYear) { showToast("ปีสิ้นสุดต้องไม่น้อยกว่าปีเริ่มต้น"); return; }
            if (editId) {
                const ch = appState.lifeChapters.find(c => c.id == editId);
                if (ch) {
                    ch.name = g('next-chapter-name').value.trim() || ch.name;
                    ch.goal = g('next-chapter-goal').value.trim();
                    ch.startAge = startAge;
                    ch.endAge = endAge;
                    ch.startYear = startYear;
                    ch.endYear = endYear;
                }
                saveData();
                closeNextChapterModal();
                renderCurrentWorkspace();
                return;
            }
            const newChapter = {
                id: Date.now(),
                chapterNumber: maxNum + 1,
                name: g('next-chapter-name').value.trim() || `Chapter ${maxNum + 1}`,
                goal: g('next-chapter-goal').value.trim(),
                startAge: startAge,
                endAge: endAge,
                startYear: startYear,
                endYear: endYear,
                status: 'archived',
                selectedPlanId: null,
                plans: []
            };
            appState.lifeChapters.push(newChapter);
            saveData();
            closeNextChapterModal();
            selectChapterView(newChapter.id);
        }
        function enterChapter(chapterId) {
            showConfirmModal("ยืนยันเข้าสู่ Chapter นี้เลยไหม? เป้าหมายของ Chapter นี้จะเริ่มแสดงใน Dashboard/Timeline แทน Chapter เดิม (ทุก Chapter ยังแก้ไขและดูย้อนหลังได้ตลอด)", () => {
                const current = getCurrentChapter();
                if (current) current.status = 'archived';
                const target = appState.lifeChapters.find(c => c.id === chapterId);
                if (target) target.status = 'current';
                saveData();
                selectChapterView(chapterId);
            });
        }
        function formatChapterSpan(ch) {
            const calSuffix = appState.birthYear ? ` (ปี ${appState.birthYear + ch.startAge}-${appState.birthYear + ch.endAge})` : '';
            return `อายุ ${ch.startAge}-${ch.endAge}${calSuffix}`;
        }
        function selectChapterPlanChoice(chapterId, planId) {
            const ch = appState.lifeChapters.find(c => c.id === chapterId);
            if (!ch || ch.selectedPlanId === planId) return;
            const from = ch.plans.find(p => p.id === ch.selectedPlanId), to = ch.plans.find(p => p.id === planId);
            const apply = () => { if (from) appState.reflectionPlanDue = true; ch.selectedPlanId = planId; saveData(); renderCurrentWorkspace(); };
            if (!from) return apply();
            const m = document.createElement('div');
            m.id = 'lesson-modal';
            m.className = 'fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4';
            m.innerHTML = `<div class="bg-white rounded-2xl p-5 w-full max-w-md space-y-3 max-h-[90vh] overflow-y-auto"><h3 class="font-bold text-slate-900">บทเรียนก่อนสลับ Plan</h3>
                ${['ลองอะไรไปแล้ว', 'ติดตรงไหน', 'จะปรับอะไร'].map((t, i) => `<label class="block text-sm font-semibold text-slate-700">${t}<textarea id="lesson-${i}" rows="2" class="mt-1 w-full rounded-xl border border-slate-200 p-2.5 font-normal"></textarea></label>`).join('')}
                <div class="flex justify-end gap-2"><button id="lesson-cancel" class="px-4 py-2 rounded-xl border border-slate-200 text-sm font-bold text-slate-600">ยกเลิก</button><button id="lesson-ok" class="px-4 py-2 rounded-xl bg-emerald-600 text-white text-sm font-bold">บันทึกและสลับ</button></div></div>`;
            document.body.appendChild(m);
            m.querySelector('#lesson-cancel').onclick = () => m.remove();
            m.querySelector('#lesson-ok').onclick = () => {
                const [tried, stuck, adjust] = [0, 1, 2].map(i => m.querySelector('#lesson-' + i).value.trim());
                if (!tried && !stuck && !adjust) { showToast('จดบทเรียนสั้นๆ อย่างน้อย 1 ข้อก่อน'); return; }
                (ch.lessons || (ch.lessons = [])).unshift({ date: new Date().toISOString(), from: from.name, to: to.name, tried, stuck, adjust });
                m.remove(); apply();
            };
        }
        function chapterLessonsHtml(ch) {
            if (!(ch.lessons || []).length) return '';
            return `<div class="bg-white rounded-2xl p-5 border border-slate-200 space-y-1"><h4 class="text-sm font-bold text-slate-800">บทเรียนจากการสลับ Plan</h4>${ch.lessons.map(l => `<details class="py-1.5 text-sm"><summary class="cursor-pointer text-slate-700">${new Date(l.date).toLocaleDateString('th-TH')} · ${escapeHtml(l.from)} → ${escapeHtml(l.to)}</summary>${[['ลอง', l.tried], ['ติด', l.stuck], ['ปรับ', l.adjust]].map(([k, v]) => `<p class="mt-1 text-slate-600 whitespace-pre-wrap"><b>${k}:</b> ${escapeHtml(v || '-')}</p>`).join('')}</details>`).join('')}</div>`;
        }

                // A goal counts toward Dashboard / Overview 1Y / Timeline 100Y only if it isn't tied to
        // any Plan (always visible — this is where future "core goals" will live), or if it
        // belongs to the currently-selected Plan of the active chapter.
        function goalChapterId(goal) {
            if (goal.chapterId) return goal.chapterId;
            const c = goal.planId && appState.lifeChapters.find(c => (c.plans || []).some(p => p.id === goal.planId));
            return c ? c.id : null;
        }
        function isGoalGloballyVisible(goal) {
            if (goal.parentGoalId) return false; // sub goals live inside their parent goal's page
            const cid = goalChapterId(goal), chapter = getCurrentChapter();
            if (!cid || !chapter || !appState.lifeChapters.some(c => c.id === cid)) return true;
            return cid === chapter.id;
        }
        let pendingChapterId = null;
        function openChapterGoalModal(chapterId) {
            openGoalModal(false);
            pendingChapterId = chapterId;
        }

        
        let activeOdysseyPlanId = null;
        function selectOdysseyPlan(planId) {
            activeOdysseyPlanId = planId;
            renderCurrentWorkspace();
        }
        function setMilestoneText(planId, year, text) {
            const chapter = getViewChapter();
            const plan = chapter.plans.find(p => p.id === planId);
            if (!plan) return;
            let m = plan.milestones.find(ms => ms.year === year);
            if (!m) { m = { year: year, goalIds: [], text: '' }; plan.milestones.push(m); }
            m.text = text;
            saveData();
        }

        function chapterPaginationHtml(viewChapter) {
            const list = [...appState.lifeChapters].sort((a, b) => a.chapterNumber - b.chapterNumber);
            const cur = getCurrentChapter();
            const idx = list.findIndex(c => c.id === viewChapter.id);
            const prev = idx > 0 ? list[idx - 1] : null;
            const next = idx < list.length - 1 ? list[idx + 1] : null;
            const navBtn = (c, icon, label) => c
                ? `<button onclick="selectChapterView(${c.id})" title="${label}" class="w-9 h-9 rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 flex items-center justify-center"><i class="fa-solid ${icon} text-xs"></i></button>`
                : `<span class="w-9 h-9 rounded-lg border border-slate-100 bg-slate-50 text-slate-300 flex items-center justify-center"><i class="fa-solid ${icon} text-xs"></i></span>`;
            return `
                <div class="flex items-center gap-1.5 flex-wrap">
                    ${navBtn(prev, 'fa-chevron-left', 'Chapter ก่อนหน้า')}
                    ${list.map(c => `<button onclick="selectChapterView(${c.id})" title="${escapeHtml(c.name)}${cur && c.id === cur.id ? ' (ปัจจุบัน)' : ''}" class="relative min-w-[2.25rem] h-9 px-2 rounded-lg border text-sm font-bold transition-all ${c.id === viewChapter.id ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-white border-slate-200 text-slate-600 hover:border-emerald-300'}">${c.chapterNumber}${cur && c.id === cur.id ? `<span class="absolute -top-1 -right-1 w-2 h-2 rounded-full ${c.id === viewChapter.id ? 'bg-amber-300' : 'bg-emerald-500'}"></span>` : ''}</button>`).join('')}
                    ${navBtn(next, 'fa-chevron-right', 'Chapter ถัดไป')}
                </div>`;
        }

        function renderOdysseyView() {
            const now = new Date();
            const diffBadgeMap = {
                easy: { label: 'ต่ำ', cls: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
                medium: { label: 'ปานกลาง', cls: 'bg-amber-50 text-amber-700 border-amber-200' },
                hard: { label: 'สูง', cls: 'bg-rose-50 text-rose-700 border-rose-200' }
            };
            const impBadgeMap = {
                low: { label: 'ต่ำ', cls: 'bg-blue-50 text-blue-700 border-blue-200' },
                medium: { label: 'ปานกลาง', cls: 'bg-yellow-50 text-yellow-700 border-yellow-200' },
                high: { label: 'สูง', cls: 'bg-red-50 text-red-700 border-red-200' },
                none: { label: 'ไม่มี', cls: 'bg-green-50 text-green-700 border-green-200' }
            };

            const chapter = getViewChapter();
            const currentChapter = getCurrentChapter();

            if (!activeOdysseyPlanId || !chapter.plans.some(p => p.id === activeOdysseyPlanId)) {
                activeOdysseyPlanId = chapter.plans.length > 0 ? chapter.plans[0].id : null;
            }
            const activePlan = chapter.plans.find(p => p.id === activeOdysseyPlanId) || null;

            let html = `
                <div class="space-y-6 pb-12 w-full max-w-7xl mx-auto">
                    <div class="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
                        <div class="flex items-center justify-between flex-wrap gap-3">
                            <div class="flex items-center space-x-3">
                                <div class="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-lg shrink-0">
                                    <i class="fa-solid fa-route"></i>
                                </div>
                                <div>
                                    <h3 class="text-lg font-bold text-slate-900">Life Chapters</h3>
                                    <p class="text-xs text-slate-500">ออกแบบและต่ออายุแผนชีวิตในแต่ละช่วงวัย — เข้าดูและแก้ไข Chapter ไหนก็ได้ตลอดเวลา</p>
                                </div>
                            </div>
                            <button onclick="nextChapter()" class="text-xs font-bold px-4 py-2 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 flex items-center gap-1.5 shrink-0">
                                <i class="fa-solid fa-forward"></i><span>Next Chapter</span>
                            </button>
                        </div>
                        ${chapterPaginationHtml(chapter)}
                        ${chapterInfoBarHtml(chapter, currentChapter)}
                        ${chapter.id !== currentChapter.id ? `<button onclick="enterChapter(${chapter.id})" class="text-xs font-bold px-4 py-2 rounded-xl bg-amber-500 text-white hover:bg-amber-600 flex items-center gap-1.5 w-fit"><i class="fa-solid fa-door-open"></i><span>เข้าสู่ Chapter นี้เลย</span></button>` : ''}
                    </div>

                    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-1">
                        <div>
                            <h3 class="text-xl font-bold text-slate-900">Odyssey Plan ของ ${escapeHtml(chapter.name)}</h3>
                            <p class="text-xs text-slate-500">ออกแบบได้สูงสุด 3 เส้นทาง (Plan A, B, C) เลือกดูทีละแผน</p>
                        </div>
                        ${chapter.plans.length < 3 ? `
                        <button onclick="openPlanModal()" class="px-5 py-2.5 bg-emerald-600 text-white rounded-xl font-bold text-sm shadow-md shadow-emerald-200 hover:bg-emerald-700 transition-all flex items-center space-x-2 shrink-0">
                            <i class="fa-solid fa-plus"></i>
                            <span>เพิ่ม Plan ใหม่</span>
                        </button>
                        ` : `<span class="text-xs text-slate-400 font-medium">ครบ 3 Plan แล้ว (A, B, C)</span>`}
                    </div>
            `;

            if (chapter.plans.length === 0) {
                html += `
                    <div class="bg-white rounded-2xl p-10 text-center border border-dashed border-slate-200 space-y-2">
                        <p class="text-sm text-slate-500">ยังไม่มี Plan ใน Chapter นี้ — กด "เพิ่ม Plan ใหม่" เพื่อวางแผนเป็นเส้นทางหลายปี (สูงสุด 3 แผน)</p>
                    </div>
                    `;
            }

            // Plan A/B/C segmented control
            if (chapter.plans.length) html += `<div class="flex w-full bg-slate-100 rounded-2xl p-1 gap-1 overflow-x-auto">`;
            chapter.plans.forEach(plan => {
                const letter = String.fromCharCode(64 + plan.planNumber);
                const isViewed = plan.id === activeOdysseyPlanId;
                const isSelected = plan.id === chapter.selectedPlanId;
                const planGoals = appState.odysseyGoals.filter(g => g.planId === plan.id);
                const planCompleted = planGoals.filter(g => g.status === 'completed').length;
                const planPct = planGoals.length > 0 ? Math.round((planCompleted / planGoals.length) * 100) : 0;
                const label = `Plan ${letter}${isSelected ? ' · ใช้งานอยู่' : ''} · ${plan.name}`;
                html += `
                    <button onclick="selectOdysseyPlan(${plan.id})" title="${escapeHtml(label)}" class="flex-1 min-w-0 px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap truncate transition-all ${isViewed ? 'bg-emerald-600 text-white shadow' : 'text-slate-600 hover:bg-white'}">${!isSelected ? '<i class="fa-solid fa-lock text-[9px] mr-1 opacity-60"></i>' : ''}${escapeHtml(label)}</button>
                `;
            });
            if (chapter.plans.length) html += `</div>`;

            // Active plan detail card
            if (activePlan) {
                const letter = String.fromCharCode(64 + activePlan.planNumber);
                const planAreas = (activePlan.areaIds || []).map(id => appState.areas.find(a => a.id === id)).filter(Boolean);
                const isPlanSelected = activePlan.id === chapter.selectedPlanId;
                html += `
                    <div class="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-sm space-y-6">
                        <div class="flex items-start justify-between gap-3 flex-wrap">
                            <div class="space-y-1.5">
                                <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700">เส้นทางเลือกที่ ${activePlan.planNumber}</span>
                                ${!isPlanSelected ? `<span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-500 ml-1"><i class="fa-solid fa-lock text-[9px] mr-1"></i>ยังไม่ถูกเลือกใช้งาน</span>` : ''}
                                <h3 class="text-xl font-bold text-slate-900">Plan ${letter}: ${escapeHtml(activePlan.name)}</h3>
                                ${activePlan.description ? `<p class="text-xs text-slate-500">${escapeHtml(activePlan.description)}</p>` : ''}
                                <div class="flex items-center gap-1.5 flex-wrap pt-1">
                `;
                planAreas.forEach(ar => {
                    html += `<span class="text-[10px] font-medium px-2 py-0.5 rounded border bg-${ar.color}-50 text-${ar.color}-700 border-${ar.color}-200"><i class="fa-solid ${ar.icon} mr-1"></i>${ar.name.split(' ')[0]}</span>`;
                });
                html += `
                                </div>
                            </div>
                            <div class="flex items-center gap-2 shrink-0 flex-wrap justify-end">
                                ${!isPlanSelected ? `<button onclick="selectChapterPlanChoice(${chapter.id}, ${activePlan.id})" class="text-xs font-semibold px-3 py-1.5 rounded-lg border border-amber-300 bg-amber-50 text-amber-700 hover:bg-amber-100 flex items-center gap-1.5"><i class="fa-solid fa-check"></i><span>เลือกแผนนี้เป็นหลัก</span></button>` : ''}
                                <button onclick="openPlanModal(${activePlan.id})" class="text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 flex items-center gap-1.5"><i class="fa-solid fa-pen text-[10px]"></i><span>แก้ไขข้อมูล</span></button>
                                <button onclick="deletePlan(${activePlan.id})" class="text-slate-300 hover:text-rose-600 p-1.5" title="ลบ Plan"><i class="fa-solid fa-trash text-xs"></i></button>
                            </div>
                        </div>

                        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                            <div class="bg-slate-50 rounded-xl p-3"><p class="font-semibold text-slate-600 mb-1 uppercase text-[10px] tracking-wide">Core Values</p><p class="text-slate-600">${escapeHtml(activePlan.coreValue || '-')}</p></div>
                            <div class="bg-slate-50 rounded-xl p-3"><p class="font-semibold text-slate-600 mb-1 uppercase text-[10px] tracking-wide">Required Skills & Resources</p><p class="text-slate-600">${escapeHtml(activePlan.skillsResources || '-')}</p></div>
                            <div class="bg-slate-50 rounded-xl p-3"><p class="font-semibold text-slate-600 mb-1 uppercase text-[10px] tracking-wide">Obstacles & Mitigation</p><p class="text-slate-600">${escapeHtml(activePlan.obstacles || '-')}</p></div>
                        </div>


                        </div>
                `;
            }
            html += chapterLessonsHtml(chapter);

            const rows = appState.odysseyGoals
                .filter(g => !g.parentGoalId && goalChapterId(g) === chapter.id)
                .filter(g => !odysseyFilterArea || goalInArea(g, odysseyFilterArea))
                .filter(g => !odysseyFilterDifficulty || g.difficulty === odysseyFilterDifficulty)
                .filter(g => !odysseyFilterImportance || g.importance === odysseyFilterImportance)
                .filter(g => !odysseyFilterTaskType || g.taskType === odysseyFilterTaskType)
                .map(g => {
                    // Sort key: nearest upcoming incomplete action step deadline, else the goal's own end date
                    let sortDiff = null;
                    goalTasks(g).forEach(step => {
                        if (!step.archived && !step.completed && step.deadline) {
                            const d = Math.ceil((new Date(step.deadline) - now) / (1000 * 60 * 60 * 24));
                            if (sortDiff === null || d < sortDiff) sortDiff = d;
                        }
                    });
                    if (sortDiff === null && g.endDate) {
                        sortDiff = Math.ceil((new Date(g.endDate) - now) / (1000 * 60 * 60 * 24));
                    }
                    return { goal: g, sortDiff: sortDiff === null ? 999999 : sortDiff };
                })
                .sort((a, b) => a.sortDiff - b.sortDiff);

            html += `
                    <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-x-auto">
                        <div class="flex flex-wrap items-center gap-2 p-4 border-b border-slate-100">
                        <span class="text-xs font-semibold text-slate-500 mr-1">กรองเป้าหมาย:</span>
                        <select onchange="setOdysseyFilter('area', this.value)" class="text-xs font-semibold rounded-lg border border-slate-200 px-2.5 py-1.5 focus:outline-none focus:border-emerald-500 bg-white text-slate-600">
                            <option value="">Area of Life (ทั้งหมด)</option>
            `;
            appState.areas.forEach(area => {
                html += `<option value="${area.id}" ${odysseyFilterArea === area.id ? 'selected' : ''}>${area.name.split(' ')[0]}</option>`;
            });
            html += `
                        </select>
                        <select onchange="setOdysseyFilter('difficulty', this.value)" class="text-xs font-semibold rounded-lg border border-slate-200 px-2.5 py-1.5 focus:outline-none focus:border-emerald-500 bg-white text-slate-600">
                            <option value="">พลังงาน (ทั้งหมด)</option>
                            <option value="easy" ${odysseyFilterDifficulty === 'easy' ? 'selected' : ''}>ต่ำ</option>
                            <option value="medium" ${odysseyFilterDifficulty === 'medium' ? 'selected' : ''}>ปานกลาง</option>
                            <option value="hard" ${odysseyFilterDifficulty === 'hard' ? 'selected' : ''}>สูง</option>
                        </select>
                        <select onchange="setOdysseyFilter('importance', this.value)" class="text-xs font-semibold rounded-lg border border-slate-200 px-2.5 py-1.5 focus:outline-none focus:border-emerald-500 bg-white text-slate-600">
                            <option value="">ความสำคัญ (ทั้งหมด)</option>
                            <option value="low" ${odysseyFilterImportance === 'low' ? 'selected' : ''}>ต่ำ</option>
                            <option value="medium" ${odysseyFilterImportance === 'medium' ? 'selected' : ''}>ปานกลาง</option>
                            <option value="high" ${odysseyFilterImportance === 'high' ? 'selected' : ''}>สูง</option>
                            <option value="none" ${odysseyFilterImportance === 'none' ? 'selected' : ''}>ไม่มี</option>
                        </select>
                        <select onchange="setOdysseyFilter('taskType', this.value)" class="text-xs font-semibold rounded-lg border border-slate-200 px-2.5 py-1.5 focus:outline-none focus:border-emerald-500 bg-white text-slate-600">
                            <option value="">ประเภทงาน (ทั้งหมด)</option>
                            <option value="burden" ${odysseyFilterTaskType === 'burden' ? 'selected' : ''}>ภาระ</option>
                            <option value="life-goal" ${odysseyFilterTaskType === 'life-goal' ? 'selected' : ''}>เป้าหมายชีวิต</option>
                            <option value="personal" ${odysseyFilterTaskType === 'personal' ? 'selected' : ''}>ความต้องการส่วนตัว</option>
                            <option value="responsibility" ${odysseyFilterTaskType === 'responsibility' ? 'selected' : ''}>ความรับผิดชอบ/หน้าที่</option>
                        </select>
                        <button onclick="clearOdysseyFilters()" class="text-xs font-semibold text-emerald-600 hover:underline ml-1">ล้างตัวกรอง (ทุกเป้าหมาย)</button>
                        </div>
                        <div class="px-4 pt-4 text-xs font-bold text-slate-500"><div class="flex items-center justify-between gap-2"><span>ตารางของ Chapter ${chapter.chapterNumber}</span><button onclick="openChapterGoalModal(${chapter.id})" class="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700">+ Goal</button></div></div>
                        <table class="w-full text-sm min-w-[860px]">
                            <thead>
                                <tr class="border-b border-slate-200 bg-slate-50/70 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                                    <th class="py-3 px-4">ชื่อเป้าหมาย</th>
                                    <th class="py-3 px-4">สถานะ</th>
                                    <th class="py-3 px-4">ช่วงเวลาที่ใช้</th>
                                    <th class="py-3 px-4">Area of Life</th>
                                    <th class="py-3 px-4">พลังงาน</th>
                                    <th class="py-3 px-4">ความสำคัญ</th>
                                    <th class="py-3 px-4">ประเภทงาน</th>
                                    <th class="py-3 px-4 text-right">จัดการ</th>
                                </tr>
                            </thead>
                            <tbody>
            `;

            if (rows.length === 0) {
                html += `<tr><td colspan="8" class="text-center py-10 text-slate-400">ยังไม่มีเป้าหมายใน Chapter นี้ — กด "+ Goal"</td></tr>`;
            } else {
                rows.forEach(row => {
                    const goal = row.goal;
                    const area = goalDisplayArea(goal);
                    const duration = calculateDuration(goal.startDate, goal.endDate);
                    const diffB = diffBadgeMap[goal.difficulty] || diffBadgeMap.medium;
                    const impB = impBadgeMap[goal.importance] || impBadgeMap.medium;
                    const stepsTotal = goalTasks(goal).length;
                    const stepsDone = goalTasks(goal).filter(s => s.completed).length;
                    const percent = goal.status === 'completed' ? 100 : goalAdd(goal, stepsTotal > 0 ? Math.round((stepsDone / stepsTotal) * 100) : 0);
                    const isStepsCollapsed = goal.isStepsCollapsed || false;
                    const sBadge = goalStatusBadge(goal);

                    html += `
                                <tr class="border-b border-slate-100 hover:bg-slate-50/60 align-top">
                                    <td class="py-3 px-4">
                                        <button onclick="toggleGoalSteps(${goal.id})" class="flex items-start gap-2 text-left">
                                            <i class="fa-solid ${isStepsCollapsed ? 'fa-chevron-right' : 'fa-chevron-down'} text-[10px] text-slate-400 mt-1.5"></i>
                                            <span>
                                                <span class="font-semibold text-slate-800 ${goal.status === 'completed' ? 'line-through text-slate-400' : ''}">${escapeHtml(goal.title)}</span>
                                                ${goal.description ? `<span class="block text-[11px] text-slate-400 max-w-xs truncate">${escapeHtml(goal.description)}</span>` : ''}
                                            </span>
                                        </button>
                                    </td>
                                    <td class="py-3 px-4">
                                        <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full ${sBadge.cls}">${sBadge.label} · ${percent}%</span>
                                    </td>
                                    <td class="py-3 px-4 text-xs text-slate-600 whitespace-nowrap">${duration}</td>
                                    <td class="py-3 px-4">
                                        <span class="text-[11px] font-medium px-2 py-0.5 rounded border bg-${area.color}-50 text-${area.color}-700 border-${area.color}-200">${area.name.split(' ')[0]}</span>
                                    </td>
                                    <td class="py-3 px-4"><span class="text-[11px] font-medium px-2 py-0.5 rounded border ${diffB.cls}">${diffB.label}</span></td>
                                    <td class="py-3 px-4"><span class="text-[11px] font-medium px-2 py-0.5 rounded border ${impB.cls}">${impB.label}</span></td>
                                    <td class="py-3 px-4"><span class="text-[11px] font-medium px-2 py-0.5 rounded border bg-slate-50 text-slate-600 border-slate-200">${odysseyTaskTypeLabels[goal.taskType] || '-'}</span></td>
                                    <td class="py-3 px-4">
                                        <div class="flex items-center justify-end gap-2">
                                            <button onclick="openEditGoalModal(${goal.id})" class="text-slate-400 hover:text-emerald-600 p-1" title="แก้ไข"><i class="fa-solid fa-pen text-xs"></i></button>
                                            <button onclick="deleteGoal(${goal.id})" class="text-slate-400 hover:text-rose-600 p-1" title="ลบ"><i class="fa-solid fa-trash text-xs"></i></button>
                                        </div>
                                    </td>
                                </tr>
                    `;

                    if (!isStepsCollapsed) {
                        html += `<tr class="border-b border-slate-100 bg-slate-50/40"><td colspan="8" class="px-4 py-3">`;
                        html += `
                                    <div class="flex items-center justify-between mb-2">
                                        <span class="text-xs font-bold text-slate-600">Task</span>
                                        <button onclick="openStepModal(${goal.id})" class="text-[11px] text-emerald-600 hover:underline font-semibold"><i class="fa-solid fa-plus"></i> เพิ่ม Task</button>
                                    </div>
                        `;
                        if (goalTasks(goal).length === 0) {
                            html += `<p class="text-[11px] text-slate-400">ยังไม่มี Task</p>`;
                        } else {
                            html += `<div class="space-y-1.5">`;
                            goalTasks(goal).filter(t => !t.archived).forEach(step => {
                                const rem = formatStepRemaining(step.deadline, now);
                                html += `
                                        <div class="flex items-center justify-between text-xs bg-white p-2 rounded-lg border border-slate-100">
                                            <label class="flex items-center space-x-2 cursor-pointer truncate flex-1 pr-2">
                                                <input type="checkbox" ${step.completed ? 'checked' : ''} onchange="toggleStepCompleted(${goal.id}, ${step.id})" class="rounded text-emerald-600">
                                                <span class="truncate ${step.completed ? 'line-through text-slate-400' : 'text-slate-700'}">${escapeHtml(step.title)}</span>
                                            </label>
                                            <div class="flex items-center space-x-2 shrink-0">
                                                <span class="text-[10px] ${step.completed ? 'text-slate-300' : rem.cls}">${step.completed ? formatDate(step.deadline) || '' : rem.text}</span>
                                                <button onclick="openEditStepModal(${goal.id}, ${step.id})" class="text-slate-300 hover:text-emerald-600"><i class="fa-solid fa-pen text-[10px]"></i></button>
                                                <button onclick="deleteStep(${goal.id}, ${step.id})" class="text-slate-300 hover:text-rose-600"><i class="fa-solid fa-xmark text-[10px]"></i></button>
                                            </div>
                                        </div>
                                `;
                            });
                            html += `</div>`;
                        }
                        html += `</td></tr>`;
                    }
                });
            }

            html += `
                            </tbody>
                        </table>
                    </div>
                </div>
            `;
            return html;
        }

        // --- Area Detail View Generator with Task ---
        let areaEditingId = null;
        function toggleAreaEdit(areaId) {
            areaEditingId = (areaEditingId === areaId) ? null : areaId;
            renderCurrentWorkspace();
        }
        function saveAreaEdit(areaId) {
            const area = appState.areas.find(a => a.id === areaId);
            if (area) {
                const newName = document.getElementById('area-edit-name').value.trim();
                if (newName) area.name = newName;
                area.description = document.getElementById('area-edit-desc').value.trim();
            }
            areaEditingId = null;
            saveData();
            renderSidebarAreas();
            renderCurrentWorkspace();
        }

        // --- Area-main page: edit "เป้าหมายสูงสุด" (ultimate goal) ต่อ area ---


        // --- Area of Life main overview page (placeholder — content coming next) ---
        function toggleAreaNav(areaId) {
            const area = appState.areas.find(a => a.id === areaId);
            if (!area) return;
            area.showInNav = area.showInNav === false ? true : false;
            saveQuiet();
            renderSidebarAreas();
            renderCurrentWorkspace();
        }
        function renderAreaMainView() {
            const rows = appState.areas.map(area => {
                const goals = appState.odysseyGoals.filter(g => goalInArea(g, area.id)).length; // Core + Plan
                const tasks = appState.areaTasks.filter(t => t.areaId === area.id ).length;
                const on = area.showInNav !== false;
                return `
                    <tr class="border-b border-slate-100 hover:bg-slate-50/60">
                        <td class="py-2.5 px-3">
                            <button onclick="switchTab('area-${area.id}')" class="flex items-center gap-3 text-left hover:text-indigo-600">
                                <span class="w-8 h-8 rounded-xl bg-${area.color}-50 text-${area.color}-600 flex items-center justify-center shrink-0"><i class="fa-solid ${area.icon} text-sm"></i></span>
                                <span class="font-semibold text-slate-800">${escapeHtml(area.name)}</span>
                            </button>
                        </td>
                        <td class="py-2.5 px-3 text-sm text-slate-600">${goals}</td>
                        <td class="py-2.5 px-3 text-sm text-slate-600">0</td>
                        <td class="py-2.5 px-3 text-sm text-slate-600">${tasks}</td>
                        <td class="py-2.5 px-3">
                            <button onclick="toggleAreaNav('${area.id}')" role="switch" aria-checked="${on}" title="${on ? 'แสดงบนแถบ Nav ด้านซ้าย' : 'ซ่อนจากแถบ Nav ด้านซ้าย'}" class="relative w-9 h-5 rounded-full transition-colors ${on ? 'bg-indigo-500' : 'bg-slate-300'}">
                                <span class="absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all ${on ? 'left-[18px]' : 'left-0.5'}"></span>
                            </button>
                        </td>
                    </tr>`;
            }).join('');
            return `
                <div class="space-y-6 pb-12 w-full">
                    <div class="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-sm flex items-center space-x-3">
                        <div class="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center text-xl">
                            <i class="fa-solid fa-circle-nodes"></i>
                        </div>
                        <div>
                            <h3 class="text-xl font-bold text-slate-900">Area of Life</h3>
                            <p class="text-xs text-slate-500">ภาพรวมเป้าหมายทั้งหมดของทุกด้านชีวิต</p>
                        </div>
                    </div>
                    <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
                        <div class="overflow-x-auto">
                            <table class="w-full text-sm">
                                <thead>
                                    <tr class="border-b border-slate-200 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                                        <th class="py-2.5 px-3">Area</th>
                                        <th class="py-2.5 px-3">Goals</th>
                                        <th class="py-2.5 px-3">Habits</th>
                                        <th class="py-2.5 px-3">Tasks</th>
                                        <th class="py-2.5 px-3">แสดงใน Nav</th>
                                    </tr>
                                </thead>
                                <tbody>${rows}</tbody>
                            </table>
                        </div>
                    </div>
                </div>`;
        }

        let areaTableCollapsed = {};
        let areaActionMenuOpen = false;
        let areaShowCompleted = {};
        function toggleAreaActionMenu() {
            areaActionMenuOpen = !areaActionMenuOpen;
            renderCurrentWorkspace();
        }
        function toggleAreaTable(key) {
            areaTableCollapsed[key] = !areaTableCollapsed[key];
            renderCurrentWorkspace();
        }

        // --- Mind map for Core Goals (user-built tree: root = the goal itself) ---
        let mindmapInput = null; // { goalId, nodeId, mode: 'add' | 'rename' }

        function ensureMindmap(goal) {
            if (!goal.mindmap) goal.mindmap = { id: 'root', children: [] };
            return goal.mindmap;
        }
        function findMindNode(node, nodeId) {
            if (node.id === nodeId) return node;
            for (const ch of (node.children || [])) {
                const f = findMindNode(ch, nodeId);
                if (f) return f;
            }
            return null;
        }
        function removeMindNode(node, nodeId) {
            node.children = (node.children || []).filter(ch => ch.id !== nodeId);
            node.children.forEach(ch => removeMindNode(ch, nodeId));
        }
        function startMindAdd(goalId, nodeId) { mindmapInput = { goalId, nodeId, mode: 'add' }; renderCurrentWorkspace(); }
        function startMindRename(goalId, nodeId) { mindmapInput = { goalId, nodeId, mode: 'rename' }; renderCurrentWorkspace(); }
        function cancelMindInput() { mindmapInput = null; renderCurrentWorkspace(); }
        function submitMindInput() {
            const mi = mindmapInput;
            if (!mi) return;
            const input = document.getElementById('mm-input-' + mi.goalId);
            const val = input ? input.value.trim() : '';
            mindmapInput = null;
            const goal = appState.odysseyGoals.find(g => g.id === mi.goalId);
            if (goal && val) {
                const node = findMindNode(ensureMindmap(goal), mi.nodeId);
                if (node) {
                    if (mi.mode === 'add') node.children.push({ id: 'n' + Date.now(), text: val, children: [] });
                    else node.text = val;
                }
                saveData();
            }
            renderCurrentWorkspace();
        }
        function deleteMindNode(goalId, nodeId) {
            const goal = appState.odysseyGoals.find(g => g.id === goalId);
            if (!goal) return;
            const node = findMindNode(ensureMindmap(goal), nodeId);
            const doDelete = () => { removeMindNode(goal.mindmap, nodeId); saveData(); renderCurrentWorkspace(); };
            if (node && node.children && node.children.length > 0) {
                showConfirmModal("ลบกิ่งนี้พร้อมกิ่งย่อยทั้งหมด?", doDelete);
            } else {
                doDelete();
            }
        }

        function renderMindNodeHtml(goal, node, isRoot, area) {
            const children = node.children || [];
            const isInputHere = mindmapInput && mindmapInput.goalId === goal.id && mindmapInput.nodeId === node.id;
            const isRenaming = isInputHere && mindmapInput.mode === 'rename';
            const isAdding = isInputHere && mindmapInput.mode === 'add';
            const label = isRoot ? goal.title : node.text;
            const inputRow = (initial) => `
                <div class="flex items-center gap-1">
                    <input type="text" id="mm-input-${goal.id}" value="${escapeHtml(initial)}" placeholder="ชื่อกิ่ง..." class="w-36 rounded-lg border border-slate-200 p-1.5 text-xs focus:outline-none focus:border-indigo-500" onkeydown="if(event.key==='Enter'){event.preventDefault(); submitMindInput();} if(event.key==='Escape'){cancelMindInput();}">
                    <button onclick="submitMindInput()" class="text-emerald-600 hover:text-emerald-800 p-1"><i class="fa-solid fa-check text-xs"></i></button>
                    <button onclick="cancelMindInput()" class="text-slate-400 hover:text-slate-600 p-1"><i class="fa-solid fa-xmark text-xs"></i></button>
                </div>`;
            let chip;
            if (isRenaming) {
                chip = inputRow(node.text || '');
            } else {
                chip = `
                    <div class="flex items-center gap-1.5 rounded-lg border px-2 py-1 whitespace-nowrap ${isRoot ? `bg-${area.color}-100 border-${area.color}-300 text-${area.color}-800 font-bold text-xs` : `bg-${area.color}-50 border-${area.color}-200 text-slate-700 text-xs`}">
                        <span>${escapeHtml(label)}</span>
                        <button onclick="startMindAdd(${goal.id}, '${node.id}')" class="text-slate-400 hover:text-emerald-600" title="เพิ่มกิ่งย่อย"><i class="fa-solid fa-plus text-[10px]"></i></button>
                        ${isRoot ? '' : `<button onclick="startMindRename(${goal.id}, '${node.id}')" class="text-slate-400 hover:text-indigo-600" title="แก้ชื่อ"><i class="fa-solid fa-pen text-[10px]"></i></button>
                        <button onclick="deleteMindNode(${goal.id}, '${node.id}')" class="text-slate-400 hover:text-rose-600" title="ลบกิ่ง"><i class="fa-solid fa-xmark text-[10px]"></i></button>`}
                    </div>`;
            }
            if (children.length === 0 && !isAdding) {
                return `<div class="flex items-center">${chip}</div>`;
            }
            let kids = children.map(ch => `<div class="relative before:content-[''] before:absolute before:-left-3 before:top-1/2 before:w-3 before:border-t-2 before:border-slate-200">${renderMindNodeHtml(goal, ch, false, area)}</div>`).join('');
            if (isAdding) {
                kids += `<div class="relative before:content-[''] before:absolute before:-left-3 before:top-1/2 before:w-3 before:border-t-2 before:border-slate-200">${inputRow('')}</div>`;
            }
            return `<div class="flex items-center">${chip}<div class="flex flex-col gap-2 border-l-2 border-slate-200 ml-3 pl-3 py-1">${kids}</div></div>`;
        }
        function renderMindmapHtml(goal, area) {
            return renderMindNodeHtml(goal, ensureMindmap(goal), true, area);
        }

        // --- Area page tabs (per Area) ---
        let areaTabState = {};
        function setAreaTab(areaId, tab) {
            areaTabState[areaId] = tab;
            areaActionMenuOpen = false;
            renderCurrentWorkspace();
        }
        // One "Show Completed" switch per Area, applied to the Core Goal, Plan Goal and Task boxes together
        function toggleShowCompletedAll(areaId) {
            const next = areaShowCompleted[areaId + ':core'] === false;
            ['core', 'plan', 'task'].forEach(k => { areaShowCompleted[areaId + ':' + k] = next; });
            renderCurrentWorkspace();
        }
        function saveQuiet() {
            try { localStorage.setItem('life_planner_state_th_v3', JSON.stringify(appState)); }
            catch (e) { showToast("บันทึกข้อมูลไม่สำเร็จ กรุณาลองใหม่อีกครั้ง"); }
        }
        let quietSaveTimer = null;
        function saveQuietDebounced() {
            clearTimeout(quietSaveTimer);
            quietSaveTimer = setTimeout(saveQuiet, 400);
        }
        function areaTextInput(areaId, field, el) {
            const area = appState.areas.find(a => a.id === areaId);
            if (!area) return;
            area[field] = el.value;
            saveQuietDebounced();
        }
        // --- Milestones (horizontal stepper in the Vision tab) ---
        // Each milestone: { id, title, description, year, quarter, month, draft, achieved, missed, missedReason, snapshot, status (computed) }
        const MS_STATUS = {
            draft: { label: 'Draft', cls: 'bg-slate-100 text-slate-500' },
            upcoming: { label: 'Upcoming', cls: 'bg-indigo-50 text-indigo-600' },
            planning: { label: 'Planning', cls: 'bg-violet-100 text-violet-700' },
            current: { label: 'Current', cls: 'bg-sky-100 text-sky-700' },
            pending: { label: 'Pending Approval', cls: 'bg-amber-100 text-amber-700' },
            achieved: { label: 'Achieved', cls: 'bg-emerald-100 text-emerald-700' },
            missed: { label: 'Missed', cls: 'bg-rose-100 text-rose-600' }
        };
        let msEditing = null; // { areaId, id } while the detail panel is open
        let msModalArea = null;
        function msCreated(m) { return Number(m.id) > 1e12 ? new Date(Number(m.id)) : new Date(); }
        function msEnd(m) {
            if (!m.year) return null;
            if (m.month) return new Date(m.year, m.month, 0);
            if (m.quarter) return new Date(m.year, m.quarter * 3, 0);
            return new Date(m.year, 11, 31);
        }
        function msPastDue(m) { const e = msEnd(m); return !!e && e < tlToday(); }
        function msWhen(m) {
            if (!m.year) return '';
            if (m.month) return overviewMonthNamesShort[m.month - 1] + ' ' + m.year;
            return (m.quarter ? 'Q' + m.quarter + ' ' : 'ปี ') + m.year;
        }
        function normalizeMilestone(m) {
            if (m.year === undefined) {
                // one-time conversion: "years from now" -> fixed target year (counted from the year it was created)
                m.year = typeof m.years === 'number' && isFinite(m.years) ? msCreated(m).getFullYear() + m.years : null;
                m.achieved = !!(m.done || m.status === 'achieved');
                m.missed = m.status === 'missed';
                delete m.years;
            }
            if (typeof m.description !== 'string') m.description = '';
            if (typeof m.passCriteria !== 'string') m.passCriteria = '';
            if (typeof m.visionReview !== 'string') m.visionReview = '';
            m.quarter = m.quarter || null;
            m.month = m.month || null;
            m.draft = !!m.draft; m.achieved = !!m.achieved; m.missed = !!m.missed;
            m.done = m.achieved;
            if (m.draft) m.status = 'draft';
            else if (m.achieved) m.status = 'achieved';
            else if (m.missed) m.status = 'missed';
            else if (!MS_STATUS[m.status]) m.status = 'upcoming';
            return m;
        }
        function areaMilestones(area) {
            if (!Array.isArray(area.milestones)) {
                // one-time conversion of the old free-text Milestones box: one line = one step
                area.milestones = (area.milestonesText || '').split('\n').map(x => x.trim()).filter(Boolean).map((t, i) => ({ id: Date.now() + i, title: t, done: false }));
            }
            area.milestones.forEach(normalizeMilestone);
            return area.milestones;
        }
        // Goal <-> Milestone links (one per Area). Tasks follow their Goal.
        function goalMsIds(g) { return (Array.isArray(g.milestoneIds) ? g.milestoneIds : (g.milestoneId ? [g.milestoneId] : [])).map(String); }
        function setGoalMsIds(g, ids) { g.milestoneIds = ids.map(String); g.milestoneId = g.milestoneIds[0] || ''; }
        function msGoals(area, m) { return appState.odysseyGoals.filter(g => goalMsIds(g).includes(String(m.id)) && goalAreaIds(rootGoalOf(g)).includes(area.id)); }
        function msGoalDone(g) { return g.status === 'completed' && goalTasks(g).every(t => t.completed); }
        // Published and still open, nearest target date first: [0] is the Current one
        function msActive(area) {
            return areaMilestones(area).filter(m => !m.draft && !m.achieved && !m.missed)
                .sort((a, b) => (msEnd(a) || 8.64e15) - (msEnd(b) || 8.64e15) || a.id - b.id);
        }
        function msDefaultId(areaIds) {
            for (const id of areaIds || []) {
                const area = appState.areas.find(a => a.id === id);
                const first = area && msActive(area)[0];
                if (first) return String(first.id);
            }
            return '';
        }
        // The user picked a value in the Goal / Sub Goal Milestone dropdown
        function msApplyPick(goal, areaIds, picked) {
            goal.msNone = !picked;
            if (!picked) { setGoalMsIds(goal, []); return; }
            const area = appState.areas.find(a => areaIds.includes(a.id) && areaMilestones(a).some(m => String(m.id) === String(picked)));
            const sameArea = area ? areaMilestones(area).map(m => String(m.id)) : [];
            setGoalMsIds(goal, [String(picked)].concat(goalMsIds(goal).filter(x => !sameArea.includes(x) && x !== String(picked))));
        }
        function msNewId() {
            let id = Date.now();
            while (appState.areas.some(a => (a.milestones || []).some(m => m.id === id))) id++;
            return id;
        }
        // Recompute Missed, goal links and statuses; runs before every render
        function msSync() {
            const snap = () => JSON.stringify([appState.areas.map(a => a.milestones), appState.odysseyGoals.map(g => [g.milestoneId, g.milestoneIds])]);
            const before = snap();
            appState.areas.forEach(area => {
                const list = areaMilestones(area);
                msActive(area).filter(msPastDue).forEach(m => {
                    const linked = msGoals(area, m);
                    m.snapshot = linked.map(g => ({ title: g.title, done: msGoalDone(g) }));
                    linked.filter(g => !msGoalDone(g)).forEach(g => setGoalMsIds(g, goalMsIds(g).filter(x => x !== String(m.id))));
                    m.missed = true;
                    list.splice(list.indexOf(m) + 1, 0, normalizeMilestone({ id: msNewId(), title: m.title + ' (แบบร่าง)', description: m.description, passCriteria: m.passCriteria, visionReview: m.visionReview, year: m.year, quarter: m.quarter, month: m.month, draft: true }));
                });
                const active = msActive(area);
                if (active.length) {
                    const activeIds = active.map(m => String(m.id)), allIds = list.map(m => String(m.id));
                    appState.odysseyGoals.forEach(g => {
                        if (g.msNone || msGoalDone(g) || !goalAreaIds(rootGoalOf(g)).includes(area.id)) return;
                        const ids = goalMsIds(g);
                        if (ids.some(x => activeIds.includes(x))) return;
                        setGoalMsIds(g, ids.filter(x => !allIds.includes(x)).concat(activeIds[0]));
                    });
                }
                list.forEach(m => {
                    normalizeMilestone(m);
                    if (m.draft || m.achieved || m.missed) return;
                    const linked = msGoals(area, m);
                    if (linked.length && linked.every(msGoalDone)) m.status = 'pending';
                    else if (m !== active[0]) m.status = 'upcoming';
                    else m.status = m.year && m.title && m.description && linked.length ? 'current' : 'planning';
                });
            });
            if (snap() !== before) saveQuiet();
        }
        function msFutureAge(years) {
            const age = appState.profile ? appState.profile.age : null;
            if (age === null || age === undefined || years === null || years === undefined) return null;
            return Number(age) + Number(years);
        }
        function msFind(areaId, id) {
            const area = appState.areas.find(a => a.id === areaId);
            return { area, m: area && areaMilestones(area).find(x => x.id === id) };
        }
        function msCommit() { saveQuiet(); renderCurrentWorkspace(); }
        function msMonthOptions(sel) { return '<option value="">ไม่ระบุ</option>' + overviewMonthNamesFull.map((n, i) => `<option value="${i + 1}" ${sel === i + 1 ? 'selected' : ''}>${n}</option>`).join(''); }
        function msQuarterOptions(sel) { return '<option value="">ไม่ระบุ</option>' + [1, 2, 3, 4].map(q => `<option value="${q}" ${sel === q ? 'selected' : ''}>Q${q}</option>`).join(''); }

        // --- Review after a Milestone + linked note in the Area's Notes tab ---
        const MS_VISION_Q = 'ทิศทางที่กำลังเดินอยู่ยังตรงกับ Ultimate Goal ไหม หรือความสนใจ/บริบทชีวิตเปลี่ยนแล้ว (หากยังยึด Vision เดิม ให้ระบุช่องว่าง Gap ระหว่างจุดยืนตอนนี้กับ Vision)';
        const MS_REVIEW = [['worked', 'อะไรทำแล้วเวิร์ก'], ['stuck', 'อะไรติดขัดหรือใช้เวลามากกว่าที่คาด'], ['fun', 'งานส่วนไหนที่ทำแล้วสนุก'], ['drain', 'งานไหนที่สูบพลัง'], ['lesson', 'บทเรียนสำคัญหรือข้อคิดที่ได้'], ['next', 'Milestone ต่อมายังสมเหตุสมผลไหม']];
        function msCheckCount(m) { return MS_REVIEW.filter(([k]) => (m.checks || {})[k]).length; }
        function msSyncNote(area, m) {
            if (m.draft) return;
            const answers = MS_REVIEW.filter(([k]) => (m.review || {})[k] || (m.checks || {})[k])
                .map(([k, q]) => `${(m.checks || {})[k] ? '☑' : '☐'} ${q}\n${(m.review || {})[k] || '-'}`);
            const notes = notesOf(area);
            let note = notes.find(n => n.msId === m.id);
            if (!note && !m.visionReview && !answers.length) return;
            if (!note) {
                let id = Date.now();
                while (notes.some(n => n.id === id)) id++;
                note = { id: id, msId: m.id };
                notes.unshift(note);
            }
            note.title = 'ทบทวน: ' + m.title;
            note.body = [m.passCriteria && 'เกณฑ์ผ่าน\n' + m.passCriteria, m.visionReview && 'ทบทวนทิศทางเทียบกับ Vision\n' + m.visionReview].concat(answers).filter(Boolean).join('\n\n');
        }
        function msReviewInput(areaId, id, key, el) {
            const { area, m } = msFind(areaId, id);
            if (!m || !m.achieved) return;
            if (el.type === 'checkbox') {
                m.checks = Object.assign({}, m.checks, { [key]: el.checked });
                document.querySelectorAll('.ms-check-count').forEach(x => x.textContent = msCheckCount(m) + '/' + MS_REVIEW.length);
            } else m.review = Object.assign({}, m.review, { [key]: el.value });
            msSyncNote(area, m);
            saveQuietDebounced();
        }

        // --- Add Milestone modal (2 steps) ---
        function openMsModal(areaId) {
            msModalArea = areaId;
            ['ms-f-title', 'ms-f-desc', 'ms-f-years', 'ms-f-criteria', 'ms-f-vision'].forEach(i => document.getElementById(i).value = '');
            document.getElementById('ms-f-quarter').innerHTML = msQuarterOptions(null);
            document.getElementById('ms-f-month').innerHTML = msMonthOptions(null);
            msModalPreview();
            msModalStep(1);
            document.getElementById('ms-modal').classList.remove('hidden');
            document.getElementById('ms-f-title').focus();
        }
        function closeMsModal() { document.getElementById('ms-modal').classList.add('hidden'); msModalArea = null; }
        function msModalRead() {
            const n = parseInt(document.getElementById('ms-f-years').value);
            return {
                title: document.getElementById('ms-f-title').value.trim(),
                description: document.getElementById('ms-f-desc').value.trim(),
                passCriteria: document.getElementById('ms-f-criteria').value.trim(),
                visionReview: document.getElementById('ms-f-vision').value.trim(),
                year: isNaN(n) || n < 0 ? null : tlToday().getFullYear() + n,
                quarter: parseInt(document.getElementById('ms-f-quarter').value) || null,
                month: parseInt(document.getElementById('ms-f-month').value) || null
            };
        }
        function msModalPeriod(changed) {
            const q = document.getElementById('ms-f-quarter'), mo = document.getElementById('ms-f-month');
            if (changed === 'month' && mo.value) q.value = Math.ceil(mo.value / 3);
            if (changed === 'quarter' && mo.value && String(Math.ceil(mo.value / 3)) !== q.value) mo.value = '';
            msModalPreview();
        }
        function msModalPreview() {
            const d = msModalRead(), el = document.getElementById('ms-f-preview');
            if (d.year === null) { el.textContent = 'ใส่จำนวนปีเพื่อคำนวณปีเป้าหมาย'; return; }
            const age = msFutureAge(d.year - tlToday().getFullYear());
            el.textContent = `ภายใน ${msWhen(d)} (${tlFmtDate(msEnd(d))})${age !== null ? ' · อายุ ' + age + ' ปี' : ''}`;
        }
        function msModalStep(step) {
            if (step === 2) {
                const d = msModalRead();
                if (!d.title) { showToast('กรุณากรอกชื่อ Milestone'); return; }
                if (d.year === null) { showToast('กรุณาใส่จำนวนปี (0 = ภายในปีนี้)'); return; }
                document.getElementById('ms-f-summary').textContent = `${d.title} · ภายใน ${msWhen(d)}`;
            }
            [1, 2].forEach(i => document.getElementById('ms-step' + i).classList.toggle('hidden', i !== step));
            document.getElementById('ms-step-label').textContent = `ขั้นที่ ${step}/2`;
        }
        function msModalSave(draft) {
            const area = appState.areas.find(a => a.id === msModalArea);
            if (!area) return;
            const d = msModalRead();
            if (!draft && msPastDue(d)) { showToast('ช่วงเวลานี้ผ่านมาแล้ว แก้เวลาก่อน หรือบันทึกเป็นร่าง'); return; }
            const added = normalizeMilestone(Object.assign({ id: msNewId(), draft: draft }, d));
            areaMilestones(area).push(added);
            msSyncNote(area, added);
            closeMsModal();
            msCommit();
        }

        // --- Milestone actions ---
        function msCircle(areaId, id) {
            const { m } = msFind(areaId, id);
            if (!m) return;
            if (m.status === 'pending') return msAchieve(areaId, id);
            if (m.status === 'achieved') {
                if (msPastDue(m)) { showToast('เลยกำหนดแล้ว ยกเลิก Achieved ไม่ได้'); return; }
                m.achieved = false; m.done = false; m.status = 'upcoming';
                return msCommit();
            }
            if (m.status === 'draft' || m.status === 'missed') return toggleMsPanel(areaId, id);
            showToast('กด Achieved ได้เมื่อสถานะเป็น Pending Approval');
        }
        function msAchieve(areaId, id) {
            const { m } = msFind(areaId, id);
            if (!m || m.status !== 'pending') return;
            showConfirmModal(`ตรวจเกณฑ์ผ่านของ "${m.title}"\n\n${m.passCriteria || '(ยังไม่ได้บันทึกเกณฑ์ผ่าน)'}\n\nยืนยัน Achieved?`, () => {
                const { area, m } = msFind(areaId, id);
                if (!m || m.status !== 'pending') return;
                m.achieved = true;
                msEditing = { areaId: areaId, id: id }; // open the review form
                msSyncNote(area, m);
                msCommit();
            });
        }
        function msPublish(areaId, id) {
            const { m } = msFind(areaId, id);
            if (!m || !m.draft) return;
            if (!m.year || msPastDue(m)) {
                msEditing = { areaId: areaId, id: id };
                renderCurrentWorkspace();
                showToast('ตั้งเวลาเป้าหมายใหม่ก่อนเผยแพร่');
                return;
            }
            m.draft = false; m.status = 'upcoming';
            msSyncNote(msFind(areaId, id).area, m);
            msCommit();
        }
        function msSaveReason(areaId, id) {
            const { m } = msFind(areaId, id);
            const el = document.getElementById('ms-reason');
            if (!m || !el) return;
            m.missedReason = el.value.trim();
            saveData();
            renderCurrentWorkspace();
        }
        function confirmDeleteMilestone(areaId, id) {
            const { m } = msFind(areaId, id);
            if (!m || !m.draft) return;
            showConfirmModal(`ลบ Milestone "${m.title}"?`, () => deleteMilestone(areaId, id));
        }
        function deleteMilestone(areaId, id) {
            const area = appState.areas.find(a => a.id === areaId);
            if (!area) return;
            area.milestones = areaMilestones(area).filter(x => x.id !== id || !x.draft);
            if (msEditing && msEditing.id === id) msEditing = null;
            msCommit();
        }
        function toggleMsPanel(areaId, id) {
            msEditing = (msEditing && msEditing.areaId === areaId && msEditing.id === id) ? null : { areaId: areaId, id: id };
            renderCurrentWorkspace();
        }
        function setMilestoneField(areaId, id, field, el) {
            const { area, m } = msFind(areaId, id);
            if (!m || m.missed) return;
            const v = el.value, next = Object.assign({}, m);
            if (field === 'title') { if (v.trim()) next.title = v.trim(); }
            else if (field === 'description') next.description = v.trim();
            else if (field === 'passCriteria' || field === 'visionReview') next[field] = v.trim();
            else if (field === 'years') { const n = parseInt(v); if (!isNaN(n) && n >= 0) next.year = tlToday().getFullYear() + n; }
            else if (field === 'quarter') { next.quarter = parseInt(v) || null; if (next.month && Math.ceil(next.month / 3) !== next.quarter) next.month = null; }
            else if (field === 'month') { next.month = parseInt(v) || null; if (next.month) next.quarter = Math.ceil(next.month / 3); }
            const timeChanged = next.year !== m.year || next.quarter !== m.quarter || next.month !== m.month;
            if (timeChanged && !m.draft && !m.achieved && msPastDue(next)) showToast('ช่วงเวลานี้ผ่านมาแล้ว');
            else { Object.assign(m, next); msSyncNote(area, m); }
            msCommit();
        }
        function renderMilestoneStepper(area) {
            const ms = areaMilestones(area);
            const done = ms.filter(m => m.done).length;
            const published = ms.filter(m => !m.draft).length;
            const cy = tlToday().getFullYear();
            const goalRows = m => m.missed && m.snapshot ? m.snapshot : msGoals(area, m).map(g => ({ title: g.title, done: msGoalDone(g) }));
            const actionBtn = (fn, text, cls) => `<button onclick="${fn}" class="text-[10px] font-bold px-2.5 py-1 rounded-lg ${cls}">${text}</button>`;
            const steps = ms.map((m, i) => {
                const st = MS_STATUS[m.status];
                const open = msEditing && msEditing.areaId === area.id && msEditing.id === m.id;
                const args = `'${area.id}', ${m.id}`;
                const age = m.year ? msFutureAge(m.year - cy) : null;
                const meta = m.year ? `${msWhen(m)}${age !== null ? ` · อายุ ${age} ปี` : ''}` : '<span class="text-slate-300">ยังไม่ระบุปี</span>';
                const circle = m.done ? 'bg-emerald-500 border-emerald-500 text-white'
                    : m.status === 'current' ? 'bg-sky-500 border-sky-500 text-white'
                    : m.status === 'pending' ? 'bg-white border-amber-400 text-amber-600'
                    : m.status === 'missed' ? 'bg-white border-rose-300 text-rose-500'
                    : m.status === 'draft' ? 'bg-white border-dashed border-slate-300 text-slate-400'
                    : 'bg-white border-indigo-300 text-indigo-600 hover:border-indigo-500';
                const action = m.status === 'pending' ? actionBtn(`msAchieve(${args})`, 'Achieved', 'bg-emerald-600 text-white hover:bg-emerald-700')
                    : m.status === 'draft' ? actionBtn(`msPublish(${args})`, 'เผยแพร่', 'bg-indigo-600 text-white hover:bg-indigo-700')
                    : m.status === 'missed' ? actionBtn(`toggleMsPanel(${args})`, m.missedReason ? 'แก้เหตุผล' : 'Add reason', 'border border-rose-200 text-rose-600 hover:bg-rose-50')
                    : m.status === 'achieved' ? actionBtn(`toggleMsPanel(${args})`, `แบบประเมิน <span class="${open ? 'ms-check-count' : ''}">${msCheckCount(m)}/${MS_REVIEW.length}</span>`, 'border border-emerald-200 text-emerald-700 hover:bg-emerald-50')
                    : '';
                const goals = goalRows(m).map(g => `<li class="truncate ${g.done ? 'line-through text-slate-400' : ''}" title="${escapeHtml(g.title)}">• ${escapeHtml(g.title)}</li>`).join('');
                return `
                    <li class="relative flex flex-col items-center gap-1.5 w-44 shrink-0 group">
                        <span class="absolute top-4 left-[calc(50%+1.25rem)] right-[calc(-50%+1.25rem)] h-0.5 rounded ${m.done ? 'bg-emerald-400' : 'bg-slate-200'}"></span>
                        <button onclick="msCircle(${args})" title="${m.done ? 'ยกเลิก Achieved' : st.label}" class="relative z-[1] w-8 h-8 rounded-full border-2 text-xs font-bold flex items-center justify-center transition-colors ${circle}">${m.done ? '<i class="fa-solid fa-check"></i>' : i + 1}</button>
                        ${m.draft ? `<button onclick="deleteMilestone(${args})" title="ลบ" class="absolute top-0 right-3 text-slate-300 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-opacity"><i class="fa-solid fa-xmark text-[10px]"></i></button>` : ''}
                        <button onclick="toggleMsPanel(${args})" title="ดู/แก้ไขรายละเอียด" class="text-xs leading-snug break-words text-center w-full px-1 ${m.done ? 'text-slate-400 line-through' : 'text-slate-700 font-medium'} ${open ? 'text-indigo-600' : 'hover:text-indigo-600'}">${escapeHtml(m.title)}</button>
                        <span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${st.cls}">${st.label}</span>
                        <span class="text-[10px] text-slate-500 text-center">${meta}</span>
                        ${m.description ? `<p class="text-[10px] text-slate-400 text-center px-1 break-words line-clamp-2">${escapeHtml(m.description)}</p>` : ''}
                        ${goals ? `<ul class="w-full px-2 text-[10px] leading-4 text-slate-600">${goals}</ul>` : ''}
                        ${action}
                    </li>`;
            }).join('');
            const addStep = `
                    <li class="relative flex flex-col items-center gap-2 w-44 shrink-0">
                        <span class="relative z-[1] w-8 h-8 rounded-full border-2 border-dashed border-slate-300 text-slate-400 flex items-center justify-center"><i class="fa-solid fa-plus text-xs"></i></span>
                        <button onclick="openMsModal('${area.id}')" class="w-full rounded-lg border border-slate-200 p-1 text-xs text-slate-500 hover:border-indigo-500 hover:text-indigo-600">เพิ่ม Milestone</button>
                    </li>`;
            let panel = '';
            const em = msEditing && msEditing.areaId === area.id ? ms.find(x => x.id === msEditing.id) : null;
            if (em) {
                const n = em.year && em.year >= cy ? em.year - cy : null;
                const age = n === null ? null : msFutureAge(n);
                const lbl = 'block text-[11px] font-bold text-slate-500 mb-1';
                const inp = 'w-full rounded-lg border border-slate-200 p-2 text-sm text-slate-700 focus:outline-none focus:border-indigo-500';
                const set = f => `onchange="setMilestoneField('${area.id}', ${em.id}, '${f}', this)"`;
                const body = em.missed ? `
                        <div class="text-xs text-slate-600 space-y-1">
                            <p class="text-sm font-semibold text-slate-700">${escapeHtml(em.title)}</p>
                            <p>ภายใน ${msWhen(em)} · ข้อมูลถูกล็อก</p>
                            ${em.description ? `<p class="text-slate-500">${escapeHtml(em.description)}</p>` : ''}
                            ${em.passCriteria ? `<p class="whitespace-pre-line"><b>เกณฑ์ผ่าน:</b> ${escapeHtml(em.passCriteria)}</p>` : ''}
                            ${em.visionReview ? `<p class="whitespace-pre-line"><b>ทบทวนทิศทาง:</b> ${escapeHtml(em.visionReview)}</p>` : ''}
                        </div>
                        <div><label class="${lbl}">เหตุผลที่พลาด</label><textarea id="ms-reason" rows="2" class="${inp} resize-y">${escapeHtml(em.missedReason || '')}</textarea></div>
                        ${actionBtn(`msSaveReason('${area.id}', ${em.id})`, em.missedReason ? 'บันทึกเหตุผล' : 'Add reason', 'bg-indigo-600 text-white hover:bg-indigo-700')}` : `
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <div class="md:col-span-2"><label class="${lbl}">ชื่อ Milestone</label><input type="text" value="${escapeHtml(em.title)}" ${set('title')} class="${inp}"></div>
                            <div class="md:col-span-2"><label class="${lbl}">คำอธิบาย</label><textarea rows="2" ${set('description')} class="${inp} resize-y">${escapeHtml(em.description)}</textarea></div>
                            <div><label class="${lbl}">อีกกี่ปีนับจากปัจจุบัน</label><div class="flex items-center gap-2"><span class="text-sm text-slate-400">+</span><input type="number" min="0" value="${n === null ? '' : n}" placeholder="เช่น 3" ${set('years')} class="${inp}"><span class="text-sm text-slate-400 shrink-0">ปี</span></div></div>
                            <div><label class="${lbl}">ปีเป้าหมาย / อายุ (อัตโนมัติ)</label><div class="${inp} bg-slate-50">${em.year || '-'}${age !== null ? ` · อายุ ${age} ปี` : ''}</div></div>
                            <div><label class="${lbl}">ไตรมาส</label><select ${set('quarter')} class="${inp}">${msQuarterOptions(em.quarter)}</select></div>
                            <div><label class="${lbl}">เดือน</label><select ${set('month')} class="${inp}">${msMonthOptions(em.month)}</select></div>
                            <div class="md:col-span-2"><label class="${lbl}">เกณฑ์ผ่าน (Pass Criteria)</label><textarea rows="2" ${set('passCriteria')} class="${inp} resize-y">${escapeHtml(em.passCriteria)}</textarea></div>
                            <div class="md:col-span-2"><label class="${lbl}">ทบทวนทิศทางเทียบกับ Vision</label><p class="text-[11px] text-slate-400 mb-1">${MS_VISION_Q}</p><textarea rows="3" ${set('visionReview')} class="${inp} resize-y">${escapeHtml(em.visionReview)}</textarea></div>
                        </div>
                        ${em.achieved ? `<div class="border-t border-slate-100 pt-3 space-y-3">
                            <p class="text-xs font-bold text-emerald-700">Checklist ทบทวนหลังจบ <span class="ms-check-count">${msCheckCount(em)}/${MS_REVIEW.length}</span></p>
                            ${MS_REVIEW.map(([k, q]) => `<div>
                                <label class="flex items-center gap-2 ${lbl}"><input type="checkbox" ${(em.checks || {})[k] ? 'checked' : ''} onchange="msReviewInput('${area.id}', ${em.id}, '${k}', this)" class="rounded text-indigo-600 w-3.5 h-3.5">${q}</label>
                                <textarea rows="2" oninput="msReviewInput('${area.id}', ${em.id}, '${k}', this)" class="${inp} resize-y">${escapeHtml((em.review || {})[k] || '')}</textarea>
                            </div>`).join('')}
                            <p class="text-[11px] text-slate-400">บันทึกอัตโนมัติ และแสดงในแท็บ Notes ของ Area นี้</p>
                        </div>` : ''}
                        ${em.draft ? `<div class="flex items-center gap-2">${actionBtn(`msPublish('${area.id}', ${em.id})`, 'เผยแพร่', 'bg-indigo-600 text-white hover:bg-indigo-700')}${actionBtn(`confirmDeleteMilestone('${area.id}', ${em.id})`, 'ลบ Milestone', 'border border-rose-200 text-rose-600 hover:bg-rose-50')}</div>` : ''}`;
                panel = `
                    <div class="rounded-xl border border-indigo-200 p-4 space-y-3">
                        <div class="flex items-center justify-between">
                            <p class="text-xs font-bold text-indigo-600">รายละเอียด Milestone</p>
                            <button onclick="toggleMsPanel('${area.id}', ${em.id})" class="text-slate-400 hover:text-slate-600 text-xs"><i class="fa-solid fa-xmark"></i></button>
                        </div>
                        ${body}
                    </div>`;
            }
            return `
                <div class="space-y-1.5">
                    <div class="flex items-center justify-between">
                        <label class="block text-xs font-bold text-slate-700">Milestones</label>
                        ${published ? `<span class="text-[11px] text-slate-400">${done}/${published} Achieved</span>` : ''}
                    </div>
                    <div class="rounded-xl border border-slate-200 p-4 overflow-x-auto">
                        <ol class="flex items-start min-w-max">${steps}${addStep}</ol>
                    </div>
                    ${panel}
                </div>`;
        }

        function renderAreaVisionBox(area) {
            const field = (label, key, ph, rows) => `
                <div class="space-y-1.5">
                    <label class="block text-xs font-bold text-slate-700">${label}</label>
                    <textarea rows="${rows}" oninput="areaTextInput('${area.id}', '${key}', this)" placeholder="${ph}" class="w-full rounded-xl border border-slate-200 p-3 text-sm text-slate-700 placeholder-slate-300 focus:outline-none focus:border-indigo-500 resize-y">${escapeHtml(area[key] || '')}</textarea>
                </div>`;
            return `
                <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-5">
                    <div class="flex items-center gap-2">
                        <i class="fa-solid fa-eye text-violet-500 text-sm"></i>
                        <h4 class="text-sm font-bold text-violet-700">Vision</h4>
                    </div>
                    ${field('ภาพในอนาคตของด้านนี้', 'visionText', 'บรรยายภาพที่อยากให้ด้านนี้เป็นในอนาคต...', 8)}
                    ${field('Ultimate Goal', 'ultimateGoalText', 'เป้าหมายสูงสุดของด้านนี้...', 4)}
                    ${field('What would failing at the Ultimate goal look like?', 'failureText', 'ถ้าทำเป้าหมายสูงสุดนี้ไม่สำเร็จ ภาพจะเป็นอย่างไร...', 3)}
                    ${field('Why this goal is important to me', 'whyImportantText', 'เหตุผลที่เป้าหมายนี้สำคัญกับฉัน...', 3)}
                    ${renderMilestoneStepper(area)}
                </div>`;
        }
        // --- Notes (shared by Area pages and Goal pages) ---
        let noteSel = {};
        function noteOwner(type, id) {
            return type === 'goal' ? appState.odysseyGoals.find(g => String(g.id) === String(id)) : appState.areas.find(a => a.id === id);
        }
        function notesOf(owner) {
            if (!Array.isArray(owner.notes)) owner.notes = [];
            return owner.notes;
        }

        // --- Trash (restorable deletes: Goal / Sub Goal / Task / Note) ---
        const TRASH_LIMIT = 100;
        const TRASH_TYPE = { goal: ['fa-bullseye', 'Goal'], subgoal: ['fa-diagram-project', 'Sub Goal'], task: ['fa-list-check', 'Task'], note: ['fa-note-sticky', 'โน้ต'] };
        function trashList() { if (!Array.isArray(appState.trash)) appState.trash = []; return appState.trash; }
        function trashPush(item) {
            const list = trashList();
            list.unshift(Object.assign({ tid: Date.now() * 1000 + Math.floor(Math.random() * 1000), deletedAt: Date.now() }, item));
            if (list.length > TRASH_LIMIT) list.length = TRASH_LIMIT;
        }
        function updateTrashBadge() {
            const n = trashList().length;
            document.querySelectorAll('.trash-badge').forEach(el => { el.textContent = n > 99 ? '99+' : String(n); el.style.display = n ? 'flex' : 'none'; });
        }
        function openTrashModal() { renderTrashModal(); document.getElementById('trash-modal').classList.remove('hidden'); }
        function closeTrashModal() { document.getElementById('trash-modal').classList.add('hidden'); }
        function renderTrashModal() {
            const list = trashList();
            const box = document.getElementById('trash-list');
            if (!box) return;
            document.getElementById('trash-empty-btn').style.display = list.length ? '' : 'none';
            if (!list.length) { box.innerHTML = '<p class="text-sm text-slate-400 text-center py-10">ถังขยะว่างเปล่า</p>'; updateTrashBadge(); return; }
            box.innerHTML = list.map(it => {
                const ty = TRASH_TYPE[it.type] || ['fa-file', it.type];
                const d = new Date(it.deletedAt).toLocaleDateString('th-TH', { day: 'numeric', month: 'short' });
                const extra = it.type === 'goal' || it.type === 'subgoal' ? (it.data.goals.length > 1 ? ` · พร้อม Sub Goal ${it.data.goals.length - 1}` : '') + (it.data.tasks.length ? ` · Task ${it.data.tasks.length}` : '') : '';
                return `<div class="flex items-center gap-3 rounded-xl border border-slate-200 px-3 py-2">
                    <i class="fa-solid ${ty[0]} text-slate-400 text-sm w-4 text-center"></i>
                    <div class="min-w-0 flex-1"><p class="text-sm font-medium text-slate-800 truncate">${escapeHtml(it.title || 'ไม่มีชื่อ')}</p><p class="text-[11px] text-slate-400">${ty[1]} · ลบเมื่อ ${d}${extra}</p></div>
                    <button onclick="trashRestore(${it.tid})" class="text-xs font-semibold text-indigo-600 hover:underline shrink-0">กู้คืน</button>
                    <button onclick="trashPurge(${it.tid})" class="text-slate-300 hover:text-rose-600 p-1 shrink-0" title="ลบถาวร"><i class="fa-solid fa-xmark text-xs"></i></button>
                </div>`;
            }).join('');
            updateTrashBadge();
        }
        function trashRestore(tid) {
            const it = trashList().find(x => x.tid === tid);
            if (!it) return;
            const d = it.data;
            if (it.type === 'goal' || it.type === 'subgoal') {
                if (d.goals.some(g => appState.odysseyGoals.some(x => String(x.id) === String(g.id)))) { showToast('มีรายการนี้อยู่แล้ว'); return; }
                d.goals.forEach(g => appState.odysseyGoals.push(g));
                const root = d.goals.find(g => String(g.id) === String(d.rootId));
                if (d.parentId !== null && root) {
                    const par = appState.odysseyGoals.find(g => String(g.id) === String(d.parentId));
                    if (par) {
                        const arr = Array.isArray(par.subGoalIds) ? par.subGoalIds.slice() : [];
                        if (!arr.some(x => String(x) === String(root.id))) arr.splice(d.index >= 0 ? Math.min(d.index, arr.length) : arr.length, 0, root.id);
                        par.subGoalIds = arr;
                    } else {
                        delete root.parentGoalId;
                        root.areaIds = (d.areaIds || []).slice();
                        root.areaId = root.areaIds[0] || '';
                    }
                }
                d.tasks.forEach(t => { if (!appState.areaTasks.some(x => x.id === t.id)) appState.areaTasks.push(t); });
            } else if (it.type === 'task') {
                if (appState.areaTasks.some(x => x.id === d.id)) { showToast('มีรายการนี้อยู่แล้ว'); return; }
                if (d.goalId && !appState.odysseyGoals.some(g => String(g.id) === String(d.goalId))) d.goalId = '';
                appState.areaTasks.push(d);
            } else if (it.type === 'note') {
                const owner = noteOwner(d.ownerType, d.ownerId);
                if (!owner) { showToast('กู้คืนไม่ได้ เพราะเจ้าของโน้ตถูกลบไปแล้ว'); return; }
                notesOf(owner).unshift(d.note);
            }
            appState.trash = trashList().filter(x => x.tid !== tid);
            saveData();
            renderSidebarAreas();
            renderCurrentWorkspace();
            renderTrashModal();
        }
        function trashPurge(tid) {
            showConfirmModal('ลบรายการนี้ถาวร? กู้คืนไม่ได้อีก', () => {
                appState.trash = trashList().filter(x => x.tid !== tid);
                saveData();
                renderTrashModal();
            });
        }
        function emptyTrash() {
            if (!trashList().length) return;
            showConfirmModal('ล้างถังขยะทั้งหมดถาวร? กู้คืนไม่ได้อีก', () => {
                appState.trash = [];
                saveData();
                renderTrashModal();
            });
        }
        function deleteNote(type, id, noteId) {
            const owner = noteOwner(type, id);
            if (!owner) return;
            const arr = notesOf(owner);
            const idx = arr.findIndex(n => n.id === noteId);
            if (idx < 0) return;
            const note = arr.splice(idx, 1)[0];
            trashPush({ type: 'note', title: (note.title || '').trim() || 'โน้ตไม่มีชื่อ', data: { ownerType: type, ownerId: String(id), note: note } });
            delete noteSel[type + ':' + id];
            saveData();
            updateTrashBadge();
            renderCurrentWorkspace();
        }
        function selectNote(type, id, noteId) {
            noteSel[type + ':' + id] = noteId;
            renderCurrentWorkspace();
        }
        function addNote(type, id) {
            const owner = noteOwner(type, id);
            if (!owner) return;
            const note = { id: Date.now(), title: '', body: '' };
            notesOf(owner).unshift(note);
            noteSel[type + ':' + id] = note.id;
            saveQuiet();
            renderCurrentWorkspace();
            setTimeout(() => { const t = document.getElementById('note-title'); if (t) t.focus(); }, 0);
        }
        function noteInput(type, id, noteId, field, el) {
            const owner = noteOwner(type, id);
            const note = owner && notesOf(owner).find(n => n.id === noteId);
            if (!note) return;
            note[field] = el.value;
            if (field === 'title') {
                const lbl = document.getElementById('note-label-' + noteId);
                if (lbl) { lbl.textContent = el.value.trim() || 'ไม่มีชื่อ'; lbl.classList.toggle('text-slate-400', !el.value.trim()); }
            }
            saveQuietDebounced();
        }
        function renderNotesBox(type, owner) {
            const notes = notesOf(owner);
            const key = type + ':' + owner.id;
            let sel = notes.find(n => n.id === noteSel[key]);
            if (!sel && notes.length) { sel = notes[0]; noteSel[key] = sel.id; }
            const items = notes.map(n => `
                <button onclick="selectNote('${type}', '${owner.id}', ${n.id})" class="w-full text-left px-3 py-2 rounded-lg text-xs transition-colors ${sel && sel.id === n.id ? 'bg-indigo-50 text-indigo-700 font-semibold' : 'text-slate-600 hover:bg-slate-50'}">
                    <span id="note-label-${n.id}" class="block truncate ${n.title.trim() ? '' : 'text-slate-400'}">${escapeHtml(n.title.trim() || 'ไม่มีชื่อ')}</span>
                </button>`).join('');
            const editor = sel ? `
                <div class="flex items-start gap-2"><input id="note-title" type="text" value="${escapeHtml(sel.title)}" placeholder="Title" ${sel.msId ? 'readonly' : ''} oninput="noteInput('${type}', '${owner.id}', ${sel.id}, 'title', this)" class="flex-1 min-w-0 bg-transparent border-0 p-0 text-xl font-bold text-slate-900 placeholder-slate-300 focus:outline-none focus:ring-0"><button onclick="deleteNote('${type}', '${owner.id}', ${sel.id})" title="ย้ายโน้ตไปถังขยะ" class="text-slate-300 hover:text-rose-600 p-1.5 shrink-0"><i class="fa-solid fa-trash-can text-sm"></i></button></div>
                ${sel.msId ? '<p class="text-[11px] text-slate-400">ลิงก์จาก Milestone · แก้ไขที่แท็บ Vision</p>' : ''}
                <textarea placeholder="Description" ${sel.msId ? 'readonly' : ''} oninput="noteInput('${type}', '${owner.id}', ${sel.id}, 'body', this)" class="w-full flex-1 min-h-[20rem] resize-none bg-transparent border-0 p-0 text-sm text-slate-700 placeholder-slate-300 focus:outline-none focus:ring-0">${escapeHtml(sel.body)}</textarea>`
                : `<p class="text-sm text-slate-400 m-auto">ยังไม่มีโน้ต กดปุ่ม + เพื่อสร้างโน้ตใหม่</p>`;
            return `
                <div class="bg-white rounded-2xl border border-slate-200 shadow-sm flex min-h-[28rem] overflow-hidden">
                    <div class="w-56 shrink-0 border-r border-slate-100 p-3 space-y-2">
                        <div class="flex items-center justify-between px-1">
                            <span class="text-xs font-bold text-slate-700"><i class="fa-solid fa-note-sticky text-amber-500 mr-1.5"></i>โน้ต</span>
                            <button onclick="addNote('${type}', '${owner.id}')" title="โน้ตใหม่" class="w-7 h-7 rounded-lg bg-indigo-50 text-indigo-600 hover:bg-indigo-100 flex items-center justify-center transition-colors"><i class="fa-solid fa-plus text-xs"></i></button>
                        </div>
                        <div class="space-y-0.5">${items || '<p class="text-xs text-slate-400 px-2 py-2">ยังไม่มีโน้ต</p>'}</div>
                    </div>
                    <div class="flex-1 min-w-0 p-5 flex flex-col gap-3">${editor}</div>
                </div>`;
        }

        function areaMilestoneSideHtml(area) {
            const all = areaMilestones(area).filter(m => !m.draft), [cur, next] = msActive(area);
            const goalPct = g => msGoalDone(g) ? 100 : goalAdd(g, goalTasks(g).length ? goalTasks(g).filter(t => t.completed).length / goalTasks(g).length * 100 : 0);
            const linked = cur ? msGoals(area, cur) : [];
            const pct = linked.length ? Math.round(linked.reduce((n, g) => n + goalPct(g), 0) / linked.length) : 0;
            return `<div class="min-w-0 space-y-2 border-t md:border-t-0 md:border-l border-slate-200 pt-4 md:pt-0 md:pl-5">
                <p class="text-[11px] font-bold text-slate-500 uppercase tracking-wider"><i class="fa-solid fa-flag mr-1 text-${area.color}-500"></i>Current milestone</p>
                ${cur ? `<div class="flex items-center justify-between gap-2"><p class="text-sm font-bold text-slate-900 truncate">${escapeHtml(cur.title)}</p><span class="text-xs font-bold text-${area.color}-600">${pct}%</span></div>
                <div class="h-1.5 rounded-full bg-slate-100 overflow-hidden"><div class="h-full bg-${area.color}-500" style="width:${pct}%"></div></div>` : '<p class="text-sm text-slate-400">ยังไม่มี Milestone ปัจจุบัน</p>'}
                <p class="text-xs text-slate-500 truncate">Next milestone: ${next ? escapeHtml(next.title) : '-'}</p>
                <p class="text-xs font-semibold text-slate-600">ทำ Milestone ไป ${all.filter(m => m.achieved).length}/${all.length} อันแล้ว</p>
            </div>`;
        }
        function renderAreaDetailView(area) {
            const areaGoals = appState.odysseyGoals
                .filter(g => goalInArea(g, area.id))
                .sort((a, b) => (a.status === 'completed' ? 1 : 0) - (b.status === 'completed' ? 1 : 0));
            const coreGoals = areaGoals.filter(g => g.isCoreGoal);
            const planGoals = areaGoals.filter(g => !g.isCoreGoal);

            const areaTabs = [['overview', 'Overview'], ['vision', 'Vision'], ['roadmap', 'Roadmap'], ['tasks', 'Tasks'], ['notes', 'Notes']];
            const areaTab = areaTabState[area.id] || 'overview';
            const showAllDone = areaShowCompleted[area.id + ':core'] !== false;
            const areaTopBar = `
                <div class="grid grid-cols-[1fr_auto_1fr] items-center gap-3 bg-white rounded-2xl border border-slate-200 shadow-sm px-2.5 py-1">
                    <div class="justify-self-start min-w-0">
                        <button onclick="switchTab('area-main')" class="flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-indigo-600 px-2 py-1 rounded-lg hover:bg-slate-50 transition-colors max-w-full">
                            <i class="fa-solid fa-arrow-left text-[10px] shrink-0"></i><span class="truncate">${escapeHtml(area.name)}</span>
                        </button>
                    </div>
                    <div class="flex bg-slate-100 rounded-lg p-0.5 gap-0.5 overflow-x-auto">
                        ${areaTabs.map(([id, label]) => `<button onclick="setAreaTab('${area.id}', '${id}')" class="px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap ${areaTab === id ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}">${label}</button>`).join('')}
                    </div>
                    <div class="justify-self-end relative">
                        <button onclick="toggleAreaActionMenu()" class="w-7 h-7 rounded-lg text-slate-500 hover:bg-slate-100 flex items-center justify-center text-xs" title="เมนู"><i class="fa-solid fa-ellipsis-vertical"></i></button>
                        ${areaActionMenuOpen ? `
                        <button onclick="toggleAreaActionMenu()" class="fixed inset-0 z-10 cursor-default" aria-label="ปิดเมนู"></button>
                        <div class="absolute right-0 top-full mt-1 w-52 bg-white border border-slate-200 rounded-xl shadow-lg z-20 py-1">
                            <button onclick="toggleShowCompletedAll('${area.id}')" class="w-full text-left px-4 py-1.5 text-xs text-slate-700 hover:bg-slate-50 flex items-center justify-between gap-3">
                                <span class="flex items-center gap-2"><i class="fa-regular fa-eye text-xs text-slate-400 w-4"></i>Show Completed</span>
                                <span class="relative inline-block w-8 h-[18px] rounded-full shrink-0 transition-colors ${showAllDone ? 'bg-emerald-500' : 'bg-slate-300'}"><span class="absolute top-[2px] ${showAllDone ? 'left-[16px]' : 'left-[2px]'} w-[14px] h-[14px] bg-white rounded-full transition-all"></span></span>
                            </button>
                            <button class="w-full text-left px-4 py-1.5 text-xs text-slate-700 hover:bg-slate-50 flex items-center gap-2"><i class="fa-solid fa-pen text-xs text-slate-400 w-4"></i>Edit Area</button>
                            <button class="w-full text-left px-4 py-1.5 text-xs text-slate-700 hover:bg-slate-50 flex items-center gap-2"><i class="fa-regular fa-star text-xs text-slate-400 w-4"></i>Favorite</button>
                            <button class="w-full text-left px-4 py-1.5 text-xs text-slate-700 hover:bg-slate-50 flex items-center gap-2"><i class="fa-solid fa-box-archive text-xs text-slate-400 w-4"></i>Archive</button>
                        </div>` : ''}
                    </div>
                </div>`;

            let html = `
                <div class="w-full pb-12 space-y-[5px]">
                    ${areaTopBar}
                    <div class="flex items-start gap-6 w-full">
                    <div class="flex-1 min-w-0 space-y-[5px]">`;
            let infoHtml = `
                    <div class="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-sm grid md:grid-cols-2 items-center gap-5">
                        <div class="flex items-center space-x-4 min-w-0">
                            <div class="w-14 h-14 rounded-2xl bg-${area.color}-50 text-${area.color}-600 flex items-center justify-center text-2xl shrink-0">
                                <i class="fa-solid ${area.icon}"></i>
                            </div>
            `;
            if (areaEditingId === area.id) {
                infoHtml += `
                            <div class="flex-1 space-y-2">
                                <input id="area-edit-name" type="text" value="${escapeHtml(area.name)}" class="w-full rounded-lg border border-slate-200 p-2 text-sm font-bold focus:outline-none focus:border-indigo-500" placeholder="ชื่อด้าน">
                                <textarea id="area-edit-desc" rows="2" class="w-full rounded-lg border border-slate-200 p-2 text-xs focus:outline-none focus:border-indigo-500" placeholder="คำอธิบายด้านนี้">${escapeHtml(area.description || '')}</textarea>
                                <div class="flex items-center gap-2">
                                    <button onclick="saveAreaEdit('${area.id}')" class="text-xs bg-indigo-600 text-white px-3 py-1.5 rounded-lg font-semibold hover:bg-indigo-700">บันทึก</button>
                                    <button onclick="toggleAreaEdit('${area.id}')" class="text-xs text-slate-500 px-3 py-1.5 rounded-lg hover:bg-slate-100">ยกเลิก</button>
                                </div>
                            </div>
                `;
            } else {
                infoHtml += `
                            <div class="min-w-0">
                                <div class="flex items-center gap-2">
                                    <h3 class="text-xl font-bold text-slate-900 truncate">${escapeHtml(area.name)}</h3>
                                    <button onclick="toggleAreaEdit('${area.id}')" class="text-slate-300 hover:text-indigo-600 shrink-0" title="แก้ไขชื่อ/คำอธิบาย"><i class="fa-solid fa-pen text-xs"></i></button>
                                </div>
                                <p class="text-xs text-slate-500">${escapeHtml(area.description || 'จัดการเป้าหมายและ Task เฉพาะด้านนี้โดยละเอียด')}</p>
                            </div>
                `;
            }
            infoHtml += `
                        </div>
                        ${areaMilestoneSideHtml(area)}
                    </div>

            `;

            const TASK_TYPE_LABEL = { 'burden': 'ภาระ', 'life-goal': 'เป้าหมายชีวิต', 'personal': 'ความต้องการส่วนตัว', 'responsibility': 'ความรับผิดชอบ/หน้าที่' };
            const LEVEL_LABEL = { low: 'ต่ำ', medium: 'ปานกลาง', high: 'สูง', none: 'ไม่มี', easy: 'ต่ำ', hard: 'สูง' };

            function goalRowsHtml(list) {
                let html = '';
                list.forEach(goal => {
                    const stepsTotal = goalTasks(goal).length;
                    const stepsDone = goalTasks(goal).filter(s => s.completed).length;
                    const pct = goal.status === 'completed' ? 100 : goalAdd(goal, stepsTotal > 0 ? Math.round((stepsDone / stepsTotal) * 100) : 0);
                    const sBadge = goalStatusBadge(goal);
                    const otherAreas = goalAreaIds(goal).filter(id => id !== area.id).map(id => appState.areas.find(a => a.id === id)).filter(Boolean);
                    html += `
                                <tr id="goal-card-${goal.id}" class="border-b border-slate-100 hover:bg-slate-50/60 scroll-mt-6">
                                    <td class="py-2.5 px-3 max-w-[18rem]">
                                        <button onclick="openGoalDetailPage(${goal.id})" class="text-left font-semibold text-slate-800 hover:text-indigo-600 ${goal.status === 'completed' ? 'line-through text-slate-400' : ''}">${escapeHtml(goal.title)}</button>
                                        ${otherAreas.map(a => `<span class="ml-1 text-[10px] px-1.5 py-0.5 rounded bg-${a.color}-50 text-${a.color}-700 border border-${a.color}-200">${escapeHtml(a.name)}</span>`).join('')}
                                    </td>
                                    <td class="py-2.5 px-3 text-xs text-slate-600 whitespace-nowrap">${TASK_TYPE_LABEL[goal.taskType] || '-'}</td>
                                    <td class="py-2.5 px-3 text-xs text-slate-500 whitespace-nowrap">${formatDateRange(goal.startDate, goal.endDate)}</td>
                                    <td class="py-2.5 px-3 text-xs text-slate-600 whitespace-nowrap">${impText(goal.importance, LEVEL_LABEL)}</td>
                                    <td class="py-2.5 px-3"><span class="text-[10px] font-semibold px-2 py-0.5 rounded-full whitespace-nowrap ${sBadge.cls}">${sBadge.label}</span></td>
                                    <td class="py-2.5 px-3">
                                        <div class="flex items-center gap-2">
                                            <div class="w-20 bg-slate-100 rounded-full h-1.5 overflow-hidden"><div class="bg-${area.color}-500 h-1.5 rounded-full" style="width:${pct}%"></div></div>
                                            <span class="text-xs font-semibold text-slate-600 w-9 text-right">${pct}%</span>
                                        </div>
                                    </td>
                                    <td class="py-2.5 px-3 whitespace-nowrap text-right">
                                        <button onclick="deleteGoal(${goal.id})" class="text-slate-300 hover:text-rose-600" title="ลบ"><i class="fa-solid fa-trash text-xs"></i></button>
                                    </td>
                                </tr>
                    `;
                });
                return html;
            }
            const GOAL_TABLE_OPEN = `                    <div class="overflow-x-auto">
                        <table class="w-full text-sm">
                            <thead>
                                <tr class="border-b border-slate-200 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                                    <th class="py-2.5 px-3">ชื่อเป้าหมาย</th>
                                    <th class="py-2.5 px-3">ประเภทงาน</th>
                                    <th class="py-2.5 px-3">วันที่</th>
                                    <th class="py-2.5 px-3">สำคัญ</th>
                                    <th class="py-2.5 px-3">สถานะ</th>
                                    <th class="py-2.5 px-3">ความคืบหน้า</th>
                                    <th class="py-2.5 px-3"></th>
                                </tr>
                            </thead>
                            <tbody>
                `;
            const GOAL_TABLE_CLOSE = `</tbody></table></div>`;

            function boxTools(key, plusHtml) {
                return `<div class="relative flex items-center gap-1.5">${plusHtml}</div>`;
            }
            function groupBox(headerHtml, inner) {
                return `
                    <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-5">
                        ${headerHtml}
                        ${inner}
                    </div>`;
            }
            function goalGroupHtml(list, key, emptyAll) {
                if (list.length === 0) return `<p class="text-sm text-slate-400 text-center py-4">${emptyAll}</p>`;
                const pending = list.filter(g => g.status !== 'completed');
                const done = list.filter(g => g.status === 'completed');
                const k = area.id + ':' + key + ':done';
                const collapsed = !!areaTableCollapsed[k];
                const showDone = areaShowCompleted[area.id + ':' + key] !== false;
                const doneHeader = `
                    <tr><td colspan="7" class="${pending.length > 0 ? 'pt-4 border-t border-slate-100' : 'pt-1'} pb-1 px-3">
                        <button onclick="toggleAreaTable('${k}')" class="flex items-center gap-2 text-left select-none">
                            <i class="fa-solid fa-chevron-${collapsed ? 'right' : 'down'} text-[10px] text-slate-400 w-3"></i>
                            <span class="text-xs font-bold text-emerald-600">เสร็จแล้ว</span>
                            <span class="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-emerald-50 text-emerald-600">${done.length}</span>
                        </button>
                    </td></tr>`;
                const doneBody = collapsed ? '' : (done.length === 0
                    ? `<tr><td colspan="7" class="px-8 py-1 text-xs text-slate-400">ยังไม่มีเป้าหมายที่เสร็จแล้ว</td></tr>`
                    : goalRowsHtml(done));
                const emptyPendingRow = (pending.length === 0 && !showDone) ? `<tr><td colspan="7" class="px-3 py-2 text-xs text-slate-400">ไม่มีเป้าหมายที่ยังไม่เสร็จ</td></tr>` : '';
                return GOAL_TABLE_OPEN + goalRowsHtml(pending) + emptyPendingRow + (showDone ? doneHeader + doneBody : '') + GOAL_TABLE_CLOSE;
            }

            const coreBoxHtml = groupBox(`
                <div class="flex items-center justify-between gap-2">
                    <div class="flex items-center gap-2">
                        <i class="fa-solid fa-star text-amber-500 text-sm"></i>
                        <button onclick="setAreaTab('${area.id}', 'roadmap')" title="ไปหน้า Roadmap" class="text-sm font-bold text-amber-700 hover:underline">Core Goal</button>
                    </div>
                    ${boxTools('core', `<button onclick="openAreaCoreGoalModal('${area.id}')" title="เพิ่ม Core Goal" class="w-7 h-7 rounded-lg bg-amber-50 text-amber-600 hover:bg-amber-100 flex items-center justify-center shrink-0 transition-colors"><i class="fa-solid fa-plus text-xs"></i></button>`)}
                </div>`, goalGroupHtml(coreGoals, 'core', 'ยังไม่มี Core Goal ในด้านนี้'));

            const planBoxHtml = groupBox(`
                <div class="flex items-center justify-between gap-2">
                    <div class="flex items-center gap-2">
                        <i class="fa-solid fa-route text-indigo-500 text-sm"></i>
                        <button onclick="setAreaTab('${area.id}', 'roadmap')" title="ไปหน้า Roadmap" class="text-sm font-bold text-indigo-700 hover:underline">Plan Goal</button>
                    </div>
                    ${boxTools('plan', `<button onclick="openAreaPlanGoalModal('${area.id}')" title="เพิ่ม Plan Goal" class="w-7 h-7 rounded-lg bg-indigo-50 text-indigo-600 hover:bg-indigo-100 flex items-center justify-center shrink-0 transition-colors"><i class="fa-solid fa-plus text-xs"></i></button>`)}
                </div>`, goalGroupHtml(planGoals, 'plan', 'ยังไม่มีPlan Goalในด้านนี้'));

            const areaTaskList = appState.areaTasks.filter(t => t.areaId === area.id && !t.archived);
            const taskPending = areaTaskList.filter(t => !t.completed);
            const taskDone = areaTaskList.filter(t => t.completed);
            const taskRows = list => list.map(t => renderTaskRowHtml('a:' + area.id, t)).join('');
            const taskBoxHtml = groupBox(`
                <div class="flex items-center justify-between gap-2">
                    <div class="flex items-center gap-2">
                        <i class="fa-solid fa-list-check text-emerald-500 text-sm"></i>
                        <button onclick="setAreaTab('${area.id}', 'tasks')" title="ไปหน้า Tasks" class="text-sm font-bold text-emerald-700 hover:underline">Task</button>
                    </div>
                    ${boxTools('task', areaAddMenuHtml(area.id))}
                </div>`, (() => {
                const showDoneT = areaShowCompleted[area.id + ':task'] !== false;
                const kd = area.id + ':task:done';
                const collapsedDone = !!areaTableCollapsed[kd];
                const inlineInput = `
                    <div class="flex items-center gap-2 py-1.5 border-b border-slate-100">
                        <i class="fa-solid fa-plus text-[10px] text-slate-300 w-4 text-center"></i>
                        <input id="area-task-inline-input" type="text" placeholder="เพิ่ม Task" onkeydown="if(event.key==='Enter'){event.preventDefault(); addAreaTaskInline('${area.id}', this);}" class="flex-1 min-w-0 bg-transparent border-0 p-0 text-sm text-slate-700 placeholder-slate-300 focus:outline-none focus:ring-0">
                    </div>`;
                let body = `<div class="space-y-1">${areaSectionRows(area.id, taskPending, taskRows)}${inlineInput}</div>`;
                if (areaTaskList.length > 0) {
                    if (showDoneT) {
                        body += `
                            <div class="${taskPending.length > 0 ? 'pt-4 border-t border-slate-100' : 'pt-1'}">
                                <button onclick="toggleAreaTable('${kd}')" class="flex items-center gap-2 text-left select-none">
                                    <i class="fa-solid fa-chevron-${collapsedDone ? 'right' : 'down'} text-[10px] text-slate-400 w-3"></i>
                                    <span class="text-xs font-bold text-emerald-600">เสร็จแล้ว</span>
                                    <span class="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-emerald-50 text-emerald-600">${taskDone.length}</span>
                                </button>
                                ${collapsedDone ? '' : (taskDone.length === 0 ? '<p class="text-xs text-slate-400 px-5 py-1">ยังไม่มี Task ที่เสร็จแล้ว</p>' : `<div class="space-y-1 mt-1">${taskRows(taskDone)}</div>`)}
                            </div>`;
                    }
                }
                return body + archHtml('area:' + area.id, appState.areaTasks.filter(t => t.areaId === area.id && t.archived));
            })());
            let areaContent = '';
            if (areaTab === 'vision') areaContent = renderAreaVisionBox(area);
            else if (areaTab === 'roadmap') areaContent = coreBoxHtml + planBoxHtml;
            else if (areaTab === 'tasks') areaContent = taskBoxHtml;
            else if (areaTab === 'notes') areaContent = renderNotesBox('area', area);
            else areaContent = infoHtml + coreBoxHtml + planBoxHtml + taskBoxHtml;
            html += areaContent + `
                    </div>
                    </div>
                    </div>
                </div>
            `;
            return html;
        }

        // --- Goal Detail Page (full page per-goal view) ---
        function openGoalDetailPage(goalId) {
            activeGoalDetailId = goalId;
            goalTabState[goalId] = 'overview';
            goalActionMenuOpen = false;
            renderCurrentWorkspace();
        }
        function closeGoalDetailPage() {
            activeGoalDetailId = null;
            renderCurrentWorkspace();
        }
        function saveGoalDetailField(goalId, field, value) {
            const goal = appState.odysseyGoals.find(g => g.id === goalId);
            if (!goal) return;
            goal[field] = value;
            saveData();
        }
        function saveGoalSwotField(goalId, key, value) {
            const goal = appState.odysseyGoals.find(g => g.id === goalId);
            if (!goal) return;
            if (!goal.swot) goal.swot = { strengths: '', weaknesses: '', opportunities: '', threats: '' };
            goal.swot[key] = value;
            saveData();
        }
        function saveGoalTowsField(goalId, key, value) {
            const goal = appState.odysseyGoals.find(g => g.id === goalId);
            if (!goal) return;
            if (!goal.tows) goal.tows = { so: '', wo: '', st: '', wt: '' };
            goal.tows[key] = value;
            saveData();
        }

        let goalDetailHidden = { swot: false, tows: false };
        function toggleGoalDetailBox(key) {
            goalDetailHidden[key] = !goalDetailHidden[key];
            renderCurrentWorkspace();
        }

        let goalActionMenuOpen = false;
        function toggleGoalActionMenu() {
            goalActionMenuOpen = !goalActionMenuOpen;
            renderCurrentWorkspace();
        }
        function goalDetailHeader(goal, area) {
            const tabs = goal.parentGoalId
                ? [['overview', 'Overview', true], ['progress', 'Progress', true]]
                : [['overview', 'Overview', true], ['progress', 'Progress', true], ['roadmap', 'Roadmap', true], ['tasks', 'Tasks', true], ['notes', 'Notes', true]];
            const crumbs = goalAncestors(goal).map(a => `<span class="text-slate-300 shrink-0">/</span><button onclick="openGoalDetailPage(${a.id})" class="font-semibold text-slate-600 hover:text-indigo-600 px-1.5 py-1 rounded-lg hover:bg-slate-50 transition-colors truncate max-w-[9rem]" title="${escapeHtml(a.title)}">${escapeHtml(a.title)}</button>`).join('');
            const cur = goal.parentGoalId ? (goalTabState[goal.id] === 'progress' ? 'progress' : 'overview') : (goalTabState[goal.id] || 'overview');
            const items = [
                ['fa-solid fa-pen', 'Edit Goal', `onclick="goalMenuEdit(${goal.id})"`],
                ['fa-regular fa-star', 'Favorite', ''],
                ['fa-regular fa-circle-check', 'Complete Goal', ''],
                ['fa-solid fa-folder-tree', 'Move to…', ''],
                ['fa-solid fa-box-archive', 'Archive', ''],
                ['fa-solid fa-trash-can', 'Move to trash', `onclick="goalMenuTrash(${goal.id})"`]
            ];
            return `
                <div class="grid grid-cols-[1fr_auto_1fr] items-center gap-3 bg-white rounded-2xl border border-slate-200 shadow-sm px-2.5 py-1">
                    <div class="justify-self-start flex items-center gap-1 text-xs max-w-full">
                        <button onclick="closeGoalDetailPage()" class="flex items-center gap-1.5 font-semibold text-slate-600 hover:text-indigo-600 px-2 py-1 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0" title="กลับไปหน้า ${escapeHtml(area.name)}"><i class="fa-solid fa-arrow-left text-[10px] shrink-0"></i>${escapeHtml(area.name)}</button>
                        ${crumbs}
                        <span class="text-slate-300 shrink-0">/</span>
                        <span class="font-semibold text-slate-800 truncate min-w-0 px-1" title="${escapeHtml(goal.title)}">${escapeHtml(goal.title)}</span>
                    </div>
                    <div class="flex bg-slate-100 rounded-lg p-0.5 gap-0.5 overflow-x-auto">
                        ${tabs.map(([id, label, live]) => `<button ${live ? `onclick="setGoalTab(${goal.id}, '${id}')"` : ''} class="px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap ${cur === id ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}">${label}</button>`).join('')}
                    </div>
                    <div class="justify-self-end relative">
                        <button onclick="toggleGoalActionMenu()" class="w-7 h-7 rounded-lg text-slate-500 hover:bg-slate-100 flex items-center justify-center text-xs" title="เมนู"><i class="fa-solid fa-ellipsis-vertical"></i></button>
                        ${goalActionMenuOpen ? `
                        <button onclick="toggleGoalActionMenu()" class="fixed inset-0 z-10 cursor-default" aria-label="ปิดเมนู"></button>
                        <div class="absolute right-0 top-full mt-1 w-48 bg-white border border-slate-200 rounded-xl shadow-lg z-20 py-1">
                            ${items.map(([ic, label, h]) => `<button ${h} class="w-full text-left px-4 py-1.5 text-xs text-slate-700 hover:bg-slate-50 flex items-center gap-2"><i class="${ic} text-xs text-slate-400 w-4"></i>${label}</button>`).join('')}
                        </div>` : ''}
                    </div>
                </div>`;
        }
        function goalMenuTrash(goalId) {
            goalActionMenuOpen = false;
            const g = appState.odysseyGoals.find(x => x.id === goalId);
            if (!g) return;
            const parentId = g.parentGoalId || null;
            const ids = new Set([String(goalId)]);
            let grew = true;
            while (grew) {
                grew = false;
                appState.odysseyGoals.forEach(x => { if (x.parentGoalId && ids.has(String(x.parentGoalId)) && !ids.has(String(x.id))) { ids.add(String(x.id)); grew = true; } });
            }
            const subCount = ids.size - 1;
            renderCurrentWorkspace();
            showConfirmModal(`ย้าย "${g.title}"${subCount ? ` พร้อม Sub Goal ${subCount} รายการ` : ''} ไปถังขยะ? Task ในเป้าหมายนี้จะไปด้วย (กู้คืนได้จากปุ่มถังขยะ)`, () => {
                activeGoalDetailId = parentId;
                if (parentId) goalTabState[parentId] = 'overview';
                deleteGoal(goalId);
            });
        }
        function goalMenuEdit(goalId) {
            goalActionMenuOpen = false;
            renderCurrentWorkspace();
            const g = appState.odysseyGoals.find(x => x.id === goalId);
            if (g && g.parentGoalId) openSubGoalModal(g.parentGoalId, goalId);
            else openEditGoalModal(goalId);
        }

        const SG_TYPE_LABEL = { 'burden': 'ภาระ', 'life-goal': 'เป้าหมายชีวิต', 'personal': 'ความต้องการส่วนตัว', 'responsibility': 'ความรับผิดชอบ/หน้าที่' };
        const SG_LEVEL_LABEL = { low: 'ต่ำ', medium: 'ปานกลาง', high: 'สูง', none: 'ไม่มี', easy: 'ต่ำ', hard: 'สูง' };
        let goalTabState = {};
        function setGoalTab(goalId, tab) {
            goalTabState[goalId] = tab;
            goalActionMenuOpen = false;
            renderCurrentWorkspace();
        }

        function renderGoalTaskBox(goal, area) {
            const gTasks = goalTasks(goal).filter(t => !t.archived);
            const gPending = gTasks.filter(t => !t.completed);
            const gDone = gTasks.filter(t => t.completed);
            const gRows = list => list.map(t => renderTaskRowHtml('a:' + area.id, t)).join('');
            let h = `
                    <div class="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-sm space-y-3">
                        <div class="flex items-center justify-between gap-2">
                            <div class="flex items-center gap-2">
                                <i class="fa-solid fa-list-check text-emerald-500 text-sm"></i>
                                ${goal.parentGoalId ? `<h3 class="font-bold text-slate-800 text-sm">Task (${gDone.length}/${gTasks.length})</h3>` : `<button onclick="setGoalTab(${goal.id}, 'tasks')" title="ไปหน้า Tasks" class="font-bold text-slate-800 text-sm hover:underline">Task (${gDone.length}/${gTasks.length})</button>`}
                            </div>
                            ${areaAddMenuHtml(area.id, goal.id)}
                        </div>
                    <div class="space-y-1">
                        ${areaSectionRows('goal:' + goal.id, gPending, gRows)}
                        <div class="flex items-center gap-2 py-1.5 border-b border-slate-100">
                            <i class="fa-solid fa-plus text-[10px] text-slate-300 w-4 text-center"></i>
                            <input id="goal-task-inline-input" type="text" placeholder="เพิ่ม Task" onkeydown="if(event.key==='Enter'){event.preventDefault(); addAreaTaskInline('${area.id}', this, ${goal.id});}" class="flex-1 min-w-0 bg-transparent border-0 p-0 text-sm text-slate-700 placeholder-slate-300 focus:outline-none focus:ring-0">
                        </div>
                    </div>`;
            if (gDone.length > 0) {
                h += `
                    <div class="pt-4 border-t border-slate-100">
                        <div class="flex items-center gap-2"><span class="text-xs font-bold text-emerald-600">เสร็จแล้ว</span><span class="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-emerald-50 text-emerald-600">${gDone.length}</span></div>
                        <div class="space-y-1 mt-1">${gRows(gDone)}</div>
                    </div>`;
            }
            return h + archHtml('goal:' + goal.id, goalTasks(goal).filter(t => t.archived)) + `</div>`;
        }

        // --- Sub Goal form (same form for Core Goal and Plan Goal; also used to edit a sub goal) ---
        let sgEditId = null;
        function openSubGoalModal(parentId, editId) {
            const parent = appState.odysseyGoals.find(x => x.id === parentId);
            if (!parent || parent.parentGoalId) return; // a sub goal cannot have sub goals
            const sg = editId ? appState.odysseyGoals.find(x => x.id === editId) : null;
            sgEditId = sg ? sg.id : null;
            document.getElementById('sg-goal-id').value = parentId;
            document.getElementById('sg-parent').textContent = parent.title;
            document.getElementById('sg-title').value = sg ? sg.title : '';
            const d = document.getElementById('sg-description'); d.value = sg ? (sg.description || '') : '';
            document.getElementById('sg-type').value = (sg && sg.taskType) || 'life-goal';
            document.getElementById('sg-start').value = sg ? (sg.startDate || '') : '';
            document.getElementById('sg-end').value = sg ? (sg.endDate || '') : '';
            document.getElementById('sg-metric').value = (sg && sg.successMetric) || 'option-1';
            document.getElementById('sg-difficulty').value = (sg && sg.difficulty) || 'medium';
            document.getElementById('sg-importance').value = (sg && sg.importance) || 'medium';
            const sgAreas = goalAreaIds(rootGoalOf(parent));
            sgMilestoneTouched = false;
            document.getElementById('sg-milestone').innerHTML = milestoneOptionsHtml(sgAreas, sg ? goalMsIds(sg)[0] : msDefaultId(sgAreas));
            document.getElementById('subgoal-modal').classList.remove('hidden');
            setTimeout(() => { autoGrowTextarea(d); document.getElementById('sg-title').focus(); }, 0);
        }
        function closeSubGoalModal() {
            document.getElementById('subgoal-modal').classList.add('hidden');
            sgEditId = null;
        }
        function saveSubGoalFromModal() {
            const parentId = parseInt(document.getElementById('sg-goal-id').value);
            const parent = appState.odysseyGoals.find(x => x.id === parentId);
            if (!parent) return;
            const title = document.getElementById('sg-title').value.trim();
            if (!title) { showToast("กรุณากรอกชื่อ Sub Goal"); return; }
            const start = document.getElementById('sg-start').value;
            const end = document.getElementById('sg-end').value;
            if (start && end && end < start) { showToast("วันที่สิ้นสุดต้องไม่อยู่ก่อนวันที่เริ่มต้น"); return; }
            const today = new Date().toISOString().split('T')[0];
            const data = {
                title: title,
                description: document.getElementById('sg-description').value.trim(),
                taskType: document.getElementById('sg-type').value,
                startDate: start || today,
                endDate: end || today,
                successMetric: document.getElementById('sg-metric').value,
                difficulty: document.getElementById('sg-difficulty').value,
                importance: document.getElementById('sg-importance').value
            };
            const sgPick = document.getElementById('sg-milestone').value;
            const sgAreas = goalAreaIds(rootGoalOf(parent));
            if (sgEditId) {
                const sg = appState.odysseyGoals.find(x => x.id === sgEditId);
                if (sg) { Object.assign(sg, data); if (sgMilestoneTouched) msApplyPick(sg, sgAreas, sgPick); }
            } else {
                const id = Date.now();
                const order = subGoalsOf(parent).map(x => x.id);
                appState.odysseyGoals.push(Object.assign({ id: id, parentGoalId: parent.id, areaId: '', areaIds: [], status: 'not-started', isCoreGoal: !!parent.isCoreGoal, isStepsCollapsed: false }, data));
                parent.subGoalIds = order.concat(id);
                if (sgMilestoneTouched) msApplyPick(appState.odysseyGoals[appState.odysseyGoals.length - 1], sgAreas, sgPick);
            }
            closeSubGoalModal();
            saveData();
            renderCurrentWorkspace();
        }

        // --- Roadmap box (List View / Milestones View with drag & drop) ---
        let roadmapView = {};
        let dragSgId = null;
        function setRoadmapView(goalId, v) { roadmapView[goalId] = v; renderCurrentWorkspace(); }
        function sgDragStart(ev, id) {
            dragSgId = id;
            try { ev.dataTransfer.setData('text/plain', String(id)); ev.dataTransfer.effectAllowed = 'move'; } catch (e) {}
        }
        function sgDrop(ev, parentId, targetId) {
            if (ev) { if (ev.preventDefault) ev.preventDefault(); if (ev.stopPropagation) ev.stopPropagation(); }
            const id = dragSgId;
            dragSgId = null;
            const parent = appState.odysseyGoals.find(x => x.id === parentId);
            if (!parent || id === null || id === targetId) return;
            const order = subGoalsOf(parent).map(x => x.id);
            const from = order.indexOf(id), to = order.indexOf(targetId);
            if (from < 0 || to < 0) return;
            order.splice(from, 1);
            const at = order.indexOf(targetId);
            order.splice(from < to ? at + 1 : at, 0, id); // dragging right -> after the target, left -> before it
            parent.subGoalIds = order;
            saveQuiet();
            renderCurrentWorkspace();
        }
        function renderGoalRoadmapBox(goal, area) {
            const subs = subGoalsOf(goal);
            const view = roadmapView[goal.id] || 'list';
            const vbtn = (id, ic, title) => `<button onclick="setRoadmapView(${goal.id}, '${id}')" title="${title}" class="w-7 h-7 rounded-md text-xs flex items-center justify-center ${view === id ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}"><i class="fa-solid ${ic}"></i></button>`;
            let body;
            if (view === 'stepper') {
                if (!subs.length) {
                    body = `<p class="text-sm text-slate-400 text-center py-4">ยังไม่มี Sub Goal</p>`;
                } else {
                    const steps = subs.map((sg, i) => {
                        const done = sg.status === 'completed';
                        const last = i === subs.length - 1;
                        return `
                            <li draggable="true" ondragstart="sgDragStart(event, ${sg.id})" ondragover="event.preventDefault()" ondrop="sgDrop(event, ${goal.id}, ${sg.id})" onclick="openGoalDetailPage(${sg.id})" class="relative flex flex-col items-center gap-2 w-40 shrink-0 cursor-grab group">
                                ${last ? '' : `<span class="absolute top-4 left-[calc(50%+1.25rem)] right-[calc(-50%+1.25rem)] h-0.5 rounded ${done ? 'bg-emerald-400' : 'bg-slate-200'}"></span>`}
                                <span class="relative z-[1] w-8 h-8 rounded-full border-2 text-xs font-bold flex items-center justify-center transition-colors ${done ? 'bg-emerald-500 border-emerald-500 text-white' : 'bg-white border-indigo-300 text-indigo-600 group-hover:border-indigo-500'}">${done ? '<i class="fa-solid fa-check"></i>' : i + 1}</span>
                                <span class="text-xs leading-snug break-words text-center px-1 w-full ${done ? 'text-slate-400 line-through' : 'text-slate-700 font-medium'}">${escapeHtml(sg.title)}</span>
                                <span class="text-[10px] text-slate-400">${formatDateRange(sg.startDate, sg.endDate)}</span>
                                <span class="flex items-center gap-1">
                                    <button onclick="event.stopPropagation(); openSubGoalModal(${goal.id}, ${sg.id})" class="text-slate-300 hover:text-indigo-600 p-1" title="แก้ไข"><i class="fa-solid fa-pen text-[10px]"></i></button>
                                    <button onclick="event.stopPropagation(); goalMenuTrash(${sg.id})" class="text-slate-300 hover:text-rose-600 p-1" title="ย้ายไปถังขยะ"><i class="fa-solid fa-trash-can text-[10px]"></i></button>
                                </span>
                            </li>`;
                    }).join('');
                    body = `<div class="rounded-xl border border-slate-200 p-4 overflow-x-auto"><ol class="flex items-start min-w-max">${steps}</ol></div><p class="text-[11px] text-slate-400">ลากแต่ละขั้นเพื่อสลับลำดับ · กดเพื่อเปิดหน้า Sub Goal</p>`;
                }
            } else {
                const rows = subs.map(sg => `
                    <tr onclick="openGoalDetailPage(${sg.id})" class="border-b border-slate-100 cursor-pointer hover:bg-slate-50">
                        <td class="py-2.5 px-3 max-w-[22rem]">
                            <p class="font-semibold text-slate-800 break-words">${escapeHtml(sg.title)}</p>
                            ${sg.description ? `<p class="text-xs text-slate-400 break-words whitespace-pre-wrap">${escapeHtml(sg.description)}</p>` : ''}
                        </td>
                        <td class="py-2.5 px-3 text-xs text-slate-600 whitespace-nowrap">${SG_TYPE_LABEL[sg.taskType] || '-'}</td>
                        <td class="py-2.5 px-3 text-xs text-slate-500 whitespace-nowrap">${formatDateRange(sg.startDate, sg.endDate)}</td>
                        <td class="py-2.5 px-3 text-xs text-slate-600 whitespace-nowrap">${SG_LEVEL_LABEL[sg.difficulty] || '-'}</td>
                        <td class="py-2.5 px-3 text-xs text-slate-600 whitespace-nowrap">${impText(sg.importance, SG_LEVEL_LABEL)}</td>
                        <td class="py-2.5 px-3 whitespace-nowrap text-right">
                            <button onclick="event.stopPropagation(); openSubGoalModal(${goal.id}, ${sg.id})" class="text-slate-300 hover:text-indigo-600 p-1.5" title="แก้ไข"><i class="fa-solid fa-pen text-xs"></i></button>
                            <button onclick="event.stopPropagation(); goalMenuTrash(${sg.id})" class="text-slate-300 hover:text-rose-600 p-1.5" title="ย้ายไปถังขยะ"><i class="fa-solid fa-trash-can text-xs"></i></button>
                        </td>
                    </tr>`).join('');
                body = subs.length === 0
                    ? `<p class="text-sm text-slate-400 text-center py-4">ยังไม่มี Sub Goal</p>`
                    : `<div class="overflow-x-auto"><table class="w-full text-sm">
                            <thead><tr class="border-b border-slate-200 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                                <th class="py-2.5 px-3">ชื่อ Sub Goal</th><th class="py-2.5 px-3">ประเภทงาน</th><th class="py-2.5 px-3">วันที่</th><th class="py-2.5 px-3">พลังงาน</th><th class="py-2.5 px-3">สำคัญ</th><th class="py-2.5 px-3"></th>
                            </tr></thead>
                            <tbody>${rows}</tbody></table></div>`;
            }
            return `
                <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-5">
                    <div class="flex items-center justify-between gap-2">
                        <div class="flex items-center gap-2">
                            <i class="fa-solid fa-route text-indigo-500 text-sm"></i>
                            <button onclick="setGoalTab(${goal.id}, 'roadmap')" title="ไปหน้า Roadmap" class="text-sm font-bold text-indigo-700 hover:underline">Roadmap</button>
                        </div>
                        <div class="flex items-center gap-2">
                            <div class="flex bg-slate-100 rounded-lg p-0.5 gap-0.5">${vbtn('list', 'fa-list', 'List View')}${vbtn('stepper', 'fa-timeline', 'Stepper')}</div>
                            <button onclick="openSubGoalModal(${goal.id})" title="เพิ่ม Sub Goal" class="w-7 h-7 rounded-lg bg-indigo-50 text-indigo-600 hover:bg-indigo-100 flex items-center justify-center shrink-0 transition-colors"><i class="fa-solid fa-plus text-xs"></i></button>
                        </div>
                    </div>
                    ${body}
                </div>`;
        }

        function renderGoalDetailView(goal, area) {
            const swot = goal.swot || { strengths: '', weaknesses: '', opportunities: '', threats: '' };
            const tows = goal.tows || { so: '', wo: '', st: '', wt: '' };
            const duration = calculateDuration(goal.startDate, goal.endDate);
            const dateRangeStr = formatDateRange(goal.startDate, goal.endDate);
            const stepsTotal = goalTasks(goal).length;
            const stepsDone = goalTasks(goal).filter(s => s.completed).length;
            const percent = goal.status === 'completed' ? 100 : goalAdd(goal, stepsTotal > 0 ? Math.round((stepsDone / stepsTotal) * 100) : 0);
            const sBadge = goalStatusBadge(goal);
            const isSub = !!goal.parentGoalId;
            const tab = isSub ? (goalTabState[goal.id] === 'progress' ? 'progress' : 'overview') : (goalTabState[goal.id] || 'overview');

            let html = `
                <div class="w-full pb-12 space-y-[5px]">
                    ${goalDetailHeader(goal, area)}
`;
            if (tab === 'tasks') {
                html += renderGoalTaskBox(goal, area);
            } else if (tab === 'notes') {
                html += renderNotesBox('goal', goal);
            } else if (tab === 'roadmap') {
                html += renderGoalRoadmapBox(goal, area);
            } else if (tab === 'progress') {
                html += `
                    <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-3">
                        <div class="flex items-center gap-2">
                            <i class="fa-solid fa-chart-line text-indigo-500 text-sm"></i>
                            <h3 class="font-bold text-slate-800 text-sm">Progress</h3>
                        </div>
                        <p class="text-sm text-slate-400 text-center py-12">หน้านี้ยังว่างอยู่</p>
                    </div>`;
            } else {
                html += `
                    <div class="grid grid-cols-1 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] gap-[5px] items-stretch">
                        <div class="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-sm space-y-4 h-full">
                            <div class="space-y-1.5 min-w-0">
                                <span class="text-[10px] font-medium px-2 py-0.5 rounded border bg-${area.color}-50 text-${area.color}-700 border-${area.color}-200"><i class="fa-solid ${area.icon} mr-1"></i>${area.name.split(' ')[0]}</span>
                                <h2 class="text-2xl font-bold text-slate-900 break-words ${goal.status === 'completed' ? 'line-through text-slate-400' : ''}">${escapeHtml(goal.title)}</h2>
                            </div>
                            ${goal.description ? `<p class="w-full text-sm text-slate-500 leading-relaxed break-words whitespace-pre-wrap">${escapeHtml(goal.description)}</p>` : ''}
                            <div class="flex flex-wrap items-center gap-2 text-xs">
                                <span class="font-semibold px-2.5 py-1 rounded-full ${sBadge.cls}">${sBadge.label} · ${percent}%</span>
                                <span class="px-2.5 py-1 rounded-full bg-slate-100 text-slate-600"><i class="fa-solid fa-calendar mr-1"></i>${dateRangeStr} (${duration})</span>
                            </div>
                        </div>
                        <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-3 h-full">
                            <div class="flex items-center gap-2">
                                <i class="fa-solid fa-chart-line text-indigo-500 text-sm"></i>
                                <button onclick="setGoalTab(${goal.id}, 'progress')" title="ไปหน้า Progress" class="font-bold text-slate-800 text-sm hover:underline">Progress</button>
                            </div>
                        </div>
                    </div>
                    ${isSub ? '' : renderGoalRoadmapBox(goal, area)}
                    ${renderGoalTaskBox(goal, area)}
`;
                if (!isSub) html += `
                    <div class="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-sm space-y-3">
                        <h3 class="font-bold text-slate-800 text-sm"><i class="fa-solid fa-diagram-project mr-1.5 text-slate-400"></i>มายแมพ</h3>
                        <div class="overflow-x-auto pb-1">${renderMindmapHtml(goal, area)}</div>
                    </div>
`;
                if (!isSub) html += `
                    <div class="grid grid-cols-1 ${goal.isCoreGoal ? '' : 'lg:grid-cols-[minmax(0,1fr)_minmax(0,34rem)]'} gap-[5px] items-stretch">
                        <div class="flex flex-col gap-[5px]">
                            <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col flex-1 min-h-[12rem]">
                                <div class="flex flex-col flex-1 min-h-0 gap-2">
                            <label class="block text-xs font-bold text-slate-700 mb-1">เหตุผล / แรงบันดาลใจ (ทำไมเป้าหมายนี้ถึงสำคัญ)</label>
                            <textarea onchange="saveGoalDetailField(${goal.id}, 'motivation', this.value)" class="flex-1 min-h-[6rem] resize-none w-full rounded-xl border border-slate-200 p-2.5 text-sm focus:outline-none focus:border-indigo-500" placeholder="เขียนเหตุผลที่ทำให้อยากทำเป้าหมายนี้ให้สำเร็จ...">${goal.motivation || ''}</textarea>
                        </div>
                            </div>
                            <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col flex-1 min-h-[12rem]">
                                <div class="flex flex-col flex-1 min-h-0 gap-2">
                            <label class="block text-xs font-bold text-slate-700 mb-1">บทเรียน / ข้อคิดระหว่างทาง</label>
                            <textarea onchange="saveGoalDetailField(${goal.id}, 'reflection', this.value)" class="flex-1 min-h-[6rem] resize-none w-full rounded-xl border border-slate-200 p-2.5 text-sm focus:outline-none focus:border-indigo-500" placeholder="บันทึกสิ่งที่ได้เรียนรู้ระหว่างทำเป้าหมายนี้...">${goal.reflection || ''}</textarea>
                        </div>
                            </div>
                        </div>
                        ${goal.isCoreGoal ? '' : `<div class="flex flex-col gap-[5px]">
                        <div class="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm flex flex-col gap-3 ${goalDetailHidden.swot ? '' : 'lg:aspect-square'}">
                            <div class="flex items-center justify-between shrink-0">
                                <h3 class="font-bold text-slate-800 text-sm flex items-center gap-1.5"><i class="fa-solid fa-table-cells text-indigo-500"></i>SWOT Analysis</h3>
                                <button onclick="toggleGoalDetailBox('swot')" class="text-xs text-slate-400 hover:text-indigo-600 font-semibold">${goalDetailHidden.swot ? 'แสดง' : 'ซ่อน'}</button>
                            </div>
                            ${goalDetailHidden.swot ? '' : `<div class="flex-1 min-h-0 grid grid-cols-2 grid-rows-2 gap-2"><div class="bg-emerald-50 border border-emerald-200 rounded-xl p-4 space-y-1.5 flex flex-col min-h-0">
                                <p class="text-xs font-bold text-emerald-700">Strengths (จุดแข็ง)</p>
                                <textarea onchange="saveGoalSwotField(${goal.id}, 'strengths', this.value)" class="flex-1 min-h-[3rem] resize-none w-full bg-white/60 rounded-lg border border-emerald-200 p-2 text-xs focus:outline-none" placeholder="จุดแข็งที่มี...">${swot.strengths || ''}</textarea>
                            </div><div class="bg-rose-50 border border-rose-200 rounded-xl p-4 space-y-1.5 flex flex-col min-h-0">
                                <p class="text-xs font-bold text-rose-700">Weaknesses (จุดอ่อน)</p>
                                <textarea onchange="saveGoalSwotField(${goal.id}, 'weaknesses', this.value)" class="flex-1 min-h-[3rem] resize-none w-full bg-white/60 rounded-lg border border-rose-200 p-2 text-xs focus:outline-none" placeholder="จุดอ่อนที่ต้องระวัง...">${swot.weaknesses || ''}</textarea>
                            </div><div class="bg-blue-50 border border-blue-200 rounded-xl p-4 space-y-1.5 flex flex-col min-h-0">
                                <p class="text-xs font-bold text-blue-700">Opportunities (โอกาส)</p>
                                <textarea onchange="saveGoalSwotField(${goal.id}, 'opportunities', this.value)" class="flex-1 min-h-[3rem] resize-none w-full bg-white/60 rounded-lg border border-blue-200 p-2 text-xs focus:outline-none" placeholder="โอกาสจากภายนอก...">${swot.opportunities || ''}</textarea>
                            </div><div class="bg-amber-50 border border-amber-200 rounded-xl p-4 space-y-1.5 flex flex-col min-h-0">
                                <p class="text-xs font-bold text-amber-700">Threats (อุปสรรค)</p>
                                <textarea onchange="saveGoalSwotField(${goal.id}, 'threats', this.value)" class="flex-1 min-h-[3rem] resize-none w-full bg-white/60 rounded-lg border border-amber-200 p-2 text-xs focus:outline-none" placeholder="อุปสรรคที่อาจเจอ...">${swot.threats || ''}</textarea>
                            </div></div>`}
                        </div>
                        <div class="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm flex flex-col gap-3 ${goalDetailHidden.tows ? '' : 'lg:aspect-square'}">
                            <div class="flex items-center justify-between shrink-0">
                                <h3 class="font-bold text-slate-800 text-sm flex items-center gap-1.5"><i class="fa-solid fa-chess-board text-indigo-500"></i>TOWS Matrix (กลยุทธ์)</h3>
                                <button onclick="toggleGoalDetailBox('tows')" class="text-xs text-slate-400 hover:text-indigo-600 font-semibold">${goalDetailHidden.tows ? 'แสดง' : 'ซ่อน'}</button>
                            </div>
                            ${goalDetailHidden.tows ? '' : `<div class="flex-1 min-h-0 grid grid-cols-2 grid-rows-2 gap-2"><div class="bg-indigo-50 border border-indigo-200 rounded-xl p-4 space-y-1.5 flex flex-col min-h-0">
                                <p class="text-xs font-bold text-indigo-700">SO: ใช้จุดแข็งคว้าโอกาส</p>
                                <textarea onchange="saveGoalTowsField(${goal.id}, 'so', this.value)" class="flex-1 min-h-[3rem] resize-none w-full bg-white/60 rounded-lg border border-indigo-200 p-2 text-xs focus:outline-none">${tows.so || ''}</textarea>
                            </div><div class="bg-cyan-50 border border-cyan-200 rounded-xl p-4 space-y-1.5 flex flex-col min-h-0">
                                <p class="text-xs font-bold text-cyan-700">WO: ใช้โอกาสแก้จุดอ่อน</p>
                                <textarea onchange="saveGoalTowsField(${goal.id}, 'wo', this.value)" class="flex-1 min-h-[3rem] resize-none w-full bg-white/60 rounded-lg border border-cyan-200 p-2 text-xs focus:outline-none">${tows.wo || ''}</textarea>
                            </div><div class="bg-violet-50 border border-violet-200 rounded-xl p-4 space-y-1.5 flex flex-col min-h-0">
                                <p class="text-xs font-bold text-violet-700">ST: ใช้จุดแข็งรับมืออุปสรรค</p>
                                <textarea onchange="saveGoalTowsField(${goal.id}, 'st', this.value)" class="flex-1 min-h-[3rem] resize-none w-full bg-white/60 rounded-lg border border-violet-200 p-2 text-xs focus:outline-none">${tows.st || ''}</textarea>
                            </div><div class="bg-slate-100 border border-slate-300 rounded-xl p-4 space-y-1.5 flex flex-col min-h-0">
                                <p class="text-xs font-bold text-slate-700">WT: ลดจุดอ่อนและหลีกเลี่ยงอุปสรรค</p>
                                <textarea onchange="saveGoalTowsField(${goal.id}, 'wt', this.value)" class="flex-1 min-h-[3rem] resize-none w-full bg-white/60 rounded-lg border border-slate-300 p-2 text-xs focus:outline-none">${tows.wt || ''}</textarea>
                            </div></div>`}
                        </div>
                        </div>`}
                    </div>
`;
            }
            html += `
                </div>
            `;
            return html;
        }

        // --- Goal Modal & Task Logic ---
        // --- Helper: set all goal-modal fields from one values object (used by open/edit/timeline) ---
        let goalMilestoneWanted = '';
        let goalMilestoneTouched = false;
        let sgMilestoneTouched = false;
        // Date / Deadline ของฟอร์ม Goal (รูปแบบเดียวกับฟอร์ม Task) ค่า ISO เก็บใน input ที่ซ่อนไว้
        let gfMonth = {};
        const gfEl = id => document.getElementById(id);
        const GF_SELS = ['task-type', 'success-metric', 'milestone', 'difficulty', 'importance'];
        function gfSelSync() {
            GF_SELS.forEach(k => {
                const on = !!gfEl('goal-modal-' + k).value;
                gfEl('gf-ph-' + k).classList.toggle('hidden', on);
                gfEl('gf-x-' + k).classList.toggle('hidden', !on);
            });
        }
        function gfClearSel(k) {
            const el = gfEl('goal-modal-' + k);
            el.selectedIndex = -1;
            el.dispatchEvent(new Event('change'));
            gfSelSync();
        }
        document.addEventListener('change', e => { if (e.target.dataset && e.target.dataset.gf) gfSelSync(); });
        function gfSync() {
            gfSelSync();
            ['start', 'end'].forEach(f => {
                gfEl('gf-' + f).value = gfEl('goal-modal-' + f).value ? formatDate(gfEl('goal-modal-' + f).value) : '';
                gfEl('gf-cal-' + f).classList.add('hidden');
            });
        }
        function gfPick(f, iso) { gfEl('goal-modal-' + f).value = iso; gfSync(); }
        function gfType(f) {
            const txt = gfEl('gf-' + f).value.trim(), iso = txt ? tdParseDate(txt) : '';
            if (iso === null) { showToast('รูปแบบวันที่ไม่ถูกต้อง'); gfSync(); } else gfPick(f, iso);
        }
        function gfToggleCal(f) {
            const open = gfEl('gf-cal-' + f).classList.contains('hidden');
            gfSync();
            if (!open) return;
            const v = gfEl('goal-modal-' + f).value, base = v ? tlParse(v) : new Date();
            gfMonth[f] = new Date(base.getFullYear(), base.getMonth(), 1);
            gfCal(f);
            gfEl('gf-cal-' + f).classList.remove('hidden');
        }
        function gfNav(f, n) { gfMonth[f] = new Date(gfMonth[f].getFullYear(), gfMonth[f].getMonth() + n, 1); gfCal(f); }
        function gfCal(f) {
            const y = gfMonth[f].getFullYear(), m = gfMonth[f].getMonth(), cur = gfEl('goal-modal-' + f).value;
            let cells = '<span></span>'.repeat((gfMonth[f].getDay() - wsDay(0) + 7) % 7);
            for (let d = 1; d <= new Date(y, m + 1, 0).getDate(); d++) {
                const iso = tdIso(new Date(y, m, d));
                cells += `<button type="button" onclick="gfPick('${f}','${iso}')" class="h-7 rounded-lg text-[11px] ${cur === iso ? 'bg-indigo-600 text-white font-semibold' : 'text-slate-600 hover:bg-slate-100'}">${d}</button>`;
            }
            gfEl('gf-cal-' + f).innerHTML = `<div class="flex flex-wrap gap-1.5 mb-2">${[['today', 'วันนี้'], ['tomorrow', 'วันพรุ่งนี้'], ['nextweek', 'สัปดาห์หน้า']].map(([k, l]) => `<button type="button" onclick="gfPick('${f}', tdQuickDate('${k}'))" class="${TD_CHIP_CLS}">${l}</button>`).join('')}</div>
                <div class="flex items-center justify-between mb-1"><button type="button" onclick="gfNav('${f}', -1)" class="w-7 h-7 text-slate-400">‹</button><span class="text-xs font-semibold text-slate-700">${TD_MONTHS[m]} ${y}</span><button type="button" onclick="gfNav('${f}', 1)" class="w-7 h-7 text-slate-400">›</button></div>
                <div class="grid grid-cols-7 gap-0.5">${wkHead().map(w => `<span class="text-[10px] text-slate-400 text-center">${w}</span>`).join('')}${cells}</div>`;
        }
        function refreshGoalMilestoneOptions() {
            const sel = document.getElementById('goal-modal-milestone');
            if (!sel) return;
            const areaIds = getGoalModalAreaIds();
            // new goals default to the Current milestone of their Area
            if (!goalMilestoneTouched && !document.getElementById('goal-edit-id').value) goalMilestoneWanted = msDefaultId(areaIds);
            sel.innerHTML = milestoneOptionsHtml(areaIds, goalMilestoneWanted).replace('<option value="">None</option>', '');
            if (![...sel.options].some(o => o.value === String(goalMilestoneWanted || ''))) sel.selectedIndex = -1;
            gfSelSync();
        }
        function setGoalModalFields(values) {
            pendingChapterId = null;
            goalMilestoneWanted = values.milestoneId || '';
            goalMilestoneTouched = false;
            document.getElementById('goal-edit-id').value = values.id || "";
            document.getElementById('goal-modal-title-input').value = values.title || "";
            document.getElementById('goal-modal-start').value = values.startDate || "";
            document.getElementById('goal-modal-end').value = values.endDate || "";
            document.getElementById('goal-modal-completed').checked = values.status === 'completed';
            document.getElementById('goal-modal-difficulty').value = values.difficulty || "";
            document.getElementById('goal-modal-importance').value = values.importance || "";
            document.getElementById('goal-modal-task-type').value = values.taskType || "";
            document.getElementById('goal-modal-success-metric').value = "";
            gfSync();
            document.getElementById('goal-modal-description').value = values.description || "";
            document.getElementById('goal-modal-plan-id').value = values.planId || "";
            document.getElementById('goal-modal-plan-year').value = values.planYear || "";
            document.getElementById('goal-modal-is-core').checked = !!values.isCoreGoal;
            document.getElementById('goal-modal-plan-auto').value = '';
            document.getElementById('goal-modal-core-label').classList.remove('hidden');
            document.getElementById('goal-modal-plan-info').classList.add('hidden');
            const steps = goalTasks(values);
            const allDone = !!values.id && steps.length > 0 && steps.every(st => st.completed);
            const wrap = document.getElementById('goal-modal-completed-wrap');
            if (wrap) wrap.classList.toggle('hidden', !(allDone || values.status === 'completed'));
        }

        // --- Helper: read all goal-modal fields into one values object (used on save) ---
        function readGoalModalFields() {
            return {
                editId: document.getElementById('goal-edit-id').value,
                areaId: getGoalModalAreaIds()[0] || '',
                areaIds: getGoalModalAreaIds(),
                title: document.getElementById('goal-modal-title-input').value.trim(),
                start: document.getElementById('goal-modal-start').value,
                end: document.getElementById('goal-modal-end').value,
                status: document.getElementById('goal-modal-completed').checked ? 'completed' : 'in-progress',
                difficulty: document.getElementById('goal-modal-difficulty').value || 'medium',
                importance: document.getElementById('goal-modal-importance').value || 'medium',
                taskType: document.getElementById('goal-modal-task-type').value || 'life-goal',
                description: document.getElementById('goal-modal-description').value.trim(),
                linkPlanId: document.getElementById('goal-modal-plan-id').value,
                linkPlanYear: document.getElementById('goal-modal-plan-year').value,
                isCore: document.getElementById('goal-modal-is-core').checked,
                autoPlan: document.getElementById('goal-modal-plan-auto').value === '1',
                milestoneId: document.getElementById('goal-modal-milestone').value
            };
        }

        function openGoalModal(isCore) {
            document.getElementById('goal-modal-title').innerText = "เพิ่มเป้าหมายใหม่";
            setGoalModalFields({ isCoreGoal: isCore });
            populateAreaSelect();
            document.getElementById('goal-modal').classList.remove('hidden');
        }

        function getActivePlanInfo() {
            const chapter = getCurrentChapter();
            if (!chapter) return null;
            const plan = (chapter.plans || []).find(p => p.id === chapter.selectedPlanId);
            return plan ? { chapter, plan } : null;
        }
        function openAreaCoreGoalModal(areaId) {
            openGoalModal(true);
            document.getElementById('goal-modal-title').innerText = "เพิ่ม Core Goal";
            document.getElementById('goal-modal-core-label').classList.add('hidden');
            setGoalModalAreas([areaId]);
        }
        function openAreaPlanGoalModal(areaId) {
            openGoalModal(false);
            document.getElementById('goal-modal-title').innerText = "เพิ่ม Plan Goal";
            document.getElementById('goal-modal-core-label').classList.add('hidden');
            document.getElementById('goal-modal-plan-auto').value = '1';
            const info = getActivePlanInfo();
            const box = document.getElementById('goal-modal-plan-info');
            box.innerText = info
                ? `จะบันทึกใน ${info.plan.name} (Plan ที่ Active) ของ Life Chapter ปัจจุบัน`
                : 'ยังไม่มี Plan ที่ Active ใน Life Chapter ปัจจุบัน — สร้าง/เลือก Plan ก่อนจึงจะบันทึกได้';
            box.classList.remove('hidden');
            if (areaId) setGoalModalAreas([areaId]);
        }


        function openEditGoalModal(goalId) {
            const goal = appState.odysseyGoals.find(g => g.id === goalId);
            if (!goal) return;
            document.getElementById('goal-modal-title').innerText = goal.isCoreGoal ? "แก้ไขCore Goal" : "แก้ไขเป้าหมาย";
            setGoalModalFields(goal);
            populateAreaSelect();
            setGoalModalAreas(goalAreaIds(goal));
            document.getElementById('goal-modal').classList.remove('hidden');
        }

        function closeGoalModal() {
            document.getElementById('goal-modal').classList.add('hidden');
        }

        function populateAreaSelect() {
            setGoalModalAreas([appState.areas[0].id]);
        }
        function setGoalModalAreas(selectedIds) {
            const box = document.getElementById('goal-modal-areas');
            let html = '';
            appState.areas.forEach(a => {
                html += `<label class="flex items-center gap-2 text-xs text-slate-700 cursor-pointer px-1 py-0.5 rounded hover:bg-slate-50"><input type="checkbox" class="goal-area-check rounded text-indigo-600 w-3.5 h-3.5" value="${a.id}" ${selectedIds.includes(a.id) ? 'checked' : ''} onchange="updateGoalAreaLabel()"><span class="truncate">${escapeHtml(a.name)}</span></label>`;
            });
            box.innerHTML = html;
            box.classList.add('hidden');
            document.getElementById('goal-modal-area').value = selectedIds[0] || appState.areas[0].id;
            updateGoalAreaLabel();
        }
        function updateGoalAreaLabel() {
            const names = Array.from(document.querySelectorAll('#goal-modal-areas .goal-area-check:checked'))
                .map(el => { const a = appState.areas.find(x => x.id === el.value); return a ? a.name : ''; })
                .filter(Boolean);
            const label = document.getElementById('goal-modal-areas-label');
            if (label) label.innerText = names.length ? names.join(', ') : 'Area of Life';
            if (label) label.className = names.length ? 'text-slate-700' : 'text-slate-400';
            refreshGoalMilestoneOptions();
        }
        function toggleGoalAreaDropdown() {
            document.getElementById('goal-modal-areas').classList.toggle('hidden');
        }
        document.addEventListener('click', e => {
            const wrap = document.getElementById('goal-modal-areas-wrap');
            const panel = document.getElementById('goal-modal-areas');
            if (wrap && panel && !wrap.contains(e.target)) panel.classList.add('hidden');
        });
        function getGoalModalAreaIds() {
            const ids = Array.from(document.querySelectorAll('#goal-modal-areas .goal-area-check:checked')).map(el => el.value);
            return ids;
        }

        // --- Odyssey Plans (multi-year paths) ---
        function populatePlanAreaCheckboxes(selectedIds) {
            const wrap = document.getElementById('plan-modal-areas');
            selectedIds = selectedIds || [];
            let html = '';
            appState.areas.forEach(a => {
                const checked = selectedIds.includes(a.id) ? 'checked' : '';
                html += `
                    <label class="flex items-center space-x-1.5 text-xs text-slate-700 cursor-pointer">
                        <input type="checkbox" value="${a.id}" class="plan-area-checkbox rounded text-emerald-600" ${checked}>
                        <span>${a.name.split(' ')[0]}</span>
                    </label>
                `;
            });
            wrap.innerHTML = html;
        }

        function openPlanModal(planId) {
            const chapter = getViewChapter();
            if (!planId && chapter.plans.length >= 3) {
                showToast("เพิ่มได้สูงสุด 3 Plan (A, B, C)");
                return;
            }
            const plan = planId ? chapter.plans.find(p => p.id === planId) : null;
            const letter = plan ? String.fromCharCode(64 + plan.planNumber) : String.fromCharCode(65 + chapter.plans.length);
            document.getElementById('plan-modal-title').innerText = plan ? `แก้ไข Plan ${letter}` : `เพิ่ม Plan ${letter}`;
            document.getElementById('plan-edit-id').value = planId || '';
            document.getElementById('plan-modal-name').value = plan ? plan.name : '';
            document.getElementById('plan-modal-description').value = plan ? plan.description : '';
            document.getElementById('plan-modal-core-value').value = plan ? plan.coreValue : '';
            document.getElementById('plan-modal-skills').value = plan ? plan.skillsResources : '';
            document.getElementById('plan-modal-obstacles').value = plan ? plan.obstacles : '';
            const range = plan
                ? { startYear: plan.startYear, endYear: plan.startYear + plan.years }
                : getChapterYearRange(chapter);
            document.getElementById('plan-modal-range-info').innerText = plan
                ? `ช่วงเวลาของ Plan: ปี ${range.startYear}-${range.endYear}`
                : `ช่วงเวลาของ Plan ล็อกตามช่วงของ ${chapter.name}: ปี ${range.startYear}-${range.endYear}`;
            populatePlanAreaCheckboxes(plan ? plan.areaIds : []);
            document.getElementById('plan-modal').classList.remove('hidden');
        }

        function closePlanModal() {
            document.getElementById('plan-modal').classList.add('hidden');
        }

        function savePlanFromModal() {
            const name = document.getElementById('plan-modal-name').value.trim();
            if (!name) { showToast("กรุณากรอกชื่อแผน"); return; }
            const editId = document.getElementById('plan-edit-id').value;
            const areaIds = Array.from(document.querySelectorAll('.plan-area-checkbox:checked')).map(el => el.value);
            const description = document.getElementById('plan-modal-description').value.trim();
            const coreValue = document.getElementById('plan-modal-core-value').value.trim();
            const skillsResources = document.getElementById('plan-modal-skills').value.trim();
            const obstacles = document.getElementById('plan-modal-obstacles').value.trim();

            const chapter = getViewChapter();
            if (editId) {
                const plan = chapter.plans.find(p => p.id == editId);
                if (plan) {
                    plan.name = name;
                    plan.description = description;
                    plan.coreValue = coreValue;
                    plan.skillsResources = skillsResources;
                    plan.obstacles = obstacles;
                    plan.areaIds = areaIds;
                }
            } else {
                if (chapter.plans.length >= 3) { showToast("เพิ่มได้สูงสุด 3 Plan (A, B, C)"); return; }
                const range = getChapterYearRange(chapter);
                const startYear = range.startYear;
                const years = Math.max(1, range.endYear - range.startYear + 1);
                const milestones = [];
                for (let i = 0; i < years; i++) {
                    milestones.push({ year: startYear + i, goalIds: [], text: '' });
                }
                const newPlan = {
                    id: Date.now(),
                    planNumber: chapter.plans.length + 1,
                    name: name,
                    startYear: startYear,
                    years: years,
                    areaIds: areaIds,
                    description: description,
                    coreValue: coreValue,
                    skillsResources: skillsResources,
                    obstacles: obstacles,
                    milestones: milestones
                };
                chapter.plans.push(newPlan);
                activeOdysseyPlanId = newPlan.id;
                // Plan A is the main/default choice for the chapter — auto-select it
                if (chapter.plans.length === 1) chapter.selectedPlanId = newPlan.id;
            }
            saveData();
            closePlanModal();
            renderCurrentWorkspace();
        }

        function deletePlan(planId) {
            showConfirmModal('ลบ Plan นี้พร้อม Milestone ในแผน? (Goal จะไม่ถูกลบ แค่ยกเลิกการผูกกับ Plan)', () => {
            appState.odysseyGoals.filter(g => g.planId === planId).forEach(g => { g.chapterId = goalChapterId(g); delete g.planId; delete g.planYear; });
            const chapter = getViewChapter();
            chapter.plans = chapter.plans.filter(p => p.id !== planId);
            chapter.plans.forEach((p, idx) => { p.planNumber = idx + 1; });
            if (chapter.selectedPlanId === planId) {
                chapter.selectedPlanId = chapter.plans.length > 0 ? chapter.plans[0].id : null;
            }
            if (activeOdysseyPlanId === planId) {
                activeOdysseyPlanId = chapter.plans.length > 0 ? chapter.plans[0].id : null;
            }
            saveData();
            renderCurrentWorkspace();
            });
        }

        function openPlanYearGoalModal(planId, year) {
            const plan = getViewChapter().plans.find(p => p.id === planId);
            openAreaPlanGoalModal(plan && plan.areaIds && plan.areaIds.length > 0 ? plan.areaIds[0] : null);
            const milestone = plan ? plan.milestones.find(m => m.year === year) : null;
            document.getElementById('goal-modal-plan-id').value = planId;
            document.getElementById('goal-modal-plan-year').value = year;
            if (milestone && milestone.text) {
                document.getElementById('goal-modal-title-input').value = milestone.text;
            }
        }


        function deleteGoal(goalId) {
            // also removes every sub goal below it (and their tasks)
            const ids = new Set([String(goalId)]);
            let grew = true;
            while (grew) {
                grew = false;
                appState.odysseyGoals.forEach(g => {
                    if (g.parentGoalId !== undefined && g.parentGoalId !== '' && ids.has(String(g.parentGoalId)) && !ids.has(String(g.id))) { ids.add(String(g.id)); grew = true; }
                });
            }
            const doomed = appState.odysseyGoals.find(g => g.id === goalId);
            if (doomed) {
                const par0 = doomed.parentGoalId ? appState.odysseyGoals.find(g => String(g.id) === String(doomed.parentGoalId)) : null;
                trashPush({
                    type: doomed.parentGoalId ? 'subgoal' : 'goal',
                    title: doomed.title,
                    data: {
                        rootId: doomed.id,
                        parentId: doomed.parentGoalId ? doomed.parentGoalId : null,
                        index: par0 && Array.isArray(par0.subGoalIds) ? par0.subGoalIds.findIndex(x => String(x) === String(goalId)) : -1,
                        areaIds: goalAreaIds(rootGoalOf(doomed)).slice(),
                        goals: JSON.parse(JSON.stringify(appState.odysseyGoals.filter(g => ids.has(String(g.id))))),
                        tasks: JSON.parse(JSON.stringify(appState.areaTasks.filter(t => ids.has(String(t.goalId)))))
                    }
                });
            }
            if (doomed && doomed.parentGoalId) {
                const par = appState.odysseyGoals.find(g => String(g.id) === String(doomed.parentGoalId));
                if (par && Array.isArray(par.subGoalIds)) par.subGoalIds = par.subGoalIds.filter(x => String(x) !== String(goalId));
            }
            appState.odysseyGoals = appState.odysseyGoals.filter(g => !ids.has(String(g.id)));
            appState.areaTasks = appState.areaTasks.filter(t => !ids.has(String(t.goalId)));
            saveData();
            renderSidebarAreas();
            renderCurrentWorkspace();
        }

        function toggleGoalSteps(goalId) {
            const goal = appState.odysseyGoals.find(g => g.id === goalId);
            if (goal) {
                goal.isStepsCollapsed = !goal.isStepsCollapsed;
                renderCurrentWorkspace();
            }
        }

        // ownerKey: 'g:<goalId>' = task inside a goal, 'a:<areaId>' = task tied directly to an Area (no goal)
        let addingSubtaskKey = null;

        function findTask(ownerKey, taskId) {
            if (ownerKey.startsWith('g:')) {
                const g = appState.odysseyGoals.find(x => x.id === parseInt(ownerKey.slice(2)));
                return g ? (goalTasks(g).find(t => t.id === taskId) || null) : null;
            }
            return appState.areaTasks.find(t => t.id === taskId) || null;
        }
        function refreshGoalStatusById(goalId) {
            if (goalId === undefined || goalId === null || goalId === '') return;
            const g = appState.odysseyGoals.find(x => String(x.id) === String(goalId));
            if (!g) return;
            const ts = goalTasks(g);
            if (ts.length > 0) g.status = ts.every(t => t.completed) ? 'completed' : 'in-progress';
        }
        function afterTaskChange(ownerKey, goalIds) {
            [].concat(goalIds === undefined ? [] : goalIds).forEach(refreshGoalStatusById);
            saveData();
            renderSidebarAreas();
            renderCurrentWorkspace();
        }

        function openGoalTaskModal(goalId, areaId) { tdOpen(null, areaId, goalId); }
        function openStepModal(goalId) {
            const g = appState.odysseyGoals.find(x => x.id === goalId);
            if (g) tdOpen(null, goalAreaIds(g)[0] || '', goalId);
        }
        function openEditStepModal(goalId, stepId) { openEditAreaTaskModal(stepId); }
        function openAreaTaskModal(areaId) { tdOpen(null, areaId); }
        function openEditAreaTaskModal(taskId) {
            const task = appState.areaTasks.find(x => x.id === taskId);
            if (task) tdOpen(task);
        }

        function addAreaTaskInline(areaId, el, goalId) {
            const title = el.value.trim();
            if (!title) return;
            const inputId = el.id;
            appState.areaTasks.push({ id: Date.now(), areaId: areaId || '', goalId: goalId || '', title: title, deadline: '', completed: false, hasSubtasks: false, subtasks: [] });
            afterTaskChange('a:' + (areaId || ''), goalId || '');
            setTimeout(() => { const i = document.getElementById(inputId); if (i) i.focus(); }, 0);
        }

        function toggleTask(ownerKey, taskId) {
            const task = findTask(ownerKey, taskId);
            if (!task) return;
            task.completed = !task.completed;
            if (task.hasSubtasks && Array.isArray(task.subtasks)) task.subtasks.forEach(s => { s.completed = task.completed; });
            afterTaskChange(ownerKey, task.goalId);
        }
        function toggleStepCompleted(goalId, stepId) {
            toggleTask('a:', stepId);
        }

        function deleteStep(goalId, stepId) { deleteAreaTask(stepId); }
        function deleteAreaTask(taskId) {
            const gone = appState.areaTasks.find(t => t.id === taskId);
            if (gone) trashPush({ type: 'task', title: gone.title, data: JSON.parse(JSON.stringify(gone)) });
            appState.areaTasks = appState.areaTasks.filter(t => t.id !== taskId);
            afterTaskChange('a:', gone ? gone.goalId : '');
        }

        function showAddSubtask(ownerKey, taskId) {
            addingSubtaskKey = ownerKey + '|' + taskId;
            renderCurrentWorkspace();
        }
        function cancelAddSubtask() {
            addingSubtaskKey = null;
            renderCurrentWorkspace();
        }
        function submitAddSubtask(ownerKey, taskId) {
            const input = document.getElementById('subtask-input-' + taskId);
            const val = input ? input.value.trim() : '';
            const task = findTask(ownerKey, taskId);
            addingSubtaskKey = null;
            if (task && val) {
                if (!Array.isArray(task.subtasks)) task.subtasks = [];
                task.subtasks.push({ id: Date.now(), title: val, completed: false });
                task.completed = false;
                afterTaskChange(ownerKey);
            } else {
                renderCurrentWorkspace();
            }
        }
        function toggleSubtask(ownerKey, taskId, subId) {
            const task = findTask(ownerKey, taskId);
            if (!task) return;
            const sub = (task.subtasks || []).find(s => s.id === subId);
            if (!sub) return;
            sub.completed = !sub.completed;
            task.completed = task.subtasks.length > 0 && task.subtasks.every(s => s.completed);
            afterTaskChange(ownerKey);
        }
        function deleteSubtask(ownerKey, taskId, subId) {
            const task = findTask(ownerKey, taskId);
            if (!task) return;
            task.subtasks = (task.subtasks || []).filter(s => s.id !== subId);
            if (task.subtasks.length > 0) task.completed = task.subtasks.every(s => s.completed);
            afterTaskChange(ownerKey);
        }

        function autoGrowTextarea(el) {
            el.style.height = 'auto';
            el.style.height = el.scrollHeight + 'px';
        }
        (function () {
            const init = () => {
                const d = document.getElementById('goal-modal-description');
                const m = d && d.closest('.fixed');
                if (!m) return;
                new MutationObserver(() => { if (!m.classList.contains('hidden')) autoGrowTextarea(d); }).observe(m, { attributes: true, attributeFilter: ['class'] });
            };
            if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
        })();

        // ===== Task form (Area tasks) =====
        // Task fields: title, description, areaId ('' = none), goalId ('' = none), date, startTime, duration (HH:MM), deadline, priority (high|medium|low|'')
        let tf = null;
        let tdMode = 'modal';
        const TD_PRIORITY = {
            high:   { label: '!!! สูง', color: '#ef4444' },
            medium: { label: '!! กลาง', color: '#eab308' },
            low:    { label: '! ต่ำ',   color: '#3b82f6' },
            none:   { label: 'ไม่มี',    color: '#22c55e' }
        };
        // Goal importance uses the same colours as Task priority
        function impText(level, map) {
            const pr = TD_PRIORITY[level];
            return pr ? `<span class="font-semibold" style="color:${pr.color}">${map[level]}</span>` : '-';
        }
        const TD_INPUT_CLS = 'flex-1 min-w-0 bg-transparent border-0 p-0 text-xs text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-0';
        const TD_CHIP_CLS = 'px-2 py-1 rounded-lg bg-slate-100 text-[11px] font-semibold text-slate-600 hover:bg-indigo-50 hover:text-indigo-600';
        const TD_POP_CLS = 'hidden absolute right-0 top-full mt-1 z-30 bg-white border border-slate-200 rounded-xl shadow-lg p-2';

        function tdIso(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
        function tdQuickDate(kind) {
            const d = new Date();
            if (kind === 'tomorrow') d.setDate(d.getDate() + 1);
            if (kind === 'nextweek') d.setDate(d.getDate() + 7);
            return tdIso(d);
        }
        function tdParseDate(txt) {
            txt = (txt || '').trim();
            if (!txt) return '';
            let y, mo, d, m = txt.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{2,4})$/);
            if (m) { d = +m[1]; mo = +m[2]; y = +m[3]; if (cfg().dateFmt === 'mdy') [d, mo] = [mo, d]; }
            else {
                m = txt.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
                if (!m) return null;
                y = +m[1]; mo = +m[2]; d = +m[3];
            }
            if (y < 100) y += 2000;
            if (y > 2400) y -= 543;
            const dt = new Date(y, mo - 1, d);
            if (dt.getFullYear() !== y || dt.getMonth() !== mo - 1 || dt.getDate() !== d) return null;
            return tdIso(dt);
        }
        function tdParseTime(txt) {
            txt = (txt || '').trim();
            const ap = txt.match(/\s*([ap])\.?m\.?$/i);
            if (ap) txt = txt.slice(0, ap.index);
            if (!txt) return '';
            let h, m, x = txt.match(/^(\d{1,2})[:.](\d{1,2})$/);
            if (x) { h = +x[1]; m = +x[2]; }
            else if ((x = txt.match(/^(\d{1,2})$/))) { h = +x[1]; m = 0; }
            else if ((x = txt.match(/^(\d{1,2})(\d{2})$/))) { h = +x[1]; m = +x[2]; }
            else return null;
            if (ap) { if (h < 1 || h > 12) return null; h = h % 12 + (ap[1].toLowerCase() === 'p' ? 12 : 0); }
            if (h > 23 || m > 59) return null;
            return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
        }
        function tdParseDuration(txt) {
            txt = (txt || '').trim();
            if (!txt) return '';
            let h, m, x = txt.match(/^(\d{1,2}):(\d{1,2})$/);
            if (x) { h = +x[1]; m = +x[2]; }
            else if ((x = txt.match(/^(\d{1,2})$/))) { const t = +x[1]; h = Math.floor(t / 60); m = t % 60; }
            else if ((x = txt.match(/^(\d{1,2})(\d{2})$/))) { h = +x[1]; m = +x[2]; }
            else return null;
            if (m > 59) return null;
            return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
        }

        function tdRow(icon, control, field, extra, wrapCls) {
            return `<div class="flex items-center gap-2 rounded-xl border border-slate-200 px-2.5 py-2 focus-within:border-indigo-500 ${wrapCls || ''}">${icon}${control}${extra || ''}<button type="button" id="td-clear-${field}" onmousedown="event.preventDefault()" onclick="tdClear('${field}')" class="hidden text-slate-300 hover:text-rose-500 shrink-0" title="ล้างออก"><i class="fa-solid fa-xmark text-[10px]"></i></button></div>`;
        }
        function tdIcon(cls) { return `<i class="fa-solid ${cls} text-slate-400 w-4 text-center text-xs shrink-0"></i>`; }
        const TD_MONTHS = ['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน', 'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'];
        function tdToggleCal(field) {
            const el = document.getElementById('td-cal-' + field);
            if (!el || !tf) return;
            const willOpen = el.classList.contains('hidden');
            tdClosePops();
            if (willOpen) { el.classList.remove('hidden'); tdRenderCal(field); }
        }
        function tdCalNav(field, delta) {
            const v = tf && tf.cal[field];
            if (!v) return;
            let m = v.m + delta, y = v.y;
            if (m < 0) { m = 11; y--; }
            if (m > 11) { m = 0; y++; }
            tf.cal[field] = { y, m };
            tdRenderCal(field);
        }
        function tdRenderCal(field) {
            const el = document.getElementById('td-cal-' + field);
            if (!el || !tf) return;
            if (!tf.cal[field]) {
                const base = tf[field] ? new Date(tf[field] + 'T00:00:00') : new Date();
                tf.cal[field] = { y: base.getFullYear(), m: base.getMonth() };
            }
            const { y, m } = tf.cal[field];
            const first = (new Date(y, m, 1).getDay() - wsDay(0) + 7) % 7;
            const days = new Date(y, m + 1, 0).getDate();
            const todayIso = tdIso(new Date());
            let cells = '';
            for (let i = 0; i < first; i++) cells += '<span></span>';
            for (let d = 1; d <= days; d++) {
                const iso = y + '-' + String(m + 1).padStart(2, '0') + '-' + String(d).padStart(2, '0');
                const sel = tf[field] === iso;
                const cls = sel ? 'bg-indigo-600 text-white font-semibold' : (iso === todayIso ? 'text-indigo-600 font-bold ring-1 ring-indigo-300' : 'text-slate-600 hover:bg-slate-100');
                cells += `<button type="button" onclick="tdSet('${field}','${iso}',true)" class="h-7 rounded-lg text-[11px] ${cls}">${d}</button>`;
            }
            const wk = wkHead().map(w => `<span class="text-[10px] text-slate-400 text-center">${w}</span>`).join('');
            el.innerHTML = `
                <div class="flex flex-wrap gap-1.5 mb-2">
                    <button type="button" onclick="tdSet('${field}', tdQuickDate('today'), true)" class="${TD_CHIP_CLS}">วันนี้</button>
                    <button type="button" onclick="tdSet('${field}', tdQuickDate('tomorrow'), true)" class="${TD_CHIP_CLS}">วันพรุ่งนี้</button>
                    <button type="button" onclick="tdSet('${field}', tdQuickDate('nextweek'), true)" class="${TD_CHIP_CLS}">สัปดาห์หน้า</button>
                </div>
                <div class="flex items-center justify-between mb-1">
                    <button type="button" onclick="tdCalNav('${field}', -1)" class="w-7 h-7 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-indigo-600" title="เดือนก่อนหน้า"><i class="fa-solid fa-chevron-left text-[10px]"></i></button>
                    <span class="text-xs font-semibold text-slate-700">${TD_MONTHS[m]} ${y}</span>
                    <button type="button" onclick="tdCalNav('${field}', 1)" class="w-7 h-7 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-indigo-600" title="เดือนถัดไป"><i class="fa-solid fa-chevron-right text-[10px]"></i></button>
                </div>
                <div class="grid grid-cols-7 gap-0.5 mb-0.5">${wk}</div>
                <div class="grid grid-cols-7 gap-0.5">${cells}</div>`;
        }
        function tdBuildProps() {
            const box = document.getElementById('task-detail-props');
            if (!box || box.dataset.built) return;
            box.dataset.built = '1';
            const dateInput = (f, ph) => `<input id="td-${f}" type="text" placeholder="${ph}" autocomplete="off" onblur="tdCommit('${f}')" onkeydown="if(event.key==='Enter'){event.preventDefault();tdCommit('${f}');tdClosePops();}" class="${TD_INPUT_CLS}">`;
            let hours = '', mins = '';
            for (let h = 0; h < 24; h++) { const v = String(h).padStart(2, '0'); hours += `<button type="button" data-h="${v}" onmousedown="event.preventDefault()" onclick="tdPickTime('h','${v}')" class="py-1 rounded-lg text-xs text-slate-600 hover:bg-slate-50">${cfg().timeFmt === '12' ? (h % 12 || 12) + (h < 12 ? 'am' : 'pm') : v}</button>`; }
            for (let m = 0; m < 60; m += 5) { const v = String(m).padStart(2, '0'); mins += `<button type="button" data-m="${v}" onmousedown="event.preventDefault()" onclick="tdPickTime('m','${v}')" class="py-1 rounded-lg text-xs text-slate-600 hover:bg-slate-50">${v}</button>`; }
            const durChips = ['00:15', '00:30', '00:45', '01:00', '01:30', '02:00', '03:00', '04:00'].map(v => `<button type="button" data-d="${v}" onmousedown="event.preventDefault()" onclick="tdSet('duration','${v}',true)" class="block w-full text-left px-2 py-1.5 rounded-lg text-xs text-slate-600 hover:bg-slate-50">${v}</button>`).join('');
            const calBtn = (f, ic) => `<button type="button" id="td-calbtn-${f}" onclick="tdToggleCal('${f}')" title="เลือกจากปฏิทิน" class="w-9 shrink-0 rounded-xl border border-slate-200 text-slate-400 hover:text-indigo-600 hover:border-indigo-300 flex items-center justify-center transition-colors"><i class="fa-solid ${ic} text-xs"></i></button>`;
            const dateBlock = (f, ic, ph, extra) => `<div class="td-wrap"><div class="flex items-stretch gap-1.5">${calBtn(f, ic)}${tdRow('', dateInput(f, ph), f, extra, 'flex-1 min-w-0')}</div><div id="td-cal-${f}" class="hidden mt-1.5 rounded-xl border border-slate-200 bg-white p-2"></div></div>`;
            const prChips = ['high', 'medium', 'low', 'none'].map(k => `<button type="button" onmousedown="event.preventDefault()" onclick="tdSet('priority','${k}',true)" class="w-full text-left px-2 py-1.5 rounded-lg text-xs font-semibold hover:bg-slate-50" style="color:${TD_PRIORITY[k].color}">${TD_PRIORITY[k].label}</button>`).join('');
            box.innerHTML = `
                <div class="td-wrap relative">
                    ${tdRow(tdIcon('fa-layer-group'), `<button type="button" id="td-area-label" onclick="tdTogglePop('area')" class="flex-1 min-w-0 text-left text-xs truncate focus:outline-none"></button>`, 'area')}
                    <div id="td-pop-area" class="${TD_POP_CLS} w-64"></div>
                </div>
                ${dateBlock('date', 'fa-calendar-day', 'Date (วว/ดด/ปปปป)', `<button type="button" title="วนซ้ำ" class="text-slate-300 hover:text-indigo-500 shrink-0"><i class="fa-solid fa-repeat text-[10px]"></i></button>`)}
                <div class="td-wrap relative">
                    ${tdRow(tdIcon('fa-clock'), `<input id="td-start" type="text" placeholder="Start time (HH:MM)" autocomplete="off" onfocus="tdTogglePop('start', true)" onblur="tdCommit('start')" onkeydown="if(event.key==='Enter'){event.preventDefault();tdCommit('start');tdClosePops();}" class="${TD_INPUT_CLS}">`, 'start')}
                    <div id="td-pop-start" class="${TD_POP_CLS} w-56">
                        <div class="flex gap-2">
                            <div class="flex-1"><p class="text-[10px] text-slate-400 mb-1">ชั่วโมง</p><div class="grid grid-cols-2 gap-1 max-h-40 overflow-y-auto">${hours}</div></div>
                            <div class="flex-1"><p class="text-[10px] text-slate-400 mb-1">นาที</p><div class="grid grid-cols-2 gap-1 max-h-40 overflow-y-auto">${mins}</div></div>
                        </div>
                    </div>
                </div>
                <div class="td-wrap relative">
                    ${tdRow(tdIcon('fa-hourglass-half'), `<input id="td-duration" type="text" inputmode="numeric" maxlength="5" placeholder="Duration (HH:MM)" autocomplete="off" oninput="this.value=this.value.replace(/[^0-9:]/g,'')" onfocus="tdTogglePop('duration', true)" onblur="tdCommit('duration')" onkeydown="if(event.key==='Enter'){event.preventDefault();tdCommit('duration');tdClosePops();}" class="${TD_INPUT_CLS}">`, 'duration')}
                    <div id="td-pop-duration" class="${TD_POP_CLS} w-40">${durChips}</div>
                </div>
                ${dateBlock('deadline', 'fa-flag-checkered', 'Deadline (วว/ดด/ปป)')}
                <div class="td-wrap relative">
                    ${tdRow(`<span id="td-priority-icon" class="font-bold text-[11px] w-4 text-center shrink-0 leading-none text-slate-400">!!!</span>`, `<button type="button" id="td-priority-label" onclick="tdTogglePop('priority')" class="flex-1 min-w-0 text-left text-xs truncate focus:outline-none"></button>`, 'priority')}
                    <div id="td-pop-priority" class="${TD_POP_CLS} w-40">${prChips}</div>
                </div>
                <div>
                    <div class="flex items-center gap-2 rounded-xl border border-slate-200 px-2.5 py-2 focus-within:border-indigo-500">
                        ${tdIcon('fa-bell')}
                        <select id="task-detail-reminder" class="flex-1 min-w-0 bg-transparent border-0 p-0 text-xs text-slate-700 focus:outline-none focus:ring-0"><option value="" disabled selected>Reminder</option><option value="relative">Relative time</option><option value="fixed">Fixed time</option></select>
                    </div>
                </div>
                <div class="rounded-xl border border-slate-200 px-2.5 py-2 space-y-1.5">
                    <div id="td-tags" class="flex flex-wrap gap-1"></div>
                    <div class="flex items-center gap-2">${tdIcon('fa-tag')}<input id="td-tag-input" type="text" placeholder="Tag ใหม่ แล้วกด Enter" autocomplete="off" onkeydown="if(event.key==='Enter'){event.preventDefault(); tdTagAdd(this);}" class="flex-1 min-w-0 bg-transparent border-0 p-0 text-xs text-slate-700 focus:outline-none focus:ring-0"></div>
                </div>`;
        }

        function tdAreaLabel() {
            const a = appState.areas.find(x => x.id === tf.areaId);
            if (!a) return '';
            const g = tf.goalId ? appState.odysseyGoals.find(x => String(x.id) === String(tf.goalId)) : null;
            return g ? a.name + ' › ' + g.title : a.name;
        }
        function tdSync() {
            if (!tf) return;
            const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
            setVal('td-date', formatDate(tf.date));
            setVal('td-deadline', formatDate(tf.deadline));
            setVal('td-start', fmtTimeStr(tf.start)); setVal('td-duration', tf.duration);
            ['date', 'start', 'duration', 'deadline', 'priority', 'area'].forEach(f => {
                const has = f === 'area' ? !!tdAreaLabel() : !!tf[f];
                const c = document.getElementById('td-clear-' + f);
                if (c) c.classList.toggle('hidden', !has);
            });
            const parts = (tf.start || '').split(':');
            document.querySelectorAll('#td-pop-start [data-h]').forEach(b => { const on = b.dataset.h === parts[0]; b.classList.toggle('bg-indigo-100', on); b.classList.toggle('text-indigo-700', on); });
            document.querySelectorAll('#td-pop-start [data-m]').forEach(b => { const on = b.dataset.m === parts[1]; b.classList.toggle('bg-indigo-100', on); b.classList.toggle('text-indigo-700', on); });
            document.querySelectorAll('#td-pop-duration [data-d]').forEach(b => { const on = b.dataset.d === tf.duration; b.classList.toggle('bg-indigo-100', on); b.classList.toggle('text-indigo-700', on); });
            ['date', 'deadline'].forEach(f => { const pnl = document.getElementById('td-cal-' + f); if (pnl && !pnl.classList.contains('hidden')) tdRenderCal(f); });
            const pr = TD_PRIORITY[tf.priority];
            const pl = document.getElementById('td-priority-label');
            const pi = document.getElementById('td-priority-icon');
            if (pl) { pl.textContent = pr ? pr.label : 'Priority (ระดับความสำคัญ)'; pl.style.color = pr ? pr.color : '#94a3b8'; pl.style.fontWeight = pr ? '600' : ''; }
            if (pi) pi.style.color = pr ? pr.color : '#94a3b8';
            const al = document.getElementById('td-area-label');
            const label = tdAreaLabel();
            if (al) { al.textContent = label || 'Area of life'; al.title = label; al.style.color = label ? '#334155' : '#94a3b8'; }
        }
        function tdTogglePop(name, forceOpen) {
            const el = document.getElementById('td-pop-' + name);
            if (!el) return;
            const willOpen = forceOpen ? true : el.classList.contains('hidden');
            tdClosePops(name);
            el.classList.toggle('hidden', !willOpen);
            if (willOpen && name === 'area') tdRenderAreaPop();
        }
        function tdClosePops(except) {
            document.querySelectorAll('[id^="td-pop-"]').forEach(e => { if (e.id !== 'td-pop-' + except) e.classList.add('hidden'); });
            document.querySelectorAll('[id^="td-cal-"]').forEach(e => e.classList.add('hidden'));
        }
        function tdSet(field, val, close) {
            if (!tf) return;
            tf[field] = val;
            if (tf.cal) tf.cal[field] = null;
            tdSync();
            if (close) tdClosePops();
        }
        function tdClear(field) {
            if (!tf) return;
            if (field === 'area') { tf.areaId = ''; tf.goalId = ''; }
            else tf[field] = '';
            tdSync();
            tdClosePops();
        }
        function tdCommit(field) {
            if (!tf) return;
            const el = document.getElementById('td-' + field);
            if (!el) return;
            const parse = (field === 'date' || field === 'deadline') ? tdParseDate : (field === 'start' ? tdParseTime : tdParseDuration);
            const v = parse(el.value);
            if (v === null) {
                showToast(field === 'duration' ? 'Duration ต้องเป็นรูปแบบ HH:MM เช่น 01:20' : (field === 'start' ? 'เวลาไม่ถูกต้อง (HH:MM)' : 'วันที่ไม่ถูกต้อง (วว/ดด/ปปปป)'));
            } else {
                tf[field] = v;
                if (tf.cal) tf.cal[field] = null;
            }
            tdSync();
        }
        function tdPickTime(part, val) {
            if (!tf) return;
            let [h, m] = (tf.start || '').split(':');
            if (part === 'h') { h = val; m = m || '00'; } else { m = val; h = h || '09'; }
            tf.start = h + ':' + m;
            tdSync();
            if (part === 'm') tdClosePops();
        }
        function tdRenderAreaPop() {
            const el = document.getElementById('td-pop-area');
            if (!el || !tf) return;
            const st = el.scrollTop;
            el.innerHTML = appState.areas.map(a => {
                const goals = appState.odysseyGoals.filter(g => goalInArea(g, a.id));
                const flat = [];
                goals.forEach(g => { flat.push({ g, d: 0 }); subGoalsOf(g).forEach(c => flat.push({ g: c, d: 1 })); });
                const open = !!tf.expanded[a.id];
                const selA = tf.areaId === a.id && !tf.goalId;
                let h = `<div class="flex items-center gap-1">
                    <button type="button" onmousedown="event.preventDefault()" onclick="tdToggleExpand('${escapeHtml(a.id)}')" class="w-5 h-6 text-slate-400 hover:text-indigo-600 shrink-0" title="ขยาย/ย่อ"><i class="fa-solid fa-chevron-${open ? 'down' : 'right'} text-[9px]"></i></button>
                    <button type="button" onmousedown="event.preventDefault()" onclick="tdPickArea('${escapeHtml(a.id)}', '')" class="flex-1 min-w-0 text-left px-1.5 py-1 rounded-lg text-xs truncate ${selA ? 'bg-indigo-100 text-indigo-700 font-semibold' : 'text-slate-700 hover:bg-slate-50'}"><i class="fa-solid ${a.icon} text-${a.color}-500 mr-1.5"></i>${escapeHtml(a.name)}</button>
                </div>`;
                if (open) {
                    h += `<div class="ml-6 space-y-0.5 mb-1">` + (goals.length === 0 ? `<p class="text-[11px] text-slate-400 px-1.5 py-1">ยังไม่มีเป้าหมาย</p>` : flat.map(({ g, d }) => {
                        const sel = tf.areaId === a.id && String(tf.goalId) === String(g.id);
                        return `<button type="button" onmousedown="event.preventDefault()" onclick="tdPickArea('${escapeHtml(a.id)}', ${g.id})" class="block w-full text-left px-1.5 py-1 rounded-lg text-[11px] truncate ${sel ? 'bg-indigo-100 text-indigo-700 font-semibold' : 'text-slate-600 hover:bg-slate-50'}" style="padding-left:${6 + d * 12}px"><i class="fa-solid ${d ? 'fa-turn-up fa-rotate-90' : 'fa-bullseye'} text-slate-300 mr-1.5 text-[9px]"></i>${escapeHtml(g.title)}</button>`;
                    }).join('')) + `</div>`;
                }
                return h;
            }).join('');
            el.scrollTop = st;
        }
        function tdToggleExpand(areaId) {
            if (!tf) return;
            tf.expanded[areaId] = !tf.expanded[areaId];
            tdRenderAreaPop();
        }
        function tdPickArea(areaId, goalId) {
            if (!tf) return;
            tf.areaId = areaId;
            tf.goalId = goalId === '' ? '' : goalId;
            tdSync();
            tdClosePops();
        }
        function updateTaskSaveBtn() {
            const btn = document.getElementById('task-detail-save');
            const t = document.getElementById('task-detail-title');
            if (!btn || !t) return;
            const ok = t.value.trim().length > 0;
            btn.disabled = !ok;
            btn.classList.toggle('opacity-50', !ok);
            btn.classList.toggle('cursor-not-allowed', !ok);
            btn.classList.toggle('hover:bg-indigo-700', ok);
            btn.classList.toggle('shadow-md', ok);
        }
        function tdOpen(task, areaId, goalId, mode) {
            tdMode = mode === 'panel' ? 'panel' : 'modal';
            tdBuildProps();
            tf = {
                editId: task ? task.id : '',
                areaId: task ? (task.areaId || '') : (areaId || ''),
                goalId: task ? (task.goalId || '') : (goalId || ''),
                date: task ? (task.date || '') : '',
                start: task ? (task.startTime || '') : '',
                duration: task ? (task.duration || '') : '',
                deadline: task ? (task.deadline || '') : '',
                priority: task ? (task.priority || '') : '',
                tags: task ? [...(task.tags || [])] : [],
                expanded: {},
                cal: { date: null, deadline: null }
            };
            if (tf.areaId && tf.goalId) tf.expanded[tf.areaId] = true;
            document.getElementById('task-detail-title').value = task ? task.title : '';
            document.getElementById('task-detail-desc').value = task ? (task.description || '') : '';
            const rem = document.getElementById('task-detail-reminder'); if (rem) rem.value = '';
            document.getElementById('task-detail-delete').classList.toggle('hidden', !task);
            tdExtra(task);
            document.getElementById('td-tag-input').value = '';
            tdTags();
            tdClosePops();
            tdSync();
            updateTaskSaveBtn();
            if (tdMode === 'modal') {
                document.getElementById('task-detail-modal').classList.remove('hidden');
                setTimeout(() => { const t = document.getElementById('task-detail-title'); if (t) t.focus(); }, 0);
            }
        }
        function closeTaskDetailModal() {
            if (tdMode === 'panel') {
                inboxSel = null;
                tf = null;
                tdMode = 'modal';
                tdClosePops();
                renderCurrentWorkspace();
                return;
            }
            document.getElementById('task-detail-modal').classList.add('hidden');
            tdClosePops();
            tf = null;
        }
        // Dock the task form card into the Inbox right panel (and put it back before any re-render)
        function tdUndock() {
            const card = document.getElementById('task-detail-card');
            const m = document.getElementById('task-detail-modal');
            if (!card || !m || card.parentElement === m) return;
            m.appendChild(card);
            card.classList.add('max-w-2xl', 'shadow-2xl', 'rounded-2xl');
            card.classList.remove('max-w-none', 'border', 'border-slate-200');
            const l = document.getElementById('task-detail-left'), r = document.getElementById('task-detail-props');
            if (l) { l.classList.add('w-[65%]'); l.classList.remove('w-[56%]'); }
            if (r) { r.classList.add('w-[35%]'); r.classList.remove('w-[44%]'); }
        }
        function tdDock() {
            const host = document.getElementById('inbox-task-host');
            const card = document.getElementById('task-detail-card');
            if (!host || !card || !tf || tdMode !== 'panel') return;
            host.appendChild(card);
            card.classList.remove('max-w-2xl', 'shadow-2xl');
            card.classList.add('max-w-none', 'border', 'border-slate-200');
            const l = document.getElementById('task-detail-left'), r = document.getElementById('task-detail-props');
            if (l) { l.classList.remove('w-[65%]'); l.classList.add('w-[56%]'); }
            if (r) { r.classList.remove('w-[35%]'); r.classList.add('w-[44%]'); }
        }
        const tdTagList = () => [...new Set([...(appState.tags || []), ...tf.tags])];
        function tdTags() {
            document.getElementById('td-tags').innerHTML = tdTagList().map((g, i) => `<button type="button" onclick="tdTagToggle(${i})" class="px-2 py-0.5 rounded-full text-[11px] font-semibold ${tf.tags.includes(g) ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-500'}">${escapeHtml(g)}</button>`).join('');
        }
        function tdTagToggle(i) { const g = tdTagList()[i]; tf.tags = tf.tags.includes(g) ? tf.tags.filter(x => x !== g) : tf.tags.concat(g); tdTags(); }
        function tdTagAdd(el) {
            const v = el.value.trim();
            if (v && !tf.tags.includes(v)) tf.tags.push(v);
            el.value = ''; tdTags();
        }
        function tdSave() {
            if (!tf) return;
            ['date', 'start', 'duration', 'deadline'].forEach(tdCommit);
            const title = document.getElementById('task-detail-title').value.trim();
            if (!title) { showToast('กรุณากรอกชื่อ Task'); return; }
            const description = document.getElementById('task-detail-desc').value.trim();
            const prevGoalId = tf.editId ? ((appState.areaTasks.find(t => t.id === tf.editId) || {}).goalId || '') : '';
            let goalId = tf.goalId;
            if (goalId && !appState.odysseyGoals.some(g => String(g.id) === String(goalId))) goalId = '';
            const data = { title, description, areaId: tf.areaId, goalId, date: tf.date, startTime: tf.start, duration: tf.duration, deadline: tf.deadline, priority: tf.priority, tags: tf.tags };
            appState.tags = [...new Set([...(appState.tags || []), ...tf.tags])];
            if (tf.editId) {
                const task = appState.areaTasks.find(t => t.id === tf.editId);
                if (task) Object.assign(task, data);
            } else {
                appState.areaTasks.push(Object.assign({ id: Date.now(), completed: false, hasSubtasks: false, subtasks: [] }, data));
            }
            closeTaskDetailModal();
            afterTaskChange('a:' + data.areaId, [goalId, prevGoalId]);
        }
        function tdDelete() {
            if (!tf || !tf.editId) return;
            const id = tf.editId;
            showConfirmModal('ย้าย Task นี้ไปถังขยะ?', () => { closeTaskDetailModal(); deleteAreaTask(id); });
        }
        document.addEventListener('mousedown', e => { if (tf && !e.target.closest('.td-wrap')) tdClosePops(); });

        function renderAreaTaskRowHtml(ownerKey, task, badges, opts) {
            const tid = task.id;
            const inbox = !!(opts && opts.inbox);
            const subs = Array.isArray(task.subtasks) ? task.subtasks : [];
            const pr = TD_PRIORITY[task.priority];
            const cbStyle = pr ? `--cb:${pr.color}` : '';
            let meta = '';
            if (task.date) meta += `<span class="text-[11px] text-slate-400 whitespace-nowrap"><i class="fa-solid fa-calendar-day text-[10px] mr-0.5"></i>${formatDate(task.date)}${task.startTime ? ' ' + escapeHtml(fmtTimeStr(task.startTime)) : ''}</span>`;
            if (task.deadline) meta += `<span class="text-[11px] text-slate-400 whitespace-nowrap"><i class="fa-solid fa-flag-checkered text-[10px] mr-0.5"></i>${formatDate(task.deadline)}</span>`;
            let html = `
                <div class="border-b border-slate-100 last:border-b-0">
                <div onclick="${inbox ? `selectInboxTask(${tid})` : `openEditAreaTaskModal(${tid})`}" class="flex items-center justify-between gap-2 py-2 px-1 cursor-pointer rounded-lg ${inbox && opts.selected ? 'bg-indigo-50' : 'hover:bg-slate-50'}">
                    <div class="flex items-center gap-2 min-w-0 flex-1">
                        <input type="checkbox" ${task.completed ? 'checked' : ''} onclick="event.stopPropagation()" onchange="toggleTask('${ownerKey}', ${tid})" style="${cbStyle}" class="task-cb">
                        <span class="text-sm truncate ${task.completed ? 'line-through text-slate-400' : 'text-slate-700'}">${favStar(task)}${escapeHtml(task.title)}</span>
                        ${task.hasSubtasks ? `<span class="text-[10px] text-slate-400 shrink-0">(${subs.filter(x => x.completed).length}/${subs.length})</span>` : ''}
                    </div>
                    <div class="flex items-center gap-2 shrink-0">${badges || ''}${meta}${task.hasSubtasks ? `<button onclick="event.stopPropagation(); showAddSubtask('${ownerKey}', ${tid})" class="text-[11px] text-indigo-600 hover:underline font-semibold">+ Sub task</button>` : ''}</div>
                </div>`;
            if (task.hasSubtasks) {
                html += `<div class="pl-8 pb-1.5 space-y-1">`;
                subs.forEach(x => {
                    html += `
                        <div class="flex items-center justify-between gap-2">
                            <label class="flex items-center gap-2 min-w-0 flex-1 cursor-pointer">
                                <input type="checkbox" ${x.completed ? 'checked' : ''} onchange="toggleSubtask('${ownerKey}', ${tid}, ${x.id})" class="rounded text-indigo-600 w-3.5 h-3.5 shrink-0">
                                <span class="text-xs truncate ${x.completed ? 'line-through text-slate-400' : 'text-slate-600'}">${escapeHtml(x.title)}</span>
                            </label>
                            <button onclick="deleteSubtask('${ownerKey}', ${tid}, ${x.id})" class="text-slate-300 hover:text-rose-600 shrink-0" title="ลบ Sub task"><i class="fa-solid fa-xmark text-[10px]"></i></button>
                        </div>`;
                });
                if (addingSubtaskKey === ownerKey + '|' + tid) {
                    html += `
                        <div class="flex items-center gap-1.5 pt-1">
                            <input type="text" id="subtask-input-${tid}" placeholder="ชื่อ Sub task..." class="flex-1 min-w-0 rounded-lg border border-slate-200 p-1.5 text-xs focus:outline-none focus:border-indigo-500" onkeydown="if(event.key==='Enter'){submitAddSubtask('${ownerKey}', ${tid});}">
                            <button onclick="submitAddSubtask('${ownerKey}', ${tid})" class="text-emerald-600 hover:text-emerald-800 p-1"><i class="fa-solid fa-check text-xs"></i></button>
                            <button onclick="cancelAddSubtask()" class="text-slate-400 hover:text-slate-600 p-1"><i class="fa-solid fa-xmark text-xs"></i></button>
                        </div>`;
                }
                html += `</div>`;
            }
            html += `</div>`;
            return html;
        }

        let inboxSel = null;
        let inboxMiss = 'area'; // Inbox tab: area | date | deadline
        function selectInboxTask(id) {
            const t = appState.areaTasks.find(x => x.id === id);
            if (!t) return;
            inboxSel = id;
            tdPanelPage = appState.currentTab;
            tdOpen(t, undefined, undefined, 'panel');
            renderCurrentWorkspace();
        }
        function setInboxMiss(k) { inboxMiss = k; renderCurrentWorkspace(); }
        // Eisenhower Matrix was removed: tasks that were "burned" go to the trash (restorable)
        function migrateBurnedTasks() {
            const burned = appState.areaTasks.filter(x => x.matrix === 'burn');
            if (!burned.length) return;
            burned.forEach(b => trashPush({ type: 'task', title: b.title, data: JSON.parse(JSON.stringify(Object.assign({}, b, { matrix: '' }))) }));
            appState.areaTasks = appState.areaTasks.filter(x => x.matrix !== 'burn');
            saveQuiet();
        }
        // ===== Task list pages (Inbox / All tasks / Today): filter, sort, group, settings =====
        const TV_PLANNED = [['overdue', 'Overdue'], ['today', 'Today'], ['week', 'This week'], ['nextweek', 'Next week'], ['month', 'This month'], ['nextmonth', 'Next month'], ['quarter', 'This quarter'], ['nextquarter', 'Next quarter'], ['custom', 'Custom']];
        const TV_DATE = TV_PLANNED.concat([['nodate', 'No date'], ['hasdate', 'Has date']]);
        const TV_LEVEL = [['high', 'High'], ['medium', 'Medium'], ['low', 'Low'], ['none', 'None']];
        const TV_GROUPS = [['none', 'None'], ['area', 'Life areas'], ['goal', 'Goal'], ['section', 'Section'], ['priority', 'Priority'], ['date', 'Date'], ['deadline', 'Deadline'], ['tag', 'Tag'], ['type', 'Type']];
        // Options a page does not use (Inbox has no Planned / Date / Deadline / Type, and cannot group by Life area / Goal)
        const TV_HIDE = { inbox: { filters: ['planned', 'date', 'deadline', 'type'], groups: ['area', 'goal'] } };
        const TV_DEFAULT = () => ({ group: 'none', sort: 'created', order: 'desc', areas: [], planned: '', pFrom: '', pTo: '', tag: '', tagSel: [], date: '', dFrom: '', dTo: '', deadline: '', lFrom: '', lTo: '', durOp: '', durNum: '', durUnit: 'min', priority: '', type: '', view: 'list', showDone: false });
        const TV_CLEAR = {
            areas: { areas: [] }, planned: { planned: '', pFrom: '', pTo: '' }, tag: { tag: '', tagSel: [] },
            date: { date: '', dFrom: '', dTo: '' }, deadline: { deadline: '', lFrom: '', lTo: '' },
            durOp: { durOp: '', durNum: '', durUnit: 'min' }, priority: { priority: '' }, type: { type: '' }
        };
        let taskViews = {};
        let tvPop = null;
        let tvAreasOpen = false;
        let tdPanelPage = null;
        function tv(page) { return taskViews[page] || (taskViews[page] = TV_DEFAULT()); }
        function tvRender() {
            const el = document.getElementById('tv-pop-body');
            const st = el ? el.scrollTop : 0;
            renderCurrentWorkspace();
            const el2 = document.getElementById('tv-pop-body');
            if (el2) el2.scrollTop = st;
        }
        function tvSet(page, key, val) {
            const v = tv(page);
            v[key] = val;
            if (key === 'view' && val !== 'list' && tdMode === 'panel') { inboxSel = null; tf = null; tdMode = 'modal'; tdClosePops(); }
            if (key === 'sort') v.order = 'desc'; // default: Newest (dates / created) or Highest (priority)
            tvAreasOpen = false;
            tvRender();
        }
        function tvClear(page, key) {
            Object.assign(tv(page), JSON.parse(JSON.stringify(TV_CLEAR[key])));
            tvAreasOpen = false;
            tvRender();
        }
        function tvToggleArea(page, id) {
            const v = tv(page);
            v.areas = v.areas.includes(id) ? v.areas.filter(x => x !== id) : v.areas.concat(id);
            tvRender();
        }
        function tvToggleTag(page, id) {
            const v = tv(page);
            v.tagSel = v.tagSel.includes(id) ? v.tagSel.filter(x => x !== id) : v.tagSel.concat(id);
            tvRender();
        }
        function tvReset(page) {
            const old = tv(page);
            const fresh = TV_DEFAULT();
            fresh.view = old.view; fresh.showDone = old.showDone;
            taskViews[page] = fresh;
            tvAreasOpen = false;
            tvRender();
        }
        function tvTogglePop(name) { tvPop = tvPop === name ? null : name; tvAreasOpen = false; renderCurrentWorkspace(); }
        function tvClosePop() { tvPop = null; tvAreasOpen = false; renderCurrentWorkspace(); }
        function tvToggleAreasOpen() { tvAreasOpen = !tvAreasOpen; tvRender(); }
        // ----- Smart lists: a saved set of Filter + Group by + Sort by (shared by Today and All tasks) -----
        let tvSmart = null;      // open "Add / Edit smart list" popup: { id, name, err }
        let tvListPop = false;   // All tasks title dropdown
        let tvActiveList = '';   // smart list currently applied on All tasks ('' = plain All tasks)
        function tvSmartLists() { return appState.smartLists || (appState.smartLists = []); }
        function tvPickFilter(v) { const o = JSON.parse(JSON.stringify(v)); delete o.view; delete o.showDone; return o; }
        function tvOpenSmart(id, fromPage) {
            tvPop = null; tvAreasOpen = false;
            if (id) {
                const sl = tvSmartLists().find(x => x.id === id);
                if (!sl) return;
                taskViews['_smart'] = Object.assign(TV_DEFAULT(), JSON.parse(JSON.stringify(sl.filter)));
                tvSmart = { id, name: sl.name, err: '' };
            } else {
                taskViews['_smart'] = fromPage ? Object.assign(TV_DEFAULT(), tvPickFilter(tv(fromPage))) : TV_DEFAULT();
                tvSmart = { id: '', name: '', err: '' };
            }
            renderCurrentWorkspace();
            setTimeout(() => { const el = document.getElementById('tv-smart-name'); if (el) el.focus(); }, 0);
        }
        function tvSaveSmart(page) { tvOpenSmart('', page); }
        function tvCancelSmart() { tvSmart = null; tvAreasOpen = false; renderCurrentWorkspace(); }
        function tvCommitSmart() {
            const name = (tvSmart.name || '').trim();
            if (!name) { tvSmart.err = 'กรุณาตั้งชื่อ Smart list'; renderCurrentWorkspace(); return; }
            const f = tvPickFilter(taskViews['_smart']);
            const list = tvSmartLists(), editId = tvSmart.id;
            if (editId) { const sl = list.find(x => x.id === editId); if (sl) { sl.name = name; sl.filter = f; } }
            else list.push({ id: 'sl' + Date.now(), name, filter: f });
            saveData();
            tvSmart = null; tvAreasOpen = false;
            if (editId && tvActiveList === editId) tvApplySmartList(editId); else renderCurrentWorkspace();
            showToast('บันทึก Smart list แล้ว');
        }
        function tvDeleteSmart(id) {
            showConfirmModal('ลบ Smart list นี้?', () => {
                appState.smartLists = tvSmartLists().filter(x => x.id !== id);
                const wasActive = tvActiveList === id;
                saveData();
                if (wasActive) tvApplySmartList(''); else renderCurrentWorkspace();
            });
        }
        function tvToggleListPop() { tvListPop = !tvListPop; renderCurrentWorkspace(); }
        function tvApplySmartList(id) {
            const old = tv('all-tasks');
            const sl = id ? tvSmartLists().find(x => x.id === id) : null;
            const fresh = Object.assign(TV_DEFAULT(), sl ? JSON.parse(JSON.stringify(sl.filter)) : {});
            fresh.view = old.view; fresh.showDone = old.showDone;
            taskViews['all-tasks'] = fresh;
            tvActiveList = sl ? id : '';
            tvListPop = false; tvAreasOpen = false;
            renderCurrentWorkspace();
        }
        function tvAllTasksTitleHtml() {
            const lists = tvSmartLists(), act = lists.find(x => x.id === tvActiveList);
            const item = (id, label) => `<button onclick="tvApplySmartList('${id}')" class="w-full flex items-center justify-between gap-3 px-2.5 py-1.5 rounded-md text-xs font-medium text-left hover:bg-slate-50 ${tvActiveList === id ? 'text-indigo-600' : 'text-slate-700'}"><span class="truncate">${escapeHtml(label)}</span>${tvActiveList === id ? '<i class="fa-solid fa-check text-[10px]"></i>' : ''}</button>`;
            return `<span class="relative inline-block"><button onclick="tvToggleListPop()" class="inline-flex items-center gap-1.5 hover:text-indigo-600">${escapeHtml(act ? act.name : 'All tasks')}<i class="fa-solid fa-chevron-${tvListPop ? 'up' : 'down'} text-[10px] text-slate-400"></i></button>${tvListPop ? `<button onclick="tvToggleListPop()" class="fixed inset-0 z-10 cursor-default" aria-label="ปิดเมนู"></button><div class="absolute left-0 top-full mt-1 w-56 max-h-72 overflow-y-auto bg-white border border-slate-200 rounded-lg shadow-lg z-20 p-1.5 space-y-0.5 text-sm font-normal">${item('', 'All tasks')}${lists.map(sl => item(sl.id, sl.name)).join('')}</div>` : ''}</span>`;
        }
        function tvSmartModalHtml() {
            if (!tvSmart) return '';
            return `
                <div class="fixed inset-0 bg-slate-900/50 z-50 flex items-center justify-center p-4">
                    <div class="bg-white rounded-2xl w-full max-w-md shadow-2xl flex flex-col max-h-[90vh]">
                        <div class="flex items-center justify-between px-4 py-3 border-b border-slate-100">
                            <h3 class="font-bold text-slate-900 text-sm">${tvSmart.id ? 'Edit smart list' : 'Add smart list'}</h3>
                            <button onclick="tvCancelSmart()" class="text-slate-400 hover:text-slate-600"><i class="fa-solid fa-xmark"></i></button>
                        </div>
                        <div class="px-4 pt-3 space-y-1">
                            <label class="text-xs font-semibold text-slate-600">Smart List Title</label>
                            <input id="tv-smart-name" type="text" maxlength="40" value="${escapeHtml(tvSmart.name)}" oninput="tvSmart.name = this.value" onkeydown="if(event.key==='Enter'){tvCommitSmart();}" placeholder="เช่น งานด่วนสัปดาห์นี้" class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:border-indigo-500">
                            ${tvSmart.err ? `<p class="text-xs font-semibold text-rose-600">${tvSmart.err}</p>` : ''}
                        </div>
                        ${renderTvFilterPop('_smart', true)}
                        <div class="flex gap-3 px-4 py-3 border-t border-slate-100">
                            <button onclick="tvCancelSmart()" class="flex-1 py-2 rounded-xl border border-slate-200 text-slate-600 font-medium hover:bg-slate-50 text-sm">Cancel</button>
                            <button onclick="tvCommitSmart()" class="flex-1 py-2 rounded-xl bg-indigo-600 text-white font-medium hover:bg-indigo-700 text-sm">Save</button>
                        </div>
                    </div>
                </div>`;
        }
        function tvIsActive(v) {
            const d = TV_DEFAULT();
            return ['group', 'sort', 'order', 'planned', 'tag', 'date', 'deadline', 'durOp', 'priority', 'type'].some(k => v[k] !== d[k]) || v.areas.length > 0;
        }

        function tvRange(kind, from, to) {
            const now = new Date();
            const y = now.getFullYear(), m = now.getMonth(), d = now.getDate();
            const dow = (now.getDay() - wsDay(1) + 7) % 7; // ค่าเริ่มต้น: จันทร์
            const mk = (yy, mm, dd) => tdIso(new Date(yy, mm, dd));
            if (kind === 'today') return [mk(y, m, d), mk(y, m, d)];
            if (kind === 'week') return [mk(y, m, d - dow), mk(y, m, d - dow + 6)];
            if (kind === 'nextweek') return [mk(y, m, d - dow + 7), mk(y, m, d - dow + 13)];
            if (kind === 'month') return [mk(y, m, 1), mk(y, m + 1, 0)];
            if (kind === 'nextmonth') return [mk(y, m + 1, 1), mk(y, m + 2, 0)];
            const q = Math.floor(m / 3) * 3;
            if (kind === 'quarter') return [mk(y, q, 1), mk(y, q + 3, 0)];
            if (kind === 'nextquarter') return [mk(y, q + 3, 1), mk(y, q + 6, 0)];
            if (kind === 'custom') return [from || '0000-01-01', to || '9999-12-31'];
            return null;
        }
        function tvMatchDate(val, kind, from, to, completed) {
            if (!kind) return true;
            if (kind === 'nodate') return !val;
            if (kind === 'hasdate') return !!val;
            if (!val) return false;
            if (kind === 'overdue') return val < tdIso(new Date()) && !completed;
            const r = tvRange(kind, from, to);
            return !!r && val >= r[0] && val <= r[1];
        }
        function tvDurMin(t) {
            const m = (t.duration || '').match(/^(\d+):(\d{2})$/);
            return m ? (+m[1]) * 60 + (+m[2]) : 0;
        }
        const TV_RANK = { high: 3, medium: 2, low: 1, none: 0.5 };
        function tvApply(tasks, v) {
            let list = tasks.filter(t => {
                if (v.areas.length && !v.areas.includes(t.areaId)) return false;
                if (!tvMatchDate(t.date, v.planned, v.pFrom, v.pTo, t.completed)) return false;
                if (!tvMatchDate(t.date, v.date, v.dFrom, v.dTo, t.completed)) return false;
                if (!tvMatchDate(t.deadline, v.deadline, v.lFrom, v.lTo, t.completed)) return false;
                const tt = Array.isArray(t.tags) ? t.tags : [];
                if (v.tag === 'none' && tt.length) return false;
                if ((v.tag === 'any' || v.tag === 'all') && v.tagSel.length) {
                    if (v.tag === 'any' ? !v.tagSel.some(x => tt.includes(x)) : !v.tagSel.every(x => tt.includes(x))) return false;
                }
                if (v.priority && t.priority !== v.priority) return false;
                if (v.type && (t.type || 'task') !== v.type) return false;
                if (v.durOp) {
                    const mins = tvDurMin(t);
                    if (v.durOp === 'none' && mins) return false;
                    if (v.durOp === 'has' && !mins) return false;
                    const num = parseFloat(v.durNum);
                    if ((v.durOp === 'more' || v.durOp === 'less') && !isNaN(num)) {
                        const thr = num * (v.durUnit === 'hour' ? 60 : 1);
                        if (!mins) return false;
                        if (v.durOp === 'more' && !(mins > thr)) return false;
                        if (v.durOp === 'less' && !(mins < thr)) return false;
                    }
                }
                return true;
            });
            if (v.sort) {
                const key = t => v.sort === 'date' ? (t.date || '') : v.sort === 'deadline' ? (t.deadline || '') : v.sort === 'priority' ? (TV_RANK[t.priority] || 0) : t.id;
                const dir = v.order === 'desc' ? -1 : 1;
                list = list.slice().sort((a, b) => {
                    const ka = key(a), kb = key(b);
                    const ea = ka === '' || (v.sort === 'priority' && !ka), eb = kb === '' || (v.sort === 'priority' && !kb);
                    if (ea && eb) return 0;
                    if (ea) return 1;
                    if (eb) return -1;
                    return ka < kb ? -dir : ka > kb ? dir : 0;
                });
            }
            return list;
        }
        function tvGroups(list, v) {
            if (v.group === 'none') return [{ label: '', items: list }];
            const map = new Map();
            const add = (key, label, t) => { if (!map.has(key)) map.set(key, { key, label, items: [] }); map.get(key).items.push(t); };
            list.forEach(t => {
                if (v.group === 'area') { const a = appState.areas.find(x => x.id === t.areaId); add(a ? a.id : '', a ? a.name : 'ไม่ระบุ Area', t); }
                else if (v.group === 'goal') { const g = appState.odysseyGoals.find(x => String(x.id) === String(t.goalId)); add(g ? String(g.id) : '', g ? g.title : 'ไม่มี Goal', t); }
                else if (v.group === 'priority') add(t.priority || '', { high: '!!! สูง', medium: '!! กลาง', low: '! ต่ำ', none: 'ไม่มี' }[t.priority] || 'ไม่ระบุ Priority', t);
                else if (v.group === 'date') add(t.date || '', t.date ? formatDate(t.date) : 'No date', t);
                else if (v.group === 'deadline') add(t.deadline || '', t.deadline ? formatDate(t.deadline) : 'No deadline', t);
                else if (v.group === 'type') { const ty = t.type || 'task'; add(ty, { task: 'Task', habit: 'Habit', repeat: 'Repeating task' }[ty] || ty, t); }
                else if (v.group === 'tag') add('', 'No tag', t);
                else add('', 'No section', t);
            });
            let groups = Array.from(map.values());
            if (v.group === 'date' || v.group === 'deadline') groups.sort((a, b) => a.key === '' ? 1 : (b.key === '' ? -1 : (a.key < b.key ? -1 : 1)));
            return groups.map(g => ({ label: g.label, items: g.items }));
        }

        function renderTvFilterPop(page, embedded) {
            const v = tv(page);
            const cfg = TV_HIDE[page] || { filters: [], groups: [] };
            const show = k => !cfg.filters.includes(k);
            const selCls = 'w-32 rounded-lg border border-slate-200 bg-white p-1 text-xs text-slate-700 focus:outline-none focus:border-indigo-500';
            const sel = (key, opts, val) => `<select onchange="tvSet('${page}', '${key}', this.value)" class="${selCls}">${val === '' ? '<option value="" disabled selected hidden>Select</option>' : ''}${opts.map(([o, l]) => `<option value="${o}" ${o === val ? 'selected' : ''}>${l}</option>`).join('')}</select>`;
            const xbtn = (key, has) => `<button onclick="tvClear('${page}', '${key}')" title="Remove" class="w-4 shrink-0 text-slate-300 hover:text-rose-500 ${has ? '' : 'invisible'}"><i class="fa-solid fa-xmark text-[10px]"></i></button>`;
            const lab = label => `<span class="text-xs font-medium text-slate-600 shrink-0">${label}</span>`;
            const fixed = (label, control) => `<div class="flex items-center justify-between gap-2 py-1.5">${lab(label)}<span class="flex items-center gap-1.5">${control}<span class="w-4 shrink-0"></span></span></div>`;
            const rrow = (label, control, key, has) => `<div class="flex items-center justify-between gap-2 py-1.5">${lab(label)}<span class="flex items-center gap-1.5">${control}${xbtn(key, has)}</span></div>`;
            const range = (kind, fk, tk) => kind === 'custom' ? `<div class="flex items-center justify-end gap-1 pb-1.5 pr-[1.375rem]"><input type="date" value="${v[fk]}" onchange="tvSet('${page}', '${fk}', this.value)" class="w-[7rem] rounded-lg border border-slate-200 p-1 text-[11px]"><span class="text-slate-400 text-xs">–</span><input type="date" value="${v[tk]}" onchange="tvSet('${page}', '${tk}', this.value)" class="w-[7rem] rounded-lg border border-slate-200 p-1 text-[11px]"></div>` : '';
            const groupOpts = TV_GROUPS.filter(([id]) => !cfg.groups.includes(id));
            const orderOpts = v.sort === 'priority' ? [['asc', 'Lowest'], ['desc', 'Highest']] : [['asc', 'Oldest'], ['desc', 'Newest']];
            const areaDrop = tvAreasOpen ? `<div class="absolute right-0 top-full mt-1 w-52 bg-white border border-slate-200 rounded-lg shadow-lg z-30 p-1.5 space-y-0.5">${appState.areas.map(a => `<label class="flex items-center gap-2 text-xs text-slate-600 cursor-pointer px-1.5 py-1 rounded hover:bg-slate-50"><input type="checkbox" ${v.areas.includes(a.id) ? 'checked' : ''} onchange="tvToggleArea('${page}', '${a.id}')" class="rounded text-indigo-600"><i class="fa-solid ${a.icon} text-${a.color}-500 w-4 text-center text-[11px]"></i><span class="truncate">${escapeHtml(a.name)}</span></label>`).join('')}</div>` : '';
            const areaCtl = `<span class="relative"><button onclick="tvToggleAreasOpen()" class="${selCls} text-left flex items-center justify-between ${v.areas.length ? '' : 'text-slate-400'}">${v.areas.length ? v.areas.length + ' selected' : 'Select'}<i class="fa-solid fa-chevron-${tvAreasOpen ? 'up' : 'down'} text-[9px] text-slate-400"></i></button>${areaDrop}</span>`;
            const tagList = Array.isArray(appState.tags) ? appState.tags : [];
            const tagBox = `<div class="pb-1.5"><div class="rounded-lg border border-dashed border-slate-300 px-2 py-1.5 text-xs ${tagList.length ? 'flex flex-wrap gap-1' : 'text-slate-400'}">${tagList.length ? tagList.map(tg => `<button onclick="tvToggleTag('${page}', '${tg.id}')" class="px-2 py-0.5 rounded-full border text-[11px] ${v.tagSel.includes(tg.id) ? 'bg-indigo-50 border-indigo-300 text-indigo-600' : 'border-slate-200 text-slate-500'}">${escapeHtml(tg.name)}</button>`).join('') : 'No tags created'}</div></div>`;
            const dur = (v.durOp === 'more' || v.durOp === 'less') ? `<div class="flex items-center justify-end gap-1.5 pb-1.5 pr-[1.375rem]"><input type="number" min="0" value="${escapeHtml(v.durNum)}" onchange="tvSet('${page}', 'durNum', this.value)" placeholder="0" class="w-16 rounded-lg border border-slate-200 p-1 text-xs"><select onchange="tvSet('${page}', 'durUnit', this.value)" class="w-[4.5rem] rounded-lg border border-slate-200 bg-white p-1 text-xs"><option value="min" ${v.durUnit === 'min' ? 'selected' : ''}>Minute</option><option value="hour" ${v.durUnit === 'hour' ? 'selected' : ''}>Hours</option></select></div>` : '';
            const rows = [];
            rows.push(`<div class="divide-y divide-slate-100">${fixed('Group by', sel('group', groupOpts, v.group))}${fixed('Sort by', sel('sort', [['date', 'Date'], ['deadline', 'Deadline'], ['priority', 'Priority'], ['created', 'Created']], v.sort))}${fixed('Order', sel('order', orderOpts, v.order))}</div>`);
            const rem = [];
            rem.push(`<div>${rrow('Life areas', areaCtl, 'areas', v.areas.length > 0)}</div>`);
            if (show('planned')) rem.push(`<div>${rrow('Planned', sel('planned', TV_PLANNED, v.planned), 'planned', !!v.planned)}${range(v.planned, 'pFrom', 'pTo')}</div>`);
            rem.push(`<div>${rrow('Tags', sel('tag', [['any', 'Any selected'], ['all', 'All selected'], ['none', 'No tag']], v.tag), 'tag', !!v.tag)}${tagBox}</div>`);
            if (show('date')) rem.push(`<div>${rrow('Date', sel('date', TV_DATE, v.date), 'date', !!v.date)}${range(v.date, 'dFrom', 'dTo')}</div>`);
            if (show('deadline')) rem.push(`<div>${rrow('Deadline', sel('deadline', TV_DATE, v.deadline), 'deadline', !!v.deadline)}${range(v.deadline, 'lFrom', 'lTo')}</div>`);
            rem.push(`<div>${rrow('Duration', sel('durOp', [['none', 'No duration'], ['has', 'Has duration'], ['more', 'More than'], ['less', 'Less than']], v.durOp), 'durOp', !!v.durOp)}${dur}</div>`);
            rem.push(`<div>${rrow('Priority', sel('priority', TV_LEVEL, v.priority), 'priority', !!v.priority)}</div>`);
            if (show('type')) rem.push(`<div>${rrow('Type', sel('type', [['task', 'Task'], ['habit', 'Habit'], ['repeat', 'Repeating task']], v.type), 'type', !!v.type)}</div>`);
            if (embedded) return `<div id="tv-pop-body" class="px-4 py-1.5 overflow-y-auto flex-1 min-h-0">${rows.join('')}<div class="border-t border-slate-200 mt-1 divide-y divide-slate-100">${rem.join('')}</div></div>`;
            return `
                <div class="absolute right-0 top-full mt-1 w-80 bg-white border border-slate-200 rounded-xl shadow-lg z-20 flex flex-col">
                    <div id="tv-pop-body" class="px-3 py-1.5">
                        ${rows.join('')}
                        <div class="border-t border-slate-200 mt-1 divide-y divide-slate-100">${rem.join('')}</div>
                    </div>
                    <div class="flex items-center justify-between gap-2 px-3 py-2 border-t border-slate-200">
                        <button onclick="tvReset('${page}')" class="text-xs font-semibold text-slate-500 hover:text-rose-600">Reset filter</button>
                        ${page === 'inbox' ? '' : `<button onclick="tvSaveSmart('${page}')" class="text-xs font-semibold text-indigo-600 hover:underline">Save as smart list</button>`}
                    </div>
                </div>`;
        }

        function renderTvSettingsPop(page) {
            const v = tv(page);
            const vb = (id, ic, label) => `<button onclick="tvSet('${page}', 'view', '${id}')" title="${label} view" class="py-2 rounded-lg border text-xs flex flex-col items-center gap-0.5 ${v.view === id ? 'border-indigo-500 bg-indigo-50 text-indigo-600' : 'border-slate-200 text-slate-400 hover:text-indigo-600'}"><i class="fa-solid ${ic} text-sm"></i><span class="text-[10px] font-semibold">${label}</span></button>`;
            const lists = tvSmartLists();
            const manage = page === 'inbox' ? '' : `
                    <div class="space-y-1.5 pt-2 border-t border-slate-100">
                        <p class="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Manage list</p>
                        ${lists.length ? lists.map(sl => `<div class="flex items-center justify-between gap-2"><button onclick="tvOpenSmart('${sl.id}')" class="flex-1 min-w-0 text-left text-xs text-slate-700 hover:text-indigo-600 truncate"><i class="fa-solid fa-list-check text-[10px] text-slate-400 mr-1.5"></i>${escapeHtml(sl.name)}</button><button onclick="tvDeleteSmart('${sl.id}')" class="text-slate-300 hover:text-rose-600 shrink-0" title="ลบ"><i class="fa-solid fa-trash text-[10px]"></i></button></div>`).join('') : '<p class="text-xs text-slate-400">ยังไม่มี Smart list</p>'}
                        <button onclick="tvOpenSmart('')" class="text-xs font-semibold text-indigo-600 hover:underline">+ Add smart list</button>
                    </div>`;
            return `
                <div class="absolute right-0 top-full mt-1 w-64 bg-white border border-slate-200 rounded-xl shadow-lg z-20 p-3 space-y-3">
                    <div class="space-y-2">
                        <p class="text-[11px] font-bold text-slate-500 uppercase tracking-wider">View</p>
                        <div class="grid grid-cols-3 gap-2">${vb('list', 'fa-list', 'List')}${vb('kanban', 'fa-table-columns', 'Kanban')}${vb('grid', 'fa-table-cells-large', 'Grid')}</div>
                    </div>${manage}
                    ${page === 'inbox' || page === 'all-tasks' ? `<button onclick="tvPop = null; renderCurrentWorkspace(); tvSet('${page}', 'group', 'none'); sectionAddNow('${page}')" class="w-full text-left text-xs text-slate-700 hover:text-indigo-600 pt-2 border-t border-slate-100"><i class="fa-solid fa-layer-group mr-1.5 text-slate-400"></i>Add task section</button>` : ''}
                    <button onclick="tvSet('${page}', 'showDone', ${!v.showDone})" class="w-full flex items-center justify-between gap-3 text-xs text-slate-700 pt-2 border-t border-slate-100">
                        <span>Show completed tasks</span>
                        <span class="relative inline-block w-8 h-[18px] rounded-full shrink-0 transition-colors ${v.showDone ? 'bg-emerald-500' : 'bg-slate-300'}"><span class="absolute top-[2px] ${v.showDone ? 'left-[16px]' : 'left-[2px]'} w-[14px] h-[14px] bg-white rounded-full transition-all"></span></span>
                    </button>
                </div>`;
        }
        function renderTvToolbar(page) {
            const v = tv(page);
            const btn = (name, ic, title, dot) => `<button onclick="tvTogglePop('${name}')" title="${title}" class="relative w-7 h-7 rounded-lg flex items-center justify-center text-xs transition-colors ${tvPop === name ? 'bg-indigo-50 text-indigo-600' : 'text-slate-500 hover:bg-slate-100'}"><i class="fa-solid ${ic}"></i>${dot ? '<span class="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-indigo-500"></span>' : ''}</button>`;
            return `
                <div class="relative flex items-center gap-1">
                    ${btn('filter', 'fa-filter', 'Filter', tvIsActive(v))}
                    ${btn('settings', 'fa-gear', 'Settings', false)}
                    ${tvPop ? `<button onclick="tvClosePop()" class="fixed inset-0 z-10 cursor-default" aria-label="ปิดเมนู"></button>` : ''}
                    ${tvPop === 'filter' ? renderTvFilterPop(page) : ''}
                    ${tvPop === 'settings' ? renderTvSettingsPop(page) : ''}
                </div>`;
        }

        function updateNavTaskCounts() {
            ['inbox', 'today', 'all-tasks'].forEach(pg => {
                const n = tpBase(pg).length;
                document.querySelectorAll('[data-nav-count="' + pg + '"]').forEach(el => {
                    el.textContent = n;
                    if (pg === 'inbox') el.className = n > 0 ? 'min-w-[18px] h-[18px] px-1 rounded-full bg-rose-500 text-white text-[10px] font-bold inline-flex items-center justify-center' : 'text-[11px] font-medium text-slate-400';
                });
            });
        }
        function tpBase(page, archived) {
            const today = tdIso(new Date());
            const live = appState.areaTasks.filter(t => !!t.archived === !!archived);
            if (page === 'inbox') return live.filter(t => !t.completed && (!t.areaId || !t.date || !t.deadline));
            if (page === 'today') return live.filter(t => t.date === today || t.deadline === today);
            return live;
        }
        function tvCardHtml(task) {
            const pr = TD_PRIORITY[task.priority], area = appState.areas.find(a => a.id === task.areaId);
            const subs = Array.isArray(task.subtasks) ? task.subtasks : [];
            let meta = '';
            if (area) meta += `<span class="text-[10px] px-1.5 py-0.5 rounded-full bg-${area.color}-50 text-${area.color}-700 whitespace-nowrap">${escapeHtml(area.name)}</span>`;
            if (task.date) meta += `<span class="text-[11px] text-slate-400 whitespace-nowrap"><i class="fa-solid fa-calendar-day text-[10px] mr-0.5"></i>${formatDate(task.date)}${task.startTime ? ' ' + escapeHtml(fmtTimeStr(task.startTime)) : ''}</span>`;
            if (task.deadline) meta += `<span class="text-[11px] text-slate-400 whitespace-nowrap"><i class="fa-solid fa-flag-checkered text-[10px] mr-0.5"></i>${formatDate(task.deadline)}</span>`;
            if (pr) meta += `<span class="text-[10px] font-semibold whitespace-nowrap" style="color:${pr.color}">${pr.label}</span>`;
            return `
                <div onclick="openEditAreaTaskModal(${task.id})" class="bg-white border border-slate-200 rounded-xl p-2.5 cursor-pointer hover:border-indigo-300 hover:shadow-sm transition">
                    <div class="flex items-start gap-2">
                        <input type="checkbox" ${task.completed ? 'checked' : ''} onclick="event.stopPropagation()" onchange="toggleTask('a:${task.areaId || ''}', ${task.id})" style="${pr ? '--cb:' + pr.color : ''}" class="task-cb mt-0.5 shrink-0">
                        <span class="text-sm break-words min-w-0 ${task.completed ? 'line-through text-slate-400' : 'text-slate-700'}">${favStar(task)}${escapeHtml(task.title)}${task.hasSubtasks ? ` <span class="text-[10px] text-slate-400">(${subs.filter(x => x.completed).length}/${subs.length})</span>` : ''}</span>
                    </div>
                    ${meta ? `<div class="flex flex-wrap items-center gap-x-2 gap-y-1 mt-1.5 pl-6">${meta}</div>` : ''}
                </div>`;
        }
        // Kanban: one column per group (Group by None = a single column)
        function tvKanbanHtml(groups) {
            return `<div class="flex gap-3 overflow-x-auto pb-3 items-start ${secMenu ? 'min-h-[12rem]' : ''}">${groups.map(g => { const p = g.sid ? secParts(g.sid, g.items.length) : null; return `<div class="w-72 shrink-0 bg-slate-50 rounded-xl p-2 space-y-2">${p ? p.head + (p.collapsed ? '' : p.addRow + g.items.map(tvCardHtml).join('')) : `<div class="flex items-center justify-between px-1 pt-0.5"><span class="text-[11px] font-bold text-slate-600 uppercase tracking-wider truncate">${escapeHtml(g.label || 'Tasks')}</span><span class="text-[11px] font-medium text-slate-400">${g.items.length}</span></div>${g.items.map(tvCardHtml).join('')}`}</div>`; }).join('')}</div>`;
        }
        // Grid: cards in a 2–3 column table, split by group
        function tvGridHtml(groups) {
            return groups.map(g => { const p = g.sid ? secParts(g.sid, g.items.length) : null; if (p && p.collapsed) return p.head; return `${p ? p.head + p.addRow : g.label ? `<p class="pt-3 pb-1 text-[11px] font-bold text-slate-500 uppercase tracking-wider">${escapeHtml(g.label)} <span class="text-slate-400 font-medium">${g.items.length}</span></p>` : ''}<div class="grid grid-cols-2 lg:grid-cols-3 gap-2">${g.items.map(tvCardHtml).join('')}</div>`; }).join('');
        }
        function tvBoxGridHtml(groups, single, pageName) {
            const box = g => { const p = g.sid ? secParts(g.sid, g.items.length) : null; return `<div class="min-w-0 bg-white border border-slate-200 rounded-xl p-2">${p ? p.head + (p.collapsed ? '' : p.addRow) : `<p class="px-1 pb-1 text-[11px] font-bold text-slate-500 uppercase tracking-wider truncate">${escapeHtml(g.label || pageName)} <span class="text-slate-400 font-medium">${g.items.length}</span></p>`}${p && p.collapsed ? '' : `<div class="space-y-1">${g.items.map(t => renderTaskRowHtml('a:' + (t.areaId || ''), t, '', {})).join('')}</div>`}</div>`; };
            return `<div class="grid ${single ? 'grid-cols-1' : 'grid-cols-2'} gap-[5px]" style="min-height:calc(100vh - 12rem);align-content:stretch">${groups.map(box).join('')}</div>`;
        }
        function renderTaskPage(page) {
            const base = tpBase(page);
            if (inboxSel && !base.some(t => t.id === inboxSel)) {
                inboxSel = null;
                if (tdMode === 'panel') { tf = null; tdMode = 'modal'; }
            }
            const v = tv(page);
            const missPred = { area: x => !x.areaId, date: x => !x.date, deadline: x => !x.deadline };
            const items = tvApply(page === 'inbox' ? base.filter(missPred[inboxMiss]) : base, v);
            const secs = v.group === 'none' ? sectionsOf(page) : [];
            const groups = secs.length ? sectionGroups(items, page) : tvGroups(items, v);
            const rowHtml = t => {
                let badges = '';
                return renderTaskRowHtml('a:' + (t.areaId || ''), t, badges, { inbox: true, selected: t.id === inboxSel });
            };
            const listHtml = items.length === 0 && !secs.length
                ? `<p class="text-sm text-slate-400 text-center py-10">${page === 'today' ? 'ไม่มี Task ที่ต้องทำวันนี้' : (tvIsActive(v) ? 'ไม่มี Task ที่ตรงกับตัวกรอง' : (page === 'inbox' ? 'ไม่มี Task ในแท็บนี้' : 'ยังไม่มี Task'))}</p>`
                : secs.length ? `<div class="space-y-1">${areaSectionRows(page, items, list => list.map(rowHtml).join(''))}</div>`
                : groups.map(g => `${g.label ? `<p class="pt-3 pb-1 text-[11px] font-bold text-slate-500 uppercase tracking-wider">${escapeHtml(g.label)} <span class="text-slate-400 font-medium">${g.items.length}</span></p>` : ''}<div class="space-y-1">${g.items.map(rowHtml).join('')}</div>`).join('');
            const addField = (cls) => `
                        <div class="${cls} flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-100">
                            <i class="fa-solid fa-plus text-[10px] text-slate-400 w-4 text-center"></i>
                            <input id="inbox-task-inline-input" type="text" placeholder="เพิ่ม Task" onkeydown="if(event.key==='Enter'){event.preventDefault(); addAreaTaskInline('', this);}" class="flex-1 min-w-0 bg-transparent border-0 p-0 text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-0">
                        </div>`;
            const addRow = page === 'today' ? '' : addField('mb-2');
            const inboxTabs = page === 'inbox' ? `<div class="flex bg-slate-100 rounded-lg p-0.5 gap-0.5 w-fit mb-2">${[['area', 'No Area'], ['date', 'No Date'], ['deadline', 'No Deadline']].map(([id, label]) => `<button onclick="setInboxMiss('${id}')" class="px-3 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap inline-flex items-center gap-1 ${inboxMiss === id ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}">${label}${base.some(missPred[id]) ? '<i class="fa-solid fa-circle-exclamation text-rose-500 text-[10px]"></i>' : ''}</button>`).join('')}</div>` : '';
            const habits = page === 'today' ? habitTodayHtml() : '';
            let right;
            if (inboxSel && tf && tdMode === 'panel') right = `<div id="inbox-task-host"></div>`;
            else right = `<p class="text-sm text-slate-400 text-center py-16">เลือก Task จากรายการด้านซ้ายเพื่อดูและแก้ไขรายละเอียด</p>`;
            const smartModal = tvSmartModalHtml();
            if (v.view === 'kanban' || v.view === 'grid') {
                const body = items.length === 0 && !secs.length ? listHtml : (v.view === 'kanban' ? tvKanbanHtml(groups) : (page === 'inbox' || !['today', 'all-tasks'].includes(page) ? tvGridHtml(groups) : tvBoxGridHtml(groups, v.group === 'none', page === 'today' ? 'Today' : 'All tasks')));
                return `
                <div class="px-4 md:px-8 py-4 space-y-1 min-h-full">
                    ${addRow}
                    ${inboxTabs}
                    ${body}
                    ${habits}
                    ${archHtml(page, tpBase(page, true))}
                </div>${smartModal}`;
            }
            return `
                <div class="flex flex-col md:flex-row min-h-full">
                    <div class="w-full md:w-[42%] shrink-0 md:border-r border-slate-200 px-4 md:px-8 py-4 space-y-1">
                        ${addRow}
                        ${inboxTabs}
                        ${listHtml}
                        ${habits}
                        ${archHtml(page, tpBase(page, true))}
                    </div>
                    <div class="flex-1 min-w-0 p-4 space-y-3">
                        ${right}
                    </div>
                </div>${smartModal}`;
        }
        function renderInboxView() { return renderTaskPage('inbox'); }
        function renderAllTasksView() { return renderTaskPage('all-tasks'); }
        function renderTodayView() { return renderTaskPage('today'); }

        // Shared renderer for one task row (+ its sub tasks) — used by goal detail page and Area page
        function renderTaskRowHtml(ownerKey, task, badges, opts) {
            const tid = task.id;
            const subs = Array.isArray(task.subtasks) ? task.subtasks : [];
            const isGoalOwner = ownerKey.startsWith('g:');
            if (!isGoalOwner) return renderAreaTaskRowHtml(ownerKey, task, badges, opts);
            const editFn = isGoalOwner ? `openEditStepModal(${ownerKey.slice(2)}, ${tid})` : `openEditAreaTaskModal(${tid})`;
            const delFn = isGoalOwner ? `deleteStep(${ownerKey.slice(2)}, ${tid})` : `deleteAreaTask(${tid})`;
            let html = `
                <div class="py-2 border-b border-slate-100 last:border-b-0">
                    <div class="flex items-center justify-between gap-2">
                        <label class="flex items-center gap-2 min-w-0 flex-1 cursor-pointer">
                            <input type="checkbox" ${task.completed ? 'checked' : ''} onchange="toggleTask('${ownerKey}', ${tid})" class="rounded text-indigo-600 w-4 h-4 shrink-0">
                            <span class="text-sm truncate ${task.completed ? 'line-through text-slate-400' : 'text-slate-700'}">${escapeHtml(task.title)}</span>
                            ${task.hasSubtasks ? `<span class="text-[10px] text-slate-400 shrink-0">(${subs.filter(s => s.completed).length}/${subs.length})</span>` : ''}
                        </label>
                        <div class="flex items-center gap-2 shrink-0">
                            ${task.deadline ? `<span class="text-[11px] text-slate-400">${formatDate(task.deadline)}</span>` : ''}
                            ${task.hasSubtasks ? `<button onclick="showAddSubtask('${ownerKey}', ${tid})" class="text-[11px] text-indigo-600 hover:underline font-semibold">+ Sub task</button>` : ''}
                            <button onclick="${editFn}" class="text-slate-300 hover:text-indigo-600" title="แก้ไข Task"><i class="fa-solid fa-pen text-xs"></i></button>
                            <button onclick="${delFn}" class="text-slate-300 hover:text-rose-600" title="ลบ Task"><i class="fa-solid fa-xmark text-xs"></i></button>
                        </div>
                    </div>
            `;
            if (task.hasSubtasks) {
                html += `<div class="pl-6 pt-1.5 space-y-1">`;
                subs.forEach(s => {
                    html += `
                        <div class="flex items-center justify-between gap-2">
                            <label class="flex items-center gap-2 min-w-0 flex-1 cursor-pointer">
                                <input type="checkbox" ${s.completed ? 'checked' : ''} onchange="toggleSubtask('${ownerKey}', ${tid}, ${s.id})" class="rounded text-indigo-600 w-3.5 h-3.5 shrink-0">
                                <span class="text-xs truncate ${s.completed ? 'line-through text-slate-400' : 'text-slate-600'}">${escapeHtml(s.title)}</span>
                            </label>
                            <button onclick="deleteSubtask('${ownerKey}', ${tid}, ${s.id})" class="text-slate-300 hover:text-rose-600 shrink-0" title="ลบ Sub task"><i class="fa-solid fa-xmark text-[10px]"></i></button>
                        </div>
                    `;
                });
                if (addingSubtaskKey === ownerKey + '|' + tid) {
                    html += `
                        <div class="flex items-center gap-1.5 pt-1">
                            <input type="text" id="subtask-input-${tid}" placeholder="ชื่อ Sub task..." class="flex-1 min-w-0 rounded-lg border border-slate-200 p-1.5 text-xs focus:outline-none focus:border-indigo-500" onkeydown="if(event.key==='Enter'){event.preventDefault(); submitAddSubtask('${ownerKey}', ${tid});}">
                            <button onclick="submitAddSubtask('${ownerKey}', ${tid})" class="text-emerald-600 hover:text-emerald-800 p-1"><i class="fa-solid fa-check text-xs"></i></button>
                            <button onclick="cancelAddSubtask()" class="text-slate-400 hover:text-slate-600 p-1"><i class="fa-solid fa-xmark text-xs"></i></button>
                        </div>
                    `;
                }
                html += `</div>`;
            }
            html += `</div>`;
            return html;
        }

        // --- 4. Overview 1 Year View Generator ---
        const overviewMonthNamesShort = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
        const overviewMonthNamesFull = ['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน', 'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'];

        // --- Area-style page header (grid: left slot | segmented tabs | right slot) ---
        // Tabs here are structure only for now: they highlight but do not change the page content.
        const PAGE_HEADER_TEMP = ['Page 1', 'Page 2', 'Page 3'];
        const PAGE_HEADERS = {
            thought: { tabs: ['My Thoughts'] },
            'area-main': { tabs: ['Overview', 'Purpose'], leftButton: 'New life area', leftAction: 'openNewAreaModal()' },
            vision: { tabs: PAGE_HEADER_TEMP },
            odyssey: { tabs: PAGE_HEADER_TEMP },
            reflection: { tabs: PAGE_HEADER_TEMP },
            home: { tabs: PAGE_HEADER_TEMP },
            dashboard: { tabs: PAGE_HEADER_TEMP },
            goals: { tabs: PAGE_HEADER_TEMP, rightHtml: () => goalsViewMenuHtml() },
            habits: { tabs: PAGE_HEADER_TEMP, rightButton: 'New habit', rightAction: 'openHabitModal()' },
            insights: { tabs: PAGE_HEADER_TEMP }
        };
        let pageHeaderTabState = {};
        function setPageHeaderTab(page, idx) {
            pageHeaderTabState[page] = idx;
            const w = document.getElementById('page-header-wrapper');
            if (w) w.innerHTML = pageHeaderHtml(page);
        }
        function pageHeaderHtml(tab) {
            if (tab === 'overview-1y') return overviewToolbarHtml();
            const cfg = PAGE_HEADERS[tab];
            if (!cfg) return '';
            const act = pageHeaderTabState[tab] || 0;
            const left = cfg.leftButton ? `<button ${cfg.leftAction ? `onclick="${cfg.leftAction}"` : ''} class="flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:bg-indigo-50 px-2 py-1 rounded-lg transition-colors whitespace-nowrap"><i class="fa-solid fa-plus text-[10px]"></i>${cfg.leftButton}</button>` : '';
            const tabs = cfg.tabs.map((label, i) => `<button onclick="setPageHeaderTab('${tab}', ${i})" class="px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap ${act === i ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}">${label}</button>`).join('');
            return `
                <div class="grid grid-cols-[1fr_auto_1fr] items-center gap-3 bg-white rounded-2xl border border-slate-200 shadow-sm px-2.5 py-1">
                    <div class="justify-self-start min-w-0">${left}</div>
                    <div class="flex bg-slate-100 rounded-lg p-0.5 gap-0.5 overflow-x-auto">${tabs}</div>
                    <div class="justify-self-end relative">${cfg.rightHtml ? cfg.rightHtml() : cfg.rightButton ? `<button onclick="${cfg.rightAction}" class="flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:bg-indigo-50 px-2 py-1 rounded-lg whitespace-nowrap"><i class="fa-solid fa-plus text-[10px]"></i>${cfg.rightButton}</button>` : ''}</div>
                </div>`;
        }

        let overviewLevel = 'year'; // year | months | week | day
        let overviewCollapsedAreas = {}; // areaId (or '_none') -> true when collapsed
        const OVERVIEW_LEVELS = [['year', 'Year'], ['months', 'Months'], ['week', 'Week'], ['day', 'Day']];

        function toggleOverviewArea(key) {
            overviewCollapsedAreas[key] = !overviewCollapsedAreas[key];
            renderCurrentWorkspace();
        }
        // Timeline rows are grouped per Area (a multi-area goal shows under each of its Areas; goals without an Area go last)
        function overviewGroups(goals) {
            const groups = [];
            appState.areas.forEach(a => {
                const list = goals.filter(g => goalInArea(g, a.id));
                if (list.length) groups.push({ key: a.id, area: a, name: a.name, color: a.color, goals: list });
            });
            const none = goals.filter(g => !goalAreaIds(g).some(id => appState.areas.some(a => a.id === id)));
            if (none.length) groups.push({ key: '_none', area: null, name: 'No Area', color: 'slate', goals: none });
            return groups;
        }
        function overviewGroupHeaderHtml(grp) {
            const collapsed = !!overviewCollapsedAreas[grp.key];
            return `<button onclick="toggleOverviewArea('${grp.key}')" class="w-full flex items-center gap-2 text-left pt-1 select-none">
                        <i class="fa-solid fa-chevron-${collapsed ? 'right' : 'down'} text-xs text-slate-400 w-3"></i>
                        <span class="w-2.5 h-2.5 rounded-full bg-${grp.color}-500 shrink-0"></span>
                        <span class="text-xs font-bold text-slate-700">${escapeHtml(grp.name)}</span>
                        <span class="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-slate-100 text-slate-500">${grp.goals.length}</span>
                    </button>`;
        }

        // --- Timeline & Calendar: shared header state (Calendar content comes in a later round) ---
        let tlView = 'timeline'; // timeline | calendar
        let tlOffset = 0; // steps away from the current period, in units of the active mode (0 = current period)
        const TL_LIMITS = { year: 10, months: 12, week: 4, day: 7 };
        const TL_UNIT = { year: 'ปี', months: 'เดือน', week: 'สัปดาห์', day: 'วัน' };
        const TL_WEEKDAYS = ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'];
        let tlCounts = { timeline: { year: 1, months: 1, week: 1, day: 1 }, calendar: { year: 1, months: 1, week: 1, day: 1 } };
        let tlSub = { year1: 'quarter', yearN: 'year', months1: 'day', monthsN: 'month' };
        let tlShow = { task: true, goal: true, milestone: true };
        let tlShowComplete = true;
        let tlKebabOpen = false;

        // Week system used everywhere on this page: weeks start on Sunday, week 1 = the week that contains 1 Jan
        function tlToday() { const n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); }
        function tlAddDays(d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); }
        function tlWeekStart(d) { return tlAddDays(d, -((d.getDay() - wsDay(0) + 7) % 7)); }
        function tlWeekNo(d) {
            const ws = tlWeekStart(d), we = tlAddDays(ws, 6);
            const j1 = new Date(we.getFullYear(), 0, 1), w1 = tlWeekStart(j1);
            return Math.round((ws - w1) / 604800000) + 1;
        }
        function tlParse(s) {
            if (!s || typeof s !== 'string') return null;
            const m = s.match(/^(\d{4})-(\d{2})-(\d{2})/);
            return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
        }
        function tlFmtDate(d) { return d.getDate() + ' ' + overviewMonthNamesShort[d.getMonth()] + ' ' + d.getFullYear(); }
        function tlFmtRange(a, b) {
            const M = overviewMonthNamesShort;
            if (a.getMonth() === b.getMonth() && a.getFullYear() === b.getFullYear()) return a.getDate() + '–' + b.getDate() + ' ' + M[b.getMonth()] + ' ' + b.getFullYear();
            return a.getDate() + ' ' + M[a.getMonth()] + ' – ' + b.getDate() + ' ' + M[b.getMonth()] + ' ' + b.getFullYear();
        }

        function setTlView(v) { tlView = v; tlKebabOpen = false; renderCurrentWorkspace(); }
        function setOverviewLevel(level) { overviewLevel = level; tlOffset = 0; tlKebabOpen = false; renderCurrentWorkspace(); }
        function tlStepCount(delta) {
            const cur = tlCounts[tlView][overviewLevel] || 1;
            tlCounts[tlView][overviewLevel] = Math.min(tlLimit(overviewLevel), Math.max(1, cur + delta));
            renderCurrentWorkspace();
        }
        function tlShift(delta) { tlOffset += delta; renderCurrentWorkspace(); }
        function tlGoNow() { tlOffset = 0; renderCurrentWorkspace(); }
        function tlSetOffset(v) { tlOffset = parseInt(v) || 0; renderCurrentWorkspace(); }
        function tlSetSub(key, val) { tlSub[key] = val; renderCurrentWorkspace(); }
        function tlToggleShow(k) { tlShow[k] = !tlShow[k]; renderCurrentWorkspace(); }
        function tlToggleComplete() { tlShowComplete = !tlShowComplete; renderCurrentWorkspace(); }
        function tlToggleKebab() { tlKebabOpen = !tlKebabOpen; renderCurrentWorkspace(); }
        function tlSubKey() {
            const n = tlCounts[tlView][overviewLevel] || 1;
            if (overviewLevel === 'year') return n === 1 ? 'year1' : 'yearN';
            if (overviewLevel === 'months') return n === 1 ? 'months1' : 'monthsN';
            return null;
        }
        const TL_SUB_OPTIONS = {
            year1: [['quarter', 'ไตรมาส'], ['month', 'เดือน']],
            yearN: [['year', 'รายปี'], ['quarter', 'ไตรมาส']],
            months1: [['day', 'วัน'], ['week', 'สัปดาห์']],
            monthsN: [['month', 'เดือน'], ['week', 'สัปดาห์']]
        };

        function tlOffsetLabel(mode, o) {
            const T = tlToday(), MF = overviewMonthNamesFull;
            let s;
            if (mode === 'year') s = 'ปี ' + (T.getFullYear() + o);
            else if (mode === 'months') { const b = new Date(T.getFullYear(), T.getMonth() + o, 1); s = MF[b.getMonth()] + ' ' + b.getFullYear(); }
            else if (mode === 'week') { const ws = tlAddDays(tlWeekStart(T), o * 7); s = 'สัปดาห์ที่ ' + tlWeekNo(ws) + ' · ' + tlFmtRange(ws, tlAddDays(ws, 6)); }
            else { const d = tlAddDays(T, o); s = tlFmtDate(d) + ' (' + TL_WEEKDAYS[d.getDay()] + ')'; }
            return s + (o === 0 ? ' · ปัจจุบัน' : '');
        }
        function tlDropdownHtml() {
            const mode = overviewLevel;
            let lo = -30, hi = 90;
            if (mode === 'year') { lo = -3; hi = 10; } else if (mode === 'months') { lo = -12; hi = 36; } else if (mode === 'week') { lo = -12; hi = 60; }
            lo = Math.min(lo, tlOffset); hi = Math.max(hi, tlOffset);
            let html = '';
            for (let o = lo; o <= hi; o++) html += `<option value="${o}" ${o === tlOffset ? 'selected' : ''}>${tlOffsetLabel(mode, o)}</option>`;
            return html;
        }

        function overviewToolbarHtml() {
            const seg = (items, active, fn) => items.map(([id, label]) => `<button onclick="${fn}('${id}')" class="px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap ${active === id ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}">${label}</button>`).join('');
                        const n = tlCounts[tlView][overviewLevel] || 1;
            const lim = tlLimit(overviewLevel) || 1;
            const dis = '';
            const iconBtn = (fn, icon, title) => `<button onclick="${fn}" title="${title}" class="w-7 h-7 rounded-lg text-slate-500 hover:bg-slate-100 flex items-center justify-center text-xs shrink-0"><i class="fa-solid ${icon}"></i></button>`;
            const stepper = `<div class="flex items-center gap-1 ${dis}">
                    <button onclick="tlStepCount(-1)" ${n <= 1 ? 'disabled' : ''} class="w-6 h-6 rounded-md bg-slate-100 text-slate-600 text-xs font-bold hover:bg-slate-200 disabled:opacity-40">−</button>
                    <span class="min-w-[2.5rem] text-center text-[11px] font-semibold text-slate-700">${n + ' ' + TL_UNIT[overviewLevel]}</span>
                    <button onclick="tlStepCount(1)" ${n >= lim ? 'disabled' : ''} class="w-6 h-6 rounded-md bg-slate-100 text-slate-600 text-xs font-bold hover:bg-slate-200 disabled:opacity-40">+</button>
                </div>`;
            const kebab = `<div class="relative justify-self-end">
                    <button onclick="tlToggleKebab()" title="ตัวเลือก" class="w-7 h-7 rounded-lg text-slate-500 hover:bg-slate-100 flex items-center justify-center text-xs"><i class="fa-solid fa-ellipsis-vertical"></i></button>
                    ${tlKebabOpen ? `<div class="fixed inset-0 z-30" onclick="tlToggleKebab()"></div>
                    <div class="absolute right-0 top-full mt-1 w-52 bg-white border border-slate-200 rounded-lg shadow-lg z-40 p-1.5 space-y-0.5">
                        <button onclick="tlToggleComplete()" role="switch" aria-checked="${tlShowComplete}" class="w-full flex items-center justify-between gap-3 px-2 py-1.5 rounded-md hover:bg-slate-50 text-xs font-medium text-slate-700">
                            <span>Show complete</span>
                            <span class="relative w-9 h-5 rounded-full transition-colors ${tlShowComplete ? 'bg-indigo-500' : 'bg-slate-300'} shrink-0"><span class="absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all ${tlShowComplete ? 'left-[18px]' : 'left-0.5'}"></span></span>
                        </button>
                        <button class="w-full text-left px-2 py-1.5 rounded-md hover:bg-slate-50 text-xs font-medium text-slate-400">Options 2</button>
                    </div>` : ''}
                </div>`;
            return `
                    <div class="grid grid-cols-[auto_1fr_auto] items-center gap-3 bg-white rounded-2xl border border-slate-200 shadow-sm px-2.5 py-1">
                        <div class="flex bg-slate-100 rounded-lg p-0.5 gap-0.5">${seg([['timeline', 'Timeline'], ['calendar', 'Calendar']], tlView, 'setTlView')}</div>
                        <div class="justify-self-center flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
                            <div class="flex bg-slate-100 rounded-lg p-0.5 gap-0.5 overflow-x-auto">${seg(OVERVIEW_LEVELS, overviewLevel, 'setOverviewLevel')}</div>
                            ${stepper}
                            <div class="flex items-center gap-1 ${dis}">
                                ${iconBtn('tlShift(-1)', 'fa-chevron-left', 'ก่อนหน้า')}
                                <button onclick="tlGoNow()" class="px-2.5 py-1 rounded-lg border border-slate-200 text-[11px] font-semibold text-slate-600 hover:bg-slate-50 whitespace-nowrap">ปัจจุบัน</button>
                                ${iconBtn('tlShift(1)', 'fa-chevron-right', 'ถัดไป')}
                            </div>
                            <select onchange="tlSetOffset(this.value)" class="rounded-lg border border-slate-200 px-2 py-1 text-[11px] font-semibold text-slate-600 bg-white focus:outline-none focus:border-indigo-500 max-w-[14rem] ${dis}">${tlDropdownHtml()}</select>
                        </div>
                        ${kebab}
                    </div>`;
        }

        // Builds the time columns for the active mode, count and offset
        function tlBuild() {
            const T = tlToday(), N = tlCounts[tlView][overviewLevel] || 1;
            const M = overviewMonthNamesShort, MF = overviewMonthNamesFull;
            const wd = d => TL_WEEKDAYS[d.getDay()];
            const cols = []; let rangeText = '';
            if (overviewLevel === 'year') {
                const y0 = T.getFullYear() + tlOffset;
                const sub = N === 1 ? tlSub.year1 : tlSub.yearN;
                if (sub === 'year') {
                    for (let i = 0; i < N; i++) cols.push({ label: String(y0 + i), start: new Date(y0 + i, 0, 1), end: new Date(y0 + i + 1, 0, 1) });
                } else if (sub === 'month') {
                    for (let m = 0; m < 12; m++) cols.push({ label: M[m], start: new Date(y0, m, 1), end: new Date(y0, m + 1, 1) });
                } else {
                    for (let i = 0; i < N; i++) for (let q = 0; q < 4; q++) cols.push({ label: 'Q' + (q + 1), sub: M[q * 3] + '–' + M[q * 3 + 2], start: new Date(y0 + i, q * 3, 1), end: new Date(y0 + i, q * 3 + 3, 1), grp: N > 1 ? String(y0 + i) : '' });
                }
                rangeText = N === 1 ? 'ปี ' + y0 : 'ปี ' + y0 + '–' + (y0 + N - 1);
            } else if (overviewLevel === 'months') {
                const base = new Date(T.getFullYear(), T.getMonth() + tlOffset, 1);
                const end = new Date(base.getFullYear(), base.getMonth() + N, 1);
                const sub = N === 1 ? tlSub.months1 : tlSub.monthsN;
                if (sub === 'day') {
                    for (let d = new Date(base); d < end; d = tlAddDays(d, 1)) cols.push({ label: String(d.getDate()), sub: wd(d), start: d, end: tlAddDays(d, 1), wk: d.getDay() === 0 || d.getDay() === 6 });
                } else if (sub === 'week') {
                    for (let ws = tlWeekStart(base); ws < end; ws = tlAddDays(ws, 7)) {
                        const cs = ws < base ? base : ws, we = tlAddDays(ws, 7), ce = we > end ? end : we;
                        cols.push({ label: 'W' + tlWeekNo(ws), sub: cs.getDate() + '–' + tlAddDays(ce, -1).getDate(), start: cs, end: ce });
                    }
                } else {
                    for (let i = 0; i < N; i++) {
                        const s = new Date(base.getFullYear(), base.getMonth() + i, 1);
                        cols.push({ label: M[s.getMonth()], start: s, end: new Date(s.getFullYear(), s.getMonth() + 1, 1), grp: String(s.getFullYear()) });
                    }
                }
                const last = tlAddDays(end, -1);
                rangeText = N === 1 ? MF[base.getMonth()] + ' ' + base.getFullYear() : M[base.getMonth()] + ' ' + base.getFullYear() + ' – ' + M[last.getMonth()] + ' ' + last.getFullYear();
            } else if (overviewLevel === 'week') {
                const ws0 = tlAddDays(tlWeekStart(T), tlOffset * 7);
                for (let i = 0; i < N; i++) {
                    const ws = tlAddDays(ws0, i * 7);
                    const grp = 'สัปดาห์ที่ ' + tlWeekNo(ws) + ' · ' + tlFmtRange(ws, tlAddDays(ws, 6));
                    for (let k = 0; k < 7; k++) { const d = tlAddDays(ws, k); cols.push({ label: String(d.getDate()), sub: wd(d), start: d, end: tlAddDays(d, 1), grp, wk: k === 0 || k === 6 }); }
                }
                rangeText = 'สัปดาห์ที่ ' + tlWeekNo(ws0) + (N > 1 ? '–' + tlWeekNo(tlAddDays(ws0, (N - 1) * 7)) : '') + ' · ' + tlFmtRange(ws0, tlAddDays(ws0, N * 7 - 1));
            } else {
                const D = tlAddDays(T, tlOffset);
                if (N === 1) {
                    for (let h = 6; h < 24; h++) cols.push({ label: cfg().timeFmt === '12' ? (h % 12 || 12) + (h < 12 ? 'a' : 'p') : String(h).padStart(2, '0'), start: new Date(D.getFullYear(), D.getMonth(), D.getDate(), h), end: new Date(D.getFullYear(), D.getMonth(), D.getDate(), h + 1), grp: h < 12 ? 'เช้า' : h < 18 ? 'บ่าย' : 'เย็น' });
                    rangeText = tlFmtDate(D) + ' (' + wd(D) + ')';
                } else {
                    for (let i = 0; i < N; i++) { const d = tlAddDays(D, i); cols.push({ label: String(d.getDate()), sub: wd(d), start: d, end: tlAddDays(d, 1), grp: MF[d.getMonth()] + ' ' + d.getFullYear(), wk: d.getDay() === 0 || d.getDay() === 6 }); }
                    rangeText = tlFmtDate(D) + ' – ' + tlFmtDate(tlAddDays(D, N - 1));
                }
            }
            return { cols, rangeText };
        }

        function tlTaskRange(t) {
            const d = tlParse(t.date), dl = tlParse(t.deadline);
            if (d && dl && dl > d) return { start: d, end: tlAddDays(dl, 1) };
            if (d) {
                const tm = (t.startTime || '').match(/^(\d{1,2}):(\d{2})/);
                if (tm) {
                    const s = new Date(d.getFullYear(), d.getMonth(), d.getDate(), +tm[1], +tm[2]);
                    const dm = (t.duration || '').match(/^(\d+):(\d{2})$/);
                    const mins = dm ? (+dm[1] * 60 + +dm[2]) : 60;
                    return { start: s, end: new Date(s.getTime() + Math.max(mins, 15) * 60000), timed: true };
                }
                return { start: d, end: tlAddDays(d, 1) };
            }
            if (dl) return { start: dl, end: tlAddDays(dl, 1) };
            return null;
        }

        // Goals / tasks that overlap the visible columns, grouped by Area (goals first, then tasks; No Area last)
        function tlCollectGroups(cols) {
            const n = cols.length;
            const exists = id => appState.areas.some(a => a.id === id);
            const place = it => {
                let i = -1, j = -1;
                for (let k = 0; k < n; k++) { if (i < 0 && cols[k].end > it.start && cols[k].start < it.end) i = k; if (cols[k].start < it.end && cols[k].end > it.start) j = k; }
                if (i < 0) return false;
                it.i = i; it.j = j; return true;
            };
            const items = tlRawItems().filter(place);
            if (tlShow.milestone) tlMilestonesIn(cols[0].start, cols[n - 1].end).forEach(m => {
                const it = { kind: 'milestone', title: m.title, areas: [m.areaId], start: m.last, end: tlAddDays(m.last, 1), done: m.done, missed: m.missed, pct: 0 };
                if (place(it)) items.push(it);
            });
            const groups = [];
            appState.areas.forEach(a => {
                const list = items.filter(it => it.areas.includes(a.id));
                if (list.length) groups.push({ key: a.id, name: a.name, color: a.color, goals: list });
            });
            const none = items.filter(it => !it.areas.length);
            if (none.length) groups.push({ key: '_none', name: 'No Area', color: 'slate', goals: none });
            const rank = { milestone: 0, goal: 1, task: 2 };
            groups.forEach(grp => grp.goals.sort((a, b) => rank[a.kind] - rank[b.kind] || a.start - b.start));
            return groups;
        }

        function tlTimelineHtml() {
            const b = tlBuild(), cols = b.cols, n = cols.length;
            const labelW = 200, colW = n > 14 ? 44 : 72;
            const tmpl = `${labelW}px repeat(${n}, minmax(${colW}px, 1fr))`;
            const groups = tlCollectGroups(cols);
            let html = `<div class="overflow-x-auto"><div class="relative" style="min-width:${labelW + n * colW}px;">`;
            // "now" marker
            const now = new Date();
            const ni = cols.findIndex(c => now >= c.start && now < c.end);
            if (ni > -1) {
                const f = (ni + (now - cols[ni].start) / (cols[ni].end - cols[ni].start)) / n;
                html += `<div class="absolute top-0 bottom-0 border-l-2 border-dashed border-rose-400 z-20 pointer-events-none" style="left: calc(${labelW}px + (100% - ${labelW}px) * ${f});"><span class="absolute top-0 -translate-x-1/2 text-[10px] font-bold text-rose-500 bg-rose-50 px-1.5 py-0.5 rounded whitespace-nowrap">${overviewLevel === 'day' && tlCounts[tlView].day === 1 ? 'ตอนนี้' : 'วันนี้'}</span></div>`;
            }
            // group header row (year / month / week / part of day)
            if (cols.some(c => c.grp)) {
                html += `<div class="grid" style="grid-template-columns:${tmpl};"><div class="sticky left-0 z-10 bg-white" style="grid-column:1"></div>`;
                for (let k = 0; k < n;) {
                    let e = k; while (e + 1 < n && cols[e + 1].grp === cols[k].grp) e++;
                    html += `<div class="text-[11px] font-bold text-slate-600 text-center border-l border-slate-100 py-1 truncate px-1" style="grid-column:${k + 2} / ${e + 3}">${escapeHtml(cols[k].grp || '')}</div>`;
                    k = e + 1;
                }
                html += `</div>`;
            }
            html += `<div class="grid border-b border-slate-200 pb-2" style="grid-template-columns:${tmpl};">
                    <div class="sticky left-0 z-10 bg-white text-xs font-bold text-slate-700 uppercase tracking-wider pl-2 self-end">เป้าหมาย / Task</div>`;
            cols.forEach((c, k) => {
                html += `<div class="text-center border-l border-slate-100 ${c.wk ? 'bg-slate-50/70' : ''}" style="grid-column:${k + 2}"><div class="text-xs font-bold text-slate-700">${escapeHtml(c.label)}</div>${c.sub ? `<div class="text-[10px] text-slate-400">${escapeHtml(c.sub)}</div>` : ''}</div>`;
            });
            html += `</div><div class="space-y-1 pt-2">`;
            if (!groups.length) {
                html += `<div class="sticky left-0 text-center py-4 text-slate-500 text-xs" style="width:min(100%, 100vw)">ไม่มี${tlShow.goal && tlShow.task ? 'เป้าหมายหรือ Task' : tlShow.goal ? 'เป้าหมาย' : tlShow.task ? ' Task' : 'รายการ (ยังไม่ได้เลือกแสดงอะไร)'}ในช่วงที่เลือก</div>`;
            }
            groups.forEach(grp => {
                html += `<div class="sticky left-0 z-10 bg-white" style="width:${labelW}px">${overviewGroupHeaderHtml(grp)}</div>`;
                if (overviewCollapsedAreas[grp.key]) return;
                grp.goals.forEach(it => {
                    const c = grp.color, isGoal = it.kind === 'goal';
                    if (it.kind === 'milestone') {
                        const col = cols[it.j];
                        const pos = Math.min(100, Math.max(0, (it.start.getTime() + 43200000 - col.start) / (col.end - col.start) * 100));
                        const info = `${it.title} · ${tlFmtDate(it.start)}${it.done ? ' (Achieved)' : it.missed ? ' (Missed)' : ''}`;
                        html += `<div class="grid items-center" style="grid-template-columns:${tmpl};">
                            <div class="sticky left-0 z-10 bg-white min-w-0 pr-3 pl-2 flex items-center gap-1.5" style="grid-column:1;grid-row:1">
                                <i class="fa-solid fa-flag text-[9px] ${it.missed ? 'text-rose-500' : `text-${c}-500`} shrink-0"></i>
                                <span class="truncate text-[11px] font-semibold ${it.done ? 'line-through text-slate-400' : 'text-slate-700'}" title="${escapeHtml(it.title)}">${escapeHtml(it.title)}</span>
                            </div>`;
                        for (let k = 0; k < n; k++) html += `<div class="h-7 border-l border-slate-100 ${cols[k].wk ? 'bg-slate-50/70' : ''}" style="grid-column:${k + 2};grid-row:1"></div>`;
                        html += `<div class="relative h-5 self-center" style="grid-column:${it.j + 2};grid-row:1"><span class="absolute top-1 w-3 h-3 rotate-45 rounded-[2px] ${it.missed ? 'bg-white border-2 border-rose-500' : `bg-${c}-500`}" style="left:calc(clamp(8px, ${pos}%, 100% - 8px) - 6px)" title="${escapeHtml(info)}"></span></div></div>`;
                        return;
                    }
                    const clipL = it.start < cols[0].start, clipR = it.end > cols[n - 1].end;
                    const rad = `${clipL ? 'rounded-l-none' : 'rounded-l-md'} ${clipR ? 'rounded-r-none' : 'rounded-r-md'}`;
                    const wide = (it.j - it.i + 1) * colW >= 56;
                    const tip = `${it.title} · ${it.pct}%${it.done ? ' (สำเร็จแล้ว)' : ''}`;
                    html += `<div class="grid items-center" style="grid-template-columns:${tmpl};">
                        <div class="sticky left-0 z-10 bg-white min-w-0 pr-3 ${isGoal ? 'pl-2' : 'pl-6'} flex items-center gap-1.5" style="grid-column:1;grid-row:1">
                            <i class="fa-solid ${TL_ICON[it.kind]} text-[9px] ${isGoal ? `text-${c}-500` : 'text-slate-400'} shrink-0"></i>
                            <span class="truncate ${isGoal ? 'text-xs font-bold text-slate-900' : 'text-[11px] text-slate-600'} ${it.done ? 'line-through text-slate-400' : ''}" title="${escapeHtml(it.title)}">${escapeHtml(it.title)}</span>
                        </div>`;
                    for (let k = 0; k < n; k++) html += `<div class="h-7 border-l border-slate-100 ${cols[k].wk ? 'bg-slate-50/70' : ''}" style="grid-column:${k + 2};grid-row:1"></div>`;
                    html += `<div class="relative overflow-hidden self-center ${isGoal ? 'h-5' : 'h-4'} flex items-center ${it.done ? 'border-2 border-dashed' : 'border'} border-${c}-500 bg-${c}-500/10 ${rad}" style="grid-column:${it.i + 2} / ${it.j + 3};grid-row:1" title="${escapeHtml(tip)}">
                            <div class="absolute inset-y-0 left-0 bg-${c}-500/35" style="width:${it.pct}%"></div>
                            ${wide ? `<span class="relative px-1.5 text-[10px] font-bold text-${c}-700 whitespace-nowrap">${it.pct}%</span>` : ''}
                        </div></div>`;
                });
            });
            html += `</div></div></div>`;
            return { html, rangeText: b.rangeText };
        }

        // --- Calendar view (shares header state, filters and offset with Timeline) ---
        function tlLimit(mode) { return (tlView === 'calendar' && mode === 'year') ? 1 : TL_LIMITS[mode]; }

        // Every visible goal / task as a plain record (no column placement); colour = first Area, else grey
        function tlRawItems(force) {
            const sh = force || tlShow;
            const exists = id => appState.areas.some(a => a.id === id);
            const colorOf = areas => { const a = appState.areas.find(x => x.id === areas[0]); return a ? a.color : 'slate'; };
            const items = [];
            if (sh.goal) appState.odysseyGoals.filter(isGoalGloballyVisible).forEach(g => {
                const s = tlParse(g.startDate), e = tlParse(g.endDate);
                if (!s || !e) return;
                const done = g.status === 'completed';
                if (done && !tlShowComplete) return;
                const tasks = goalTasks(g);
                const pct = done ? 100 : goalAdd(g, tasks.length ? Math.round(tasks.filter(x => x.completed).length / tasks.length * 100) : 0);
                const areas = goalAreaIds(g).filter(exists);
                items.push({ kind: 'goal', title: g.title, areas, color: colorOf(areas), start: s, end: e >= s ? tlAddDays(e, 1) : tlAddDays(s, 1), done, pct });
            });
            if (sh.task) appState.areaTasks.forEach(t => {
                if (t.archived) return;
                if (t.completed && !tlShowComplete) return;
                const r = tlTaskRange(t);
                if (!r) return;
                let areas = exists(t.areaId) ? [t.areaId] : [];
                if (!areas.length && t.goalId !== undefined && t.goalId !== null && t.goalId !== '') {
                    const g = appState.odysseyGoals.find(x => String(x.id) === String(t.goalId));
                    if (g) areas = goalAreaIds(g).filter(exists).slice(0, 1);
                }
                items.push({ kind: 'task', title: t.title, areas, color: colorOf(areas), start: r.start, end: r.end, timed: !!r.timed, done: !!t.completed, pct: t.completed ? 100 : 0 });
            });
            return items;
        }
        const TL_ICON = { task: 'fa-square-check', goal: 'fa-bullseye', milestone: 'fa-flag' };
        function tlIc(kind) { return `<i class="fa-solid ${TL_ICON[kind]} text-[8px] mr-1"></i>`; }
        const tlRank = e => ['goal', 'milestone', 'task'].indexOf(e.it.kind);
        const tlMsItems = () => tlShow.milestone ? tlMilestonesIn(new Date(1900, 0, 1), new Date(2300, 0, 1)).map(m => ({ kind: 'milestone', title: m.title, areas: [m.areaId], color: m.missed ? 'rose' : m.color, start: m.last, end: tlAddDays(m.last, 1), done: m.done })) : [];
        function tlSameDay(a, b) { return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate(); }
        function tlCovers(it, d) { return it.start < tlAddDays(d, 1) && it.end > d; }
        // Entries for one day: goals only on their start / end day, tasks on every day they cover
        function tlDayEntries(raw, d) {
            const out = [];
            raw.forEach(it => {
                if (it.kind === 'goal') {
                    const isEnd = tlSameDay(tlAddDays(it.end, -1), d), isStart = tlSameDay(it.start, d);
                    if (isStart || isEnd) out.push({ it, tag: isEnd ? 'end' : 'start' });
                } else if (tlCovers(it, d)) out.push({ it, tag: '' });
            });
            return out.sort((a, b) => (tlRank(a) - tlRank(b)) || a.it.start - b.it.start);
        }
        function tlChipHtml(e) {
            const it = e.it, c = it.color;
            const icon = tlIc(it.kind) + (e.tag === 'start' ? '<i class="fa-solid fa-play text-[7px] mr-0.5"></i>' : e.tag === 'end' ? '<i class="fa-solid fa-stop text-[7px] mr-0.5"></i>' : '');
            const tip = `${it.title}${e.tag === 'start' ? ' (เริ่ม)' : e.tag === 'end' ? ' (ครบกำหนด)' : ''}${it.done ? ' · สำเร็จแล้ว' : ''}`;
            return `<div class="truncate text-[10px] leading-4 px-1 rounded bg-${c}-100 text-${c}-700 ${it.kind === 'goal' ? 'font-bold' : ''} ${it.kind === 'milestone' ? `font-bold ring-1 ring-inset ring-${c}-500` : ''} ${it.done ? 'line-through opacity-60' : ''}" title="${escapeHtml(tip)}">${icon}${escapeHtml(it.title)}</div>`;
        }
        function tlWeekdayHeaderHtml() {
            return wkHead().map(w => `<div class="text-[10px] font-semibold text-slate-400 text-center">${w}</div>`).join('');
        }

        function tlZoomMonth(y, m) {
            const T = tlToday();
            overviewLevel = 'months';
            tlCounts.calendar.months = 1;
            tlOffset = (y - T.getFullYear()) * 12 + (m - T.getMonth());
            renderCurrentWorkspace();
        }

        // --- Calendar: Context Banner (all levels) ---
        function tlCalRange() {
            const T = tlToday(), N = tlCounts.calendar[overviewLevel] || 1;
            let s, e;
            if (overviewLevel === 'year') { s = new Date(T.getFullYear() + tlOffset, 0, 1); e = new Date(s.getFullYear() + N, 0, 1); }
            else if (overviewLevel === 'months') { s = new Date(T.getFullYear(), T.getMonth() + tlOffset, 1); e = new Date(s.getFullYear(), s.getMonth() + N, 1); }
            else if (overviewLevel === 'week') { s = tlAddDays(tlWeekStart(T), tlOffset * 7); e = tlAddDays(s, 7 * N); }
            else { s = tlAddDays(T, tlOffset); e = tlAddDays(s, N); }
            return { s, e };
        }
        // Published milestones whose span (created -> last day of target period) overlaps [s, e)
        function tlMilestonesIn(s, e) {
            const out = [];
            appState.areas.forEach(a => areaMilestones(a).forEach(m => {
                const last = msEnd(m);
                if (m.draft || !last || (m.done && !tlShowComplete)) return;
                const c = msCreated(m);
                let from = new Date(c.getFullYear(), c.getMonth(), c.getDate());
                if (from > last) from = last;
                if (from >= e || tlAddDays(last, 1) <= s) return;
                out.push({ title: m.title, color: a.color, areaId: a.id, done: m.done, missed: m.missed, last: last });
            }));
            return out.sort((a, b) => a.last - b.last);
        }
        function tlContextBannerHtml() {
            const N = tlCounts.calendar[overviewLevel] || 1, { s, e } = tlCalRange();
            const unitNow = { year: 'ปีนี้', months: 'เดือนนี้', week: 'สัปดาห์นี้', day: 'วันนี้' };
            const label = tlOffset === 0 ? (N > 1 ? N + ' ' : '') + unitNow[overviewLevel] : tlBuild().rangeText;
            const colorOf = ids => { const a = appState.areas.find(x => ids.includes(x.id)); return a ? a.color : 'slate'; };
            const goals = appState.odysseyGoals.filter(isGoalGloballyVisible).filter(g => {
                const gs = tlParse(g.startDate), ge = tlParse(g.endDate);
                if (!gs || !ge) return false;
                if (g.status === 'completed' && !tlShowComplete) return false;
                return gs < e && tlAddDays(ge, 1) > s;
            });
            const ms = tlMilestonesIn(s, e);
            const pill = (c, icon, text, done) => `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-${c}-100 text-${c}-700 text-[11px] font-semibold max-w-[14rem] ${done ? 'line-through opacity-60' : ''}">${icon}<span class="truncate">${escapeHtml(text)}</span></span>`;
            const more = n => n > 0 ? `<span class="text-[11px] font-semibold text-slate-400">+${n}</span>` : '';
            let content = goals.slice(0, 5).map(g => pill(colorOf(goalAreaIds(g)), '<i class="fa-solid fa-bullseye text-[9px]"></i>', g.title, g.status === 'completed')).join('') + more(goals.length - 5)
                + ms.map(m => pill(m.color, `<i class="fa-solid fa-flag text-[9px] ${m.missed ? 'text-rose-500' : ''}"></i>`, m.title, m.done)).join('');
            if (!content) content = `<span class="text-slate-400">ยังไม่มี Goal หรือ Milestone ในช่วงนี้</span>`;
            return `<div class="bg-indigo-50 border border-indigo-100 rounded-xl px-3 py-2 text-xs text-slate-700 flex flex-wrap items-center gap-x-2 gap-y-1.5"><span><b>${escapeHtml(label)}</b> คุณกำลังอยู่ในช่วง :</span>${content}</div>`;
        }

        // --- Calendar Year: 12 full mini-months + heatmap + summary ---
        let tlYear = { mode: 'task', tone: 'blue', areas: [] };
        const TL_TONES = [['blue', 'น้ำเงิน'], ['violet', 'ม่วง'], ['emerald', 'เขียว']];
        const TL_SHADES = [100, 300, 500, 600, 800];
        function tlYearSet(k, v) { tlYear[k] = v; renderCurrentWorkspace(); }
        function tlYearToggleArea(id) {
            if (!id) tlYear.areas = [];
            else tlYear.areas = tlYear.areas.includes(id) ? tlYear.areas.filter(x => x !== id) : [...tlYear.areas, id];
            renderCurrentWorkspace();
        }

        function tlCalYearHtml(T) {
            const y0 = T.getFullYear() + tlOffset, ys = new Date(y0, 0, 1), ye = new Date(y0 + 1, 0, 1), MF = overviewMonthNamesFull;
            const raw = tlRawItems({ task: true, goal: true });
            const sel = tlYear.areas, mode = tlYear.mode;
            const pass = it => !sel.length || it.areas.some(a => sel.includes(a));
            const tasks = raw.filter(it => it.kind === 'task' && pass(it));
            const goals = raw.filter(it => it.kind === 'goal' && pass(it)).sort((a, b) => a.start - b.start);
            const areaColor = id => (appState.areas.find(a => a.id === id) || {}).color || 'slate';
            const tone = sel.length === 1 ? areaColor(sel[0]) : tlYear.tone;
            const multi = sel.length >= 2;
            const msDays = new Set(tlMilestonesIn(ys, ye).filter(m => !sel.length || sel.includes(m.areaId)).map(m => m.last.getTime()));
            // tasks per day (every day a task covers counts once)
            const dayMap = {}, monthTasks = new Array(12).fill(0); let total = 0;
            tasks.forEach(it => {
                const from = it.start < ys ? ys : new Date(it.start.getFullYear(), it.start.getMonth(), it.start.getDate());
                const months = {}; let any = false;
                for (let d = from; d < ye && d < it.end; d = tlAddDays(d, 1)) {
                    const cell = dayMap[d.getMonth() * 32 + d.getDate()] || (dayMap[d.getMonth() * 32 + d.getDate()] = { n: 0, by: {} });
                    const a = it.areas[0] || '_none';
                    cell.n++; cell.by[a] = (cell.by[a] || 0) + 1;
                    months[d.getMonth()] = 1; any = true;
                }
                if (any) { total++; Object.keys(months).forEach(m => monthTasks[m]++); }
            });
            // goals per day: fill (dark = the share already done), start / end markers
            const goalDay = {};
            goals.forEach(it => {
                const span = Math.max(1, Math.round((it.end - it.start) / 86400000)), doneDays = Math.round(it.pct / 100 * span);
                for (let i = 0; i < span; i++) {
                    const d = tlAddDays(it.start, i);
                    if (d < ys || d >= ye) continue;
                    const g = goalDay[d.getMonth() * 32 + d.getDate()] || (goalDay[d.getMonth() * 32 + d.getDate()] = {});
                    if (!g.fill) g.fill = { c: it.color, dark: i < doneDays };
                    if (i === 0) g.start = it.color;
                    if (i === span - 1) g.end = it.color;
                }
            });
            const cellHtml = (date, inMonth) => {
                const d = date.getDate();
                if (!inMonth) return `<div class="aspect-square flex items-center justify-center text-[9px] text-slate-300">${d}</div>`;
                const k = date.getMonth() * 32 + d, cell = dayMap[k], g = goalDay[k];
                let cls = 'bg-slate-50 text-slate-500', extra = '', dot = '';
                if (mode !== 'goal' && cell) {
                    const lv = Math.min(cell.n, 5);
                    const c = multi ? areaColor(Object.keys(cell.by).sort((a, b) => cell.by[b] - cell.by[a])[0]) : tone;
                    cls = `bg-${c}-${TL_SHADES[lv - 1]} ${lv >= 3 ? 'text-white' : 'text-slate-700'}`;
                }
                if (mode === 'goal' && g && g.fill) cls = `bg-${g.fill.c}-${g.fill.dark ? 300 : 100} text-slate-700`;
                if (mode !== 'task' && g) {
                    if (mode === 'goal') {
                        if (g.end) cls = `bg-${g.end}-700 text-white font-bold`;
                        else if (g.start) extra = `ring-2 ring-inset ring-${g.start}-700 font-bold`;
                    } else if (g.start || g.end) {
                        const c = g.end || g.start;
                        extra = `ring-2 ring-inset ring-${c}-700 font-bold`;
                        if (g.end) dot = `<span class="absolute bottom-[2px] right-[2px] w-1.5 h-1.5 rounded-full bg-${c}-700"></span>`;
                    }
                }
                const today = tlSameDay(date, T) ? 'outline outline-2 outline-indigo-500 z-10' : '';
                return `<div class="relative aspect-square rounded-[3px] flex items-center justify-center text-[9px] ${cls} ${extra} ${today}">${d}${dot}${msDays.has(date.getTime()) ? '<i class="fa-solid fa-flag absolute top-[1px] right-[1px] text-[6px] text-rose-600"></i>' : ''}</div>`;
            };
            // controls
            const seg = [['task', 'Task'], ['goal', 'Goal'], ['all', 'All']].map(([v, l]) => `<button onclick="tlYearSet('mode', '${v}')" class="px-2.5 py-1 rounded-lg text-[11px] font-semibold ${mode === v ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}">${l}</button>`).join('');
            const toneBtns = (mode !== 'goal' && sel.length !== 1) ? `<div class="flex items-center gap-1.5">${TL_TONES.map(([c, l]) => `<button onclick="tlYearSet('tone', '${c}')" title="${l}" class="w-5 h-5 rounded-full bg-${c}-500 ${tlYear.tone === c ? 'ring-2 ring-offset-1 ring-slate-600' : ''}"></button>`).join('')}</div>` : '';
            const chip = (on, onclick, c, text) => `<button onclick="${onclick}" class="px-2 py-0.5 rounded-full border text-[11px] font-semibold flex items-center gap-1 ${on ? `border-${c}-500 bg-${c}-50 text-${c}-700` : 'border-slate-200 text-slate-500 hover:bg-slate-50'}"><span class="w-2 h-2 rounded-full bg-${c}-500"></span>${escapeHtml(text)}</button>`;
            const areaChips = chip(!sel.length, "tlYearToggleArea('')", 'slate', 'ทั้งหมด') + appState.areas.map(a => chip(sel.includes(a.id), `tlYearToggleArea('${a.id}')`, a.color, a.name)).join('');
            // summary
            const ms = tlMilestonesIn(ys, ye);
            const msHtml = ms.length ? `<span class="flex flex-wrap items-center gap-1.5"><span class="font-semibold">Milestone:</span>${ms.map(m => `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-${m.color}-100 text-${m.color}-700 text-[11px] font-semibold ${m.done ? 'line-through opacity-60' : ''}"><i class="fa-solid fa-flag text-[9px]"></i>${escapeHtml(m.title)}</span>`).join('')}</span>` : '';
            let html = `<div class="space-y-3">
                <div class="flex flex-wrap items-center gap-x-4 gap-y-2">
                    <div class="flex bg-slate-100 rounded-lg p-0.5 gap-0.5">${seg}</div>${toneBtns}
                </div>
                <div class="flex flex-wrap items-center gap-1.5">${areaChips}</div>
                <div class="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-slate-600 bg-slate-50 rounded-xl px-3 py-2">
                    <span>ปี ${y0}: Task ทั้งหมด <b class="text-slate-900">${total}</b> รายการ</span>
                    <span>มี Task <b class="text-slate-900">${Object.keys(dayMap).length}</b> วัน</span>${msHtml}
                </div>
                <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">`;
            for (let m = 0; m < 12; m++) {
                const first = new Date(y0, m, 1), last = new Date(y0, m + 1, 0);
                const gs = tlWeekStart(first), ge = tlAddDays(tlWeekStart(last), 6);
                html += `<div class="rounded-xl border border-slate-200 p-2.5">
                    <div class="flex items-center justify-between mb-1.5">
                        <button onclick="tlZoomMonth(${y0}, ${m})" class="text-xs font-bold text-slate-700 hover:text-indigo-600">${MF[m]}</button>
                        <span class="text-[10px] font-semibold text-slate-400">${monthTasks[m]} Task</span>
                    </div>
                    <div class="grid grid-cols-7 gap-[2px]">${wkHead().map(w => `<div class="text-[9px] font-semibold text-slate-400 text-center">${w}</div>`).join('')}`;
                for (let d = gs; d <= ge; d = tlAddDays(d, 1)) html += cellHtml(d, d.getMonth() === m);
                html += `</div></div>`;
            }
            html += `</div>`;
            // legend
            const lc = multi ? 'slate' : tone;
            let legend = '';
            if (mode !== 'goal') legend += `<span class="flex items-center gap-1.5">น้อย ${TL_SHADES.map(s => `<span class="w-4 h-4 rounded-[3px] bg-${lc}-${s}"></span>`).join('')} มาก <span class="text-slate-400">(1 Task = 1 เฉด, 5+ เข้มสุด${multi ? ' · สีตาม Area ที่มี Task มากสุด' : ''})</span></span>`;
            if (mode !== 'task') legend += `<span class="flex items-center gap-1.5"><span class="w-4 h-4 rounded-[3px] bg-slate-50 ring-2 ring-inset ring-slate-600"></span>วันเริ่ม Goal <span class="w-4 h-4 rounded-[3px] ${mode === 'goal' ? 'bg-slate-700' : 'bg-slate-50 ring-2 ring-inset ring-slate-600 relative'}">${mode === 'goal' ? '' : '<span class="absolute bottom-[2px] right-[2px] w-1.5 h-1.5 rounded-full bg-slate-700"></span>'}</span>วันจบ Goal${mode === 'goal' ? ' <span class="text-slate-400">(สีเข้ม = ส่วนที่ทำแล้ว)</span>' : ''}</span>`;
            html += `<div class="flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] text-slate-500">${legend}</div></div>`;
            return html;
        }

        // One calendar week as a plain grid: day numbers on top, then continuous bars (goals / multi-day tasks span their days)
        function tlWeekRowHtml(ws, raw, o) {
            const T = tlToday(), M = overviewMonthNamesShort, days = [];
            for (let i = 0; i < 7; i++) days.push(tlAddDays(ws, i));
            const inCol = days.map(d => o.month === null || d.getMonth() === o.month);
            const segs = [];
            raw.forEach(it => {
                let s = -1, e = -1;
                for (let i = 0; i < 7; i++) if (inCol[i] && tlCovers(it, days[i])) { if (s < 0) s = i; e = i; }
                if (s < 0) return;
                segs.push({ it, s, e, contL: it.start < days[s], contR: it.end > tlAddDays(days[e], 1) });
            });
            segs.sort((a, b) => a.s - b.s || (b.e - b.s) - (a.e - a.s) || (tlRank(a) - tlRank(b)) || a.it.start - b.it.start);
            const laneEnd = [];
            segs.forEach(sg => {
                let l = laneEnd.findIndex(x => x < sg.s);
                if (l < 0) { l = laneEnd.length; laneEnd.push(-1); }
                laneEnd[l] = sg.e; sg.lane = l;
            });
            const nLanes = Math.min(laneEnd.length, o.cap), hidden = [0, 0, 0, 0, 0, 0, 0];
            let html = `<div class="grid" style="grid-template-columns:repeat(7,minmax(0,1fr));grid-auto-rows:18px;align-content:start;min-height:${o.minH}px;background-image:repeating-linear-gradient(to right, transparent 0, transparent calc(100% / 7 - 1px), #f1f5f9 calc(100% / 7 - 1px), #f1f5f9 calc(100% / 7))">`;
            days.forEach((d, i) => {
                const today = tlSameDay(d, T);
                const label = (o.monthLabel && (d.getDate() === 1 || (o.isFirst && i === 0))) ? d.getDate() + ' ' + M[d.getMonth()] : d.getDate();
                html += `<div class="px-1" style="grid-column:${i + 1};grid-row:1"><span class="text-[11px] leading-[18px] ${today ? 'bg-indigo-600 text-white rounded-full px-1.5 font-bold' : inCol[i] ? 'text-slate-500 font-semibold' : 'text-slate-300'}">${label}</span></div>`;
            });
            segs.forEach(sg => {
                if (sg.lane >= o.cap) { for (let i = sg.s; i <= sg.e; i++) hidden[i]++; return; }
                const it = sg.it, c = it.color, single = sg.s === sg.e;
                const time = (o.showTime && it.timed && single) ? fmtTime(it.start.getHours(), it.start.getMinutes()) + ' ' : '';
                const cls = it.kind === 'goal' ? `bg-${c}-500 text-white font-bold` : it.kind === 'milestone' ? `bg-${c}-100 text-${c}-700 font-bold ring-1 ring-inset ring-${c}-500` : `bg-${c}-100 text-${c}-700`;
                html += `<div class="truncate text-[10px] leading-[16px] px-1.5 ${cls} ${sg.contL ? 'rounded-l-none' : 'rounded-l'} ${sg.contR ? 'rounded-r-none' : 'rounded-r'} ${it.done ? 'line-through opacity-60' : ''}" style="grid-column:${sg.s + 1} / ${sg.e + 2};grid-row:${sg.lane + 2};margin:1px ${sg.contR ? 0 : 2}px 1px ${sg.contL ? 0 : 2}px" title="${escapeHtml(it.title)}">${tlIc(it.kind)}${time}${escapeHtml(it.title)}</div>`;
            });
            hidden.forEach((h, i) => { if (h > 0) html += `<div class="text-[10px] font-semibold text-slate-400 px-1" style="grid-column:${i + 1};grid-row:${nLanes + 2}">+${h}</div>`; });
            return html + `</div>`;
        }

        function tlCalMonthsHtml(T, N, raw) {
            const base = new Date(T.getFullYear(), T.getMonth() + tlOffset, 1), MF = overviewMonthNamesFull;
            const cap = N === 1 ? 4 : 3, minH = N === 1 ? 92 : 66;
            let html = `<div class="grid grid-cols-1 ${N > 1 ? 'md:grid-cols-2' : ''} ${N > 2 ? 'xl:grid-cols-3' : ''} gap-x-6 gap-y-5">`;
            for (let i = 0; i < N; i++) {
                const s = new Date(base.getFullYear(), base.getMonth() + i, 1), last = new Date(s.getFullYear(), s.getMonth() + 1, 0);
                html += `<div class="min-w-0"><div class="text-xs font-bold text-slate-700 mb-1.5">${MF[s.getMonth()]} ${s.getFullYear()}</div>
                    <div class="grid grid-cols-7">${tlWeekdayHeaderHtml()}</div>`;
                for (let ws = tlWeekStart(s); ws <= last; ws = tlAddDays(ws, 7)) html += `<div class="border-t border-slate-100">${tlWeekRowHtml(ws, raw, { month: s.getMonth(), cap, minH, monthLabel: false })}</div>`;
                html += `</div>`;
            }
            return html + `</div>`;
        }

        // Weeks: one continuous table, each week a row under the same weekday header
        function tlCalWeeksHtml(T, N, raw) {
            const ws0 = tlAddDays(tlWeekStart(T), tlOffset * 7);
            let html = `<div class="overflow-x-auto"><div style="min-width:640px"><div class="flex"><div class="w-12 shrink-0"></div><div class="flex-1 grid grid-cols-7">${tlWeekdayHeaderHtml()}</div></div>`;
            for (let i = 0; i < N; i++) {
                const ws = tlAddDays(ws0, i * 7);
                html += `<div class="flex border-t border-slate-100"><div class="w-12 shrink-0 text-[10px] font-semibold text-slate-400 pt-1 leading-tight">สัปดาห์<br>ที่ ${tlWeekNo(ws)}</div><div class="flex-1 min-w-0">${tlWeekRowHtml(ws, raw, { month: null, cap: 6, minH: 130, monthLabel: true, isFirst: i === 0, showTime: true })}</div></div>`;
            }
            return html + `</div></div>`;
        }

        // Day: one column per day, full 24 hours, hour lines solid + half-hour lines dashed
        const TL_DAY_HH = 48;
        setInterval(() => {
            const n = new Date();
            document.querySelectorAll('.tl-now-line').forEach(el => { el.style.top = ((n.getHours() * 60 + n.getMinutes()) / 60 * TL_DAY_HH) + 'px'; });
        }, 60000);
        function tlCalDayHtml(T, N, raw) {
            const HH = TL_DAY_HH, axisW = 64;
            const D = tlAddDays(T, tlOffset);
            const tmpl = `${axisW}px repeat(${N}, minmax(120px, 1fr))`;
            const days = []; for (let i = 0; i < N; i++) days.push(tlAddDays(D, i));
            const fmtT = d => fmtTime(d.getHours(), d.getMinutes());
            let gridLines = '';
            for (let h = 0; h < 24; h++) gridLines += `<div class="absolute left-0 right-0 border-t border-slate-200" style="top:${h * HH}px"></div><div class="absolute left-0 right-0 border-t border-dashed border-slate-200" style="top:${(h + 0.5) * HH}px"></div>`;
            let head = `<div class="grid gap-1" style="grid-template-columns:${tmpl}"><div></div>`;
            let allday = `<div class="grid gap-1 mt-1" style="grid-template-columns:${tmpl}"><div class="text-[10px] font-semibold text-slate-400 pt-1">ทั้งวัน</div>`;
            let cols = '';
            const now = new Date();
            days.forEach(d => {
                const today = tlSameDay(d, now);
                head += `<div class="text-center rounded-lg py-1 ${today ? 'bg-indigo-50 text-indigo-600' : 'text-slate-600'}"><div class="text-[10px] font-semibold">${TL_WEEKDAYS[d.getDay()]}</div><div class="text-sm font-bold">${d.getDate()} ${overviewMonthNamesShort[d.getMonth()]}</div></div>`;
                const entries = tlDayEntries(raw, d);
                const dayStart = d.getTime();
                const timed = [], rest = [];
                entries.forEach(e => {
                    if (e.it.timed) {
                        const s = Math.max((e.it.start.getTime() - dayStart) / 60000, 0), en = Math.min((e.it.end.getTime() - dayStart) / 60000, 1440);
                        if (en > s) { timed.push({ e, s, en }); return; }
                    }
                    rest.push(e);
                });
                allday += `<div class="space-y-0.5 min-h-[1.5rem] border border-slate-100 rounded-md p-0.5 min-w-0">${rest.map(e => tlChipHtml(e)).join('')}</div>`;
                timed.sort((a, b) => a.s - b.s);
                const laneEnd = [];
                timed.forEach(b => {
                    let l = laneEnd.findIndex(x => x <= b.s);
                    if (l < 0) { l = laneEnd.length; laneEnd.push(0); }
                    laneEnd[l] = b.en; b.lane = l;
                });
                const lanes = Math.max(1, laneEnd.length);
                let blocks = '';
                timed.forEach(b => {
                    const c = b.e.it.color, top = b.s / 60 * HH, h = Math.max((b.en - b.s) / 60 * HH, 20);
                    blocks += `<div class="absolute rounded-md border border-${c}-500 bg-${c}-100 text-${c}-800 text-[10px] leading-4 px-1 overflow-hidden ${b.e.it.done ? 'line-through opacity-60' : ''}" style="top:${top}px;height:${h - 2}px;left:calc(${b.lane * 100 / lanes}% + 1px);width:calc(${100 / lanes}% - 2px)" title="${escapeHtml(b.e.it.title)}"><span class="font-bold">${tlIc(b.e.it.kind)}${fmtT(b.e.it.start)}</span> ${escapeHtml(b.e.it.title)}</div>`;
                });
                // current time = the device clock: minutes since 00:00 mapped onto the 24h axis
                const nowLine = today ? `<div class="tl-now-line absolute left-0 right-0 border-t-2 border-rose-400 pointer-events-none z-10" style="top:${(now.getHours() * 60 + now.getMinutes()) / 60 * HH}px"><span class="absolute -left-1 -top-[5px] w-2 h-2 rounded-full bg-rose-500"></span></div>` : '';
                cols += `<div class="relative border-l border-b border-slate-200 ${today ? 'bg-indigo-50/30' : ''}" style="height:${24 * HH}px">${gridLines}${blocks}${nowLine}</div>`;
            });
            head += `</div>`; allday += `</div>`;
            let axis = '';
            for (let h = 0; h < 24; h++) {
                const special = h === 6 ? 'Morning' : h === 12 ? 'Noon' : h === 18 ? 'Evening' : '';
                axis += `<div class="absolute right-1.5 text-[10px] leading-none whitespace-nowrap ${special ? 'font-bold text-slate-600' : 'text-slate-400'}" style="top:${h * HH}px;transform:translateY(-50%)">${special || fmtTime(h, 0)}</div>`;
            }
            const body = `<div class="grid gap-1 mt-4 mb-2" style="grid-template-columns:${tmpl}"><div class="relative" style="height:${24 * HH}px">${axis}</div>${cols}</div>`;
            return `<div class="overflow-x-auto"><div style="min-width:${axisW + N * 120}px">${head}${allday}${body}</div></div>`;
        }

        function tlCalendarHtml() {
            const T = tlToday(), N = tlCounts.calendar[overviewLevel] || 1, raw = tlRawItems().concat(tlMsItems());
            if (overviewLevel === 'year') return tlCalYearHtml(T);
            if (overviewLevel === 'months') return tlCalMonthsHtml(T, N, raw);
            if (overviewLevel === 'week') return tlCalWeeksHtml(T, N, raw);
            return tlCalDayHtml(T, N, raw);
        }

        function renderOverview1YearView() {
            let body = '', rangeText = '';
            const isCal = tlView === 'calendar';
            if (isCal) {
                rangeText = tlBuild().rangeText;
                body = tlContextBannerHtml() + tlCalendarHtml();
            } else {
                const r = tlTimelineHtml(); body = r.html; rangeText = r.rangeText;
            }
            const sk = !isCal ? tlSubKey() : null;
            const subToggle = sk ? `<div class="flex bg-slate-100 rounded-lg p-0.5 gap-0.5">${TL_SUB_OPTIONS[sk].map(([v, label]) => `<button onclick="tlSetSub('${sk}', '${v}')" class="px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap ${tlSub[sk] === v ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}">${label}</button>`).join('')}</div>` : '';
            const chip = (k, label, disabled) => `<button onclick="tlToggleShow('${k}')" ${disabled ? 'disabled title="ยังไม่เปิดใช้"' : ''} class="px-2.5 py-1 rounded-full border text-[11px] font-semibold whitespace-nowrap ${disabled ? 'border-slate-200 text-slate-300 cursor-not-allowed' : tlShow[k] ? 'border-indigo-500 bg-indigo-50 text-indigo-700' : 'border-slate-200 text-slate-500 hover:bg-slate-50'}">${tlShow[k] && !disabled ? '<i class="fa-solid fa-check text-[9px] mr-1"></i>' : ''}${tlIc(k)}${label}</button>`;
            const chips = !(isCal && overviewLevel === 'year') ? `<div class="flex items-center gap-1.5">${chip('task', 'Task')}${chip('goal', 'Goal')}${chip('milestone', 'Milestone')}</div>` : '';
            return `
                <div class="space-y-3 pb-12 w-full">
                    <div class="bg-white rounded-2xl p-3 border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div class="flex items-center space-x-3">
                            <div class="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center text-xl">
                                <i class="fa-solid fa-chart-pie"></i>
                            </div>
                            <div>
                                <h3 class="text-xl font-bold text-slate-900">Timeline &amp; Calendar</h3>
                                <p class="text-xs text-slate-500">${escapeHtml(rangeText)}</p>
                            </div>
                        </div>
                        <div class="flex flex-wrap items-center justify-end gap-2">${subToggle}${chips}</div>
                    </div>
                    <div class="bg-white rounded-2xl p-3 border border-slate-200 shadow-sm space-y-3">${body}</div>
                </div>`;
        }

        // --- 5. Timeline 100 Years View Generator (Zig-Zag & 5-year ranges) ---
        let timelineStartAgeFilter = null;
        let timelineEndAgeFilter = null;
        let timelineLayoutMode = 'vertical'; // 'vertical' | 'horizontal'
        function setTimelineLayoutMode(mode) {
            timelineLayoutMode = mode;
            renderCurrentWorkspace();
        }

        function renderOverview100YearView() {
            // Filter timeline items based on the typed age range
            const nowAge = appState.birthYear ? new Date().getFullYear() - appState.birthYear : null;
            const fromAge = timelineStartAgeFilter ?? (nowAge === null ? 0 : Math.max(0, nowAge - 5));
            const toAge = timelineEndAgeFilter ?? (nowAge === null ? 100 : Math.min(100, nowAge + 5));
            const filteredTimeline = appState.timeline100.filter(item => {
                const parts = item.range.split('-');
                const startAge = parseInt(parts[0]);
                const endAge = parseInt(parts[1] || parts[0]);
                return startAge >= fromAge && startAge <= toAge;
            });

            let html = `
                <div class="space-y-6 pb-12 w-full">
                    <div class="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-sm flex flex-col lg:flex-row items-center justify-between gap-4">
                        <div class="flex items-center space-x-3">
                            <div class="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center text-xl">
                                <i class="fa-solid fa-hourglass-half"></i>
                            </div>
                            <div>
                                <h3 class="text-xl font-bold text-slate-900">Timeline ชีวิต</h3>
                                <p class="text-xs text-slate-500">วางแผนชีวิตตลอด 100 ปี แบ่งเป็นช่วงอายุละ 1 ปี พิมพ์อายุเพื่อกรองช่วงที่ต้องการดู</p>
                            </div>
                        </div>

                        <!-- Age Range Filter Controls -->
                        <div class="flex flex-wrap items-center gap-3">
                            <div class="flex items-center space-x-2">
                                <label class="text-xs font-semibold text-slate-600">ปีเกิด:</label>
                                <input type="number" value="${appState.birthYear || ''}" placeholder="เช่น 2000" ${appState.profile && appState.profile.birthDate ? 'disabled title="แก้ที่ Settings > Profile"' : ''} onchange="appState.birthYear = parseInt(this.value) || null; saveData(); renderCurrentWorkspace();" class="w-24 rounded-xl border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:border-purple-500">
                            </div>
                            <div class="flex items-center space-x-2">
                                <label class="text-xs font-semibold text-slate-600">ตั้งแต่อายุ:</label>
                                <input type="number" min="0" max="100" value="${fromAge}" onchange="timelineStartAgeFilter = parseInt(this.value) || 0; renderCurrentWorkspace();" class="w-20 rounded-xl border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:border-purple-500">
                            </div>
                            <div class="flex items-center space-x-2">
                                <label class="text-xs font-semibold text-slate-600">ถึงอายุ:</label>
                                <input type="number" min="0" max="100" value="${toAge}" onchange="timelineEndAgeFilter = parseInt(this.value) || 100; renderCurrentWorkspace();" class="w-20 rounded-xl border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:border-purple-500">
                            </div>
                            <button onclick="timelineStartAgeFilter=null; timelineEndAgeFilter=null; renderCurrentWorkspace();" class="text-xs text-purple-600 hover:text-purple-800 font-semibold px-2 py-1">±5 ปี</button>
<button onclick="timelineStartAgeFilter=0; timelineEndAgeFilter=100; renderCurrentWorkspace();" class="text-xs text-purple-600 hover:text-purple-800 font-semibold px-2 py-1">ทั้งหมด</button>
                            <div class="flex items-center rounded-xl border border-slate-200 overflow-hidden ml-1">
                                <button onclick="setTimelineLayoutMode('vertical')" class="px-3 py-2 text-xs font-semibold ${timelineLayoutMode === 'vertical' ? 'bg-purple-600 text-white' : 'bg-white text-slate-500 hover:bg-slate-50'}" title="แนวตั้ง"><i class="fa-solid fa-grip-lines-vertical"></i></button>
                                <button onclick="setTimelineLayoutMode('horizontal')" class="px-3 py-2 text-xs font-semibold ${timelineLayoutMode === 'horizontal' ? 'bg-purple-600 text-white' : 'bg-white text-slate-500 hover:bg-slate-50'}" title="แนวนอน"><i class="fa-solid fa-grip-lines"></i></button>
                            </div>
                        </div>
                    </div>
            `;

            if (filteredTimeline.length === 0) {
                html += `<div class="text-center py-12 text-slate-400 bg-white rounded-2xl border border-slate-200">ไม่พบช่วงอายุที่เลือกในช่วงนี้</div>`;
                html += `</div>`;
                return html;
            }

            if (timelineLayoutMode === 'horizontal') {
                html += `<div class="overflow-x-auto pb-4"><div class="flex items-start gap-4" style="min-width: ${filteredTimeline.length * 220}px;">`;
                filteredTimeline.forEach(item => {
                    const index = appState.timeline100.findIndex(t => t.range === item.range);
                    const ageNum = parseInt(item.range.split('-')[0]);
                    const rangeGoals = (item.goals || []).map(gId => appState.odysseyGoals.find(g => g.id === gId)).filter(Boolean).filter(isGoalGloballyVisible);
                    const calendarYearText = appState.birthYear ? ` (${appState.birthYear + ageNum})` : '';
                    html += `
                        <div class="w-[200px] shrink-0 bg-white rounded-2xl border border-slate-200 shadow-sm p-4 space-y-3">
                            <div class="flex items-center justify-between">
                                <span class="w-9 h-9 rounded-full bg-purple-600 text-white font-bold text-xs flex items-center justify-center shrink-0">${ageNum}</span>
                                <button onclick="openTimelineGoalModal(${index})" class="text-slate-400 hover:text-indigo-600 p-1" title="เพิ่มเป้าหมาย"><i class="fa-solid fa-plus text-xs"></i></button>
                            </div>
                            <p class="text-[11px] font-semibold text-slate-500">อายุ ${ageNum} ปี${calendarYearText}</p>
                            <div class="space-y-1.5">
                    `;
                    if (rangeGoals.length > 0) {
                        rangeGoals.forEach(g => {
                            const area = goalDisplayArea(g);
                            html += `
                                <div class="flex items-center justify-between text-[11px] bg-slate-50 p-2 rounded-lg border border-slate-100">
                                    <span class="truncate font-medium text-slate-700 ${g.status === 'completed' ? 'line-through text-slate-400' : ''}">${escapeHtml(g.title)}</span>
                                    <button onclick="removeGoalFromTimeline(${index}, ${g.id})" class="text-slate-300 hover:text-rose-600 shrink-0 ml-1"><i class="fa-solid fa-xmark"></i></button>
                                </div>
                            `;
                        });
                    } else {
                        html += `<p class="text-[11px] text-slate-400">ยังไม่มีเป้าหมาย</p>`;
                    }
                    html += `</div></div>`;
                });
                html += `</div></div>`;
            } else {
                html += `
                    <!-- Zig-Zag Timeline Container -->
                    <div class="relative py-8">
                        <div class="absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-1 bg-purple-200 hidden md:block"></div>
                        <div class="space-y-6">
                `;
                filteredTimeline.forEach((item) => {
                    const index = appState.timeline100.findIndex(t => t.range === item.range);
                    const isLeft = index % 2 === 0;
                    const rangeGoals = (item.goals || []).map(gId => appState.odysseyGoals.find(g => g.id === gId)).filter(Boolean).filter(isGoalGloballyVisible);
                    const ageNum = parseInt(item.range.split('-')[0]);
                    const calendarYearText = appState.birthYear ? ` (ปี ${appState.birthYear + ageNum})` : '';

                    html += `
                        <div class="relative flex flex-col md:flex-row items-center ${isLeft ? '' : 'md:flex-row-reverse'}">
                            <div class="w-full md:w-5/12 bg-white rounded-2xl p-6 border border-slate-200 shadow-md space-y-4 relative group">
                                <div class="flex items-center justify-between border-b border-slate-100 pb-3">
                                    <span class="px-3 py-1 rounded-full bg-purple-50 text-purple-700 font-bold text-xs">อายุ ${ageNum} ปี${calendarYearText}</span>
                                    <div class="flex items-center space-x-2">
                                        <button onclick="openTimelineGoalModal(${index})" class="text-xs text-indigo-600 hover:underline font-semibold flex items-center space-x-1"><i class="fa-solid fa-plus"></i><span>เพิ่มเป้าหมาย</span></button>
                                    </div>
                                </div>
                                <h4 class="font-bold text-slate-900 text-base">${item.title}</h4>
                                <div class="space-y-2 pl-1">
                    `;

                    if (rangeGoals.length > 0) {
                        rangeGoals.forEach(g => {
                            const area = goalDisplayArea(g);
                            html += `
                                <div class="flex items-center justify-between text-xs bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                                    <div class="flex items-center space-x-2 truncate flex-1 pr-2">
                                        <span class="w-2 h-2 rounded-full bg-${area.color}-500 shrink-0"></span>
                                        <span class="text-slate-700 truncate font-medium ${g.status === 'completed' ? 'line-through text-slate-400' : ''}">${escapeHtml(g.title)}</span>
                                        <span class="text-[10px] bg-${area.color}-50 text-${area.color}-700 px-1.5 py-0.5 rounded">${area.name.split(' ')[0]}</span>
                                    </div>
                                    <button onclick="removeGoalFromTimeline(${index}, ${g.id})" class="text-slate-300 hover:text-rose-600 text-xs" title="นำออกจากช่วงอายุนี้"><i class="fa-solid fa-xmark"></i></button>
                                </div>
                            `;
                        });
                    } else {
                        html += `<p class="text-xs text-slate-400 py-1">ยังไม่มีเป้าหมายในช่วงนี้</p>`;
                    }

                    html += `
                                </div>
                            </div>
                            <div class="hidden md:flex w-2/12 justify-center relative z-10 my-auto">
                                <div class="w-10 h-10 rounded-full bg-purple-600 text-white font-bold text-xs flex items-center justify-center shadow-lg border-4 border-white">
                                    ${ageNum}
                                </div>
                            </div>
                            <div class="hidden md:block w-5/12"></div>
                        </div>
                    `;
                });
                html += `
                        </div>
                    </div>
                `;
            }

            html += `</div>`;
            return html;
        }

        let currentTimelineIndex = null;
        function openTimelineGoalModal(index) {
            currentTimelineIndex = index;
            // Open standard goal modal with an extra option or handle it seamlessly
            document.getElementById('goal-modal-title').innerText = `เพิ่มเป้าหมายช่วงอายุ ${appState.timeline100[index].range} ปี`;
            setGoalModalFields({});
            populateAreaSelect();
            document.getElementById('goal-modal').classList.remove('hidden');
        }

        function removeGoalFromTimeline(tIndex, goalId) {
            if (appState.timeline100[tIndex].goals) {
                appState.timeline100[tIndex].goals = appState.timeline100[tIndex].goals.filter(id => id !== goalId);
                saveData();
                renderCurrentWorkspace();
            }
        }

        function saveGoalFromModal() {
            let { editId, areaId, areaIds, title, start, end, status, difficulty, importance, taskType, description, linkPlanId, linkPlanYear, isCore, autoPlan, milestoneId } = readGoalModalFields();

            if (!title) {
                showToast("กรุณากรอกชื่อเป้าหมาย");
                return;
            }

            if (start && end && end < start) {
                showToast("วันที่สิ้นสุดต้องไม่อยู่ก่อนวันที่เริ่มต้น");
                return;
            }

            let autoPlanInfo = null;
            if (!editId && autoPlan && !isCore && !linkPlanId) {
                autoPlanInfo = getActivePlanInfo();
                if (!autoPlanInfo) {
                    showToast("ยังไม่มี Plan ที่ Active ใน Life Chapter ปัจจุบัน");
                    return;
                }
                const years = (autoPlanInfo.plan.milestones || []).map(m => m.year);
                let y = new Date(start || new Date().toISOString().split('T')[0]).getFullYear();
                if (years.length > 0) y = Math.min(Math.max(y, Math.min(...years)), Math.max(...years));
                linkPlanId = autoPlanInfo.plan.id;
                linkPlanYear = y;
            }

            let targetGoalId = editId;

            if (editId) {
                const goal = appState.odysseyGoals.find(g => g.id == editId);
                if (goal) {
                    goal.areaId = areaId;
                    goal.areaIds = areaIds;
                    goal.title = title;
                    goal.startDate = start;
                    goal.endDate = end;
                    goal.status = status;
                    goal.difficulty = difficulty;
                    goal.importance = importance;
                    goal.taskType = taskType;
                    goal.description = description;
                    goal.isCoreGoal = isCore;
                    if (goalMilestoneTouched) msApplyPick(goal, areaIds, milestoneId);
                }
            } else {
                const newGoalId = Date.now();
                targetGoalId = newGoalId;
                const newGoal = {
                    id: newGoalId,
                    areaId: areaId,
                    areaIds: areaIds,
                    title: title,
                    startDate: start || new Date().toISOString().split('T')[0],
                    endDate: end || new Date().toISOString().split('T')[0],
                    status: status,
                    difficulty: difficulty,
                    importance: importance,
                    taskType: taskType,
                    description: description,
                    isCoreGoal: isCore,
                    isStepsCollapsed: false
                };
                if (goalMilestoneTouched) msApplyPick(newGoal, areaIds, milestoneId);

                if (pendingChapterId) newGoal.chapterId = pendingChapterId;

                // If opened from a Plan's milestone year
                if (linkPlanId) {
                    let plan = null;
                    for (const ch of appState.lifeChapters) {
                        plan = ch.plans.find(p => p.id == linkPlanId);
                        if (plan) break;
                    }
                    if (plan) {
                        newGoal.planId = plan.id;
                        newGoal.planYear = parseInt(linkPlanYear);
                        let milestone = plan.milestones.find(m => m.year === newGoal.planYear);
                        if (!milestone) {
                            milestone = { year: newGoal.planYear, goalIds: [] };
                            plan.milestones.push(milestone);
                        }
                        milestone.goalIds.push(newGoalId);
                    }
                }

                appState.odysseyGoals.push(newGoal);

                // If opened from timeline 100
                if (currentTimelineIndex !== null && appState.timeline100[currentTimelineIndex]) {
                    if (!appState.timeline100[currentTimelineIndex].goals) {
                        appState.timeline100[currentTimelineIndex].goals = [];
                    }
                    appState.timeline100[currentTimelineIndex].goals.push(newGoalId);
                    currentTimelineIndex = null;
                }
            }

            if (autoPlanInfo) {
                activeChapterViewId = autoPlanInfo.chapter.id;
                activeOdysseyPlanId = autoPlanInfo.plan.id;
            }
            saveData();
            closeGoalModal();
            renderSidebarAreas();
            renderCurrentWorkspace();
        }


        // Initialize application on load
        window.onload = function() {
            initApp();
        };
    