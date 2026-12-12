
document.addEventListener("DOMContentLoaded", function () {
    const peserta = JSON.parse(localStorage.getItem("dataPeserta") || "null");
    const tiket = JSON.parse(localStorage.getItem("dataTiket") || "null");

    const waiting = document.getElementById("certificateWaiting");
    const area = document.getElementById("certificateArea");

    if (!waiting || !area) {
        console.error("Bagian sertifikat tidak ditemukan di HTML.");
        return;
    }

    if (peserta && tiket && tiket.nama === peserta.nama) {
        waiting.hidden = true;
        area.hidden = false;

        document.getElementById("certName").textContent = peserta.nama;
        document.getElementById("certWorkshop").textContent =
            peserta.workshop;

        document.getElementById("certNumber").textContent =
            "CC/" + new Date().getFullYear() + "/" + tiket.kode;

        document.getElementById("certDate").textContent =
            new Date().toLocaleDateString("id-ID", {
                day: "numeric",
                month: "long",
                year: "numeric"
            });
    } else {
        waiting.hidden = false;
        area.hidden = true;
    }
});
