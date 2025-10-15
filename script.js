const navbarToggle = document.querySelector('.navbar-toggle');
const navbarMenu = document.querySelector('.navbar-menu');


navbarToggle.addEventListener('click',() => {
    navbarToggle.classList.toggle('active');
    navbarMenu.classList.toggle('active');


});

// هيرو موسيقى


        const audioPlayer = document.getElementById('audioPlayer');
        const playPauseBtn = document.getElementById('play-pause-btn');
        const progressBar = document.querySelector('.progress-bar');
        const progressFill = document.querySelector('.progress-fill');
        const progressHandle = document.querySelector('.progress-handle');
        const currentTimeEl = document.querySelector('.current-time');
        const totalTimeEl = document.querySelector('.total-time');
        const volumeBars = document.querySelectorAll('.volume-bars .bar');
        
        // Function to format time
        function formatTime(seconds) {
            const minutes = Math.floor(seconds / 60);
            const secs = Math.floor(seconds % 60);
            return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
        }
        
        // Play/Pause functionality
        playPauseBtn.addEventListener('click', async () => {
            if (audioPlayer.paused) {
                try {
                    // Try to play the audio. The returned Promise might be rejected.
                    await audioPlayer.play();
                    playPauseBtn.classList.add('playing');
                    volumeBars.forEach(bar => bar.style.animationPlayState = 'running');
                } catch (error) {
                    // This is a common error (AbortError) when the user clicks too fast.
                    // We catch it to prevent the app from stopping.
                    console.log('Playback interrupted or failed:', error.name, error.message);
                }
            } else {
                audioPlayer.pause();
                playPauseBtn.classList.remove('playing');
                volumeBars.forEach(bar => bar.style.animationPlayState = 'paused');
            }
        });
        
        // Update progress bar and time display
        audioPlayer.addEventListener('timeupdate', () => {
            const progress = (audioPlayer.currentTime / audioPlayer.duration) * 100;
            progressFill.style.width = `${progress}%`;
            progressHandle.style.left = `${progress}%`;
            currentTimeEl.textContent = formatTime(audioPlayer.currentTime);
        });
        
        // Update total time when audio metadata is loaded
        audioPlayer.addEventListener('loadedmetadata', () => {
            totalTimeEl.textContent = formatTime(audioPlayer.duration);
        });

        // Reset player when audio ends
        audioPlayer.addEventListener('ended', () => {
            playPauseBtn.classList.remove('playing');
            volumeBars.forEach(bar => bar.style.animationPlayState = 'paused');
            progressFill.style.width = '0%';
            progressHandle.style.left = '0%';
            currentTimeEl.textContent = formatTime(0);
        });

        // Seek functionality
        progressBar.addEventListener('click', (e) => {
            const rect = progressBar.getBoundingClientRect();
            const clickPosition = e.clientX - rect.left;
            const newTime = (clickPosition / rect.width) * audioPlayer.duration;
            audioPlayer.currentTime = newTime;
        });


 document.addEventListener('DOMContentLoaded', () => {
            // تحديد جميع العناصر التي سيتم تطبيق تأثير الظهور عليها
            const items = document.querySelectorAll('.service-item');

            // دالة المعالجة التي يتم استدعاؤها عندما تتغير حالة تقاطع العناصر
            function handleIntersection(entries, observer) {
                entries.forEach(entry => {
                    // التحقق مما إذا كان العنصر مرئيًا داخل إطار العرض (Viewport)
                    if (entry.isIntersecting) {
                        const target = entry.target;
                        
                        // 1. إضافة الكلاس الذي يشغل الأنيميشن
                        target.classList.add('is-visible');
                        
                        // 2. إيقاف مراقبة العنصر بعد ظهوره لتشغيل الأنيميشن مرة واحدة فقط
                        observer.unobserve(target);
                    }
                });
            }
document.addEventListener("DOMContentLoaded", () => {
  // يجبر الصفحة تبقى في الأعلى عند التحميل
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: "instant" // بدون حركة ناعمة
  });
});

// في حال المتصفح حفظ موقع التمرير (مثلاً لما ترجع للخلف)


            // خيارات الـ Intersection Observer
            const observerOptions = {
                root: null, // المراقبة بالنسبة لإطار العرض (Viewport)
                rootMargin: '0px',
                threshold: 0.1 // تشغيل عند ظهور 10% من العنصر
            };

            // إنشاء المراقب
            const serviceObserver = new IntersectionObserver(handleIntersection, observerOptions);

            // تطبيق الـ Delay المتدرج (Staggered Delay) ومراقبة كل عنصر
            items.forEach((item, index) => {
                // حساب التأخير: يبدأ من 0.1 ثانية، ويزداد بـ 0.15 ثانية لكل عنصر تالٍ
                // هذا يعطي تأثير "الظهور المتتابع" الجميل
                const delay = (0.1 + index * 0.15);
                item.style.animationDelay = `${delay}s`;
                
                // بدء مراقبة العنصر
                serviceObserver.observe(item);
            });
        });








        document.addEventListener('DOMContentLoaded', function(){
  const reveals = document.querySelectorAll('.reveal');
  const obs = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, {threshold: 0.12});

  reveals.forEach((el, i) =>{
    el.style.transitionDelay = (i * 120) + 'ms';
    obs.observe(el);
  });

  const form = document.getElementById('subscribeForm');
  form.addEventListener('submit', (e) =>{
    e.preventDefault();
    const email = document.getElementById('emailInput').value.trim();
    if(!email) return alert('الرجاء كتابة البريد الإلكتروني');

    form.querySelector('button').disabled = true;
    form.querySelector('button').textContent = 'جاري الاشتراك...';

    setTimeout(()=>{
      alert('تم الاشتراك بنجاح — شكراً لدعمك');
      form.reset();
      form.querySelector('button').disabled = false;
      form.querySelector('button').textContent = 'اشترك';
    }, 900);
  });
});