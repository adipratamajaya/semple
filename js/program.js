// 1. Fungsi untuk meng-update teks di kertas CV secara LIVE (Real-time)
        function updateCV() {
            // Informasi Kontak
            document.getElementById('cv-name').innerText = document.getElementById('input-name').value || 'Nama Anda';
            document.getElementById('cv-email').innerText = document.getElementById('input-email').value || 'email@contoh.com';
            document.getElementById('cv-phone').innerText = document.getElementById('input-phone').value || '+62 XXX XXXX XXXX';
            document.getElementById('cv-location').innerText = document.getElementById('input-location').value || 'Kota, Negara';
            
            // Posisi Profesional
            document.getElementById('cv-job').innerText = document.getElementById('input-job').value || 'Posisi Anda';
            
            // Ringkasan Profil
            document.getElementById('cv-summary').innerText = document.getElementById('input-summary').value || 'Tuliskan ringkasan profil...';
            
            // Pengalaman Kerja
            document.getElementById('cv-experience').innerText = document.getElementById('input-experience').value || 'Tuliskan pengalaman...';
            
            // Pendidikan
            document.getElementById('cv-education').innerText = document.getElementById('input-education').value || 'Tuliskan pendidikan...';
            
            // Skills
            document.getElementById('cv-skills').innerText = document.getElementById('input-skills').value || 'Tuliskan skills...';
            
            // Sertifikasi
            document.getElementById('cv-certifications').innerText = document.getElementById('input-certifications').value || 'Tuliskan sertifikasi...';
        }

        // 2. Fungsi untuk toggle tema Light/Dark dengan device preference
        function toggleTheme() {
            const body = document.body;
            const themeBtn = document.getElementById('theme-btn');
            const currentTheme = body.getAttribute('data-theme');
            
            if (currentTheme === 'light') {
                // Switch ke dark
                body.setAttribute('data-theme', 'dark');
                localStorage.setItem('theme', 'dark');
                themeBtn.innerText = '☀️ Light Theme';
            } else if (currentTheme === 'dark') {
                // Switch ke light
                body.setAttribute('data-theme', 'light');
                localStorage.setItem('theme', 'light');
                themeBtn.innerText = '🌙 Dark Theme';
            } else {
                // Jika tidak ada manual override, gunakan device preference dan buat dark default
                const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                if (prefersDark) {
                    body.setAttribute('data-theme', 'light');
                    localStorage.setItem('theme', 'light');
                    themeBtn.innerText = '🌙 Dark Theme';
                } else {
                    body.setAttribute('data-theme', 'dark');
                    localStorage.setItem('theme', 'dark');
                    themeBtn.innerText = '☀️ Light Theme';
                }
            }
        }

        // 3. Load tema dari localStorage atau gunakan device preference saat halaman dimuat
        window.addEventListener('DOMContentLoaded', function() {
            const body = document.body;
            const themeBtn = document.getElementById('theme-btn');
            const savedTheme = localStorage.getItem('theme');
            
            if (savedTheme) {
                // Gunakan manual preference
                body.setAttribute('data-theme', savedTheme);
                themeBtn.innerText = savedTheme === 'light' ? '🌙 Dark Theme' : '☀️ Light Theme';
            } else {
                // Gunakan device preference, tidak perlu set data-theme (CSS media query akan handle)
                const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                themeBtn.innerText = prefersDark ? '☀️ Light Theme' : '🌙 Dark Theme';
            }

            updateCV();

            // Listen untuk perubahan device preference jika tidak ada manual override
            window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
                if (!localStorage.getItem('theme')) {
                    // Hanya update jika user belum membuat manual preference
                    themeBtn.innerText = e.matches ? '☀️ Light Theme' : '🌙 Dark Theme';
                }
            });
        });

        // 4. Fungsi untuk memuat data dari API eksternal
        async function loadProfileFromAPI() {
            const apiStatus = document.getElementById('api-status');
            const apiURL = 'https://example.com/api/cv'; // Ganti dengan endpoint API Anda

            apiStatus.innerText = 'Memuat data dari API...';
            try {
                const response = await fetch(apiURL);
                if (!response.ok) {
                    throw new Error(`HTTP ${response.status} - ${response.statusText}`);
                }

                const data = await response.json();
                populateFormFromApi(data);
                apiStatus.innerText = 'Data API berhasil dimuat.';
            } catch (error) {
                console.error('API load failed:', error);
                apiStatus.innerText = `Gagal memuat data API: ${error.message}`;
            }
        }

        function populateFormFromApi(data) {
            if (data.name) document.getElementById('input-name').value = data.name;
            if (data.email) document.getElementById('input-email').value = data.email;
            if (data.phone) document.getElementById('input-phone').value = data.phone;
            if (data.location) document.getElementById('input-location').value = data.location;
            if (data.job) document.getElementById('input-job').value = data.job;
            if (data.summary) document.getElementById('input-summary').value = data.summary;
            if (data.experience) document.getElementById('input-experience').value = data.experience;
            if (data.education) document.getElementById('input-education').value = data.education;
            if (data.skills) {
                document.getElementById('input-skills').value = Array.isArray(data.skills) ? data.skills.join(', ') : data.skills;
            }
            if (data.certifications) document.getElementById('input-certifications').value = data.certifications;
            updateCV();
        }

        // 5. Fungsi untuk mengubah HTML kertas CV menjadi PDF
        function downloadPDF() {
            const elemenCV = document.getElementById('cv-kertas');
            
            // Konfigurasi PDF
            const opsi = {
                margin:       0,
                filename:     'CV_Saya.pdf',
                image:        { type: 'jpeg', quality: 0.98 },
                html2canvas:  { scale: 2 }, // Scale 2 agar teks PDF tidak blur/pecah
                jsPDF:        { unit: 'in', format: 'a4', orientation: 'portrait' }
            };
            
            // Perintah dari library html2pdf untuk memproses dan mengunduh
            html2pdf().set(opsi).from(elemenCV).save();
        }