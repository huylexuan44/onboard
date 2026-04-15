/**
 * Bài 04 — Tổng hợp: form + danh sách + innerHTML
 *
 * Giống tinh thần Todo app nhưng KHÔNG gọi server.
 * Học thêm:
 * - preventDefault() để form không reload trang.
 * - Mảng trong JS lưu state, render lại list.
 * - innerHTML + escapeHtml: hiển thị chuỗi user *an toàn* (chống XSS).
 * - Event delegation: một listener trên <ul> cho mọi nút xóa (kể cả sau khi render lại).
 */

const form = document.querySelector("#form-note");
const input = document.querySelector("#note-text");
const listEl = document.querySelector("#list");
const emptyEl = document.querySelector("#empty");

/** @type {{ id: number, text: string }[]} */
let notes = [];
let nextId = 1;

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function render() {
  if (notes.length === 0) {
    listEl.innerHTML = "";
    emptyEl.classList.remove("hidden");
    return;
  }

  emptyEl.classList.add("hidden");

  /* Gộp HTML từ mảng — id dùng số nội bộ, text đã escape */
  listEl.innerHTML = notes
    .map(
      (n) => `
    <li>
      <span class="text">${escapeHtml(n.text)}</span>
      <button type="button" data-action="delete" data-id="${n.id}" aria-label="Xóa">×</button>
    </li>`,
    )
    .join("");
}

form.addEventListener("submit", function (e) {
  e.preventDefault(); /* không gửi form kiểu truyền thống (tránh reload) */

  const text = input.value.trim();
  if (!text) return;

  notes.push({ id: nextId, text: text });
  nextId += 1;
  input.value = "";
  input.focus();
  render();
});

/* Một listener cho mọi nút xóa — kể cả phần tử vừa tạo bằng innerHTML */
listEl.addEventListener("click", function (e) {
  const btn = e.target.closest("[data-action='delete']");
  if (!btn) return;

  const id = Number(btn.dataset.id);
  notes = notes.filter(function (n) {
    return n.id !== id;
  });
  render();
});

render();
