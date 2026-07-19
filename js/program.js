// Memastikan CV langsung terender secara real-time saat halaman web dimuat
window.onload = updateCV;

// Fungsi untuk menambahkan blok formulir pengalaman baru secara dinamis
function tambahPengalaman() {
    const container = document.getElementById('experience-container');
    const blokBaru = document.createElement('div');
    blokBaru.className = 'experience-block';
    
    blokBaru.innerHTML = `
        <button class="btn-remove" onclick="hapusPengalaman(this)">Hapus</button>
        <div class="form-group">
            <label>Nama Perusahaan</label>
            <input type="text" class="exp-company" placeholder="Contoh: PT ABC" oninput="updateCV()">
        </div>
        <div class="exp-grid">
            <div class="form-group">
                <label>Jabatan / Posisi</label>
                <input type="text" class="exp-title" placeholder="Contoh: Staff Gudang" oninput="updateCV()">
            </div>
            <div class="form-group">
                <label>Periode (Bulan Tahun)</label>
                <input type="text" class="exp-date" placeholder="Mar 2024 - Saat ini" oninput="updateCV()">
            </div>
        </div>
        <div class="form-group">
            <label>Detail Pekerjaan (Awali dengan tanda strip '-')</label>
            <textarea class="exp-details" rows="3" placeholder="- Mengatur stok barang...\n- Melakukan stock opname..." oninput="updateCV()"></textarea>
        </div>
    `;
    container.appendChild(blokBaru);
    updateCV(); 
}

// Fungsi untuk menghapus salah satu blok pengalaman yang diinginkan
function hapusPengalaman(tombol) {
    tombol.parentElement.remove();
    updateCV(); 
}

// Fungsi parser untuk merubah teks tanda '-' menjadi tag list bullet HTML (ul/li) agar ramap di ATS
function formatBullets(text) {
    if (!text) return '';
    const lines = text.split('\n');
    let html = '<ul>';
    lines.forEach(line => {
        if(line.trim().startsWith('-')) {
            html += `<li>${line.replace('-', '').trim()}</li>`;
        } else if (line.trim() !== '') {
            html += `<li>${line.trim()}</li>`;
        }
    });
    html += '</ul>';
    return html;
}

// Fungsi utama sinkronisasi data dari editor inputan ke pratinjau lembar CV
function updateCV() {
    document.getElementById('cv-name').innerText = document.getElementById('input-name').value;
    
    // Gabungkan Email dan Kontak Telepon menjadi satu baris terpisah pipa '|'
    const email = document.getElementById('input-email').value;
    const phone = document.getElementById('input-phone').value;
    document.getElementById('cv-contact').innerText = `${email} | ${phone}`;

    document.getElementById('cv-summary').innerText = document.getElementById('input-summary').value;
    document.getElementById('cv-education').innerText = document.getElementById('input-education').value;
    document.getElementById('cv-skills').innerText = document.getElementById('input-skills').value;
    
    const cvExpContainer = document.getElementById('cv-experience-list');
    cvExpContainer.innerHTML = ''; 
    
    // Ambil seluruh blok pengalaman kerja aktif yang ada di editor kiri
    const formPengalaman = document.querySelectorAll('.experience-block');
    
    formPengalaman.forEach(blok => {
        const company = blok.querySelector('.exp-company').value;
        const title = blok.querySelector('.exp-title').value;
        const date = blok.querySelector('.exp-date').value;
        const details = formatBullets(blok.querySelector('.exp-details').value);

        if (title || company || details) {
            // Struktur layout data kerja murni standar kelulusan robot ATS
            cvExpContainer.innerHTML += `
                <div class="ats-exp-item">
                    <div class="ats-exp-header">
                        <span>${company}</span>
                        <span>${date}</span>
                    </div>
                    <div class="ats-exp-subheader">
                        <span>${title}</span>
                    </div>
                    <div class="ats-exp-details">${details}</div>
                </div>
            `;
        }
    });
}

// Fungsi ekspor berkas HTML lembar kerja menjadi dokumen PDF berkualitas tinggi
function downloadPDF() {
    const element = document.getElementById('cv-render-area');
    let namaFile = document.getElementById('input-name').value.replace(/\s+/g, '_');
    if(!namaFile) namaFile = "Resume";
    
    const options = {
        margin:       0,
        filename:     `CV_ATS_${namaFile}.pdf`,
        image:        { type: 'jpeg', quality: 1 },
        html2canvas:  { scale: 3, useCORS: true }, // Menggunakan skala 3 agar font dokumen tajam dan tidak pecah
        jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };
    
    html2pdf().set(options).from(element).save();
}