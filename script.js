// Kunci untuk Local Storage
const STORAGE_KEY = 'lab_inventaris_oku_selatan';

document.addEventListener('DOMContentLoaded', () => {
    // --- Elemen HTML (Beberapa elemen input dihilangkan) ---
    const inventoryBody = document.getElementById('inventoryBody');
    const searchInput = document.getElementById('searchInput');
    
    // Hilangkan seluruh bagian input form
    const inputSection = document.querySelector('.input-section');
    if (inputSection) {
        inputSection.remove();
    }
    
    // --- Elemen Modal (Popup) ---
    const modal = document.getElementById("imageModal");
    const modalImg = document.getElementById("img01");
    const captionText = document.getElementById("caption");


    // --- FUNGSI MODAL (Dapat diakses secara global) ---
    window.openModal = function(base64Src, namaAlat) {
        modal.style.display = "block";
        modalImg.src = base64Src;
        captionText.innerHTML = `**Gambar Alat/Bahan:** ${namaAlat}`;
    }

    window.closeModal = function() {
        modal.style.display = "none";
    }

    modal.addEventListener('click', function(event) {
        if (event.target === modal || event.target.classList.contains('close')) {
            closeModal();
        }
    });

    // --- FUNGSI LOCAL STORAGE & DATA MANAGEMENT ---
    function loadData() {
        const storedData = localStorage.getItem(STORAGE_KEY);
        return storedData ? JSON.parse(storedData) : [];
    }
    
    // FUNGSI saveData, handleFormSubmit, hapusData, editData, cancelEdit DIHILANGKAN
    // KARENA INI MODE READ-ONLY.

    // --- FUNGSI UTAMA RENDERING (MENAMPILKAN DATA) ---
    function renderTable(dataToRender) {
        inventoryBody.innerHTML = ''; 
        
        // Sembunyikan kolom Aksi dan sesuaikan lebar kolom lain di header
        const actionHeader = document.querySelector('#inventoryTable th.col-aksi');
        if (actionHeader) actionHeader.style.display = 'none';

        dataToRender.forEach((item, index) => {
            const row = inventoryBody.insertRow();

            row.insertCell().textContent = index + 1;

            // Kolom Gambar (Tombol "Gambar")
            const imgCell = row.insertCell();
            imgCell.classList.add('col-gambar');
            if (item.gambarBase64) {
                const viewBtn = document.createElement('button');
                viewBtn.className = 'view-image-btn';
                viewBtn.innerHTML = '<i class="fas fa-image"></i> Gambar';
                // Gunakan openModal global
                viewBtn.onclick = () => openModal(item.gambarBase64, item.nama); 
                imgCell.appendChild(viewBtn);
            } else {
                imgCell.innerHTML = '<i class="fas fa-image-slash" style="color:#aaa;"></i> Tidak Ada';
                imgCell.style.textAlign = 'center';
            }

            row.insertCell().textContent = item.kelompok;
            row.insertCell().textContent = item.nama;
            row.insertCell().textContent = item.ukuran; 
            row.insertCell().textContent = item.jumlah;
            row.insertCell().textContent = item.keterangan;
            
            // Kolom Aksi DIHILANGKAN (Tinggal menyesuaikan sel kosong)
            const actionCell = row.insertCell();
            actionCell.style.display = 'none'; // Sembunyikan kolom aksi di baris data
        });
        
        // Ubah lebar kolom Keterangan menjadi lebih lebar di CSS (walaupun di CSS aslinya sudah 100%, ini memastikan penyesuaian otomatis)
        const keteranganHeader = document.querySelector('#inventoryTable th.col-keterangan');
        if (keteranganHeader) keteranganHeader.style.width = '25%'; // Contoh penyesuaian

    }

    // --- FUNGSI PENCARIAN/FILTER ---
    function filterData() {
        const filterTeks = searchInput.value.toLowerCase();
        const inventaris = loadData();
        
        const filteredList = inventaris.filter(item => {
            const searchableText = `${item.kelompok} ${item.nama} ${item.ukuran} ${item.keterangan}`.toLowerCase();
            return searchableText.includes(filterTeks);
        });

        renderTable(filteredList);
    }

    // --- EVENT LISTENERS (Hanya untuk Search) ---
    searchInput.addEventListener('keyup', filterData);
    document.getElementById('searchButton').addEventListener('click', filterData);
    
    // Event listener untuk tombol Edit/Hapus DIHILANGKAN
    
    // Inisialisasi: Muat dan tampilkan data saat halaman pertama kali dimuat
    renderTable(loadData());
});