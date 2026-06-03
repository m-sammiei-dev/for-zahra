document.addEventListener("DOMContentLoaded", function(){

    const heart = document.getElementById("heart-btn");
    const mainPage = document.getElementById("main-page");
    const letterPage = document.getElementById("letter-page");

    heart.addEventListener("click", function(){

        // فید شدن صفحه اول
        mainPage.classList.add("fade");
        mainPage.style.opacity = "0";

        setTimeout(function(){

            mainPage.style.display = "none";

            // نمایش صفحه دوم
            letterPage.classList.remove("hidden");
            letterPage.classList.add("fade");

            // کمی تاخیر تا transition اعمال شود
            setTimeout(()=>{
                letterPage.style.opacity = "1";
            },50);

        },800);

    });

});
function createHeart() {
    const container = document.getElementById('heart-container');
    const heart = document.createElement('div');
    
    heart.classList.add('falling-heart');
    heart.innerHTML = '❤️'; // می‌توانی از ایموجی‌های مختلف مثل 💖 یا 💗 هم استفاده کنی
    
    // تنظیمات تصادفی برای هر قلب
    heart.style.left = Math.random() * 100 + 'vw'; // موقعیت افقی تصادفی
    heart.style.animationDuration = Math.random() * 3 + 2 + 's'; // سرعت سقوط متفاوت
    heart.style.fontSize = Math.random() * 10 + 15 + 'px'; // اندازه متفاوت
    
    container.appendChild(heart);
    
    // حذف قلب بعد از اتمام انیمیشن برای سبک ماندن صفحه
    setTimeout(() => {
        heart.remove();
    }, 5000);
}

// برای اینکه قلب‌ها شروع به ریختن کنند:
// اگر می‌خواهی فقط در صفحه دوم باشد، این خط را داخل رویداد کلیک دکمه قلب بگذار:
setInterval(createHeart, 300);
