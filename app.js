/* ============================================================================
   RuangKarya — Event & Ticket Management (js/app.js)
   Implementasi: Array/Object, Function, Selection, Looping, DOM,
                 EventListener, Form Validation, LocalStorage, dan jQuery.
============================================================================ */

// 1. ARRAY & OBJECT: 6 Data Workshop Desain Grafis
const WORKSHOPS = [
  {
    id: "ws-1",
    title: "Brand Identity & Logo System",
    category: "Branding",
    level: "Pemula – Menengah",
    mentor: "Nadia Kusuma (Brand Director)",
    date: "Sabtu, 20 Desember 2026",
    time: "09.00 – 12.00 WIB",
    location: "Studio A · RuangKarya Hub",
    quota: 25,
    price: 175000,
    featured: true,
    description: "Merancang sistem identitas visual merek dari riset brief, sketsa konsep, hingga brand guideline."
  },
  {
    id: "ws-2",
    title: "UI/UX Design System di Figma",
    category: "UI/UX",
    level: "Semua Level",
    mentor: "Raka Pratama (Senior Product Designer)",
    date: "Minggu, 21 Desember 2026",
    time: "13.00 – 16.30 WIB",
    location: "Lab Digital · Lantai 2",
    quota: 30,
    price: 200000,
    featured: true,
    description: "Membangun komponen antarmuka responsif, auto-layout, dan prototipe interaktif siap produksi."
  },
  {
    id: "ws-3",
    title: "Digital Illustration & Character Art",
    category: "Digital Art",
    level: "Pemula",
    mentor: "Tara Wijaya (Illustrator)",
    date: "Sabtu, 27 Desember 2026",
    time: "10.00 – 13.00 WIB",
    location: "Studio B · RuangKarya Hub",
    quota: 20,
    price: 165000,
    featured: true,
    description: "Teknik pewarnaan digital, pencahayaan, dan eksplorasi gaya karakter untuk kebutuhan komersial."
  },
  {
    id: "ws-4",
    title: "Product Photography & Lighting",
    category: "Photography",
    level: "Menengah",
    mentor: "Dimas Saputra (Commercial Photographer)",
    date: "Minggu, 28 Desember 2026",
    time: "09.30 – 13.00 WIB",
    location: "Photo Stage · RuangKarya",
    quota: 15,
    price: 225000,
    featured: false,
    description: "Pengaturan pencahayaan studio, komposisi, dan color grading foto produk untuk katalog digital."
  },
  {
    id: "ws-5",
    title: "Packaging Design & Print Production",
    category: "Branding",
    level: "Menengah",
    mentor: "Alya Rahmawati (Packaging Specialist)",
    date: "Sabtu, 3 Januari 2027",
    time: "13.30 – 16.30 WIB",
    location: "Studio A · RuangKarya Hub",
    quota: 20,
    price: 190000,
    featured: false,
    description: "Membuat dieline kemasan, pemilihan material cetak, dan persiapan file pra-cetak tanpa cacat."
  },
  {
    id: "ws-6",
    title: "UX Research & Usability Testing",
    category: "UI/UX",
    level: "Pemula – Menengah",
    mentor: "Bagas Setiawan (UX Researcher)",
    date: "Minggu, 4 Januari 2027",
    time: "10.00 – 13.00 WIB",
    location: "Online via Zoom Live",
    quota: 40,
    price: 150000,
    featured: false,
    description: "Menyusun skenario pengujian pengguna, wawancara mendalam, dan mengubah temuan menjadi solusi desain."
  }
];

const STORAGE_KEY = "ruangkarya_registrations";

// 2. FUNCTION: Helper Format Mata Uang Rupiah & Pencarian Workshop
function formatRupiah(angka) {
  return "Rp" + Number(angka).toLocaleString("id-ID");
}

function getWorkshopById(id) {
  return WORKSHOPS.find(function (item) {
    return item.id === id;
  });
}

// 3. FUNCTION & DOM: Membuat Markup Kartu Workshop
function createWorkshopCard(workshop) {
  return `
    <article class="workshop-card" data-id="${workshop.id}">
      <div class="card-top">
        <span class="tag">${workshop.category}</span>
        <span class="level">${workshop.level}</span>
      </div>
      <h3>${workshop.title}</h3>
      <p class="muted">${workshop.description}</p>
      <ul class="card-meta">
        <li><strong>Mentor:</strong> ${workshop.mentor}</li>
        <li><strong>Jadwal:</strong> ${workshop.date} (${workshop.time})</li>
        <li><strong>Kuota:</strong> ${workshop.quota} peserta</li>
      </ul>
      <div class="card-footer">
        <strong class="price">${formatRupiah(workshop.price)}</strong>
        <a class="button primary" href="register.html?workshop=${workshop.id}">Daftar ↗</a>
      </div>
    </article>
  `;
}

// 4. LOOPING & DOM: Render Workshop Pilihan di Beranda (index.html)
function renderFeaturedWorkshops() {
  const container = document.getElementById("featured-workshops");
  if (!container) return;

  const featuredList = WORKSHOPS.filter(function (ws) {
    return ws.featured === true;
  });

  let html = "";
  featuredList.forEach(function (ws) {
    html += createWorkshopCard(ws);
  });

  container.innerHTML = html;
}

// 5. SELECTION, LOOPING & DOM: Pencarian & Filter di Halaman Workshop (workshops.html)
function renderFilteredWorkshops() {
  const container = document.getElementById("all-workshops");
  if (!container) return;

  const searchInput = document.getElementById("search-workshop");
  const categorySelect = document.getElementById("category-filter");
  const emptyState = document.getElementById("empty-state");

  const keyword = searchInput ? searchInput.value.toLowerCase().trim() : "";
  const selectedCategory = categorySelect ? categorySelect.value : "Semua";

  const filtered = WORKSHOPS.filter(function (ws) {
    const matchCategory =
      selectedCategory === "Semua" || ws.category === selectedCategory;
    const matchKeyword =
      ws.title.toLowerCase().includes(keyword) ||
      ws.description.toLowerCase().includes(keyword) ||
      ws.mentor.toLowerCase().includes(keyword);

    return matchCategory && matchKeyword;
  });

  if (filtered.length === 0) {
    container.innerHTML = "";
    if (emptyState) emptyState.classList.remove("hidden");
    return;
  }

  if (emptyState) emptyState.classList.add("hidden");

  let html = "";
  for (let i = 0; i < filtered.length; i++) {
    html += createWorkshopCard(filtered[i]);
  }
  container.innerHTML = html;
}

// 6. LOOPING & DOM: Render Daftar Jadwal di Halaman Jadwal (schedule.html)
function renderScheduleList() {
  const container = document.getElementById("schedule-list");
  if (!container) return;

  let html = "";
  for (let i = 0; i < WORKSHOPS.length; i++) {
    const ws = WORKSHOPS[i];
    html += `
      <article class="schedule-item">
        <div class="schedule-date">
          <span class="tag">${ws.category}</span>
          <strong>${ws.date}</strong>
          <small class="muted">${ws.time}</small>
        </div>
        <div class="schedule-info">
          <h3>${ws.title}</h3>
          <p class="muted">${ws.mentor} · ${ws.location}</p>
        </div>
        <div class="schedule-action">
          <div class="schedule-price">
            <strong>${formatRupiah(ws.price)}</strong>
            <small class="muted">Sisa ${ws.quota} kursi</small>
          </div>
          <a class="button primary" href="register.html?workshop=${ws.id}">Pilih Sesi ↗</a>
        </div>
      </article>
    `;
  }

  container.innerHTML = html;
}

// 7. HALAMAN PENDAFTARAN (register.html): Dropdown, Ringkasan & Validasi
function populateWorkshopDropdown() {
  const selectEl = document.getElementById("workshop-select");
  if (!selectEl) return;

  WORKSHOPS.forEach(function (ws) {
    const option = document.createElement("option");
    option.value = ws.id;
    option.textContent = `${ws.title} — ${formatRupiah(ws.price)}`;
    selectEl.appendChild(option);
  });

  const params = new URLSearchParams(window.location.search);
  const preselectedId = params.get("workshop");
  if (preselectedId && getWorkshopById(preselectedId)) {
    selectEl.value = preselectedId;
  }
}

function updateOrderSummary() {
  const selectEl = document.getElementById("workshop-select");
  const qtyEl = document.getElementById("quantity");
  if (!selectEl || !qtyEl) return;

  const titleEl = document.getElementById("summary-title");
  const dateEl = document.getElementById("summary-date");
  const priceEl = document.getElementById("summary-price");
  const qtySummaryEl = document.getElementById("summary-qty");
  const totalEl = document.getElementById("summary-total");

  const selectedWorkshop = getWorkshopById(selectEl.value);
  const quantity = parseInt(qtyEl.value, 10) || 1;

  qtySummaryEl.textContent = `${quantity} tiket`;

  if (!selectedWorkshop) {
    titleEl.textContent = "Pilih workshop";
    dateEl.textContent = "Tanggal dan sesi akan tampil di sini.";
    priceEl.textContent = "Rp0";
    totalEl.textContent = "Rp0";
    return;
  }

  const totalHarga = selectedWorkshop.price * quantity;
  titleEl.textContent = selectedWorkshop.title;
  dateEl.textContent = `${selectedWorkshop.date} · ${selectedWorkshop.time}`;
  priceEl.textContent = formatRupiah(selectedWorkshop.price);
  totalEl.textContent = formatRupiah(totalHarga);
}

function setFieldError(fieldName, message) {
  const errorEl = document.querySelector(`[data-error="${fieldName}"]`);
  if (errorEl) {
    errorEl.textContent = message;
  }
}

function clearAllErrors() {
  const errorElements = document.querySelectorAll(".error[data-error]");
  errorElements.forEach(function (el) {
    el.textContent = "";
  });
}

function validateRegistrationForm() {
  clearAllErrors();
  let isValid = true;

  const fullname = document.getElementById("fullname").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const workshopId = document.getElementById("workshop-select").value;
  const agreement = document.getElementById("agreement").checked;

  if (fullname === "") {
    setFieldError("fullname", "Nama lengkap wajib diisi.");
    isValid = false;
  } else if (fullname.length < 3) {
    setFieldError("fullname", "Nama lengkap minimal 3 karakter.");
    isValid = false;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email === "") {
    setFieldError("email", "Alamat email wajib diisi.");
    isValid = false;
  } else if (!emailRegex.test(email)) {
    setFieldError("email", "Format email tidak valid (contoh: nama@email.com).");
    isValid = false;
  }

  const phoneRegex = /^[0-9+ -]{9,16}$/;
  const digitCount = phone.replace(/\D/g, "").length;
  if (phone === "") {
    setFieldError("phone", "Nomor WhatsApp wajib diisi.");
    isValid = false;
  } else if (!phoneRegex.test(phone) || digitCount < 9) {
    setFieldError("phone", "Nomor WhatsApp harus berisi 9–16 karakter angka yang valid.");
    isValid = false;
  }

  if (workshopId === "") {
    setFieldError("workshop", "Silakan pilih kelas workshop terlebih dahulu.");
    isValid = false;
  }

  if (!agreement) {
    setFieldError("agreement", "Centang pernyataan bahwa data yang diisi sudah benar.");
    isValid = false;
  }

  return isValid;
}

// 8. LOCALSTORAGE: Simpan & Ambil Riwayat Pendaftaran
function getSavedRegistrations() {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
}

function saveRegistration(data) {
  const existing = getSavedRegistrations();
  existing.unshift(data);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
  return existing.length;
}

function handleRegistrationSubmit(event) {
  event.preventDefault();

  if (!validateRegistrationForm()) {
    return;
  }

  const fullname = document.getElementById("fullname").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const workshopId = document.getElementById("workshop-select").value;
  const quantity = parseInt(document.getElementById("quantity").value, 10) || 1;
  const workshop = getWorkshopById(workshopId);
  const totalHarga = workshop.price * quantity;
  const bookingCode = "RK-" + Date.now().toString().slice(-6);

  const registrationRecord = {
    bookingCode: bookingCode,
    fullname: fullname,
    email: email,
    phone: phone,
    workshopId: workshop.id,
    workshopTitle: workshop.title,
    workshopDate: `${workshop.date} (${workshop.time})`,
    quantity: quantity,
    totalPrice: totalHarga,
    createdAt: new Date().toLocaleString("id-ID")
  };

  const totalSaved = saveRegistration(registrationRecord);

  const resultBox = document.getElementById("registration-result");
  if (resultBox) {
    resultBox.innerHTML = `
      <strong>✓ Pendaftaran Berhasil! (${bookingCode})</strong>
      <p>Terima kasih, <strong>${fullname}</strong>. Tiket untuk <strong>${workshop.title}</strong> (${quantity} tiket · ${formatRupiah(totalHarga)}) telah tersimpan di LocalStorage browser.</p>
      <small>Konfirmasi dikirim ke ${email} · Total transaksi tersimpan: ${totalSaved}</small>
    `;
    resultBox.classList.remove("hidden");
  }

  document.getElementById("registration-form").reset();
  updateOrderSummary();
}

// 9. JQUERY ENHANCEMENT: Efek Hover Interaktif pada Card
function initJQueryCardHover() {
  if (typeof window.jQuery === "undefined") return;

  $(document)
    .on("mouseenter", ".workshop-card, .schedule-item", function () {
      $(this)
        .addClass("is-hovered")
        .stop(true, true)
        .css({
          transform: "translateY(-4px)",
          transition: "transform 0.2s ease, box-shadow 0.2s ease"
        });
    })
    .on("mouseleave", ".workshop-card, .schedule-item", function () {
      $(this)
        .removeClass("is-hovered")
        .stop(true, true)
        .css({
          transform: "translateY(0)"
        });
    });
}

// 10. EVENT LISTENERS UTAMA SAAT HALAMAN DIMUAT
document.addEventListener("DOMContentLoaded", function () {
  renderFeaturedWorkshops();
  renderFilteredWorkshops();
  renderScheduleList();

  if (document.getElementById("registration-form")) {
    populateWorkshopDropdown();
    updateOrderSummary();

    document
      .getElementById("workshop-select")
      .addEventListener("change", updateOrderSummary);
    document
      .getElementById("quantity")
      .addEventListener("change", updateOrderSummary);
    document
      .getElementById("registration-form")
      .addEventListener("submit", handleRegistrationSubmit);
  }

  const searchInput = document.getElementById("search-workshop");
  const categoryFilter = document.getElementById("category-filter");

  if (searchInput) {
    searchInput.addEventListener("input", renderFilteredWorkshops);
    searchInput.addEventListener("search", renderFilteredWorkshops);
  }

  if (categoryFilter) {
    categoryFilter.addEventListener("change", renderFilteredWorkshops);
  }

  initJQueryCardHover();
});