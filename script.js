// Data akun dummy (bisa diedit lewat admin nantinya)
let akun = [
  { id: 1, nama: "Akun Sultan Level 75", harga: 500000, deskripsi: "Full skin langka + bundle.", gambar: "https://via.placeholder.com/250x150?text=Sultan" },
  { id: 2, nama: "Akun Biasa Level 45", harga: 150000, deskripsi: "Cocok untuk pemula, ada diamond 500.", gambar: "https://via.placeholder.com/250x150?text=Biasa" },
  { id: 3, nama: "Akun Elite Pass", harga: 250000, deskripsi: "Sudah unlock Elite Pass terbaru.", gambar: "https://via.placeholder.com/250x150?text=Elite+Pass" },
  { id: 4, nama: "Akun Rare Skin", harga: 300000, deskripsi: "Punya banyak skin rare event lama.", gambar: "https://via.placeholder.com/250x150?text=Rare+Skin" },
];

const akunList = document.getElementById("akunList");
const keranjangList = document.getElementById("keranjangList");
let keranjang = [];
let akunTerpilih = null;

// Tampilkan akun
function tampilkanAkun(data) {
  akunList.innerHTML = "";
  data.forEach(a => {
    akunList.innerHTML += `
      <div class="akun-card">
        <img src="${a.gambar}" alt="${a.nama}">
        <h3>${a.nama}</h3>
        <p>Harga: Rp ${a.harga.toLocaleString()}</p>
        <button onclick="lihatDetail(${a.id})">Lihat Detail</button>
      </div>
    `;
  });
}
tampilkanAkun(akun);

// Filter akun
function filterAkun() {
  const val = document.getElementById("filterSelect").value;
  let hasil = akun;
  if (val === "cheap") hasil = akun.filter(a => a.harga < 200000);
  else if (val === "mid") hasil = akun.filter(a => a.harga >= 200000 && a.harga <= 400000);
  else if (val === "expensive") hasil = akun.filter(a => a.harga > 400000);
  tampilkanAkun(hasil);
}

// Lihat detail
function lihatDetail(id) {
  akunTerpilih = akun.find(a => a.id === id);
  document.getElementById("detailNama").innerText = akunTerpilih.nama;
  document.getElementById("detailHarga").innerText = "Harga: Rp " + akunTerpilih.harga.toLocaleString();
  document.getElementById("detailDeskripsi").innerText = akunTerpilih.deskripsi;
  document.getElementById("detailGambar").src = akunTerpilih.gambar;
  document.getElementById("detailModal").style.display = "block";
}
function tutupModal() {
  document.getElementById("detailModal").style.display = "none";
}

// WhatsApp
function tanyaAdmin() {
  window.open("https://wa.me/6281555333272?text=Halo%20Admin,%20saya%20ingin%20bertanya%20tentang%20" + encodeURIComponent(akunTerpilih.nama));
}
function beliSekarang() {
  window.open("https://wa.me/6281555333272?text=Halo%20Admin,%20saya%20mau%20beli%20" + encodeURIComponent(akunTerpilih.nama) + "%20seharga%20Rp%20" + akunTerpilih.harga.toLocaleString());
}

// Keranjang
function tambahKeranjang() {
  keranjang.push(akunTerpilih);
  updateKeranjang();
  tutupModal();
}
function updateKeranjang() {
  keranjangList.innerHTML = "";
  keranjang.forEach((a,i) => {
    keranjangList.innerHTML += `<li>${a.nama} - Rp ${a.harga.toLocaleString()} 
      <button onclick="hapusKeranjang(${i})">Hapus</button></li>`;
  });
}
function hapusKeranjang(i) {
  keranjang.splice(i,1);
  updateKeranjang();
}
function kosongkanKeranjang() {
  keranjang = [];
  updateKeranjang();
}
function checkout() {
  if(keranjang.length === 0) { alert("Keranjang kosong!"); return; }
  let pesan = keranjang.map(a => a.nama + " - Rp " + a.harga.toLocaleString()).join("%0A");
  window.open("https://wa.me/6281555333272?text=Halo%20Admin,%20saya%20mau%20checkout:%0A" + pesan);
}
