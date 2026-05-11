// Mengambil Elemen Kartu
const loginCard = document.getElementById('loginCard');
const registerCard = document.getElementById('registerCard');

// Mengambil Elemen Navigasi (Tombol Pindah Form)
const linkKeDaftar = document.getElementById('linkKeDaftar');
const linkKeLogin = document.getElementById('linkKeLogin');
const btnBottomDaftar = document.getElementById('btnBottomDaftar');

// Fungsi untuk berpindah dari tampilan Login ke Daftar
function showRegisterView() {
    loginCard.classList.add('hidden');
    registerCard.classList.remove('hidden');
}

// Fungsi untuk berpindah dari tampilan Daftar ke Login
function showLoginView() {
    registerCard.classList.add('hidden');
    loginCard.classList.remove('hidden');
}

// Pasang event listener untuk navigasi
linkKeDaftar.addEventListener('click', showRegisterView);
btnBottomDaftar.addEventListener('click', showRegisterView);
linkKeLogin.addEventListener('click', showLoginView);

// Fungsi Toggle Password (Bisa dipakai di form login & register)
function togglePass(inputId, iconElement) {
    const input = document.getElementById(inputId);
    if (input.type === 'password') {
        input.type = 'text';
        iconElement.classList.replace('bx-show', 'bx-hide');
    } else {
        input.type = 'password';
        iconElement.classList.replace('bx-hide', 'bx-show');
    }
}

// ==========================================
// LOGIKA REGISTRASI (SIMPAN DATA)
// ==========================================
const registerForm = document.getElementById('registerForm');
const registerAlert = document.getElementById('registerAlert');
const registerAlertText = document.getElementById('registerAlertText');

registerForm.addEventListener('submit', function(e) {
    e.preventDefault(); // Mencegah halaman reload

    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;

    // Ambil data user yang mungkin sudah ada di LocalStorage
    let users = JSON.parse(localStorage.getItem('usersData')) || [];

    // Cek apakah email sudah terdaftar sebelumnya
    const isExist = users.some(user => user.email === email);

    if (isExist) {
        // Jika email sudah ada
        registerAlert.className = 'alert-box error';
        registerAlertText.innerText = 'Email sudah terdaftar!';
    } else {
        // Simpan akun baru
        users.push({ email: email, password: password });
        localStorage.setItem('usersData', JSON.stringify(users));

        // Munculkan pesan sukses
        registerAlert.className = 'alert-box success';
        registerAlertText.innerText = 'Akun berhasil dibuat! Silakan Login.';
        
        // Kosongkan form
        registerForm.reset();

        // Pindah ke halaman login secara otomatis setelah 2 detik
        setTimeout(() => {
            registerAlert.classList.add('hidden');
            showLoginView();
        }, 2000);
    }
});

// ==========================================
// LOGIKA LOGIN (PENGECEKAN DATA)
// ==========================================
const loginForm = document.getElementById('loginForm');
const loginAlert = document.getElementById('loginAlert');
const loginAlertText = document.getElementById('loginAlertText');

loginForm.addEventListener('submit', function(e) {
    e.preventDefault(); // Mencegah halaman reload

    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    // Ambil data user dari LocalStorage
    let users = JSON.parse(localStorage.getItem('usersData')) || [];

    // Cari apakah ada user dengan email dan password yang cocok
    const validUser = users.find(user => user.email === email && user.password === password);

    if (validUser) {
        // Jika cocok (BERHASIL LOGIN)
        loginAlert.className = 'alert-box success';
        loginAlertText.innerText = 'Login Berhasil! Selamat datang.';
        loginAlert.classList.remove('hidden');

        // Simpan email user agar dashboard bisa menampilkan greeting/nama
        localStorage.setItem('currentUserEmail', email);

        // Redirect ke dashboard terintegrasi
        window.location.href = "../dashboard 1/dashboard.html";
    } else {
        // Jika tidak cocok atau tidak terdaftar
        loginAlert.className = 'alert-box error';
        loginAlertText.innerText = 'Email atau password yang Anda masukkan salah / belum terdaftar.';
        loginAlert.classList.remove('hidden');
    }
});


