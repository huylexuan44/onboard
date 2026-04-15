// /**
//  * Bài 03 — DOM & sự kiện (JavaScript thuần)
//  *
//  * Khái niệm:
//  * - DOM: cây các phần tử HTML mà JS có thể đọc/sửa.
//  * - document.querySelector("selector"): lấy một phần tử (giống CSS selector).
//  * - element.addEventListener("click", hàm): khi user tương tác thì chạy hàm.
//  * - classList.toggle("ten-class"): bật/tắt class trên phần tử.
//  * - textContent: văn bản thuần (an toàn hơn innerHTML khi gán chuỗi từ biến).
//  */

// const themeBox = document.querySelector("#theme-box");
// const btnToggle = document.querySelector("#btn-toggle-theme");

// btnToggle.addEventListener("click", function () {
//   themeBox.classList.toggle("dark");
// });

// /* --- Đếm số --- */
// let count = 0;
// const counterEl = document.querySelector("#counter");
// const btnMinus = document.querySelector("#btn-minus");
// const btnPlus = document.querySelector("#btn-plus");
// const btnReset = document.querySelector("#btn-reset");

// function renderCount() {
//   counterEl.textContent = String(count);
// }

// btnMinus.addEventListener("click", function () {
//   count -= 1;
//   renderCount();
// });

// btnPlus.addEventListener("click", function () {
//   count += 1;
//   renderCount();
// });

// btnReset.addEventListener("click", function () {
//   count = 0;
//   renderCount();
// });

// /* --- Input: sự kiện input (mỗi lần giá trị đổi) --- */
// const inputLog = document.querySelector("#input-log");
// const outputLog = document.querySelector("#output-log");

// inputLog.addEventListener("input", function () {
//   const value = inputLog.value;
//   outputLog.textContent = value ? "Bạn đang gõ: " + value : "";
// });
