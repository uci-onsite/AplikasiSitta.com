document.addEventListener('DOMContentLoaded', () => {
    renderRekapBahanAjar();
    renderMonitoringDO();
});

function renderRekapBahanAjar() {
    // Render Angka Statistik
    document.getElementById('rekap-total').innerText = dataRekap.total;
    document.getElementById('rekap-modul').innerText = dataRekap.kategori.modul;
    document.getElementById('rekap-video').innerText = dataRekap.kategori.video;
    document.getElementById('rekap-presentasi').innerText = dataRekap.kategori.presentasi;
    document.getElementById('rekap-dokumen').innerText = dataRekap.kategori.dokumen;

    // Render List 5 Terbaru
    const listContainer = document.getElementById('list-rekap-terbaru');
    listContainer.innerHTML = ''; // Kosongkan dulu

    dataRekap.terbaru.forEach(item => {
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
            <div class="text-xs font-medium text-slate-400">
                ${item.tanggal}
            </div>
        `;
        listContainer.appendChild(div);
    });
}

function renderMonitoringDO() {
    // Render Angka Statistik
    document.getElementById('mon-total').innerText = dataMonitoring.totalAktif;
    
    document.getElementById('mon-belum').innerText = dataMonitoring.status.belumMulai.nilai;
    document.getElementById('mon-belum-p').innerText = `(${dataMonitoring.status.belumMulai.persen})`;
    
    document.getElementById('mon-jalan').innerText = dataMonitoring.status.berjalan.nilai;
    document.getElementById('mon-jalan-p').innerText = `(${dataMonitoring.status.berjalan.persen})`;
    
    document.getElementById('mon-selesai').innerText = dataMonitoring.status.selesai.nilai;
    document.getElementById('mon-selesai-p').innerText = `(${dataMonitoring.status.selesai.persen})`;
    
    document.getElementById('mon-tunda').innerText = dataMonitoring.status.tertunda.nilai;
    document.getElementById('mon-tunda-p').innerText = `(${dataMonitoring.status.tertunda.persen})`;

    // Progress Bar Utama
    document.getElementById('mon-progress-txt').innerText = dataMonitoring.progressKeseluruhan;
    // Timeout untuk memberi efek animasi saat halaman dimuat
    setTimeout(() => {
        document.getElementById('mon-progress-bar').style.width = dataMonitoring.progressKeseluruhan;
    }, 300);

    // Render List 5 Terbaru
    const listContainer = document.getElementById('list-mon-terbaru');
    listContainer.innerHTML = '';

    dataMonitoring.terbaru.forEach(item => {
        // Tentukan warna teks status berdasarkan namanya agar mirip gambar
        let statusColor = "text-slate-500";
        if(item.status === "Berjalan") statusColor = "text-blue-600";
        if(item.status === "Selesai") statusColor = "text-green-500";
        if(item.status === "Tertunda") statusColor = "text-yellow-600";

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
        listContainer.appendChild(div);
    });
}
// Data untuk Rekap Bahan Ajar
const dataRekap = {
    total: 128,
    kategori: {
        modul: 48,
        video: 32,
        presentasi: 28,
        dokumen: 20
    },
    terbaru: [
        { judul: "Modul Pembelajaran Dasar", tipe: "Modul", tanggal: "20 Mei 2024", icon: "fa-file-lines", color: "text-blue-500", bg: "bg-blue-100" },
        { judul: "Video Strategi DO", tipe: "Video", tanggal: "18 Mei 2024", icon: "fa-file-video", color: "text-yellow-500", bg: "bg-yellow-100" },
        { judul: "Presentasi Analisis Kasus", tipe: "Presentasi", tanggal: "16 Mei 2024", icon: "fa-file-powerpoint", color: "text-orange-500", bg: "bg-orange-100" },
        { judul: "Panduan Implementasi", tipe: "Dokumen", tanggal: "14 Mei 2024", icon: "fa-file-pdf", color: "text-red-500", bg: "bg-red-100" },
        { judul: "Modul Komunikasi Efektif", tipe: "Modul", tanggal: "12 Mei 2024", icon: "fa-file-lines", color: "text-blue-500", bg: "bg-blue-100" }
    ]
};

// Data untuk Monitoring Progress DO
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