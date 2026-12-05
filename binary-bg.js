/**
 * ============================================
 * Code Learn - Matrix Binary Background
 * ============================================
 * بک‌گراند متحرک با اعداد باینری و کدهای برنامه‌نویسی
 */

(function() {
    const canvas = document.createElement('canvas');
    canvas.id = 'bg-canvas';
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');

    let width, height, columns, drops, speeds;
    const fontSize = 16;

    // کاراکترها: ۰ و ۱ و چند کاراکتر کد
    const chars = '01{}[]()<>;=+/*&|!؟01SELECTINSERTUPDATE01importexport01functionconstlet01';

    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        columns = Math.floor(width / fontSize);

        drops = [];
        speeds = [];
        for (let i = 0; i < columns; i++) {
            drops[i] = Math.random() * height / fontSize;
            speeds[i] = 0.3 + Math.random() * 0.7;
        }
    }

    function draw() {
        // محو کردن تدریجی
        ctx.fillStyle = 'rgba(0, 0, 0, 0.06)';
        ctx.fillRect(0, 0, width, height);

        ctx.font = fontSize + 'px "JetBrains Mono", monospace';

        for (let i = 0; i < drops.length; i++) {
            // انتخاب تصادفی کاراکتر
            const char = chars[Math.floor(Math.random() * chars.length)];
            const x = i * fontSize;
            const y = drops[i] * fontSize;

            // رنگ روشن برای سر ستون
            if (Math.random() > 0.98) {
                ctx.fillStyle = '#aaffaa';
                ctx.shadowColor = '#00ff41';
                ctx.shadowBlur = 15;
            } else {
                const opacity = Math.random() * 0.5 + 0.3;
                ctx.fillStyle = `rgba(0, 255, 65, ${opacity})`;
                ctx.shadowColor = '#00ff41';
                ctx.shadowBlur = 5;
            }

            ctx.fillText(char, x, y);

            // ریست کردن ستون
            if (y > height && Math.random() > 0.975) {
                drops[i] = 0;
            }

            drops[i] += speeds[i];
        }
    }

    window.addEventListener('resize', resize);
    resize();
    setInterval(draw, 50);
})();