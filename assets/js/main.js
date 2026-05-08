const eventsData = {
    'music-club-night': {
        title: 'أمسية الفرقة الموسيقية الجامعية',
        date: '18 أكتوبر 2026',
        location: 'الحرم الجامعي',
        category: 'موسيقي',
        description: 'انضم إلينا في أمسية موسيقية جامعية مميزة تقدمها الفرقة الجامعية في مسرح الجامعة مع فقرات متنوعة ومشاركات طلابية.',
        images: [
            'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=800&h=600&q=80',
            'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=800&h=600&q=80',
            'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&h=600&q=80'
        ]
    },
    'web-development-workshop': {
        title: 'ورشة تطوير الويب لطلاب الجامعة',
        date: '22 أكتوبر 2026',
        location: 'حلب',
        category: 'تعليمي',
        description: 'ورشة عملية لتعلم أساسيات تطوير الويب باستخدام HTML وCSS وJavaScript داخل الحرم الجامعي مع تطبيقات مباشرة.',
        images: [
            'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=800&h=600&q=80',
            'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=800&h=600&q=80',
            'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&h=600&q=80'
        ]
    },
    'university-basketball-championship': {
        title: 'بطولة الجامعة لكرة السلة',
        date: '25 أكتوبر 2026',
        location: 'حمص',
        category: 'رياضي',
        description: 'منافسات رياضية بين فرق الكليات لاختيار بطل الجامعة في كرة السلة ضمن أجواء حماسية طلابية.',
        images: [
            'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=800&h=600&q=80',
            'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&h=600&q=80',
            'https://images.unsplash.com/photo-1519861531473-9200262188bf?auto=format&fit=crop&w=800&h=600&q=80'
        ]
    },
    'campus-art-exhibition': {
        title: 'معرض الفن التشكيلي الجامعي',
        date: '28 أكتوبر 2026',
        location: 'اللاذقية',
        category: 'ثقافي',
        description: 'استكشف أحدث الأعمال الفنية لطلاب الجامعة وأعضاء الهيئة التدريسية في معرض بصري غني بالأفكار الإبداعية.',
        images: [
            'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=800&h=600&q=80',
            'https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=800&h=600&q=80',
            'https://images.unsplash.com/photo-1577083288073-40892c0860a4?auto=format&fit=crop&w=800&h=600&q=80'
        ]
    },
    'campus-food-festival': {
        title: 'مهرجان المأكولات الجامعي',
        date: '2 نوفمبر 2026',
        location: 'طرطوس',
        category: 'اجتماعي',
        description: 'فعالية اجتماعية تتيح للطلاب تذوق أطباق متنوعة في أجواء احتفالية داخل الجامعة.',
        images: [
            'https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=800&h=600&q=80',
            'https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&w=800&h=600&q=80',
            'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=800&h=600&q=80'
        ]
    },
    'volunteer-work-seminar': {
        title: 'ندوة العمل التطوعي في الجامعة',
        date: '5 نوفمبر 2026',
        location: 'دمشق',
        category: 'تطوعي',
        description: 'نقاش مفتوح حول أهمية العمل التطوعي ودوره في خدمة المجتمع الجامعي مع عرض مبادرات طلابية ناجحة.',
        images: [
            'https://images.pexels.com/photos/6646918/pexels-photo-6646918.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=1',
            'https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=800&h=600&q=80',
            'https://images.unsplash.com/photo-1469571486292-b53601020a17?auto=format&fit=crop&w=800&h=600&q=80'
        ]
    },
    'student-activities-week': {
        title: 'أسبوع الأنشطة الطلابية',
        date: '15 إلى 20 أكتوبر 2026',
        location: 'الحرم الجامعي الرئيسي',
        category: 'طلابي',
        description: 'أسبوع مليء بالأنشطة الثقافية والرياضية والترفيهية التي تنظمها الأندية الطلابية داخل الحرم الجامعي.',
        images: [
            'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&h=600&q=80',
            'https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?auto=format&fit=crop&w=800&h=600&q=80',
            'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=800&h=600&q=80'
        ]
    },
    'innovation-forum': {
        title: 'ملتقى الابتكار وريادة الأعمال',
        date: '22 أكتوبر 2026',
        location: 'كلية الهندسة المعلوماتية',
        category: 'مهني',
        description: 'عرض مشاريع طلابية مبتكرة أمام لجنة تحكيم وأصحاب خبرة مع جلسات إرشاد لرواد الأعمال الشباب.',
        images: [
            'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&h=600&q=80',
            'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&h=600&q=80',
            'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=800&h=600&q=80'
        ]
    },
    'graduation-projects-expo': {
        title: 'معرض مشاريع التخرج',
        date: '5 إلى 10 نوفمبر 2026',
        location: 'مبنى الهندسة والتقانات',
        category: 'بحثي',
        description: 'فعالية تعرض أفضل مشاريع التخرج والأفكار التطبيقية في مختلف التخصصات الجامعية.',
        images: [
            'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&h=600&q=80',
            'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&h=600&q=80',
            'https://images.unsplash.com/photo-1581092335397-9583eb92d232?auto=format&fit=crop&w=800&h=600&q=80'
        ]
    },
    'research-skills-seminar': {
        title: 'ندوة مهارات البحث العلمي',
        date: '18 أكتوبر 2026',
        location: 'مكتبة الجامعة المركزية',
        category: 'أكاديمي',
        description: 'جلسة تدريبية لطلاب السنوات النهائية حول منهجية البحث العلمي وكتابة الأوراق الأكاديمية.',
        images: [
            'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=800&h=600&q=80',
            'https://images.unsplash.com/photo-1456324504439-367cee3b3c32?auto=format&fit=crop&w=800&h=600&q=80',
            'https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?auto=format&fit=crop&w=800&h=600&q=80'
        ]
    },
    'interactive-programming-lab': {
        title: 'مختبر البرمجة التفاعلية',
        date: '22 أكتوبر 2026',
        location: 'مخبر الحاسوب 3',
        category: 'تقني',
        description: 'ورشة عملية لطلبة كلية الهندسة المعلوماتية لبناء تطبيقات ويب تفاعلية ضمن فرق صغيرة.',
        images: [
            'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=800&h=600&q=80',
            'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&h=600&q=80',
            'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&h=600&q=80'
        ]
    },
    'colleges-basketball-league': {
        title: 'دوري الكليات لكرة السلة',
        date: '25 أكتوبر 2026',
        location: 'الملعب الرياضي الجامعي',
        category: 'رياضي',
        description: 'بطولة تنافسية بين كليات الجامعة ضمن جدول مباريات دوري مع حضور جماهيري طلابي.',
        images: [
            'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=800&h=600&q=80',
            'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&h=600&q=80',
            'https://images.unsplash.com/photo-1519861531473-9200262188bf?auto=format&fit=crop&w=800&h=600&q=80'
        ]
    },
    'graduation-projects-forum': {
        title: 'ملتقى مشاريع التخرج',
        date: '28 أكتوبر 2026',
        location: 'مركز المؤتمرات الجامعي',
        category: 'بحثي',
        description: 'عرض لأهم مشاريع التخرج مع جلسات نقاش بين الطلاب وأعضاء الهيئة التدريسية والضيوف.',
        images: [
            'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&h=600&q=80',
            'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&h=600&q=80',
            'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&h=600&q=80'
        ]
    },
    'student-clubs-open-day': {
        title: 'يوم الأندية الطلابية المفتوح',
        date: '2 نوفمبر 2026',
        location: 'ساحة النشاطات المركزية',
        category: 'طلابي',
        description: 'فرصة للتعرف على الأندية والمبادرات الطلابية والانضمام للأنشطة المناسبة لاهتماماتك.',
        images: [
            'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&h=600&q=80',
            'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&h=600&q=80',
            'https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=800&h=600&q=80'
        ]
    },
    'community-service-campaign': {
        title: 'حملة خدمة المجتمع الجامعي',
        date: '5 نوفمبر 2026',
        location: 'مركز خدمة المجتمع',
        category: 'تطوعي',
        description: 'مبادرة طلابية لتنظيم أنشطة خدمية وتوعوية بالتعاون مع الجهات المحلية.',
        images: [
            'https://images.pexels.com/photos/6646918/pexels-photo-6646918.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=1',
            'https://images.unsplash.com/photo-1469571486292-b53601020a17?auto=format&fit=crop&w=800&h=600&q=80',
            'https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=800&h=600&q=80'
        ]
    }
};

const relatedFallbackIds = [
    'music-club-night',
    'web-development-workshop',
    'university-basketball-championship',
    'campus-art-exhibition',
    'campus-food-festival',
    'volunteer-work-seminar'
];

function renderEventDetailsPage() {
    const titleEl = document.getElementById('event-title');
    if (!titleEl) return;

    const params = new URLSearchParams(window.location.search);
    const eventId = params.get('id') || 'music-club-night';
    const event = eventsData[eventId] || eventsData['music-club-night'];

    const metaEl = document.getElementById('event-meta');
    const descriptionEl = document.getElementById('event-description');
    const galleryEl = document.getElementById('event-gallery');
    const relatedEl = document.getElementById('related-events');

    titleEl.textContent = event.title;
    metaEl.textContent = `${event.date} — ${event.location}`;
    descriptionEl.textContent = event.description;
    document.title = `${event.title} | دليل الفعاليات الجامعية`;

    galleryEl.innerHTML = event.images
        .map((imageUrl, index) => `
            <div class="col-md-4">
                <img src="${imageUrl}" class="img-fluid rounded" alt="${event.title} - صورة ${index + 1}">
            </div>
        `)
        .join('');

    const relatedIds = relatedFallbackIds.filter(id => id !== eventId).slice(0, 3);
    relatedEl.innerHTML = relatedIds
        .map(id => {
            const relatedEvent = eventsData[id];
            return `
                <div class="col-md-6 col-lg-4 mb-4">
                    <div class="card h-100">
                        <img src="${relatedEvent.images[0]}" class="card-img-top" alt="${relatedEvent.title}">
                        <div class="card-body">
                            <span class="badge bg-primary mb-2">${relatedEvent.category}</span>
                            <h5 class="card-title">${relatedEvent.title}</h5>
                            <p class="card-text">${relatedEvent.description}</p>
                            <div class="text-end">
                                <a href="event.html?id=${id}" class="btn btn-sm btn-outline-primary">تفاصيل أكثر</a>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        })
        .join('');
}

const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        // تحقق من الحقول
        if (!name || !email || !message) {
            showAlert('يرجى تعبئة جميع الحقول المطلوبة.', 'danger');
            return;
        }

        // تحقق من صيغة البريد الإلكتروني
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showAlert('صيغة البريد الإلكتروني غير صحيحة.', 'danger');
            return;
        }

        // نجاح
        showAlert('تم إرسال رسالتك بنجاح! سنقوم بالرد في أقرب وقت.', 'success');
        this.reset();
    });
}

function showAlert(message, type) {
    const alertPlaceholder = document.getElementById('alert-placeholder');
    if (!alertPlaceholder) return;
    alertPlaceholder.innerHTML = `
            <div class="alert alert-${type} alert-dismissible fade show" role="alert">
                ${message}
                <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
            </div>
        `;
}

function showTopNotification(message, type = 'success') {
    const notificationContainer = document.getElementById('top-notification');
    if (!notificationContainer) return;

    notificationContainer.innerHTML = `
        <div class="alert alert-${type} shadow-sm alert-dismissible fade show mb-0" role="alert">
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        </div>
    `;

    setTimeout(() => {
        const activeAlert = notificationContainer.querySelector('.alert');
        if (activeAlert) {
            activeAlert.classList.remove('show');
            activeAlert.addEventListener('transitionend', () => {
                notificationContainer.innerHTML = '';
            }, { once: true });
        }
    }, 2500);
}

function setupEventActionNotifications() {
    const addBtn = document.getElementById('add-to-calendar-btn');
    const shareBtn = document.getElementById('share-event-btn');

    if (addBtn) {
        addBtn.addEventListener('click', function (e) {
            e.preventDefault();
            showTopNotification('تمت الإضافة بنجاح.');
        });
    }

    if (shareBtn) {
        shareBtn.addEventListener('click', function (e) {
            e.preventDefault();
            showTopNotification('تمت المشاركة بنجاح.');
        });
    }
}

renderEventDetailsPage();
setupEventActionNotifications();