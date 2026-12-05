document.addEventListener('DOMContentLoaded', async () => {
    await renderBottomNav();
    initSidebar();
    await updateAuthLink();
});

async function renderBottomNav() {
    if (window.location.pathname.includes('admin.html')) return;

    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const user = await getCurrentUser();

    let adminLink = '';
    if (user && user.isAdmin) {
        adminLink = `
            <a href="admin.html" style="color: var(--danger);">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                مدیریت
            </a>
        `;
    }

    const navHTML = `
        <nav class="bottom-nav">
            <a href="index.html" class="${currentPath === 'index.html' || currentPath === '' ? 'active' : ''}">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
                خانه
            </a>
            <a href="courses.html" class="${currentPath === 'courses.html' ? 'active' : ''}">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
                دوره‌ها
            </a>
            <a href="my-courses.html" class="${currentPath === 'my-courses.html' ? 'active' : ''}">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                دوره‌های من
            </a>
            <a href="profile.html" class="${currentPath === 'profile.html' ? 'active' : ''}">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                پروفایل
            </a>
            ${adminLink}
        </nav>
    `;
    document.body.insertAdjacentHTML('beforeend', navHTML);
}

function initSidebar() {
    const hamburger = document.querySelector('.hamburger');
    const sidebar = document.getElementById('sidebar');
    if (!hamburger || !sidebar) return;
    hamburger.addEventListener('click', (e) => { e.stopPropagation(); sidebar.classList.toggle('open'); });
    document.addEventListener('click', (e) => {
        if (sidebar.classList.contains('open') && !sidebar.contains(e.target) && !hamburger.contains(e.target)) sidebar.classList.remove('open');
    });
}

async function updateAuthLink() {
    const sidebar = document.getElementById('sidebar');
    if (!sidebar) return;
    const user = await getCurrentUser();
    const authLink = sidebar.querySelector('#auth-link');
    if (authLink && user) {
        authLink.textContent = `پروفایل (${user.firstName})`;
        authLink.href = 'profile.html';
    }
}