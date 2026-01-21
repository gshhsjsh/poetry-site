// تطبيق الإعدادات على الصفحة
function applySettings() {
    // تطبيق الخلفية
    document.body.style.backgroundImage = `url('${siteSettings.backgroundImage}')`;
    
    // تطبيق اللون الرئيسي
    document.documentElement.style.setProperty('--primary-color', siteSettings.primaryColor);
    
    // تطبيق النصوص
    const siteLogo = document.getElementById('siteLogo');
    const heroTitle = document.getElementById('heroTitle');
    const heroDescription = document.getElementById('heroDescription');
    const aboutText = document.getElementById('aboutText');
    const footerText = document.getElementById('footerText');
    const pageTitle = document.getElementById('pageTitle');
    
    if (siteLogo) siteLogo.innerHTML = '📜 ' + siteSettings.siteName;
    if (heroTitle) heroTitle.textContent = siteSettings.siteName;
    if (heroDescription) heroDescription.textContent = siteSettings.siteDescription;
    if (aboutText) aboutText.textContent = siteSettings.aboutText;
    if (footerText) footerText.textContent = siteSettings.footerText;
    if (pageTitle) pageTitle.textContent = siteSettings.siteName;
    
    // تطبيق اللون على العناصر
    applyColorToElements();
}

// تطبيق اللون على العناصر
function applyColorToElements() {
    const color = siteSettings.primaryColor;
    
    // تحديث CSS variables
    const style = document.createElement('style');
    style.textContent = `
        .logo, .hero-content h1, .poems-section h2, .about-section h2,
        .poem-card h3, #modalTitle, nav a:hover, nav a.active {
            color: ${color} !important;
        }
        .btn, .admin-link {
            background: linear-gradient(135deg, ${color} 0%, ${adjustColor(color, -20)} 100%) !important;
        }
        .admin-link {
            border-color: ${color} !important;
            background: rgba(${hexToRgb(color)}, 0.2) !important;
        }
        .poem-card:hover {
            border-color: ${color} !important;
        }
        .poem-card {
            border-color: rgba(${hexToRgb(color)}, 0.3) !important;
        }
        .modal-content {
            border-color: ${color} !important;
        }
        .close {
            color: ${color} !important;
        }
    `;
    document.head.appendChild(style);
}

// تعديل درجة اللون
function adjustColor(hex, percent) {
    const num = parseInt(hex.replace('#', ''), 16);
    const amt = Math.round(2.55 * percent);
    const R = (num >> 16) + amt;
    const G = (num >> 8 & 0x00FF) + amt;
    const B = (num & 0x0000FF) + amt;
    return '#' + (0x1000000 + (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 +
        (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 +
        (B < 255 ? B < 1 ? 0 : B : 255)).toString(16).slice(1);
}

// تحويل hex إلى rgb
function hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? 
        `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` : 
        '212, 175, 55';
}

// عرض القصائد
function displayPoems() {
    const container = document.getElementById('poemsContainer');
    if (!container) return;
    
    container.innerHTML = '';
    
    poemsData.forEach(poem => {
        const card = document.createElement('div');
        card.className = 'poem-card';
        card.onclick = () => openModal(poem);
        
        card.innerHTML = `
            <h3>${poem.title}</h3>
            <p class="poet">${poem.poet}</p>
            <p class="preview">${poem.preview}</p>
        `;
        
        container.appendChild(card);
    });
}

// فتح Modal
function openModal(poem) {
    const modal = document.getElementById('poemModal');
    document.getElementById('modalTitle').textContent = poem.title;
    document.getElementById('modalPoet').textContent = poem.poet;
    document.getElementById('modalText').textContent = poem.fullText;
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// إغلاق Modal
function closeModal() {
    const modal = document.getElementById('poemModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    // تطبيق الإعدادات أولاً
    applySettings();
    
    // عرض القصائد
    displayPoems();
    
    // إغلاق Modal
    const closeBtn = document.querySelector('.close');
    if (closeBtn) {
        closeBtn.onclick = closeModal;
    }
    
    // إغلاق عند النقر خارج المحتوى
    window.onclick = (e) => {
        const modal = document.getElementById('poemModal');
        if (e.target === modal) {
            closeModal();
        }
    };
    
    // Smooth scroll للروابط
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});
