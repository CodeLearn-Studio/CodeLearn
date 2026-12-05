/**
 * ============================================
 * Code Learn - Course Details (Supabase)
 * ============================================
 */

document.addEventListener('DOMContentLoaded', async () => {
    const urlParams = new URLSearchParams(window.location.search);
    const courseId = parseInt(urlParams.get('id'));
    const container = document.getElementById('course-details');
    
    // نمایش حالت لودینگ
    container.innerHTML = '<p style="text-align:center; color:var(--text-muted); font-family:var(--mono);">// در حال دریافت اطلاعات...</p>';

    try {
        const user = await getCurrentUser();
        const course = await fetchCourse(courseId);

        if (!course) {
            container.innerHTML = `
                <div style="text-align: center; padding: 50px;">
                    <h2 style="color: var(--danger); margin-bottom: 20px;">دوره یافت نشد!</h2>
                    <a href="courses.html" class="btn">بازگشت به دوره‌ها</a>
                </div>
            `;
            return;
        }

        // چک کردن اینکه کاربر دوره رو خریده یا نه
        const isEnrolled = user ? await checkEnrollment(user.id, course.id) : false;
        const isFree = course.price === 0;
        let actionBtn = '';

        if (isFree || isEnrolled) {
            // دوره رایگان یا خریداری شده
            actionBtn = `<a href="course-content.html?id=${course.id}" class="btn" style="width:100%;">مشاهده محتوای دوره</a>`;
            
            // اگه دوره رایگانه و کاربر لاگین کرده و قبلا ثبت‌نام نکرده، خودکار ثبت‌نامش کن
            if (isFree && user && !isEnrolled) {
                await enrollUser(user.id, course.id);
            }
        } else {
            // دوره پولی و خریداری نشده
            actionBtn = `<a href="checkout.html?id=${course.id}" class="btn" style="width:100%;">خرید دوره - ${course.price.toLocaleString()} تومان</a>`;
        }

        // رندر صفحه
        container.innerHTML = `
            <img src="${course.image_url}" style="width:100%; max-height: 300px; object-fit: cover; border-radius: var(--radius); margin-bottom:20px; border:1px solid var(--border);" onerror="this.src='data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 800 300%22><rect fill=%22%23050a05%22 width=%22800%22 height=%22300%22/><text x=%2250%25%22 y=%2250%25%22 fill=%22%2300e639%22 font-family=%22monospace%22 font-size=%2230%22 text-anchor=%22middle%22 dominant-baseline=%22middle%22>CODE LEARN</text></svg>';">
            
            <h2 style="color:var(--primary); margin-bottom:15px; font-family: var(--mono);">${course.title}</h2>
            
            <div style="display: flex; gap: 10px; margin-bottom: 20px;">
                <span class="price-tag">${isFree ? 'رایگان' : course.price.toLocaleString() + ' تومان'}</span>
                ${isEnrolled ? '<span class="price-tag" style="background: var(--success); color: #000;">خریداری شده</span>' : ''}
            </div>

            <p style="color:var(--text-muted); margin-bottom:30px; line-height:1.8; font-size: 1.05rem;">${course.description || 'توضیحاتی برای این دوره ثبت نشده است.'}</p>
            
            <div style="background: var(--card-bg); border: 1px solid var(--border); border-radius: var(--radius); padding: 20px; margin-bottom: 20px;">
                <h3 style="color: var(--text-main); margin-bottom: 15px; font-size: 1.1rem;">در این دوره چه چیزی یاد می‌گیرید؟</h3>
                <ul style="color: var(--text-muted); padding-right: 20px; line-height: 2;">
                    <li>آموزش گام به گام و پروژه محور</li>
                    <li>مناسب برای تمام سطوح</li>
                    <li>پشتیبانی و رفع اشکال</li>
                </ul>
            </div>

            ${actionBtn}
            
            <a href="javascript:history.back()" class="btn btn-outline" style="width:100%; margin-top:15px;">بازگشت</a>
        `;

    } catch (err) {
        container.innerHTML = `<p style="text-align:center; color:var(--danger);">خطا: ${err.message}</p>`;
    }
});