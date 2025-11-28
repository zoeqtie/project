// ใช้เก็บข้อมูลทั้งหมด
const STORAGE_KEY = 'lost_found_items';
let items = [];

// ---------- ฟังก์ชันพื้นฐาน ----------
function loadItems() {
  const raw = localStorage.getItem(STORAGE_KEY);
  items = raw ? JSON.parse(raw) : [];
}

function saveItems() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

function addItem(type, itemName, description, location, date, contact) {
  const newItem = {
    id: Date.now(),
    type,          // 'lost' หรือ 'found'
    itemName,
    description,
    location,
    date,
    contact
  };
  items.push(newItem);
  saveItems();
}

// แปลงประเภทเป็นข้อความไทย
function typeToText(type) {
  if (type === 'lost') return 'ของหาย';
  if (type === 'found') return 'ของพบ';
  return '-';
}

// ---------- หน้าแจ้งของหาย ----------
function initLostPage() {
  const form = document.getElementById('lostForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const itemName = document.getElementById('lostItemName').value.trim();
    const description = document.getElementById('lostDescription').value.trim();
    const location = document.getElementById('lostLocation').value.trim();
    const date = document.getElementById('lostDate').value;
    const contact = document.getElementById('lostContact').value.trim();

    if (!itemName || !location || !date || !contact) {
      alert('กรุณากรอกข้อมูลให้ครบ');
      return;
    }

    addItem('lost', itemName, description, location, date, contact);
    alert('บันทึกข้อมูลแจ้งของหายเรียบร้อย');
    form.reset();
  });
}

// ---------- หน้าแจ้งของพบ ----------
function initFoundPage() {
  const form = document.getElementById('foundForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const itemName = document.getElementById('foundItemName').value.trim();
    const description = document.getElementById('foundDescription').value.trim();
    const location = document.getElementById('foundLocation').value.trim();
    const date = document.getElementById('foundDate').value;
    const contact = document.getElementById('foundContact').value.trim();

    if (!itemName || !location || !date || !contact) {
      alert('กรุณากรอกข้อมูลให้ครบ');
      return;
    }

    addItem('found', itemName, description, location, date, contact);
    alert('บันทึกข้อมูลแจ้งของพบเรียบร้อย');
    form.reset();
  });
}

// ---------- หน้าค้นหา ----------
function renderSearchResult(query, typeFilter) {
  const tbody = document.getElementById('resultBody');
  if (!tbody) return;

  tbody.innerHTML = '';

  const q = (query || '').toLowerCase();

  const filtered = items.filter(item => {
    if (typeFilter !== 'all' && item.type !== typeFilter) return false;

    if (!q) return true;

    // ค้นจากชื่อสิ่งของ / สถานที่ / ติดต่อ / รายละเอียด
    const text = (
      item.itemName + ' ' +
      item.location + ' ' +
      item.contact + ' ' +
      (item.description || '')
    ).toLowerCase();

    return text.includes(q);
  });

  if (filtered.length === 0) {
    const tr = document.createElement('tr');
    const td = document.createElement('td');
    td.colSpan = 5;
    td.style.textAlign = 'center';
    td.textContent = 'ไม่พบข้อมูลที่ตรงกับการค้นหา';
    tr.appendChild(td);
    tbody.appendChild(tr);
    return;
  }

  filtered.forEach(item => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${typeToText(item.type)}</td>
      <td>${item.itemName}</td>
      <td>${item.location}</td>
      <td>${item.date || '-'}</td>
      <td>${item.contact}</td>
    `;
    tbody.appendChild(tr);
  });
}

function initSearchPage() {
  const form = document.getElementById('searchForm');
  const queryInput = document.getElementById('searchQuery');
  const typeSelect = document.getElementById('searchType');

  if (!form || !queryInput || !typeSelect) return;

  // แสดงทั้งหมดตอนแรก
  renderSearchResult('', 'all');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const q = queryInput.value;
    const type = typeSelect.value;
    renderSearchResult(q, type);
  });
}

// ---------- เริ่มต้นเมื่อโหลดหน้า ----------
document.addEventListener('DOMContentLoaded', () => {
  loadItems(); // โหลดข้อมูลจาก localStorage

  const page = document.body.dataset.page;

  if (page === 'lost') {
    initLostPage();
  } else if (page === 'found') {
    initFoundPage();
  } else if (page === 'search') {
    initSearchPage();
  }
  // หน้า home ตอนนี้ยังไม่ต้องทำอะไรเป็นพิเศษ
});