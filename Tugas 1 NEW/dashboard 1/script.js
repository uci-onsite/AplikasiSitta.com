// --- Navigasi Tab / Menu ---
function switchTab(tabId) {
    // Sembunyikan semua section
    const sections = document.querySelectorAll('.tab-content');
    sections.forEach(sec => sec.classList.remove('active'));

    // Hilangkan highlight kuning dari semua tombol nav
    const navBtns = document.querySelectorAll('.nav-btn');
    navBtns.forEach(btn => btn.classList.remove('active'));

    // Tampilkan section yang diklik
    document.getElementById(tabId).classList.add('active');

    // Highlight menu yang aktif (jika bukan dari dropdown)
    const activeBtn = Array.from(navBtns).find(btn => btn.getAttribute('onclick') === `switchTab('${tabId}')`);
    if (activeBtn) activeBtn.classList.add('active');
}

/* =========================================================
   Data dummy untuk Tracking & Laporan (diintegrasikan ke 1 page)
   ========================================================= */

// Tracking (format sama seperti dashboard 2)
const dataTracking = {
    "2023001234": {
        nomorDO: "2023001234",
        nama: "Rina Wulandari",
        status: "Dalam Perjalanan",
        ekspedisi: "JNE",
        tanggalKirim: "2025-08-25",
        paket: "0JKT01",
        total: "Rp 180.000",
        perjalanan: [
            { waktu: "2025-08-25 10:12:20", keterangan: "Penerimaan di Loket: TANGERANG SELATAN. Pengirim: Universitas Terbuka" },
            { waktu: "2025-08-25 14:07:56", keterangan: "Tiba di Hub: TANGERANG SELATAN" },
            { waktu: "2025-08-25 10:12:20", keterangan: "Diteruskan ke Kantor Jakarta Selatan" }
        ]
    },
    "2023005678": {
        nomorDO: "2023005678",
        nama: "Agus Pranoto",
        status: "Dikirim",
        ekspedisi: "Pos Indonesia",
        tanggalKirim: "2025-08-25",
        paket: "0UPBJJBDG",
        total: "Rp 220.000",
        perjalanan: [
            { waktu: "2025-08-25 10:12:20", keterangan: "Penerimaan di Loket: TANGERANG SELATAN. Pengirim: Universitas Terbuka" },
            { waktu: "2025-08-25 14:07:56", keterangan: "Tiba di Hub: TANGERANG SELATAN" },
            { waktu: "2025-08-25 16:30:10", keterangan: "Diteruskan ke Kantor Kota Bandung" },
            { waktu: "2025-08-26 12:15:33", keterangan: "Tiba di Hub: Kota BANDUNG" },
            { waktu: "2025-08-26 15:06:12", keterangan: "Proses antar ke Cimahi" },
            { waktu: "2025-08-26 20:00:00", keterangan: "Selesai Antar. Penerima: Agus Pranoto" }
        ]
    }
};

// Laporan (format sama seperti laporan/script.js)
const dataRekap = {
    total: 128,
    kategori: { modul: 48, video: 32, presentasi: 28, dokumen: 20 },
    terbaru: [
        { judul: "Modul Pembelajaran Dasar", tipe: "Modul", tanggal: "20 Mei 2024", icon: "fa-file-lines", color: "text-blue-500", bg: "bg-blue-100" },
        { judul: "Video Strategi DO", tipe: "Video", tanggal: "18 Mei 2024", icon: "fa-file-video", color: "text-yellow-500", bg: "bg-yellow-100" },
        { judul: "Presentasi Analisis Kasus", tipe: "Presentasi", tanggal: "16 Mei 2024", icon: "fa-file-powerpoint", color: "text-orange-500", bg: "bg-orange-100" },
        { judul: "Panduan Implementasi", tipe: "Dokumen", tanggal: "14 Mei 2024", icon: "fa-file-pdf", color: "text-red-500", bg: "bg-red-100" },
        { judul: "Modul Komunikasi Efektif", tipe: "Modul", tanggal: "12 Mei 2024", icon: "fa-file-lines", color: "text-blue-500", bg: "bg-blue-100" }
    ]
};

const dataMonitoring = {
    totalAktif: 24,
    status: {
        belumMulai: { nilai: 5, persen: "21%" },
        berjalan: { nilai: 12, persen: "50%" },
        selesai: { nilai: 6, persen: "25%" },
        tertunda: { nilai: 1, persen: "4%" }
    },
    progressKeseluruhan: "62%",
    terbaru: [
        { judul: "DO Implementasi A", status: "Berjalan", persen: 75, color: "text-blue-500", barColor: "bg-blue-500" },
        { judul: "DO Implementasi B", status: "Berjalan", persen: 60, color: "text-blue-600", barColor: "bg-blue-600" },
        { judul: "DO Implementasi C", status: "Selesai", persen: 100, color: "text-green-500", barColor: "bg-green-500" },
        { judul: "DO Implementasi D", status: "Tertunda", persen: 30, color: "text-yellow-500", barColor: "bg-yellow-500" },
        { judul: "DO Implementasi E", status: "Belum Mulai", persen: 0, color: "text-gray-400", barColor: "bg-gray-200" }
    ]
};

/* =========================================================
   Inisialisasi Data Temporary (Local Storage)
   ========================================================= */
function initData() {
    // Data dummy untuk Informasi Bahan Ajar (dilengkapi: fakultas/prodi/semester)
    if (!localStorage.getItem('informasiAjar')) {
        const infoData = [
            // ---- FKIP (Program Studi) ----
            {
                fakultas: "FKIP",
                prodi: "PGSD",
                semester: "Ganjil",
                matkul: "Konsep Dasar IPA",
                stok: 12,
                butuh: 30,
                gambar: "mikrobiologi.jpg",
                keterangan:
`Kode Lokasi: OTM P01
Kode Barang: ASIP4301
Nama Barang: Konsep Dasar IPA
Jenis Barang: BMP
Edisi: 2
Stok: 548`
            },
            {
                fakultas: "FKIP",
                prodi: "PGSD",
                semester: "Genap",
                matkul: "Strategi Pembelajaran",
                stok: 8,
                butuh: 25,
                gambar: "paud_perkembangan.jpeg",
                keterangan:
`Kode Lokasi: OTM P02
Kode Barang: ASIP4302
Nama Barang: Strategi Pembelajaran
Jenis Barang: BMP
Edisi: 1
Stok: 221`
            },

            {
                fakultas: "FKIP",
                prodi: "Pendidikan Bahasa Inggris",
                semester: "Ganjil",
                matkul: "Teori Belajar Bahasa",
                stok: 10,
                butuh: 20,
                gambar: "manajemen_keuangan.jpg",
                keterangan:
`Kode Lokasi: OTM P03
Kode Barang: ASIP4303
Nama Barang: Teori Belajar Bahasa
Jenis Barang: BMP
Edisi: 2
Stok: 167`
            },
            {
                fakultas: "FKIP",
                prodi: "Pendidikan Bahasa Inggris",
                semester: "Genap",
                matkul: "Praktik Pengajaran Bahasa",
                stok: 6,
                butuh: 18,
                gambar: "kepemimpinan.jpg",
                keterangan:
`Kode Lokasi: OTM P04
Kode Barang: ASIP4304
Nama Barang: Praktik Pengajaran Bahasa
Jenis Barang: BMP
Edisi: 1
Stok: 94`
            },

            // ---- FE (Program Studi) ----
            {
                fakultas: "FE",
                prodi: "Manajemen",
                semester: "Ganjil",
                matkul: "Manajemen Keuangan",
                stok: 15,
                butuh: 35,
                gambar: "manajemen_keuangan.jpg",
                keterangan:
`Kode Lokasi: FE M01
Kode Barang: FEKE1001
Nama Barang: Manajemen Keuangan
Jenis Barang: BMP
Edisi: 2
Stok: 356`
            },
            {
                fakultas: "FE",
                prodi: "Manajemen",
                semester: "Genap",
                matkul: "Manajemen Pemasaran",
                stok: 9,
                butuh: 28,
                gambar: "kepemimpinan.jpg",
                keterangan:
`Kode Lokasi: FE M02
Kode Barang: FEMK2001
Nama Barang: Manajemen Pemasaran
Jenis Barang: BMP
Edisi: 1
Stok: 210`
            },

            {
                fakultas: "FE",
                prodi: "Akuntansi",
                semester: "Ganjil",
                matkul: "Akuntansi Keuangan Menengah",
                stok: 7,
                butuh: 22,
                gambar: "mikrobiologi.jpg",
                keterangan:
`Kode Lokasi: FE A01
Kode Barang: FEA3001
Nama Barang: Akuntansi Keuangan Menengah
Jenis Barang: BMP
Edisi: 2
Stok: 148`
            },
            {
                fakultas: "FE",
                prodi: "Akuntansi",
                semester: "Genap",
                matkul: "Auditing Dasar",
                stok: 5,
                butuh: 20,
                gambar: "paud_perkembangan.jpeg",
                keterangan:
`Kode Lokasi: FE A02
Kode Barang: FEA3002
Nama Barang: Auditing Dasar
Jenis Barang: BMP
Edisi: 1
Stok: 83`
            },

            // ---- FST (Program Studi) ----
            {
                fakultas: "FST",
                prodi: "Informatika",
                semester: "Ganjil",
                matkul: "Pemrograman Web",
                stok: 18,
                butuh: 40,
                gambar: "pengantar_komunikasi.jpg",
                keterangan:
`Kode Lokasi: FST W01
Kode Barang: FSTW4001
Nama Barang: Pemrograman Web
Jenis Barang: BMP
Edisi: 2
Stok: 548`
            },
            {
                fakultas: "FST",
                prodi: "Informatika",
                semester: "Genap",
                matkul: "Struktur Data",
                stok: 11,
                butuh: 30,
                gambar: "pengantar_komunikasi.jpg",
                keterangan:
`Kode Lokasi: FST W02
Kode Barang: FSTW4002
Nama Barang: Struktur Data
Jenis Barang: BMP
Edisi: 2
Stok: 317`
            },

            {
                fakultas: "FST",
                prodi: "Sistem Informasi",
                semester: "Ganjil",
                matkul: "Sistem Informasi Manajemen",
                stok: 19,
                butuh: 40,
                gambar: "pengantar_komunikasi.jpg",
                keterangan:
`Kode Lokasi: FST SI01
Kode Barang: FSTS5001
Nama Barang: Sistem Informasi Manajemen
Jenis Barang: BMP
Edisi: 2
Stok: 408`
            },
            {
                fakultas: "FST",
                prodi: "Sistem Informasi",
                semester: "Genap",
                matkul: "Analisis Sistem",
                stok: 13,
                butuh: 25,
                gambar: "kepemimpinan.jpg",
                keterangan:
`Kode Lokasi: FST SI02
Kode Barang: FSTS5002
Nama Barang: Analisis Sistem
Jenis Barang: BMP
Edisi: 1
Stok: 152`
            },

            // ---- FHISIP (Program Studi) ----
            {
                fakultas: "FHISIP",
                prodi: "Ilmu Administrasi Publik",
                semester: "Ganjil",
                matkul: "Administrasi Pembangunan",
                stok: 9,
                butuh: 24,
                gambar: "kepemimpinan.jpg",
                keterangan:
`Kode Lokasi: FH A01
Kode Barang: FHIS1001
Nama Barang: Administrasi Pembangunan
Jenis Barang: BMP
Edisi: 2
Stok: 199`
            },
            {
                fakultas: "FHISIP",
                prodi: "Ilmu Administrasi Publik",
                semester: "Genap",
                matkul: "Kebijakan Publik",
                stok: 6,
                butuh: 20,
                gambar: "manajemen_keuangan.jpg",
                keterangan:
`Kode Lokasi: FH A02
Kode Barang: FHIS1002
Nama Barang: Kebijakan Publik
Jenis Barang: BMP
Edisi: 1
Stok: 76`
            },

            {
                fakultas: "FHISIP",
                prodi: "Ilmu Hukum",
                semester: "Ganjil",
                matkul: "Hukum Administrasi Negara",
                stok: 4,
                butuh: 15,
                gambar: "paud_perkembangan.jpeg",
                keterangan:
`Kode Lokasi: FH H01
Kode Barang: FHH2001
Nama Barang: Hukum Administrasi Negara
Jenis Barang: BMP
Edisi: 2
Stok: 62`
            },
            {
                fakultas: "FHISIP",
                prodi: "Ilmu Hukum",
                semester: "Genap",
                matkul: "Hukum Bisnis",
                stok: 8,
                butuh: 22,
                gambar: "mikrobiologi.jpg",
                keterangan:
`Kode Lokasi: FH H02
Kode Barang: FHH2002
Nama Barang: Hukum Bisnis
Jenis Barang: BMP
Edisi: 1
Stok: 139`
            },

            // ---- Tambahan agar lebih kaya pencarian (tetap ganjil/genap) ----
            {
                fakultas: "FST",
                prodi: "Sistem Informasi",
                semester: "Ganjil",
                matkul: "Metodologi Penelitian",
                stok: 17,
                butuh: 20,
                gambar: "pengantar_komunikasi.jpg",
                keterangan:
`Kode Lokasi: FST MTP01
Kode Barang: FSTP6001
Nama Barang: Metodologi Penelitian
Jenis Barang: BMP
Edisi: 2
Stok: 548`
            },
            {
                fakultas: "FST",
                prodi: "Sistem Informasi",
                semester: "Genap",
                matkul: "Jaringan Komputer",
                stok: 5,
                butuh: 70,
                gambar: "pengantar_komunikasi.jpg",
                keterangan:
`Kode Lokasi: FST J01
Kode Barang: FSTJ7001
Nama Barang: Jaringan Komputer
Jenis Barang: BMP
Edisi: 1
Stok: 548`
            }
        ];
        localStorage.setItem('informasiAjar', JSON.stringify(infoData));
    }

    // Data dummy untuk Histori Transaksi
    if (!localStorage.getItem('historiTransaksi')) {
        const historiData = [
            { id: "0000003261", tgl: "16-02-2023", item: "Bahan Ajar Cetak", jml: 2, biaya: "Rp 30.000" },
            { id: "0000003328", tgl: "15-02-2023", item: "Modul Praktikum", jml: 1, biaya: "Rp 15.000" }
        ];
        localStorage.setItem('historiTransaksi', JSON.stringify(historiData));
    }

    // Render awal
    renderInformasiAjar();
    renderHistoriTransaksi();

    // Render Laporan & Monitoring (tab page dalam satu file)
    renderRekapBahanAjar();
    renderMonitoringDO();
}

function getFilteredInformasiAjar() {
    const searchEl = document.getElementById('search-matkul');
    const fakultasEl = document.getElementById('filter-fakultas');
    const semesterEl = document.getElementById('filter-semester');

    const searchText = (searchEl?.value || '').trim().toLowerCase();
    const fakultasVal = fakultasEl?.value || 'All';
    const semesterVal = semesterEl?.value || 'All';

    let data = [];
    try {
        data = JSON.parse(localStorage.getItem('informasiAjar')) || [];
    } catch (e) {
        data = [];
    }

    return data.filter(row => {
        const matchSearch = !searchText || String(row.matkul || '').toLowerCase().includes(searchText);

        const matchFakultas = fakultasVal === 'All' || String(row.fakultas || '') === fakultasVal;
        const matchSemester =
            semesterVal === 'All' ||
            (String(row.semester || '').toLowerCase() === String(semesterVal).toLowerCase());

        return matchSearch && matchFakultas && matchSemester;
    });
}

function filterInformasi() {
    const filteredRows = getFilteredInformasiAjar();
    renderInformasiAjar(filteredRows);
}

function renderInformasiAjar(rows) {
    const tbody = document.getElementById('table-informasi');
    if (!tbody) return;

    const data = Array.isArray(rows) ? rows : getFilteredInformasiAjar();

    tbody.innerHTML = '';
    data.forEach(row => {
        let persen = Math.round((row.stok / row.butuh) * 100);
        let colorClass = persen >= 80 ? 'bg-green' : (persen >= 40 ? 'bg-yellow' : 'bg-red');

        tbody.innerHTML += `
            <tr style="cursor:pointer;" onclick="openInformasiDetail('${String(row.matkul).replace(/'/g, "\\'")}')">
                <td>${row.matkul}</td>
                <td>${row.stok}</td>
                <td>${row.butuh}</td>
                <td>
                    <div style="display:flex; align-items:center; gap:10px;">
                        <div class="progress-container">
                            <div class="progress-bar ${colorClass}" style="width: ${persen > 100 ? 100 : persen}%;"></div>
                        </div>
                        <span>${persen}%</span>
                    </div>
                </td>
            </tr>
        `;
    });
}

function openInformasiDetail(matkul) {
    const informasiEl = document.getElementById('informasi');
    const detailEl = document.getElementById('informasi-detail');

    if (informasiEl) informasiEl.classList.remove('active');
    if (detailEl) detailEl.classList.add('active');

    const all = JSON.parse(localStorage.getItem('informasiAjar') || '[]');
    const row = all.find(r => r.matkul === matkul);

    const titleEl = document.getElementById('detail-judul');
    const imgEl = document.getElementById('detail-gambar');
    const ketEl = document.getElementById('detail-keterangan');

    if (!row) {
        if (titleEl) titleEl.innerText = matkul;
        if (imgEl) imgEl.src = '';
        if (ketEl) ketEl.innerText = 'Detail tidak ditemukan.';
        return;
    }

    if (titleEl) titleEl.innerText = row.matkul || '-';

    if (imgEl) {
        if (row.gambar) {
            imgEl.src = `../assets/${row.gambar}`;
        } else {
            imgEl.src = '';
        }
    }

    if (ketEl) {
        const teks = row.keterangan || '-';
        ketEl.innerText = teks;
    }
}

function backToInformasi() {
    const informasiEl = document.getElementById('informasi');
    const detailEl = document.getElementById('informasi-detail');

    if (detailEl) detailEl.classList.remove('active');
    if (informasiEl) informasiEl.classList.add('active');

    // Refresh tabel agar sesuai filter terkini
    filterInformasi();
}

function renderHistoriTransaksi() {
    const data = JSON.parse(localStorage.getItem('historiTransaksi'));
    const tbody = document.getElementById('table-histori');
    if (!tbody) return;

    tbody.innerHTML = '';
    data.forEach(row => {
        tbody.innerHTML += `
            <tr>
                <td>${row.id}</td>
                <td>${row.tgl}</td>
                <td>${row.item}</td>
                <td>${row.jml}</td>
                <td>${row.biaya}</td>
            </tr>
        `;
    });
}

// --- Fitur Input Manual / Interaktif UI ---
function tambahTransaksi() {
    const idBaru = "0000" + Math.floor(Math.random() * 100000);
    const itemBaru = prompt("Masukkan nama Item (contoh: Buku Pengantar TI):");
    if (!itemBaru) return;

    const historiData = JSON.parse(localStorage.getItem('historiTransaksi'));

    historiData.push({
        id: idBaru,
        tgl: new Date().toLocaleDateString('id-ID'),
        item: itemBaru,
        jml: 1,
        biaya: "Rp 25.000"
    });

    localStorage.setItem('historiTransaksi', JSON.stringify(historiData));
    renderHistoriTransaksi();
    alert("Data transaksi berhasil ditambahkan secara manual!");
}

/* =========================================================
   Tracking (integrasi dari dashboard 2)
   ========================================================= */
function lacakModul() {
    const inputEl = document.getElementById('searchInput');
    const resultDiv = document.getElementById('trackingResult');
    const emptyState = document.getElementById('emptyState');

    if (!inputEl) return;

    const input = inputEl.value.trim();
    if (!input) {
        alert("Masukkan nomor DO / kode modul terlebih dahulu.");
        return;
    }

    const data = dataTracking[input];

    if (data) {
        emptyState && emptyState.classList.add('hidden');
        resultDiv && resultDiv.classList.remove('hidden');

        const resNama = document.getElementById('resNama');
        const resKode = document.getElementById('resKode');
        const resEstimasi = document.getElementById('resEstimasi');
        const resRute = document.getElementById('resRute');

        if (resNama) resNama.innerText = data.nama;
        if (resKode) resKode.innerText = `[${data.paket}]`;
        if (resEstimasi) resEstimasi.innerText = "15 Oktober 2023";
        if (resRute) resRute.innerText = `Gudang Pusat (Jakarta) -> ${data.ekspedisi} -> [Tujuan Akhir]`;

        const timelineList = document.getElementById('timelineList');
        if (timelineList) {
            timelineList.innerHTML = '';
            const history = [...data.perjalanan].reverse();

            history.forEach((step, index) => {
                const isActive = index === 0;

                let iconClass = "fa-warehouse";
                if (step.keterangan.includes("Selesai") || step.keterangan.includes("Penerima")) {
                    iconClass = "fa-user-graduate";
                } else if (step.keterangan.includes("Antar") || step.keterangan.includes("Kirim")) {
                    iconClass = "fa-truck";
                } else if (step.keterangan.includes("Loket")) {
                    iconClass = "fa-building-columns";
                }

                const item = document.createElement('div');
                item.className = 'timeline-container flex justify-between items-start';

                item.innerHTML = `
                    <div class="timeline-dot ${isActive ? 'active' : ''}"></div>
                    <div class="flex-1 pr-4">
                        <h4 class="font-bold text-sm text-slate-800 leading-tight">${step.keterangan}</h4>
                        <p class="text-xs text-gray-500 mt-1 italic">${step.waktu}</p>
                    </div>
                    <div class="status-icon w-10 text-right">
                        <i class="fa-solid ${iconClass}"></i>
                    </div>
                `;

                timelineList.appendChild(item);
            });
        }

        // Update Progress Bar (mirip dashboard 2)
        const progress = data.status === "Selesai Antar" ? "100%" : "65%";
        const progressBar = document.getElementById('progressBar');
        if (progressBar) progressBar.style.width = progress;
    } else {
        alert("Data tidak ditemukan! Gunakan ID contoh dari dataTracking: 2023005678");
        resultDiv && resultDiv.classList.add('hidden');
        emptyState && emptyState.classList.remove('hidden');
    }
}

/* =========================================================
   Laporan (integrasi dari laporan/script.js)
   ========================================================= */
function renderRekapBahanAjar() {
    const rek = dataRekap;

    const elTotal = document.getElementById('rekap-total');
    const elModul = document.getElementById('rekap-modul');
    const elVideo = document.getElementById('rekap-video');
    const elPres = document.getElementById('rekap-presentasi');
    const elDok = document.getElementById('rekap-dokumen');
    const list = document.getElementById('list-rekap-terbaru');

    if (elTotal) elTotal.innerText = rek.total;
    if (elModul) elModul.innerText = rek.kategori.modul;
    if (elVideo) elVideo.innerText = rek.kategori.video;
    if (elPres) elPres.innerText = rek.kategori.presentasi;
    if (elDok) elDok.innerText = rek.kategori.dokumen;

    if (!list) return;
    list.innerHTML = '';

    rek.terbaru.forEach(item => {
        const div = document.createElement('div');
        div.className = 'flex items-center justify-between p-1 list-item-hover cursor-pointer';
        div.innerHTML = `
            <div class="flex items-center gap-4">
                <div class="w-10 h-10 rounded-lg ${item.bg} flex items-center justify-center">
                    <i class="fa-solid ${item.icon} ${item.color} text-lg"></i>
                </div>
                <div>
                    <p class="text-sm font-bold text-slate-800 leading-tight">${item.judul}</p>
                    <p class="text-xs text-slate-500 mt-0.5">${item.tipe}</p>
                </div>
            </div>
            <div class="text-xs font-medium text-slate-400">${item.tanggal}</div>
        `;
        list.appendChild(div);
    });
}

function renderMonitoringDO() {
    const mon = dataMonitoring;

    const elTotal = document.getElementById('mon-total');
    const elBelum = document.getElementById('mon-belum');
    const elBelumP = document.getElementById('mon-belum-p');
    const elJalan = document.getElementById('mon-jalan');
    const elJalanP = document.getElementById('mon-jalan-p');
    const elSelesai = document.getElementById('mon-selesai');
    const elSelesaiP = document.getElementById('mon-selesai-p');
    const elTunda = document.getElementById('mon-tunda');
    const elTundaP = document.getElementById('mon-tunda-p');
    const elProgTxt = document.getElementById('mon-progress-txt');
    const elProgBar = document.getElementById('mon-progress-bar');
    const list = document.getElementById('list-mon-terbaru');

    if (elTotal) elTotal.innerText = mon.totalAktif;

    if (elBelum) elBelum.innerText = mon.status.belumMulai.nilai;
    if (elBelumP) elBelumP.innerText = `(${mon.status.belumMulai.persen})`;

    if (elJalan) elJalan.innerText = mon.status.berjalan.nilai;
    if (elJalanP) elJalanP.innerText = `(${mon.status.berjalan.persen})`;

    if (elSelesai) elSelesai.innerText = mon.status.selesai.nilai;
    if (elSelesaiP) elSelesaiP.innerText = `(${mon.status.selesai.persen})`;

    if (elTunda) elTunda.innerText = mon.status.tertunda.nilai;
    if (elTundaP) elTundaP.innerText = `(${mon.status.tertunda.persen})`;

    if (elProgTxt) elProgTxt.innerText = mon.progressKeseluruhan;
    if (elProgBar) {
        setTimeout(() => {
            elProgBar.style.width = mon.progressKeseluruhan;
        }, 300);
    }

    if (!list) return;
    list.innerHTML = '';

    mon.terbaru.forEach(item => {
        let statusColor = "text-slate-500";
        if (item.status === "Berjalan") statusColor = "text-blue-600";
        if (item.status === "Selesai") statusColor = "text-green-500";
        if (item.status === "Tertunda") statusColor = "text-yellow-600";

        const div = document.createElement('div');
        div.className = 'flex items-center justify-between p-1 list-item-hover cursor-pointer';
        div.innerHTML = `
            <div class="flex items-center gap-3 w-1/2">
                <i class="fa-solid fa-file-lines text-slate-300"></i>
                <p class="text-sm font-semibold text-slate-700 truncate">${item.judul}</p>
            </div>
            <div class="w-20 text-left">
                <p class="text-[11px] font-semibold ${statusColor}">${item.status}</p>
            </div>
            <div class="w-24 bg-slate-100 h-1.5 rounded-full overflow-hidden mx-2">
                <div class="${item.barColor} h-full rounded-full" style="width: ${item.persen}%"></div>
            </div>
            <div class="w-10 text-right">
                <p class="text-xs font-bold text-slate-600">${item.persen}%</p>
            </div>
        `;
        list.appendChild(div);
    });
}

/* =========================================================
   Inisialisasi saat halaman dimuat
   ========================================================= */
window.onload = () => {
    initData();
    updateGreetingAndUser();
};

// --- Fitur Tambahan: Greeting Dinamis berdasarkan Local Time ---
function getGreetingByLocalTime(date = new Date()) {
    const hour = date.getHours();

    if (hour >= 4 && hour < 11) return 'Selamat pagi';
    if (hour >= 11 && hour < 15) return 'Selamat siang';
    if (hour >= 15 && hour < 18) return 'Selamat sore';
    return 'Selamat malam';
}

function getUserNameFromLocalStorage() {
    const email = localStorage.getItem('currentUserEmail');
    if (!email) return 'Sobat UT';

    const prefix = String(email).split('@')[0] || '';
    if (!prefix) return 'Sobat UT';

    return prefix.charAt(0).toUpperCase() + prefix.slice(1);
}

function updateGreetingAndUser() {
    const greetingEl = document.getElementById('greeting');
    const userNameEl = document.getElementById('userName');

    if (greetingEl) greetingEl.innerText = getGreetingByLocalTime();
    if (userNameEl) userNameEl.innerText = getUserNameFromLocalStorage();
}

// Pastikan juga ter-update jika script dipanggil sebelum DOM siap
document.addEventListener('DOMContentLoaded', () => {
    updateGreetingAndUser();
});
