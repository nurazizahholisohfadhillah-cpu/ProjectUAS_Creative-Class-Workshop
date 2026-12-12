
// ======================================
// 1. DATA WORKSHOP (OBJECT)
// ======================================

const workshopData = {
    poster: {
        nama: "Poster Design with Canva",
        tingkat: "Beginner"
    },

    photoshop: {
        nama: "Photo Editing with Photoshop",
        tingkat: "Intermediate"
    },

    logo: {
        nama: "Logo & Branding Design",
        tingkat: "Beginner"
    }
};


// ======================================
// 2. MENAMPILKAN DATA WORKSHOP
// ======================================

const workshopList = Object.values(workshopData);

workshopList.forEach(function(item) {
    console.log("Workshop:", item.nama);
    console.log("Tingkat:", item.tingkat);
});


// ======================================
// 3. PENDAFTARAN PESERTA
// ======================================

const registrationForm = document.getElementById("registrationForm");

if (registrationForm) {

    registrationForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // Mengambil data dari form
        const nama = document.getElementById("nama").value.trim();
        const email = document.getElementById("email").value.trim();
        const telepon = document.getElementById("telepon").value.trim();
        const workshop = document.getElementById("workshopPilihan").value;
        const alasan = document.getElementById("alasan").value.trim();

        const message = document.getElementById("registrationMessage");

        // Validasi data
        if (!nama || !email || !telepon || !workshop || !alasan) {
            message.className = "message error";
            message.textContent = "Semua kolom wajib diisi!";
            return;
        }

        // Validasi nomor HP
        if (!/^08[0-9]{8,11}$/.test(telepon)) {
            message.className = "message error";
            message.textContent = "Nomor HP harus diawali 08 dan berisi 10-13 angka.";
            return;
        }

        // Membuat object peserta
        const peserta = {
            nama: nama,
            email: email,
            telepon: telepon,
            workshop: workshop,
            alasan: alasan,
            tanggalDaftar: new Date().toLocaleString("id-ID")
        };

        // Menyimpan data ke LocalStorage
        localStorage.setItem("dataPeserta", JSON.stringify(peserta));

        message.className = "message success";
        message.textContent =
            "Pendaftaran berhasil! Silakan lanjutkan ke halaman pemesanan tiket.";

        registrationForm.reset();

    });

}


// ======================================
// 4. MENAMPILKAN DATA PESERTA
// PADA HALAMAN TIKET
// ======================================

const displayNama = document.getElementById("displayNama");

if (displayNama) {

    const dataPeserta = JSON.parse(
        localStorage.getItem("dataPeserta")
    );

    if (dataPeserta) {

        document.getElementById("displayNama").textContent =
            dataPeserta.nama;

        document.getElementById("displayEmail").textContent =
            dataPeserta.email;

        document.getElementById("displayWorkshop").textContent =
            dataPeserta.workshop;

    }

}


// ======================================
// 5. MENGHITUNG HARGA TIKET
// ======================================

const jenisTiket = document.getElementById("jenisTiket");
const jumlahTiket = document.getElementById("jumlahTiket");
const totalHarga = document.getElementById("totalHarga");

// Object harga tiket
const hargaTiket = {
    Regular: 50000,
    VIP: 75000
};

// Function menghitung total
function hitungHarga() {

    if (!jenisTiket || !jumlahTiket || !totalHarga) {
        return;
    }

    const jenis = jenisTiket.value;
    const jumlah = Number(jumlahTiket.value);

    const harga = hargaTiket[jenis] || 0;

    const total = harga * jumlah;

    totalHarga.textContent = "Rp" +
        total.toLocaleString("id-ID");

}

// EventListener untuk pilihan tiket
if (jenisTiket && jumlahTiket) {

    jenisTiket.addEventListener("change", hitungHarga);

    jumlahTiket.addEventListener("input", function() {

        if (Number(jumlahTiket.value) > 5) {
            jumlahTiket.value = 5;
        }

        if (Number(jumlahTiket.value) < 1) {
            jumlahTiket.value = 1;
        }

        hitungHarga();

    });

}


// ======================================
// 6. PEMESANAN TIKET
// ======================================

const ticketForm = document.getElementById("ticketForm");

if (ticketForm) {

    ticketForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const message = document.getElementById("ticketMessage");

        const dataPeserta = JSON.parse(
            localStorage.getItem("dataPeserta")
        );

        // Memeriksa pendaftaran
        if (!dataPeserta) {

            message.className = "message error";

            message.textContent =
                "Silakan melakukan pendaftaran terlebih dahulu!";

            return;
        }

        const jenis = jenisTiket.value;
        const jumlah = Number(jumlahTiket.value);

        if (!hargaTiket[jenis] || !Number.isInteger(jumlah) ||
            jumlah < 1 || jumlah > 5) {

            message.className = "message error";
            message.textContent = "Silakan pilih jenis dan jumlah tiket yang benar.";

            return;
        }

        // Menghitung pembayaran
        const total = hargaTiket[jenis] * jumlah;

        // Membuat kode pemesanan
        const kodeTiket = "CC" + Date.now();

        // Object pemesanan tiket
        const pesanan = {
            kode: kodeTiket,
            nama: dataPeserta.nama,
            email: dataPeserta.email,
            workshop: dataPeserta.workshop,
            jenisTiket: jenis,
            jumlah: jumlah,
            totalHarga: total,
            tanggalPesan: new Date().toLocaleString("id-ID")
        };

        // Menyimpan pesanan
        localStorage.setItem("dataTiket", JSON.stringify(pesanan));
        // Hapus sertifikat lama jika ada pesanan baru
        localStorage.removeItem("dataSertifikat");

        // Menampilkan hasil pemesanan
        
    message.className = "message success";

    message.innerHTML =
    "<strong>Pemesanan Tiket Berhasil!</strong><br><br>" +
    "Kode Tiket: " + pesanan.kode + "<br>" +
    "Nama: " + pesanan.nama + "<br>" +
    "Workshop: " + pesanan.workshop + "<br>" +
    "Jenis Tiket: " + pesanan.jenisTiket + "<br>" +
    "Jumlah Tiket: " + pesanan.jumlah + "<br>" +
    "Total: Rp" +
    pesanan.totalHarga.toLocaleString("id-ID") +
    "<br><br>" +
    "Sertifikat akan tersedia setelah workshop selesai " +
    "dan diterbitkan oleh penyelenggara.";

ticketForm.reset();

hitungHarga();


    });

}


// ======================================
// 7. PENCARIAN WORKSHOP MENGGUNAKAN JQUERY
// ======================================

$(document).ready(function() {

    $("#searchWorkshop").on("keyup", function() {

        const keyword = $(this).val().toLowerCase();

        let jumlahHasil = 0;

        $(".workshop-card").each(function() {

            const namaWorkshop =
                $(this).attr("data-title").toLowerCase();

            if (namaWorkshop.includes(keyword)) {

                $(this).show();
                jumlahHasil++;

            } else {

                $(this).hide();

            }

        });

        // Menampilkan pesan jika tidak ditemukan
        if (jumlahHasil === 0) {
            $("#noResult").show();
        } else {
            $("#noResult").hide();
        }

    });

});
