// =====================================================
// === MENU HAMBURGER ===
// =====================================================
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

if (hamburger && navLinks) {
  hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
}

// =====================================================
// === CHART.JS GRAFIK ABSENSI ===
// =====================================================

// === PIE CHART (Persentase Kehadiran) ===
const ctxPie = document.getElementById("ChartPie");
if (ctxPie) {
  new Chart(ctxPie, {
    type: "pie",
    data: {
      labels: ["Tepat Waktu", "Telat", "Sakit", "Izin", "Tidak Hadir"],
      datasets: [
        {
          data: [60, 15, 10, 8, 7],
          backgroundColor: [
            "#10b981", // hijau (tepat waktu)
            "#f59e0b", // kuning (telat)
            "#3b82f6", // biru (sakit)
            "#8b5cf6", // ungu (izin)
            "#ef4444", // merah (tidak hadir)
          ],
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false, // 🔹 agar ukuran bisa diatur lewat CSS
      plugins: {
        legend: { position: "bottom" },
        title: { display: true, text: "Rekap Kehadiran Bulan Ini" },
      },
    },
  });
}

// === BAR CHART (Rekap Harian) ===
const ctxBar = document.getElementById("ChartBar");
if (ctxBar) {
  new Chart(ctxBar, {
    type: "bar",
    data: {
      labels: ["Senin", "Selasa", "Rabu", "Kamis", "Jumat"],
      datasets: [
        {
          label: "Tepat Waktu",
          data: [12, 15, 14, 13, 16],
          backgroundColor: "#10b981",
        },
        {
          label: "Telat",
          data: [2, 3, 1, 4, 2],
          backgroundColor: "#f59e0b",
        },
        {
          label: "Tidak Hadir",
          data: [1, 0, 2, 1, 0],
          backgroundColor: "#ef4444",
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false, // 🔹 juga di sini
      scales: {
        y: { beginAtZero: true },
      },
      plugins: {
        legend: { position: "bottom" },
        title: { display: true, text: "Rekap Harian" },
      },
    },
  });
}

// =====================================================
// === LOGOUT FUNCTION ===
// =====================================================
function logout() {
  if (confirm("Apakah Anda yakin ingin logout?")) {
    // Arahkan ke halaman login atau home
    window.location.href = "home.html";
  }
}

// =====================================================
// === PEGAWAI PALING RAJIN ===
// =====================================================

// Contoh data absensi pegawai (bisa diganti dengan data asli dari backend)
const dataAbsensi = [
  { nama: "Budi", status: "Tepat Waktu" },
  { nama: "Andi", status: "Telat" },
  { nama: "Siti", status: "Tepat Waktu" },
  { nama: "Budi", status: "Tepat Waktu" },
  { nama: "Siti", status: "Izin" },
  { nama: "Rina", status: "Tepat Waktu" },
  { nama: "Rina", status: "Tepat Waktu" },
  { nama: "Andi", status: "Telat" },
  { nama: "Siti", status: "Sakit" },
  { nama: "Rina", status: "Izin" },
];

// Hitung jumlah kehadiran tepat waktu setiap pegawai
const hitungKehadiran = {};

dataAbsensi.forEach((absen) => {
  if (absen.status === "Tepat Waktu") {
    hitungKehadiran[absen.nama] = (hitungKehadiran[absen.nama] || 0) + 1;
  }
});

// Tentukan siapa pegawai paling rajin
const pegawaiPalingRajin = Object.entries(hitungKehadiran).sort(
  (a, b) => b[1] - a[1]
)[0];

// Tampilkan ke elemen HTML (pastikan ada elemen dengan id="palingRajin")
if (pegawaiPalingRajin && document.getElementById("palingRajin")) {
  document.getElementById(
    "palingRajin"
  ).textContent = `${pegawaiPalingRajin[0]} — ${pegawaiPalingRajin[1]}x Tepat Waktu`;
}

// =====================================================
// === TAMBAHAN: PEGAWAI SERING TELAT / IZIN / SAKIT ===
// =====================================================

// Hitung frekuensi status lain (Telat, Izin, Sakit)
const statistikStatus = { Telat: {}, Izin: {}, Sakit: {} };

dataAbsensi.forEach((absen) => {
  if (statistikStatus[absen.status]) {
    statistikStatus[absen.status][absen.nama] =
      (statistikStatus[absen.status][absen.nama] || 0) + 1;
  }
});

// Fungsi bantu ambil pegawai dengan jumlah terbanyak per kategori
function ambilTerbanyak(obj) {
  const hasil = Object.entries(obj).sort((a, b) => b[1] - a[1])[0];
  return hasil ? `${hasil[0]} — ${hasil[1]}x` : "Tidak ada data";
}

// Tampilkan hasilnya ke HTML (pastikan id-nya ada di HTML)
if (document.getElementById("seringTelat")) {
  document.getElementById("seringTelat").textContent = ambilTerbanyak(statistikStatus.Telat);
}
if (document.getElementById("seringIzin")) {
  document.getElementById("seringIzin").textContent = ambilTerbanyak(statistikStatus.Izin);
}
if (document.getElementById("seringSakit")) {
  document.getElementById("seringSakit").textContent = ambilTerbanyak(statistikStatus.Sakit);
}

// =====================================================
// === PENAMBAHAN FITUR: TAMPILKAN MAKSIMAL 3 ORANG PER KATEGORI ===
// =====================================================

function ambilTopTiga(obj) {
  return Object.entries(obj)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([nama, jumlah]) => `${nama} — ${jumlah}x`)
    .join(", ");
}

// Pegawai paling rajin (3 teratas)
if (document.getElementById("palingRajin")) {
  const top3Rajin = ambilTopTiga(hitungKehadiran);
  document.getElementById("palingRajin").textContent = top3Rajin || "Tidak ada data";
}

// Pegawai sering telat (3 teratas)
if (document.getElementById("seringTelat")) {
  const top3Telat = ambilTopTiga(statistikStatus.Telat);
  document.getElementById("seringTelat").textContent = top3Telat || "Tidak ada data";
}

// Pegawai sering izin (3 teratas)
if (document.getElementById("seringIzin")) {
  const top3Izin = ambilTopTiga(statistikStatus.Izin);
  document.getElementById("seringIzin").textContent = top3Izin || "Tidak ada data";
}

// Pegawai sering sakit (3 teratas)
if (document.getElementById("seringSakit")) {
  const top3Sakit = ambilTopTiga(statistikStatus.Sakit);
  document.getElementById("seringSakit").textContent = top3Sakit || "Tidak ada data";
}
