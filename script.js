// ===== UBAH DI SINI =====
const NAMA_USAHA = "Atmajayapompa.Bali";
const AREA_LAYANAN = [
  "Denpasar",
  "Bali"
];
// ========================

document.querySelectorAll("[data-nama]").forEach(el => { el.textContent = NAMA_USAHA; });
document.getElementById("daftar-area").replaceChildren(...AREA_LAYANAN.map(nama => {
  const li = document.createElement("li");
  li.textContent = nama;
  return li;
}));

// Menu HP
const burger = document.querySelector(".burger");
const menu = document.getElementById("menu");
function aturMenu(buka) {
  menu.classList.toggle("open", buka);
  burger.setAttribute("aria-expanded", String(buka));
  burger.setAttribute("aria-label", buka ? "Tutup menu" : "Buka menu");
}
burger.addEventListener("click", () => aturMenu(!menu.classList.contains("open")));
menu.addEventListener("click", e => { if (e.target.closest("a")) aturMenu(false); });
document.addEventListener("keydown", e => { if (e.key === "Escape") aturMenu(false); });

// Galeri diperbesar
const shots = [...document.querySelectorAll(".shot")];
const box = document.getElementById("lightbox");
const besar = box.querySelector("img");
const ket = box.querySelector("p");
let posisi = 0;

function tampil(i) {
  posisi = (i + shots.length) % shots.length;
  const s = shots[posisi];
  // memakai sumber gambar yang sudah ada di halaman
  besar.src = s.querySelector("img").src;
  besar.alt = s.querySelector("img").alt;
  ket.textContent = s.dataset.caption;
}
shots.forEach((s, i) => s.addEventListener("click", () => { tampil(i); box.showModal(); }));
box.querySelector(".lb-close").addEventListener("click", () => box.close());
box.querySelector(".lb-prev").addEventListener("click", () => tampil(posisi - 1));
box.querySelector(".lb-next").addEventListener("click", () => tampil(posisi + 1));
box.addEventListener("click", e => { if (e.target === box) box.close(); });
box.addEventListener("keydown", e => {
  if (e.key === "ArrowLeft") tampil(posisi - 1);
  if (e.key === "ArrowRight") tampil(posisi + 1);
});
