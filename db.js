// ⚠️ این دو مقدار را با اطلاعات پروژه خودتان جایگزین کنید
const SUPABASE_URL = 'https://wxmlwtnpcmpzxhrpvwsp.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind4bWx3dG5wY21wenhocnB2d3NwIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc5NjQ5MDEyMSwiZXhwIjoyMTEyMDY2MTIxfQ.ZuMJeMHRLuhvezo8NnIPH__k2cWUkiFkyQdTcESkCbA';

const _supabase = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// ============ احراز هویت ============
async function registerUser({ firstName, lastName, username, password, email }) {
    const { data, error } = await _supabase.auth.signUp({
        email: email,
        password: password,
        options: {
            data: {
                first_name: firstName,
                last_name: lastName || '',
                username: username
            }
        }
    });
    if (error) throw new Error(error.message);
    return data.user;
}

async function loginUser(email, password) {
    const { data, error } = await _supabase.auth.signInWithPassword({ email, password });
    if (error) throw new Error(error.message);

    // گرفتن نقش از جدول profiles
    const { data: profile } = await _supabase
        .from('profiles')
        .select('is_admin')
        .eq('id', data.user.id)
        .single();

    return {
        id: data.user.id,
        email: data.user.email,
        firstName: data.user.user_metadata.first_name || '',
        lastName: data.user.user_metadata.last_name || '',
        username: data.user.user_metadata.username || '',
        isAdmin: profile ? profile.is_admin : false
    };
}

async function logoutUser() {
    await _supabase.auth.signOut();
    window.location.href = 'index.html';
}

async function getCurrentUser() {
    const { data: { session } } = await _supabase.auth.getSession();
    if (!session) return null;

    // گرفتن نقش از جدول profiles
    const { data: profile } = await _supabase
        .from('profiles')
        .select('is_admin')
        .eq('id', session.user.id)
        .single();

    return {
        id: session.user.id,
        email: session.user.email,
        firstName: session.user.user_metadata.first_name || '',
        lastName: session.user.user_metadata.last_name || '',
        username: session.user.user_metadata.username || '',
        isAdmin: profile ? profile.is_admin : false
    };
}

// ============ داده‌ها ============
async function getAllCourses() {
    const { data, error } = await _supabase.from('courses').select('*').order('created_at', { ascending: false });
    if (error) throw new Error(error.message);
    return data || [];
}

async function getCourseById(id) {
    const { data, error } = await _supabase.from('courses').select('*').eq('id', id).single();
    if (error) return null;
    return data;
}

async function getCourseContent(courseId) {
    const { data, error } = await _supabase.from('courses').select('content').eq('id', courseId).single();
    if (error) throw new Error('خطا در دریافت محتوا');
    return data.content;
}

async function enrollUser(userId, courseId) {
    const { error } = await _supabase.from('active_courses').insert({ user_id: userId, course_id: courseId });
    if (error && error.code !== '23505') throw new Error(error.message);
}

async function isUserEnrolled(userId, courseId) {
    const { data, error } = await _supabase.from('active_courses').select('id').eq('user_id', userId).eq('course_id', courseId);
    if (error) return false;
    return data.length > 0;
}

async function getUserCourses(userId) {
    const { data, error } = await _supabase.from('active_courses').select('course_id, courses(*)').eq('user_id', userId);
    if (error) return [];
    return data.map(item => item.courses);
}

async function addCourse(courseData) {
    const { data, error } = await _supabase.from('courses').insert([courseData]).select().single();
    if (error) throw new Error(error.message);
    return data;
}

async function updateCourse(id, updates) {
    const { data, error } = await _supabase.from('courses').update(updates).eq('id', id).select().single();
    if (error) throw new Error(error.message);
    return data;
}

async function deleteCourse(id) {
    const { error } = await _supabase.from('courses').delete().eq('id', id);
    if (error) throw new Error(error.message);
}

async function adminActivateCourse(email, courseId) {
    const { data, error } = await _supabase.rpc('get_user_by_email', { email_input: email });
    if (error) throw new Error(error.message);
    if (!data || data.length === 0) throw new Error('کاربر با این ایمیل یافت نشد');
    await enrollUser(data[0].id, courseId);
}