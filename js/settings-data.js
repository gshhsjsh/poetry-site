// إعدادات الموقع الافتراضية
let siteSettings = {
    siteName: 'ديوان القصائد',
    siteDescription: 'مجموعة من أجمل القصائد والأشعار العربية',
    aboutText: 'موقع ديوان القصائد هو منصة لعرض أجمل القصائد والأشعار العربية من مختلف العصور. نهدف إلى الحفاظ على التراث الشعري العربي ونشره للأجيال القادمة.',
    backgroundImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1920&q=80',
    primaryColor: '#d4af37',
    overlayColor: 'rgba(26, 26, 46, 0.9)',
    footerText: 'جميع الحقوق محفوظة © 2026 ديوان القصائد'
};

// قائمة خلفيات جاهزة للاختيار
const backgroundOptions = [
    {
        name: 'صحراء ذهبية',
        url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1920&q=80'
    },
    {
        name: 'سماء نجوم',
        url: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1920&q=80'
    },
    {
        name: 'جبال وغيوم',
        url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1920&q=80'
    },
    {
        name: 'بحر هادئ',
        url: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=1920&q=80'
    },
    {
        name: 'غابة خضراء',
        url: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=1920&q=80'
    },
    {
        name: 'مكتبة قديمة',
        url: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1920&q=80'
    },
    {
        name: 'ورق قديم',
        url: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=1920&q=80'
    },
    {
        name: 'قمر مضيء',
        url: 'https://images.unsplash.com/photo-1532693322450-2cb5c511067d?w=1920&q=80'
    }
];

// ألوان جاهزة للاختيار
const colorOptions = [
    { name: 'ذهبي', value: '#d4af37' },
    { name: 'أزرق', value: '#3498db' },
    { name: 'أخضر', value: '#27ae60' },
    { name: 'أحمر', value: '#e74c3c' },
    { name: 'بنفسجي', value: '#9b59b6' },
    { name: 'برتقالي', value: '#e67e22' },
    { name: 'وردي', value: '#e91e63' },
    { name: 'فيروزي', value: '#1abc9c' }
];

// حفظ الإعدادات
function saveSettings() {
    localStorage.setItem('siteSettings', JSON.stringify(siteSettings));
}

// تحميل الإعدادات
function loadSettings() {
    const saved = localStorage.getItem('siteSettings');
    if (saved) {
        siteSettings = JSON.parse(saved);
    }
}

// تحميل عند البدء
loadSettings();
