document.addEventListener('DOMContentLoaded', function() {
    renderBahanAjar();
});

function renderBahanAjar() {
    const container = document.getElementById('bahanAjarList');
    
    // Memastikan dataBahanAjar tersedia dari data.js
    if (typeof dataBahanAjar !== 'undefined' && dataBahanAjar.length > 0) {
        container.innerHTML = ''; // Bersihkan kontainer

        // Kita tampilkan semua item yang ada di database lokal
        dataBahanAjar.forEach(item => {
            const card = document.createElement('div');
            card.className = 'bahan-card';

            card.innerHTML = `
                <div class="cover-container">
                    <img src="${item.cover}" alt="${item.namaBarang}" class="cover-image">
                </div>

                <div class="info-field">
                    <label>Kode Lokasi</label>
                    <div class="field-box">${item.kodeLokasi}</div>
                </div>

                <div class="info-field">
                    <label>Kode Barang</label>
                    <div class="field-box">${item.kodeBarang}</div>
                </div>

                <div class="info-field">
                    <label>Nama Barang</label>
                    <div class="field-box">${item.namaBarang}</div>
                </div>

                <div class="info-field">
                    <label>Jenis Barang</label>
                    <div class="field-box">${item.jenisBarang}</div>
                </div>

                <div class="info-field">
                    <label>Edisi</label>
                    <div class="field-box">${item.edisi}</div>
                </div>

                <div class="info-field">
                    <label>Stok</label>
                    <div class="field-box">${item.stok}</div>
                </div>
                
                <hr style="border: 0.5px solid #eee; margin: 40px 0;">
            `;
            container.appendChild(card);
        });
    } else {
        container.innerHTML = '<p style="text-align:center; padding:20px;">Data tidak ditemukan.</p>';
    }
}
