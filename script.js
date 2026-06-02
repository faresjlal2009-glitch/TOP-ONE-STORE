// إنشاء تأثير الشرار الأزرق المتساقط
document.addEventListener('DOMContentLoaded', function() {
    const sparklesContainer = document.querySelector('.sparkles-container');
    const numberOfSparkles = 50; // عدد الشرارات

    function createSparkle() {
        const sparkle = document.createElement('div');
        sparkle.classList.add('sparkle');

        // موقع عشوائي أفقي
        const randomX = Math.random() * 100;
        sparkle.style.left = randomX + '%';

        // مدة عشوائية للسقوط
        const randomDuration = Math.random() * 3 + 2; // بين 2 و 5 ثواني
        sparkle.style.animationDuration = randomDuration + 's';

        // تأخير عشوائي للبداية
        const randomDelay = Math.random() * 2;
        sparkle.style.animationDelay = randomDelay + 's';

        // حجم عشوائي للشرارة
        const randomSize = Math.random() * 3 + 2; // بين 2 و 5 بكسل
        sparkle.style.width = randomSize + 'px';
        sparkle.style.height = randomSize + 'px';

        sparklesContainer.appendChild(sparkle);

        // إزالة الشرارة بعد انتهاء الأنيميشن
        setTimeout(() => {
            sparkle.remove();
            createSparkle(); // إنشاء شرارة جديدة بدلاً من القديمة
        }, (randomDuration + randomDelay) * 1000);
    }

    // إنشاء الشرارات الأولية
    for (let i = 0; i < numberOfSparkles; i++) {
        setTimeout(createSparkle, i * 100);
    }
});