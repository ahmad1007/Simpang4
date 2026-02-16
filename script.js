// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Form submission
document.querySelector("form").addEventListener("submit", function (e) {
  e.preventDefault();

  // Ambil data form
  const nama = this.querySelector('input[type="text"]').value;
  const telp = this.querySelector('input[type="tel"]').value;
  const kamar = this.querySelector("select").value;
  const tanggal = this.querySelector('input[type="date"]').value;
  const malam = this.querySelector('input[type="number"]').value;
  const catatan = this.querySelector("textarea").value;

  // Format pesan WhatsApp
  const pesan = `Halo Penginapan Simpang Empat,%0A%0ASaya ingin memesan kamar:%0ANama: ${nama}%0ANo HP: ${telp}%0ATipe Kamar: ${kamar}%0ATanggal Check-in: ${tanggal}%0AJumlah Malam: ${malam}%0ACatatan: ${catatan}`;

  // Buka WhatsApp
  window.open(`https://wa.me/6283827083728?text=${pesan}`, "_blank");
});
