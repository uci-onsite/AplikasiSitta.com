function lacakModul() {
    const input = document.getElementById('searchInput').value.trim();
    const resultDiv = document.getElementById('trackingResult');
    const emptyState = document.getElementById('emptyState');
    
    // Mengambil data dari variabel dataTracking yang ada di data.js
    const data = dataTracking[input];

    if (data) {
        // Tampilkan dashboard hasil
        emptyState.classList.add('hidden');
        resultDiv.classList.remove('hidden');

        // Update teks ringkasan
        document.getElementById('resNama').innerText = data.nama;
        document.getElementById('resKode').innerText = `[${data.paket}]`;
        document.getElementById('resEstimasi').innerText = "15 Oktober 2023"; // Data statis/estimasi
        document.getElementById('resRute').innerText = `Gudang Pusat (Jakarta) -> ${data.ekspedisi} -> [Tujuan Akhir]`;

        // Render Timeline (Dibalik agar yang terbaru di atas)
        const timelineList = document.getElementById('timelineList');
        timelineList.innerHTML = '';
        const history = [...data.perjalanan].reverse();

        history.forEach((step, index) => {
            const isActive = index === 0;
            const item = document.createElement('div');
            item.className = 'timeline-container flex justify-between items-start';
            
            // Logika Ikon berdasarkan kata kunci dalam keterangan
            let iconClass = "fa-warehouse"; // Default ikon gudang
            if (step.keterangan.includes("Selesai") || step.keterangan.includes("Penerima")) {
                iconClass = "fa-user-graduate";
            } else if (step.keterangan.includes("Antar") || step.keterangan.includes("Kirim")) {
                iconClass = "fa-truck";
            } else if (step.keterangan.includes("Loket")) {
                iconClass = "fa-building-columns";
            }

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

        // Update Progress Bar
        const progress = data.status === "Selesai Antar" ? "100%" : "65%";
        document.getElementById('progressBar').style.width = progress;

    } else {
        alert("Data tidak ditemukan! Gunakan ID contoh dari data.js: 2023005678");
        resultDiv.classList.add('hidden');
        emptyState.classList.remove('hidden');
    }
}