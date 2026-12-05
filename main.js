/**
 * ============================================
 * Code Learn - Main Page (Supabase)
 * ============================================
 */

document.addEventListener('DOMContentLoaded', async () => {
    initTypewriter();
    await loadHomeCourses();  // حالا با await صدا می‌زنیم
    await updateUserUI();     // برای چک کردن کاربر لاگین‌کرده
});

// ============ افکت تایپ ============
function initTypewriter() {
    const text = "به Code Learn خوش آمدید!";
    const el = document.getElementById('typewriter');
    if (!el) return;

    let index = 0;
    function type() {
        if (index < text.length) {
            el.textContent += text.charAt(index);
            index++;
            setTimeout(type, 80);
        }
    }
    setTimeout(type, 400);
}

// ============ لود دوره‌ها ============
async function loadHomeCourses() {
    const container = document.getElementById('home-courses');
    if (!container) return;

    // نمایش حالت لودینگ
    container.innerHTML = '<p style="color:var(--text-muted); text-align:center; font-family:var(--mono);">// در حال دریافت دوره‌ها...</p>';

    try {
        const courses = await fetchCourses();  // از api.js

        if (courses.length === 0) {
            container.innerHTML = '<p style="color:var(--text-muted); text-align:center; font-family:var(--mono);">// هنوز دوره‌ای ثبت نشده است</p>';
            return;
        }

        const recent = courses.slice(0, 5); // ۵ دوره اول

        container.innerHTML = ''; // پاک کردن لودینگ

        recent.forEach(course => {
            const priceLabel = course.price === 0
                ? '<span class="price-tag free">رایگان</span>'
                : `<span class="price-tag">${course.price.toLocaleString()} تومان</span>`;

            container.innerHTML += `
                <div class="course-card fade-in" onclick="window.location.href='course.html?id=${course.id}'">
                    <img src="${course.image_url}" alt="${course.title}" onerror="this.src='data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 400 200%22><rect fill=%22%23050a05%22 width=%22400%22 height=%22200%22/><text x=%2250%25%22 y=%2250%25%22 fill=%22%2300e639%22 font-family=%22monospace%22 font-size=%2220%22 text-anchor=%22middle%22 dominant-baseline=%22middle%22>CODE LEARN</text></svg>';">
                    <div class="course-info">
                        <h3>${course.title}</h3>
                        <p>${course.description || ''}</p>
                        ${priceLabel}
                    </div>
                </div>
            `;
        });

        if (courses.length > 5) {
            container.innerHTML += `<a href="courses.html" class="btn btn-outline" style="display:block; text-align:center; margin-top:20px;">مشاهده تمامی دوره‌ها</a>`;
        }
    } catch (err) {
        container.innerHTML = `<p style="color:var(--danger); text-align:center; font-family:var(--mono);">// خطا: ${err.message}</p>`;
    }
}

// ============ آپدیت UI کاربر ============
async function updateUserUI() {
    const user = await getCurrentUser(); // از db.js
    const heroBtn = document.getElementById('hero-btn');
    const authLink = document.getElementById('auth-link');
    const adminLink = document.getElementById('admin-link');

    if (user) {
        if (heroBtn) {
            heroBtn.textContent = 'ورود به دوره‌های من';
            heroBtn.href = 'my-courses.html';
        }
        if (authLink) {
            authLink.textContent = `پروفایل (${user.firstName})`;
        }
        if (adminLink && user.isAdmin) {
            adminLink.style.display = 'block';
        }
    }
}