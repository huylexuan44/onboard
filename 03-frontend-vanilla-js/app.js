/**
 * Cấu hình API — đổi nếu backend chạy cổng khác.
 * Chạy trang qua static server (vd: npm run dev), không mở file:// để tránh CORS.
 */
const API_BASE =
  new URLSearchParams(window.location.search).get("api") ||
  `${window.location.protocol}//${window.location.hostname}:3000/api/todos`;

const $ = (sel) => document.querySelector(sel);
const listEl = $("#list");
const bannerEl = $("#banner");
const loadingEl = $("#loading");
const emptyEl = $("#empty");
const formAdd = $("#form-add");
const inputTitle = $("#input-title");
const btnAdd = $("#btn-add");

$("#api-label").textContent = API_BASE;


function showError(msg) {
  bannerEl.textContent = msg;
  bannerEl.classList.remove("hidden");
}

function clearError() {
  bannerEl.classList.add("hidden");
  bannerEl.textContent = "";
}

async function api(method, pathSuffix = "", body) {
  const url = pathSuffix ? `${API_BASE}/${pathSuffix}` : API_BASE;
  const opts = { method, headers: { Accept: "application/json" } };
  if (body !== undefined) {
    opts.headers["Content-Type"] = "application/json";
    opts.body = JSON.stringify(body);
  }
  const res = await fetch(url, opts);
  if (res.status === 204) return null;
  const text = await res.text();
  let data = null;
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = { error: text };
    }
  }
  if (!res.ok) {
    const err = data?.error || res.statusText || `HTTP ${res.status}`;
    throw new Error(err);
  }
  return data;
}

function todosHtml(todos) {
  return todos
    .map(
      (todo) => `
      <li class="item${todo.completed ? " done" : ""}" data-id="${todo.id}">
        <label class="row">
          <input type="checkbox"
            data-action="toggle"
            data-id="${todo.id}"
            data-was-completed="${todo.completed}"
            ${todo.completed ? "checked" : ""} />
          <span class="title">${(todo.title)}</span>
        </label>
        <div class="actions">
          <button type="button" class="btn danger" data-action="delete" data-id="${todo.id}" aria-label="Xóa">×</button>
        </div>
      </li>`,
    )
    .join("");
}

async function loadTodos() {
  clearError();
  loadingEl.classList.remove("hidden");
  emptyEl.classList.add("hidden");
  listEl.innerHTML = "";
  try {
    const todos = await api("GET");
    loadingEl.classList.add("hidden");
    if (!todos.length) {
      emptyEl.classList.remove("hidden");
      return;
    }
    emptyEl.classList.add("hidden");
    listEl.innerHTML = todosHtml(todos);
  } catch (e) {
    loadingEl.classList.add("hidden");
    showError(
      e.message ||
        "Không gọi được API. Bật backend (port 3000) và Postgres, hoặc ?api=http://host:port/api/todos",
    );
  }
}

listEl.addEventListener("change", async (e) => {
  const input = e.target;
  if (input.dataset.action !== "toggle") return;
  const id = input.dataset.id;
  const wasCompleted = input.dataset.wasCompleted === "true";
  clearError();
  try {
    await api("PATCH", id, { completed: !wasCompleted });
    await loadTodos();
  } catch (err) {
    showError(err.message);
    await loadTodos();
  }
});

listEl.addEventListener("click", async (e) => {
  const btn = e.target.closest("[data-action='delete']");
  if (!btn) return;
  const id = btn.dataset.id;
  clearError();
  try {
    await api("DELETE", id);
    await loadTodos();
  } catch (err) {
    showError(err.message);
  }
});

formAdd.addEventListener("submit", async (ev) => {
  ev.preventDefault();
  const title = inputTitle.value.trim();
  if (!title) return;
  clearError();
  btnAdd.disabled = true;
  try {
    await api("POST", "", { title });
    inputTitle.value = "";
    await loadTodos();
  } catch (e) {
    showError(e.message);
  } finally {
    btnAdd.disabled = false;
  }
});

loadTodos();
