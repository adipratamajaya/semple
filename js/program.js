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

        // 2. Fungsi untuk mengubah HTML kertas CV menjadi PDF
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