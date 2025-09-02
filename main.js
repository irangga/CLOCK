function updateJam() {
  const now = new Date();
  const time = now.toLocaleTimeString();
  document.getElementById("jam").textContent = time;
}

setInterval(updateJam, 1000);
updateJam();

function buatJamTerbang() {
  const clock = document.createElement("div");
  clock.classList.add("jam-terbang");

  const now = new Date();
  clock.textContent = now.toLocaleTimeString();

    // Tambahan update tanggal, hari, tahun
  const hari = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
  const namaHari = hari[now.getDay()];
  const tanggal = now.getDate();
  const bulan = now.getMonth() + 1; // Januari = 0
  const tahun = now.getFullYear();

  const tanggalString = `${namaHari}, ${tanggal < 10 ? "0" : ""}${tanggal}-${bulan < 10 ? "0" : ""}${bulan}-${tahun}`;
  document.getElementById("tanggal").textContent = tanggalString;


  // Pilih arah acak: 0 = bawah, 1 = kiri, 2 = kanan
  const arah = Math.floor(Math.random() * 3);
  let duration = 5 + Math.random() * 5;

  if (arah === 0) {
    // Dari bawah ke atas
    clock.style.setProperty(
      "--posisi-x",
      Math.random() * window.innerWidth + "px"
    );
    clock.style.left = "var(--posisi-x)";
    clock.style.animationName = "terbang-bawah";
  } else if (arah === 1) {
    // Dari kiri ke kanan
    clock.style.setProperty(
      "--posisi-y",
      Math.random() * window.innerHeight + "px"
    );
    clock.style.top = "var(--posisi-y)";
    clock.style.animationName = "terbang-kiri";
  } else {
    // Dari kanan ke kiri
    clock.style.setProperty(
      "--posisi-y",
      Math.random() * window.innerHeight + "px"
    );
    clock.style.top = "var(--posisi-y)";
    clock.style.animationName = "terbang-kanan";
  }

  clock.style.animationDuration = duration + "s";
  document.body.appendChild(clock);

  setTimeout(() => {
    clock.remove();
  }, duration * 1000);
}

setInterval(buatJamTerbang, 1000);


