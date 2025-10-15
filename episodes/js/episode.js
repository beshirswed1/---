// =========================================
// 🔹 EPISODE.JS — عرض تفاصيل الحلقة
// =========================================

// ===============================
// 🧩 1. دالة مساعدة لجلب باراميتر من الرابط
// ===============================
function getParam(name) {
  const params = new URLSearchParams(window.location.search);
  return params.get(name);
}

const epId = parseInt(getParam('id'));
const epTitleEl = document.getElementById('ep-title');

// تحقق من وجود ID في الرابط
if (!epId) {
  epTitleEl.textContent = '❌ لم يتم تحديد رقم الحلقة.';
  throw new Error('No episode id found in URL');
}

// ===============================
// 🧩 2. جلب البيانات من ملف JSON
// ===============================
fetch('episodes.json')
  .then(res => {
    if (!res.ok) throw new Error('فشل في تحميل البيانات');
    return res.json();
  })
  .then(list => {
    const ep = list.find(x => x.id === epId);
    if (!ep) {
      epTitleEl.textContent = '🚫 لم يتم العثور على الحلقة المطلوبة.';
      return;
    }

    // ===============================
    // 🎬 3. إعداد المعلومات الأساسية
    // ===============================
    document.title = `${ep.title} — خير القرون`;
    epTitleEl.textContent = ep.title;
    document.getElementById('ep-desc').textContent = ep.short_desc || '—';
    document.getElementById('ep-views').textContent = `${ep.views || 0} مشاهدة`;
    document.getElementById('ep-duration').textContent = `مدة الحلقة: ${ep.duration || 'غير محددة'}`;

    // ===============================
    // 🎥 4. إنشاء مشغل اليوتيوب
    // ===============================
    const player = document.getElementById('player');
    const iframe = document.createElement('iframe');
    iframe.width = '100%';
    iframe.height = '480';
    iframe.src = toEmbedURL(ep.youtube_id);
    iframe.frameBorder = '0';
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
    iframe.allowFullscreen = true;
    player.appendChild(iframe);

    // ===============================
    // 🖼️ 5. عرض المعارض (الملخصات، الاقتباسات، التشجير...)
    // ===============================
    renderGallery('summary-gallery', ep.summary_images);
    renderGallery('quotes-gallery', ep.quotes_images);
    renderGallery('mindmap', ep.mindmap_image ? [ep.mindmap_image] : []);

    // ✅ الكراسة (notebook): PDF يعرض داخل الصفحة
    renderGallery('transcript', ep.notebook_image ? [ep.notebook_image] : []);

    // ===============================
    // 🧠 6. عرض الاختبار كرابط مباشر
    // ===============================
    const testContainer = document.getElementById('test-gallery');
    testContainer.innerHTML = '';
    if (ep.test_image && ep.test_image.trim() !== "") {
      const link = document.createElement('a');
      link.href = ep.test_image;
      link.target = "_blank";
      link.className = "btn";
      link.textContent = "اذهب إلى الاختبار 📝";
      testContainer.appendChild(link);
    } else {
      testContainer.innerHTML = '<p class="muted">لا يوجد اختبار لهذه الحلقة.</p>';
    }

    // ===============================
    // 💬 7. عرض المشاركات (Shares)
    // ===============================
    const shareContainer = document.getElementById('share-gallery');
    shareContainer.innerHTML = '';
    if (ep.shares && ep.shares.trim() !== "") {
      const card = document.createElement('div');
      card.className = 'share-card';

      const content = document.createElement('div');
      content.className = 'share-text';
      content.textContent = ep.shares;

      card.appendChild(content);
      shareContainer.appendChild(card);
    } else {
      shareContainer.innerHTML = '<p class="muted">لا توجد مشاركات بعد.</p>';
    }

  })
  .catch(err => {
    console.error(err);
    epTitleEl.textContent = '⚠️ حدث خطأ أثناء تحميل بيانات الحلقة.';
  });

// =========================================
// 🧩 Helper: تحويل رابط يوتيوب إلى embed
// =========================================
function toEmbedURL(url) {
  if (!url) return '';
  try {
    if (url.includes('youtu.be')) {
      const id = url.split('/').pop().split('?')[0];
      return `https://www.youtube.com/embed/${id}`;
    }
    if (url.includes('youtube.com/watch')) {
      const params = new URLSearchParams(url.split('?')[1]);
      return `https://www.youtube.com/embed/${params.get('v')}`;
    }
    return `https://www.youtube.com/embed/${url}`;
  } catch {
    return '';
  }
}

// =========================================
// 🧩 Helper: دالة عرض المعارض (صور + PDF + Google Forms)
// =========================================
function renderGallery(containerId, items) {
  const cont = document.getElementById(containerId);
  cont.innerHTML = '';

  if (!items || items.length === 0) {
    cont.innerHTML = '<p class="muted">لا توجد محتويات متاحة.</p>';
    return;
  }

  items.forEach(src => {
    const item = document.createElement('div');
    item.classList.add('gallery-item');

    const ext = src.split('.').pop().toLowerCase();

    // ==== PDF ==== ✅ عرض مباشر داخل الصفحة
    if (ext === 'pdf') {
      const iframe = document.createElement('iframe');
      iframe.className=('show')
      iframe.src = src;
      iframe.width = '100%';
      iframe.height = '600';
      iframe.frameBorder = '0';
      iframe.loading = 'lazy';
      item.appendChild(iframe);
    }
    // ==== صورة ====
    else if (['jpg', 'jpeg', 'png', 'webp', 'gif'].includes(ext)) {
      const img = document.createElement('img');
      img.src = src;
      img.alt = 'صورة من الحلقة';
      img.className = 'gallery-img';
      img.onerror = () => img.src = 'images/placeholder.jpg';
      item.appendChild(img);
    }
    // ==== رابط خارجي ====
    else if (src.startsWith('http')) {
      const link = document.createElement('a');
      link.href = src;
      link.target = '_blank';
      link.className = 'pdf-card';
      link.innerHTML = `
        <div class="pdf-icon">
          <img src="images/link-svgrepo-com.svg" alt="Link">
        </div>
        <span>فتح الرابط</span>
      `;
      item.appendChild(link);
    }
    // ==== غير معروف ====
    else {
      item.innerHTML = `<p class="muted">نوع الملف غير مدعوم (${ext})</p>`;
    }

    cont.appendChild(item);
  });
}
const navbarToggle = document.querySelector('.navbar-toggle');
const navbarMenu = document.querySelector('.navbar-menu');


navbarToggle.addEventListener('click',() => {
    navbarToggle.classList.toggle('active');
    navbarMenu.classList.toggle('active');


});