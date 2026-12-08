const postcards = [
  {
    "id": 13,
    "title": "لحظه ۲",
    "collection": "لحظه",
    "image": "./assets/moments/02.webp",
    "description": "قاب عکاسی از آسمان نارنجی در میان برگ‌ها، برای یک کارت دیجیتال.",
    "suggestedQuote": "این غروب را برای تو کنار گذاشتم.",
    "digitalPrice": 42000
  },
  {
    "id": 14,
    "title": "لحظه ۵",
    "collection": "لحظه",
    "image": "./assets/moments/05.webp",
    "description": "شاخه‌های سبز در آسمان آفتابی، برای نوشتن یک یادداشت کوتاه.",
    "suggestedQuote": "کاش امروز زیر همین درخت کنار هم می‌نشستیم.",
    "digitalPrice": 42000
  },
  {
    "id": 15,
    "title": "نامه‌برِ آسمان",
    "collection": "دلتنگی",
    "image": "./assets/postcards/return-flight.webp",
    "description": "پرستویی با نامه‌ای کوچک، چاپ سرمه‌ای روی کاغذ آبی با مُهر قرمز.",
    "suggestedQuote": "این نامه راهش را تا پنجره‌ات پیدا می‌کند.",
    "digitalPrice": 45000,
    "physicalPrice": 85000
  },
  {
    "id": 16,
    "title": "فانوسِ ساحل",
    "collection": "دلتنگی",
    "image": "./assets/postcards/blue-harbour.webp",
    "description": "فانوس دریایی و پرستوهای ساحل، با خطوط حکاکی و آفتاب سرخ.",
    "suggestedQuote": "از این سوی آب به یادت هستم.",
    "digitalPrice": 45000,
    "physicalPrice": 85000
  },
  {
    "id": 17,
    "title": "قرارِ دو پرستو",
    "collection": "قول",
    "image": "./assets/postcards/two-nests.webp",
    "description": "دو پرستو، شاخه‌ای شکوفه‌دار و نامه‌ای کوچک برای ثبت یک قرار.",
    "suggestedQuote": "قرارمان همین‌جا، وقتی شکوفه‌ها باز شوند.",
    "digitalPrice": 45000,
    "physicalPrice": 85000
  },
            // کالکشن دلتنگی
            {
                id: 2,
                title: "ماه و فاصله‌های آبی",
                collection: "دلتنگی",
                poeticLine: "ماه همان ماه است، فقط تو از من دوری...",
                description: "کارت‌پستال شبانه برای عزیزانی که در شهر یا کشوری دیگر نفس می‌کشند.",
                physicalPrice: 85000,
                digitalPrice: 45000,
                suggestedQuote: "هر شب که به ماه نگاه می‌کنم، مطمئنم نگاهِ تو هم جایی همین حوالی به آن گره خورده است.",
                svgArt: `
                    <svg viewBox="0 0 240 180" class="w-full h-full" fill="none">
                        <rect width="240" height="180" rx="16" fill="#001c55"/>
                        <circle cx="172" cy="46" r="20" fill="#f3f4ee"/>
                        <circle cx="164" cy="42" r="18" fill="#001c55"/>
                        <circle cx="70" cy="45" r="2" fill="#f3f4ee"/>
                        <circle cx="110" cy="30" r="1.5" fill="#f3f4ee"/>
                        <circle cx="50" cy="75" r="1.5" fill="#a31621"/>
                        <path d="M0 130 Q60 95 120 125 T240 110 L240 180 L0 180 Z" fill="#0c4088"/>
                        <path d="M0 148 Q80 122 160 145 T240 138 L240 180 L0 180 Z" fill="#a31621"/>
                    </svg>`
            },
            {
                id: 6,
                title: "پنجره رو به پاییز",
                collection: "دلتنگی",
                poeticLine: "جای خالی‌ات، پررنگ‌ترین حضور این اتاق است.",
                description: "روایتی آرام از انتظار و خاطرات مشترکی که با برگ‌های پاییزی زنده می‌شوند.",
                physicalPrice: 80000,
                digitalPrice: 42000,
                suggestedQuote: "پاییز همیشه بهانه‌ای برای بیشتر دلتنگِ تو شدن است.",
                svgArt: `
                    <svg viewBox="0 0 240 180" class="w-full h-full" fill="none">
                        <rect width="240" height="180" rx="16" fill="#f3f4ee"/>
                        <rect x="65" y="25" width="110" height="130" rx="12" stroke="#001c55" stroke-width="4" fill="white"/>
                        <line x1="120" y1="25" x2="120" y2="155" stroke="#001c55" stroke-width="3"/>
                        <line x1="65" y1="90" x2="175" y2="90" stroke="#001c55" stroke-width="3"/>
                        <path d="M95 65 C102 55 112 60 105 72 C98 68 95 65 95 65 Z" fill="#a31621"/>
                        <path d="M138 118 C145 108 155 113 148 125 C141 121 138 118 138 118 Z" fill="#0c4088"/>
                    </svg>`
            },
            {
                id: 10,
                title: "پرنده مهاجر",
                collection: "دلتنگی",
                poeticLine: "کاش باد، صدای مرا به پنجره‌ات برساند.",
                description: "نامه‌ای بال‌دار برای شکستن سکوتِ دوری و بی‌خبری.",
                physicalPrice: 84000,
                digitalPrice: 45000,
                suggestedQuote: "فرسنگ‌ها فاصله هم حریفِ یادِ تو در دل من نمی‌شود.",
                svgArt: `
                    <svg viewBox="0 0 240 180" class="w-full h-full" fill="none">
                        <rect width="240" height="180" rx="16" fill="#0c4088"/>
                        <path d="M55 95 Q95 55 125 90 Q155 55 190 85 Q150 105 125 105 Q95 105 55 95 Z" fill="#f3f4ee"/>
                        <circle cx="125" cy="132" r="7" fill="#a31621"/>
                    </svg>`
            },

            // کالکشن قول
            {
                id: 3,
                title: "گره کورِ ماندن",
                collection: "قول",
                poeticLine: "تا همیشه، در تمام فصل‌ها کنارت می‌مانم.",
                description: "نماد پیمان و وفاداری؛ مناسب برای سالگرد آشنایی، ازدواج و تعهدهای قلبی.",
                physicalPrice: 88000,
                digitalPrice: 48000,
                suggestedQuote: "قول می‌دهم در روزهای آفتابی و بارانی، امن‌ترین پناه برای دلِ تو باشم.",
                svgArt: `
                    <svg viewBox="0 0 240 180" class="w-full h-full" fill="none">
                        <rect width="240" height="180" rx="16" fill="#f3f4ee"/>
                        <path d="M48 90 C48 52, 118 52, 118 90 C118 128, 48 128, 48 90 Z" stroke="#001c55" stroke-width="6"/>
                        <path d="M122 90 C122 52, 192 52, 192 90 C192 128, 122 128, 122 90 Z" stroke="#a31621" stroke-width="6"/>
                        <circle cx="120" cy="90" r="8" fill="#0c4088"/>
                    </svg>`
            },
            {
                id: 7,
                title: "دو سروِ هم‌سایه",
                collection: "قول",
                poeticLine: "ریشه‌هایمان در یک خاک، سرهایمان رو به آسمان.",
                description: "الهام‌گرفته از نگارگری ایرانی برای رفاقت‌ها و عشق‌های ریشه‌دار.",
                physicalPrice: 86000,
                digitalPrice: 46000,
                suggestedQuote: "ممنون که مثل سرو، استوار و مهربان در تمام این سال‌ها کنارم ایستادی.",
                svgArt: `
                    <svg viewBox="0 0 240 180" class="w-full h-full" fill="none">
                        <rect width="240" height="180" rx="16" fill="#001c55"/>
                        <path d="M92 148 C72 110 82 55 96 34 C110 55 120 110 100 148 Z" fill="#0c4088"/>
                        <path d="M142 148 C124 115 132 68 145 48 C158 68 166 115 148 148 Z" fill="#a31621"/>
                        <line x1="50" y1="148" x2="190" y2="148" stroke="#f3f4ee" stroke-width="3" stroke-linecap="round"/>
                    </svg>`
            },
            {
                id: 11,
                title: "قطب‌نمای خانه",
                collection: "قول",
                poeticLine: "هر کجا که باشم، مسیرم به تو ختم می‌شود.",
                description: "یادآور اینکه خانه یک مکان نیست، بلکه حضور یک انسان است.",
                physicalPrice: 85000,
                digitalPrice: 45000,
                suggestedQuote: "تو قطب‌نمای قلب منی؛ هر چقدر هم دور شوم، باز به سمت تو برمی‌گردم.",
                svgArt: `
                    <svg viewBox="0 0 240 180" class="w-full h-full" fill="none">
                        <rect width="240" height="180" rx="16" fill="#f3f4ee"/>
                        <circle cx="120" cy="90" r="54" stroke="#001c55" stroke-width="3.5"/>
                        <polygon points="120,45 132,90 120,135 108,90" fill="#0c4088"/>
                        <polygon points="120,45 132,90 108,90" fill="#a31621"/>
                        <circle cx="120" cy="90" r="5" fill="#f3f4ee"/>
                    </svg>`
            },

            // کالکشن رد اثر
            {
                id: 4,
                title: "امضای نور بر جان",
                collection: "رد اثر",
                poeticLine: "بعضی آدم‌ها رهگذر نیستند؛ مسیر را می‌سازند.",
                description: "برای قدردانی از معلم، دوست، پدر و مادر یا هر کسی که رد پایش زندگی شما را زیباتر کرد.",
                physicalPrice: 85000,
                digitalPrice: 45000,
                suggestedQuote: "حضور و مهربانی تو، رد پایی فراموش‌نشدنی در تمام زندگی من به جا گذاشته است.",
                svgArt: `
                    <svg viewBox="0 0 240 180" class="w-full h-full" fill="none">
                        <rect width="240" height="180" rx="16" fill="#f3f4ee"/>
                        <path d="M45 125 C85 125, 95 55, 135 75 C165 90, 155 135, 195 95" stroke="#001c55" stroke-width="4.5" stroke-linecap="round"/>
                        <circle cx="195" cy="95" r="8" fill="#a31621"/>
                        <circle cx="135" cy="75" r="5" fill="#0c4088"/>
                    </svg>`
            },
            {
                id: 8,
                title: "حلقه‌های آب",
                collection: "رد اثر",
                poeticLine: "یک حرفِ خوب، تا ابد در جهان موج می‌زند.",
                description: "نماد تأثیر عمیق یک جمله، یک کتاب یا یک حمایت به‌موقع در لحظه‌های حساس.",
                physicalPrice: 82000,
                digitalPrice: 44000,
                suggestedQuote: "هنوز هم گرمای آن یک جمله‌ای که در روزهای سخت به من گفتی، در دلم موج می‌زند.",
                svgArt: `
                    <svg viewBox="0 0 240 180" class="w-full h-full" fill="none">
                        <rect width="240" height="180" rx="16" fill="#001c55"/>
                        <circle cx="120" cy="90" r="14" fill="#a31621"/>
                        <circle cx="120" cy="90" r="32" stroke="#f3f4ee" stroke-width="2.5" stroke-opacity="0.8"/>
                        <circle cx="120" cy="90" r="52" stroke="#0c4088" stroke-width="3"/>
                        <circle cx="120" cy="90" r="72" stroke="#f3f4ee" stroke-width="1.5" stroke-opacity="0.4"/>
                    </svg>`
            },
            {
                id: 12,
                title: "فانوسِ راه",
                collection: "رد اثر",
                poeticLine: "سپاس که در تاریکی، چراغ راه من بودی.",
                description: "کارت‌پستال سپاسگزاری عمیق برای راهنمایان و حامیان همیشگی.",
                physicalPrice: 86000,
                digitalPrice: 46000,
                suggestedQuote: "اگر امروز ایستاده‌ام، بخش بزرگی از آن را مدیون نور و راهنمایی‌های تو هستم.",
                svgArt: `
                    <svg viewBox="0 0 240 180" class="w-full h-full" fill="none">
                        <rect width="240" height="180" rx="16" fill="#f3f4ee"/>
                        <path d="M100 50 H140 L150 125 H90 Z" fill="#001c55"/>
                        <rect x="104" y="64" width="32" height="46" rx="6" fill="#a31621"/>
                        <circle cx="120" cy="87" r="10" fill="#f3f4ee"/>
                        <path d="M105 50 C105 34 135 34 135 50" stroke="#0c4088" stroke-width="3.5"/>
                    </svg>`
            }
        ];

// Old order and basket records can still refer to these discontinued designs.
const archivedPostcards = [
{
                id: 1,
                title: "عطر چای و باران عصر",
                collection: "لحظه",
                poeticLine: "بعضی لحظه‌ها را نباید شمرد، باید نفس کشید.",
                description: "مناسب برای ثبت یک گفت‌وگوی گرم، تبریک بدون بهانه و یادآوری شیرینیِ همین لحظه.",
                physicalPrice: 78000,
                digitalPrice: 42000,
                suggestedQuote: "امروز وسط شلوغی‌های شهر یاد لبخندت افتادم؛ خواستم این لحظه را برایت قاب بگیرم.",
                svgArt: `
                    <svg viewBox="0 0 240 180" class="w-full h-full" fill="none">
                        <rect width="240" height="180" rx="16" fill="#f3f4ee"/>
                        <circle cx="120" cy="85" r="52" fill="#0c4088" fill-opacity="0.1"/>
                        <path d="M80 95 H155 V112 C155 130 140 142 117.5 142 C95 142 80 130 80 112 Z" fill="#001c55"/>
                        <path d="M155 102 H166 C173 102 177 107 177 114 C177 121 173 126 166 126 H155" stroke="#001c55" stroke-width="5" stroke-linecap="round"/>
                        <path d="M105 82 C100 70 115 62 110 48" stroke="#a31621" stroke-width="3.5" stroke-linecap="round"/>
                        <path d="M128 80 C123 66 138 58 133 44" stroke="#a31621" stroke-width="3.5" stroke-linecap="round"/>
                        <ellipse cx="118" cy="148" rx="52" ry="6" fill="#0c4088" fill-opacity="0.25"/>
                    </svg>`
            },
            {
                id: 5,
                title: "تلالو آفتاب روی پرده",
                collection: "لحظه",
                poeticLine: "امروز، زیباترین اتفاق تقویم است.",
                description: "طراحی مینیمال از نور صبحگاهی؛ ایده‌آل برای شروع‌های تازه و آرزوی یک روز درخشان.",
                physicalPrice: 82000,
                digitalPrice: 45000,
                suggestedQuote: "امیدوارم نورِ امروز، تمام خستگی‌های دیروزت را از یادت ببرد.",
                svgArt: `
                    <svg viewBox="0 0 240 180" class="w-full h-full" fill="none">
                        <rect width="240" height="180" rx="16" fill="#001c55"/>
                        <circle cx="120" cy="90" r="44" fill="#a31621"/>
                        <circle cx="120" cy="90" r="26" fill="#f3f4ee"/>
                        <line x1="120" y1="20" x2="120" y2="36" stroke="#f3f4ee" stroke-width="3" stroke-linecap="round"/>
                        <line x1="120" y1="144" x2="120" y2="160" stroke="#f3f4ee" stroke-width="3" stroke-linecap="round"/>
                        <line x1="50" y1="90" x2="66" y2="90" stroke="#f3f4ee" stroke-width="3" stroke-linecap="round"/>
                        <line x1="174" y1="90" x2="190" y2="90" stroke="#f3f4ee" stroke-width="3" stroke-linecap="round"/>
                    </svg>`
            },
            {
                id: 9,
                title: "اولین شکوفه انار",
                collection: "لحظه",
                poeticLine: "شادی‌های کوچک، بزرگ‌ترین معجزه‌اند.",
                description: "برای تبریک تولد، موفقیت یا بهانه‌ای برای لبخند زدن کسی که دوستش دارید.",
                physicalPrice: 85000,
                digitalPrice: 45000,
                suggestedQuote: "به وقتِ شکفتنِ آرزوهایت؛ مبارک باشد این لحظه ناب.",
                svgArt: `
                    <svg viewBox="0 0 240 180" class="w-full h-full" fill="none">
                        <rect width="240" height="180" rx="16" fill="#f3f4ee"/>
                        <path d="M60 150 Q115 100 165 55" stroke="#001c55" stroke-width="4" stroke-linecap="round"/>
                        <circle cx="155" cy="62" r="22" fill="#a31621"/>
                        <path d="M168 48 L178 40 L174 54 Z" fill="#a31621"/>
                        <circle cx="105" cy="108" r="10" fill="#0c4088"/>
                    </svg>`
            }
];
