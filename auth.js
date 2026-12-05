document.addEventListener('DOMContentLoaded', async () => {
    const currentUser = await getCurrentUser();
    if (currentUser) {
        // کاربر از قبل لاگین کرده، بره به صفحه اصلی
        window.location.href = 'index.html';
        return;
    }
    initForms();
});

function switchTab(tab) {
    const loginTab = document.getElementById('tab-login');
    const registerTab = document.getElementById('tab-register');
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');

    clearAlert();
    if (tab === 'login') {
        loginTab.classList.add('active'); registerTab.classList.remove('active');
        loginForm.style.display = 'block'; registerForm.style.display = 'none';
    } else {
        registerTab.classList.add('active'); loginTab.classList.remove('active');
        loginForm.style.display = 'none'; registerForm.style.display = 'block';
    }
}

function showAlert(message, type = 'error') {
    document.getElementById('alert-box').innerHTML = `<div class="alert alert-${type}">${message}</div>`;
}
function clearAlert() { document.getElementById('alert-box').innerHTML = ''; }

function initForms() {
    document.getElementById('login-form').addEventListener('submit', async (e) => {
        e.preventDefault(); clearAlert();
        const email = document.getElementById('login-email').value.trim();
        const password = document.getElementById('login-password').value;
        const btn = e.target.querySelector('button[type="submit"]');
        btn.disabled = true; btn.textContent = 'در حال ورود...';

        try {
            await loginUser(email, password);
            showAlert('ورود موفق! در حال انتقال...', 'success');
            
            // همیشه به صفحه اصلی برو (چه ادمین باشه چه کاربر عادی)
            setTimeout(() => { 
                window.location.href = 'index.html'; 
            }, 800);
            
        } catch (err) {
            showAlert(err.message);
            btn.disabled = false; btn.textContent = 'ورود به حساب';
        }
    });

    document.getElementById('register-form').addEventListener('submit', async (e) => {
        e.preventDefault(); clearAlert();
        const firstName = document.getElementById('reg-firstname').value.trim();
        const lastName = document.getElementById('reg-lastname').value.trim();
        const username = document.getElementById('reg-username').value.trim();
        const email = document.getElementById('reg-email').value.trim();
        const password = document.getElementById('reg-password').value;
        const confirmPass = document.getElementById('reg-confirmpass').value;

        if (password !== confirmPass) return showAlert('رمز و تکرار آن یکسان نیستند');
        if (password.length < 6) return showAlert('رمز عبور حداقل ۶ کاراکتر باشد');

        const btn = e.target.querySelector('button[type="submit"]');
        btn.disabled = true; btn.textContent = 'در حال ساخت...';

        try {
            await registerUser({ firstName, lastName, username, email, password });
            showAlert('ثبت‌نام و ورود موفق! در حال انتقال...', 'success');
            setTimeout(() => { window.location.href = 'index.html'; }, 1200);
        } catch (err) {
            showAlert(err.message);
            btn.disabled = false; btn.textContent = 'ساخت حساب';
        }
    });
}