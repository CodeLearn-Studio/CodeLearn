document.addEventListener('DOMContentLoaded', async () => {
    const user = await getCurrentUser();
    if (user && user.isAdmin) {
        document.getElementById('admin-login').style.display = 'none';
        document.getElementById('admin-panel').style.display = 'block';
        await loadAdminData();
    }
});

async function loginAdminBtn() {
    const email = document.getElementById('admin-email').value;
    const password = document.getElementById('admin-pass').value;

    try {
        const user = await loginUser(email, password);
        if (!user.isAdmin) {
            await logoutUser();
            throw new Error('شما دسترسی به پنل مدیریت ندارید.');
        }
        document.getElementById('admin-login').style.display = 'none';
        document.getElementById('admin-panel').style.display = 'block';
        await loadAdminData();
    } catch (err) {
        alert(err.message);
    }
}

function logoutAdmin() {
    logoutUser(); // این تابع خودش به index.html می‌ره
}

// ============ لود داده‌ها ============
async function loadAdminData() {
    try {
        const { data: users } = await _supabase.from('profiles').select('*');
        const courses = await fetchCourses();

        document.getElementById('stat-users').textContent = users ? users.length : 0;
        document.getElementById('stat-courses').textContent = courses.length;

        const usersTable = document.getElementById('users-table');
        usersTable.innerHTML = '';
        if (users) {
            users.forEach(u => {
                usersTable.innerHTML += `
                    <tr>
                        <td style="font-family: var(--mono); color: var(--text-muted);">${u.id.substring(0, 8)}...</td>
                        <td>${u.email}</td>
                        <td>${u.is_admin ? 'مدیر' : 'کاربر'}</td>
                    </tr>
                `;
            });
        }

        const coursesTable = document.getElementById('courses-table');
        const courseSelect = document.getElementById('ac-course');
        coursesTable.innerHTML = '';
        courseSelect.innerHTML = '<option value="">انتخاب دوره...</option>';
        
        courses.forEach(c => {
            coursesTable.innerHTML += `
                <tr>
                    <td>${c.title}</td>
                    <td style="color: var(--primary); font-family: var(--mono);">${c.price === 0 ? 'رایگان' : c.price.toLocaleString()}</td>
                    <td>
                        <button class="btn btn-outline btn-small" onclick="editCourse(${c.id})">ویرایش</button>
                        <button class="btn btn-outline btn-small btn-danger" onclick="deleteCourseBtn(${c.id})">حذف</button>
                    </td>
                </tr>
            `;
            courseSelect.innerHTML += `<option value="${c.id}">${c.title}</option>`;
        });
    } catch (err) {
        console.error('خطا در لود داده‌های ادمین:', err.message);
    }
}

// ============ فرم دوره ============
async function saveCourse() {
    const id = document.getElementById('edit-course-id').value;
    const title = document.getElementById('c-title').value;
    const description = document.getElementById('c-desc').value;
    const price = document.getElementById('c-price').value;
    const content = document.getElementById('c-content').value;

    if (!title) return alert('عنوان دوره را وارد کنید');

    const courseData = { title, description, price: Number(price), content, image_url: 'assets/default.jpg' };

    try {
        if (id) {
            await adminUpdateCourse(Number(id), courseData);
        } else {
            await adminCreateCourse(courseData);
        }
        cancelEdit();
        await loadAdminData();
        alert('با موفقیت ذخیره شد');
    } catch (err) {
        alert(err.message);
    }
}

function editCourse(id) {
    fetchCourse(id).then(course => {
        if (!course) return;
        document.getElementById('edit-course-id').value = course.id;
        document.getElementById('c-title').value = course.title;
        document.getElementById('c-desc').value = course.description || '';
        document.getElementById('c-price').value = course.price;
        document.getElementById('c-content').value = course.content || '';

        document.getElementById('course-form-title').textContent = 'ویرایش دوره';
        document.getElementById('save-course-btn').textContent = 'ذخیره تغییرات';
        document.getElementById('cancel-edit-btn').style.display = 'block';
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

function cancelEdit() {
    document.getElementById('edit-course-id').value = '';
    document.getElementById('c-title').value = '';
    document.getElementById('c-desc').value = '';
    document.getElementById('c-price').value = '0';
    document.getElementById('c-content').value = '';

    document.getElementById('course-form-title').textContent = 'افزودن دوره جدید';
    document.getElementById('save-course-btn').textContent = 'ذخیره دوره';
    document.getElementById('cancel-edit-btn').style.display = 'none';
}

async function deleteCourseBtn(id) {
    if (confirm('آیا از حذف این دوره مطمئن هستید؟')) {
        try {
            await adminDeleteCourse(id);
            await loadAdminData();
        } catch (err) {
            alert(err.message);
        }
    }
}

// ============ فعال‌سازی دستی دوره ============
async function activateCourse() {
    const courseId = Number(document.getElementById('ac-course').value);
    const email = document.getElementById('ac-email').value.trim();

    if (!courseId) return alert('دوره را انتخاب کنید');
    if (!email) return alert('ایمیل کاربر را وارد کنید');

    try {
        await adminActivateUserCourse(email, courseId);
        alert('دوره با موفقیت برای کاربر فعال شد!');
        document.getElementById('ac-email').value = '';
    } catch (err) {
        alert(err.message);
    }
}