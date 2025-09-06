const adminUser = "admin";
const adminPass = "12345";

function loginAdmin() {
  let user = document.getElementById("adminUser").value;
  let pass = document.getElementById("adminPass").value;
  if(user === adminUser && pass === adminPass) {
    document.getElementById("loginBox").style.display = "none";
    document.getElementById("adminPanel").style.display = "block";
    tampilkanAdminAkun();
  } else {
    alert("Username atau password salah!");
  }
}

function logoutAdmin() {
  document.getElementById("loginBox").style.display = "block";
  document.getElementById("adminPanel").style.display = "none";
}

function tampilkanAdminAkun() {
  let list = document.getElementById("adminAkunList");
  list.innerHTML = "";
  akun.forEach((a,i) => {
    list.innerHTML += `<li>${a.nama} - Rp ${a.harga.toLocaleString()} 
      <button onclick="hapusAkun(${i})">Hapus</button></li>`;
  });
}

function tambahAkun() {
  let nama = document.getElementById("namaAkun").value;
  let harga = parseInt(document.getElementById("hargaAkun").value);
  let desk = document.getElementById("deskripsiAkun").value;
  let gambar = document.getElementById("gambarAkun").value;
  akun.push({ id: akun.length+1, nama, harga, deskripsi: desk, gambar });
  tampilkanAdminAkun();
  alert("Akun berhasil ditambahkan!");
}

function hapusAkun(i) {
  akun.splice(i,1);
  tampilkanAdminAkun();
}
