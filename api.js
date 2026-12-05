/**
 * ============================================
 * Code Learn - API Layer
 * ============================================
 * این فایل توابع ارتباط با دیتابیس را مدیریت می‌کند.
 * (برای استفاده در صفحات مختلف)
 */

// ============ دوره‌ها ============

async function fetchCourses() {
    try {
        return await getAllCourses();
    } catch (err) {
        console.error('خطا در دریافت دوره‌ها:', err.message, err);
        return [];
    }
}

async function fetchCourse(id) {
    try {
        return await getCourseById(id);
    } catch (err) {
        console.error('خطا در دریافت دوره:', err);
        return null;
    }
}

async function fetchCourseContent(id) {
    try {
        return await getCourseContent(id);
    } catch (err) {
        throw err; // خطا رو پرتاب می‌کنیم تا صفحه هندل کنه
    }
}

// ============ دوره‌های کاربر ============

async function fetchMyCourses(userId) {
    try {
        return await getUserCourses(userId);
    } catch (err) {
        console.error('خطا در دریافت دوره‌های من:', err);
        return [];
    }
}

async function checkEnrollment(userId, courseId) {
    try {
        return await isUserEnrolled(userId, courseId);
    } catch (err) {
        return false;
    }
}

// ============ ادمین ============

async function adminCreateCourse(data) {
    return await addCourse(data);
}

async function adminUpdateCourse(id, data) {
    return await updateCourse(id, data);
}

async function adminDeleteCourse(id) {
    return await deleteCourse(id);
}

async function adminActivateUserCourse(email, courseId) {
    return await adminActivateCourse(email, courseId);
}