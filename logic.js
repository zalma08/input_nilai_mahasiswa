import { db } from "./firebase-config.js";
import {
  collection,
  addDoc,
  onSnapshot,
  deleteDoc,
  doc,
  updateDoc,
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const colRef = collection(db, "mahasiswa");
let editId = null;
let idToDelete = null;

// 🔹 SIMPAN DATA
async function simpanData() {
  const nim = document.getElementById("nim").value.trim();
  const nama = document.getElementById("nama").value.trim();
  const matkul = document.getElementById("matkul").value.trim();
  const nilai = document.getElementById("nilai").value.trim();

  if (!nim || !nama || !matkul || !nilai) {
    alert("⚠ Semua field harus diisi!");
    return;
  }

  try {
    await addDoc(colRef, { nim, nama, matkul, nilai });
    document.getElementById("formNilai").reset();
    alert("✅ Data berhasil disimpan!");
  } catch (error) {
    console.error("Gagal menyimpan data:", error);
    alert("❌ Terjadi kesalahan saat menyimpan data.");
  }
}

// 🔹 TAMPILKAN DATA REALTIME
function tampilkanDataRealtime() {
  const tabelBody = document.getElementById("dataTabel");
  onSnapshot(colRef, (snapshot) => {
    tabelBody.innerHTML = "";
    snapshot.forEach((docSnap) => {
      const data = docSnap.data();
      const row = `
        <tr>
          <td>${data.nim}</td>
          <td>${data.nama}</td>
          <td>${data.matkul}</td>
          <td>${data.nilai}</td>
          <td>
            <button class="edit-btn" data-id="${docSnap.id}">✏ Edit</button>
            <button class="delete-btn" data-id="${docSnap.id}">🗑 Hapus</button>
          </td>
        </tr>
      `;
      tabelBody.innerHTML += row;
    });

    // 🛠 FIX: Tambahkan event listener sesudah render ulang
    document.querySelectorAll(".edit-btn").forEach((btn) => {
      btn.addEventListener("click", (event) => editData(event, btn.dataset.id));
    });

    document.querySelectorAll(".delete-btn").forEach((btn) => {
      btn.addEventListener("click", () => tampilkanModalHapus(btn.dataset.id));
    });
  });
}

// 🔹 EDIT DATA
function editData(event, id) {
  editId = id;
  const row = event.target.closest("tr").children;

  document.getElementById("nim").value = row[0].textContent;
  document.getElementById("nama").value = row[1].textContent;
  document.getElementById("matkul").value = row[2].textContent;
  document.getElementById("nilai").value = row[3].textContent;

  document.getElementById("btnSimpan").style.display = "none";
  document.getElementById("btnUpdate").style.display = "inline-block";
}

// 🔹 UPDATE DATA
async function updateData() {
  if (!editId) return;
  const docRef = doc(db, "mahasiswa", editId);

  const updatedData = {
    nim: document.getElementById("nim").value.trim(),
    nama: document.getElementById("nama").value.trim(),
    matkul: document.getElementById("matkul").value.trim(),
    nilai: document.getElementById("nilai").value.trim(),
  };

  await updateDoc(docRef, updatedData);

  document.getElementById("formNilai").reset();
  document.getElementById("btnSimpan").style.display = "inline-block";
  document.getElementById("btnUpdate").style.display = "none";
  editId = null;
  alert("✅ Data berhasil diperbarui!");
}

// 🔹 MODAL KONFIRMASI HAPUS
function tampilkanModalHapus(id) {
  idToDelete = id;
  document.getElementById("confirmModal").style.display = "flex";
}

document.getElementById("btnConfirmNo").addEventListener("click", () => {
  document.getElementById("confirmModal").style.display = "none";
  idToDelete = null;
});

document.getElementById("btnConfirmYes").addEventListener("click", async () => {
  if (idToDelete) {
    await deleteDoc(doc(db, "mahasiswa", idToDelete));
    document.getElementById("confirmModal").style.display = "none";
    alert("🗑 Data berhasil dihapus!");
    idToDelete = null;
  }
});

// 🔹 EVENT LISTENER
document.getElementById("btnSimpan").addEventListener("click", simpanData);
document.getElementById("btnUpdate").addEventListener("click", updateData);

// 🔹 MULAI REALTIME
tampilkanDataRealtime();
