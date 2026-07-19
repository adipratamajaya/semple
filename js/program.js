// 1. Fungsi untuk meng-update teks di kertas CV secara LIVE (Real-time)
        function updateCV() {
            // Mengambil apa yang diketik di form, lalu menempelkannya ke kertas CV
            document.getElementById('cv-name').innerText = document.getElementById('input-name').value || 'Nama Anda';
            document.getElementById('cv-job').innerText = document.getElementById('input-job').value || 'Posisi Anda';
            document.getElementById('cv-summary').innerText = document.getElementById('input-summary').value || 'Tuliskan ringkasan profil...';
            document.getElementById('cv-experience').innerText = document.getElementById('input-experience').value || 'Tuliskan pengalaman...';
        }

        // 2. Fungsi untuk mengubah HTML kertas CV menjadi PDF
        function downloadPDF() {
            // Pilih elemen mana yang mau dijadikan PDF (dalam hal ini id="cv-kertas")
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