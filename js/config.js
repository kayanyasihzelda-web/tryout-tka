// =========================================================================
// PENGATURAN APLIKASI SIMULASI TKA SD 2026 (VERSI 3 - PROKTOR & LOCK LAYAR)
// =========================================================================
const CONFIG_UJIAN = {
    namaPenyelenggara: "SMPI AL MUJAHIDIN PAMULANG • Simulasi TKA SD 2026",
    subJudul: "Pusat Latihan Asesmen Literasi & Numerasi",

    // Token Login Peserta (kosongkan "" jika tidak ingin pakai token)
    tokenUjian: "TKA2026",

    // PIN Khusus Proktor / Operator (untuk Setting Ujian & Buka Kunci Layar)
    pinOperator: "123456",

    // Pengaturan Bawaan (bisa diubah langsung dari menu Setting Proktor di web)
    durasiMenit: 60,
    jumlahSoal: 30,      // Maksimal 30 soal per mapel
    acakSoal: false,     // true = urutan soal diacak, false = urut 1-30
    kunciLayarAktif: true, // true = wajib fullscreen & kunci jika keluar layar

    // Tempelkan URL Web App Google Apps Script Anda di sini (lihat PANDUAN_LENGKAP.txt):
    gasWebAppUrl: "https://script.google.com/macros/s/AKfycbw7oHFilJvG6HcWUQjyfAL1uJolDrMFi3r2e0JT_yUZjXOtFsWKmu3CBGgBsznpDeWV/exec"
};https://script.google.com/macros/s/AKfycbw7oHFilJvG6HcWUQjyfAL1uJolDrMFi3r2e0JT_yUZjXOtFsWKmu3CBGgBsznpDeWV/exec
