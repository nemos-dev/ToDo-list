const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("list");

function addTask() {
  const value = input.value.trim();
  if (!value) return;

  const li = document.createElement("li");
  li.className = "item";

  const checkBtn = document.createElement("button");
  checkBtn.className = "check-btn";
  checkBtn.type = "button";

  // chiroyli ✓ uchun span
  const tick = document.createElement("span");
  tick.textContent = "✓";
  checkBtn.appendChild(tick);

  const text = document.createElement("span");
  text.className = "text";
  text.textContent = value;

  checkBtn.addEventListener("click", () => {
    li.classList.toggle("done");
  });

  li.append(checkBtn, text);
  list.append(li);

  input.value = "";
  input.focus();
}

addBtn.addEventListener("click", addTask);

input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addTask();
});