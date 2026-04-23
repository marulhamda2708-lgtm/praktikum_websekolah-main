// Ini adalah bagian awal dari kode JavaScript yang akan dijalankan ketika halaman web dimuat
// Kode ini digunakan untuk menangani interaksi pada form pendaftaran ekstrakurikuler

// Variabel formEkskul menyimpan referensi ke elemen HTML dengan id 'form-ekskul'
// Ini adalah elemen form yang akan menangkap input dari siswa
const formEkskul = document.getElementById('form-ekskul');

// Variabel listPeserta menyimpan referensi ke elemen HTML dengan id 'list-peserta'
// Elemen ini digunakan untuk menampilkan daftar siswa yang sudah mendaftar
const listPeserta = document.getElementById('list-peserta');

// Variabel errorMsg menyimpan referensi ke elemen HTML dengan id 'error-msg'
// Elemen ini digunakan untuk menampilkan pesan error jika validasi gagal
const errorMsg = document.getElementById('error-msg');

// Menambahkan event listener pada formEkskul
// Event listener ini akan berjalan saat form disubmit (tombol daftar ditekan)
formEkskul.addEventListener('submit', function(event) {

    // preventDefault digunakan untuk mencegah reload halaman saat form dikirim
    event.preventDefault();

    // Mengambil nilai dari input nama siswa berdasarkan id 'namaSiswa'
    // trim() digunakan agar spasi kosong di awal dan akhir tidak ikut terbaca
    const nama = document.getElementById('namaSiswa').value.trim();

    // Mengambil nilai dari input NISN berdasarkan id 'nisn'
    // trim() digunakan untuk menghapus spasi kosong
    const nisn = document.getElementById('nisn').value.trim();

    // Mengambil nilai pilihan ekstrakurikuler dari dropdown select
    const ekskul = document.getElementById('pilihanEkskul').value;

    // Menyembunyikan pesan error terlebih dahulu sebelum proses validasi dilakukan
    // replace digunakan untuk mengganti class error-visible menjadi error-hidden
    errorMsg.classList.replace('error-visible', 'error-hidden');

    // =======================================================
    // TANTANGAN 1: VALIDASI NISN HARUS TEPAT 10 DIGIT ANGKA
    // =======================================================

    // Mengecek apakah NISN panjangnya tidak sama dengan 10 digit
    // isNaN digunakan untuk mengecek apakah NISN bukan angka
    if (nisn.length !== 10 || isNaN(nisn)) {

        // Menampilkan pesan error sesuai instruksi pada modul praktikum
        errorMsg.textContent = "NISN tidak valid! Harus berjumlah 10 digit angka.";

        // Menampilkan error dengan mengganti class error-hidden menjadi error-visible
        errorMsg.classList.replace('error-hidden', 'error-visible');

        // return digunakan untuk menghentikan proses agar data tidak ditambahkan
        return;
    }

    // Mengambil elemen paragraf yang memiliki class empty-list
    // Ini adalah pesan default "Belum ada siswa yang mendaftar"
    const emptyState = document.querySelector('.empty-list');

    // Jika elemen emptyState ditemukan maka elemen tersebut akan dihapus
    // Tujuannya agar pesan kosong hilang ketika siswa sudah ada yang mendaftar
    if (emptyState) {
        emptyState.remove();
    }

    // Membuat elemen div baru untuk kartu siswa
    const cardSiswa = document.createElement('div');

    // Menambahkan class card-siswa agar styling CSS dapat digunakan
    cardSiswa.classList.add('card-siswa');

    // =======================================================
    // TANTANGAN 2: WARNA BORDER BERDASARKAN EKSTRAKURIKULER
    // =======================================================

    // Jika siswa memilih Pramuka maka border kartu berwarna coklat
    if (ekskul === "Pramuka") {
        cardSiswa.style.border = "3px solid brown";
    }

    // Jika siswa memilih PMR maka border kartu berwarna merah
    else if (ekskul === "Palang Merah Remaja (PMR)") {
        cardSiswa.style.border = "3px solid red";
    }

    // Jika siswa memilih Klub Coding maka border kartu berwarna biru
    else if (ekskul === "Klub Coding & Robotik") {
        cardSiswa.style.border = "3px solid blue";
    }

    // Jika siswa memilih ekskul lain maka border kartu dibuat abu-abu
    else {
        cardSiswa.style.border = "3px solid gray";
    }

    // Mengisi isi kartu siswa menggunakan innerHTML
    // Template string digunakan agar variabel bisa langsung dimasukkan ke dalam HTML
    cardSiswa.innerHTML = `
        <h4>${nama}</h4>
        <p><strong>NISN:</strong> ${nisn}</p>
        <p><strong>Ekstrakurikuler:</strong> ${ekskul}</p>
    `;

    // =======================================================
    // TANTANGAN 3: TOMBOL HAPUS / BATALKAN PENDAFTARAN
    // =======================================================

    // Membuat elemen button baru untuk tombol hapus
    const tombolHapus = document.createElement('button');

    // Memberikan teks pada tombol hapus sesuai instruksi modul
    tombolHapus.textContent = "Batalkan Pendaftaran";

    // Menambahkan class btn-hapus agar tombol bisa diatur dengan CSS
    tombolHapus.classList.add('btn-hapus');

    // Menambahkan event listener pada tombol hapus
    // Event ini akan berjalan saat tombol hapus ditekan
    tombolHapus.addEventListener('click', function() {

        // Menghapus kartu siswa yang tombol hapusnya ditekan saja
        // remove() digunakan untuk menghapus elemen dari DOM
        cardSiswa.remove();
    });

    // Memasukkan tombol hapus ke dalam kartu siswa
    cardSiswa.appendChild(tombolHapus);

    // Menambahkan kartu siswa ke dalam list peserta
    listPeserta.appendChild(cardSiswa);

    // Mengosongkan form setelah data berhasil ditambahkan
    formEkskul.reset();
});