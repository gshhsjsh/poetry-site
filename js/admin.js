// بيانات الأدمن
const ADMIN_CREDENTIALS = {
    username: 'admin',
    password: 'admin123'
};

// التحقق من تسجيل الدخول
function checkAuth() {
    const isLoggedIn = sessionStorage.getItem('adminLoggedIn');
    if (isLoggedIn === 'true') {
        showAdminPanel();
    }
}

// تسجيل الدخول
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const errorMsg = document.getElementById('loginError');
    
    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
        sessionStorage.setItem('adminLoggedIn', 'true');
        showAdminPanel();
    } else {
        errorMsg.textContent = 'اسم المستخدم أو كلمة المرور غير صحيحة';
        document.getElementById('password').value = '';
    }
});

// عرض لوحة التحكم
function showAdminPanel() {
    document.getElementById('loginPage').style.display = 'none';
    document.getElementById('adminPanel').style.display = 'block';
    loadPoemsTable();
    updateStats();
    loadSettingsUI();
}

// تسجيل الخروج
function logout() {
    sessionStorage.removeItem('adminLoggedIn');
    document.getElementById('loginPage').style.display = 'flex';
    document.getElementById('adminPanel').style.display = 'none';
    document.getElementById('username').value = '';
    document.getElementById('password').value = '';
    document.getElementById('loginError').textContent = '';
}

// التبديل بين التبويبات
function switchTab(tabName) {
    // إخفاء كل المحتوى
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // إظهار التبويب المطلوب
    document.getElementById(tabName + 'Tab').classList.add('active');
    event.target.classList.add('active');
}

// تحميل واجهة الإعدادات
function loadSettingsUI() {
    loadBackgroundOptions();
    loadColorOptions();
    loadSettingsValues();
    updateBgPreview();
}

// تحميل خيارات الخلفيات
function loadBackgroundOptions() {
    const container = document.getElementById('bgOptions');
    container.innerHTML = '';
    
    backgroundOptions.forEach((bg, index) => {
        const div = document.createElement('div');
        div.className = 'bg-option' + (siteSettings.backgroundImage === bg.url ? ' selected' : '');
        div.onclick = () => selectBackground(bg.url, index);
        div.innerHTML = `
            <img src="${bg.url}" alt="${bg.name}">
            <span>${bg.name}</span>
        `;
        container.appendChild(div);
    });
}

// اختيار خلفية
function selectBackground(url, index) {
    siteSettings.backgroundImage = url;
    
    // تحديث التحديد
    document.querySelectorAll('.bg-option').forEach((opt, i) => {
        opt.classList.toggle('selected', i === index);
    });
    
    updateBgPreview();
}

// تعيين خلفية مخصصة
function setCustomBackground() {
    const url = document.getElementById('customBgUrl').value;
    if (url) {
        siteSettings.backgroundImage = url;
        document.querySelectorAll('.bg-option').forEach(opt => {
            opt.classList.remove('selected');
        });
        updateBgPreview();
        showSuccessMessage('تم تطبيق الخلفية المخصصة');
    }
}

// رفع صورة من الجهاز
function uploadBackgroundImage(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    // التحقق من نوع الملف
    if (!file.type.startsWith('image/')) {
        showSuccessMessage('❌ الرجاء اختيار ملف صورة');
        return;
    }
    
    // التحقق من حجم الملف (أقل من 5MB)
    if (file.size > 5 * 1024 * 1024) {
        showSuccessMessage('❌ حجم الصورة كبير جداً (الحد الأقصى 5MB)');
        return;
    }
    
    const reader = new FileReader();
    reader.onload = function(e) {
        const base64Image = e.target.result;
        siteSettings.backgroundImage = base64Image;
        
        document.querySelectorAll('.bg-option').forEach(opt => {
            opt.classList.remove('selected');
        });
        
        updateBgPreview();
        showSuccessMessage('✅ تم رفع الصورة بنجاح! اضغط "حفظ الإعدادات"');
    };
    reader.readAsDataURL(file);
}

// تحديث معاينة الخلفية
function updateBgPreview() {
    const preview = document.getElementById('bgPreview');
    if (preview) {
        preview.style.backgroundImage = `url('${siteSettings.backgroundImage}')`;
    }
}

// تحميل خيارات الألوان
function loadColorOptions() {
    const container = document.getElementById('colorOptions');
    container.innerHTML = '';
    
    colorOptions.forEach((color, index) => {
        const div = document.createElement('div');
        div.className = 'color-option' + (siteSettings.primaryColor === color.value ? ' selected' : '');
        div.style.backgroundColor = color.value;
        div.title = color.name;
        div.onclick = () => selectColor(color.value, index);
        container.appendChild(div);
    });
}

// اختيار لون
function selectColor(value, index) {
    siteSettings.primaryColor = value;
    
    document.querySelectorAll('.color-option').forEach((opt, i) => {
        opt.classList.toggle('selected', i === index);
    });
}

// تحميل قيم الإعدادات في الحقول
function loadSettingsValues() {
    document.getElementById('siteName').value = siteSettings.siteName;
    document.getElementById('siteDescription').value = siteSettings.siteDescription;
    document.getElementById('aboutText').value = siteSettings.aboutText;
    document.getElementById('footerText').value = siteSettings.footerText;
}

// حفظ جميع الإعدادات
function saveAllSettings() {
    siteSettings.siteName = document.getElementById('siteName').value;
    siteSettings.siteDescription = document.getElementById('siteDescription').value;
    siteSettings.aboutText = document.getElementById('aboutText').value;
    siteSettings.footerText = document.getElementById('footerText').value;
    
    saveSettings();
    showSuccessMessage('تم حفظ الإعدادات بنجاح! 🎉');
}

// استعادة الإعدادات الافتراضية
function resetSettings() {
    if (confirm('هل أنت متأكد من استعادة الإعدادات الافتراضية؟')) {
        siteSettings = {
            siteName: 'ديوان القصائد',
            siteDescription: 'مجموعة من أجمل القصائد والأشعار العربية',
            aboutText: 'موقع ديوان القصائد هو منصة لعرض أجمل القصائد والأشعار العربية من مختلف العصور. نهدف إلى الحفاظ على التراث الشعري العربي ونشره للأجيال القادمة.',
            backgroundImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1920&q=80',
            primaryColor: '#d4af37',
            overlayColor: 'rgba(26, 26, 46, 0.9)',
            footerText: 'جميع الحقوق محفوظة © 2026 ديوان القصائد'
        };
        saveSettings();
        loadSettingsUI();
        showSuccessMessage('تم استعادة الإعدادات الافتراضية');
    }
}

// عرض رسالة نجاح
function showSuccessMessage(message) {
    const existing = document.querySelector('.success-msg');
    if (existing) existing.remove();
    
    const msg = document.createElement('div');
    msg.className = 'success-msg';
    msg.textContent = message;
    document.body.appendChild(msg);
    
    setTimeout(() => msg.remove(), 3000);
}

// تحميل جدول القصائد
function loadPoemsTable() {
    const tbody = document.getElementById('poemsTableBody');
    tbody.innerHTML = '';
    
    poemsData.forEach((poem, index) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${index + 1}</td>
            <td>${poem.title}</td>
            <td>${poem.poet}</td>
            <td>
                <button class="btn-edit" onclick="editPoem(${poem.id})">تعديل</button>
                <button class="btn-delete" onclick="deletePoem(${poem.id})">حذف</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// تحديث الإحصائيات
function updateStats() {
    document.getElementById('totalPoems').textContent = poemsData.length;
    const uniquePoets = [...new Set(poemsData.map(p => p.poet))];
    document.getElementById('totalPoets').textContent = uniquePoets.length;
}

// فتح modal الإضافة
function openAddModal() {
    document.getElementById('formTitle').textContent = 'إضافة قصيدة جديدة';
    document.getElementById('poemId').value = '';
    document.getElementById('poemTitle').value = '';
    document.getElementById('poemPoet').value = '';
    document.getElementById('poemText').value = '';
    document.getElementById('poemFormModal').style.display = 'block';
}

// فتح modal التعديل
function editPoem(id) {
    const poem = poemsData.find(p => p.id === id);
    if (!poem) return;
    
    document.getElementById('formTitle').textContent = 'تعديل القصيدة';
    document.getElementById('poemId').value = poem.id;
    document.getElementById('poemTitle').value = poem.title;
    document.getElementById('poemPoet').value = poem.poet;
    document.getElementById('poemText').value = poem.fullText;
    document.getElementById('poemFormModal').style.display = 'block';
}

// إغلاق modal
function closeFormModal() {
    document.getElementById('poemFormModal').style.display = 'none';
}

// حفظ القصيدة
document.getElementById('poemForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const id = document.getElementById('poemId').value;
    const title = document.getElementById('poemTitle').value;
    const poet = document.getElementById('poemPoet').value;
    const fullText = document.getElementById('poemText').value;
    
    // إنشاء preview من أول سطرين
    const lines = fullText.split('\n').filter(l => l.trim());
    const preview = lines.slice(0, 2).join('\n');
    
    if (id) {
        // تعديل قصيدة موجودة
        const index = poemsData.findIndex(p => p.id === parseInt(id));
        if (index !== -1) {
            poemsData[index] = {
                ...poemsData[index],
                title,
                poet,
                preview,
                fullText
            };
        }
    } else {
        // إضافة قصيدة جديدة
        const newId = Math.max(...poemsData.map(p => p.id), 0) + 1;
        poemsData.push({
            id: newId,
            title,
            poet,
            preview,
            fullText
        });
    }
    
    savePoems();
    loadPoemsTable();
    updateStats();
    closeFormModal();
});

// حذف قصيدة
function deletePoem(id) {
    if (confirm('هل أنت متأكد من حذف هذه القصيدة؟')) {
        poemsData = poemsData.filter(p => p.id !== id);
        savePoems();
        loadPoemsTable();
        updateStats();
    }
}

// التحقق عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', checkAuth);
