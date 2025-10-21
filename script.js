// Ensure handlers run after DOM content is ready (safe even if script at bottom)
document.addEventListener("DOMContentLoaded", () => {
  const list = document.getElementById("list");
  const input = document.getElementById("itemInput");
  const addbutton = document.getElementById("addbutton");
  const highlightbutton = document.getElementById("highlightbutton");
  const removebutton = document.getElementById("removebutton");

  // add item function (creates li with optional remove button)
  function addItem(value) {
    const li = document.createElement("li");
    li.textContent = value;

    // optional small remove button for each item
    const rmBtn = document.createElement("button");
    rmBtn.className = "item-remove";
    rmBtn.textContent = "×";
    rmBtn.title = "Remove item";
    rmBtn.addEventListener("click", () => li.remove());

    // wrap text and remove button
    const wrapper = document.createElement("div");
    wrapper.style.display = "flex";
    wrapper.style.justifyContent = "space-between";
    wrapper.style.alignItems = "center";
    wrapper.style.width = "100%";

    const span = document.createElement("span");
    span.textContent = value;
    wrapper.appendChild(span);
    wrapper.appendChild(rmBtn);

    li.textContent = ""; // clear plain text
    li.appendChild(wrapper);
    list.appendChild(li);
  }

  // Add button click
  addbutton.addEventListener("click", () => {
    const value = input.value.trim();
    if (value !== "") {
      addItem(value);
      input.value = "";
      input.focus();
    }
  });

  // Allow Enter key to add
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      addbutton.click();
    }
  });

  // Highlight all items
  highlightbutton.addEventListener("click", () => {
    const items = list.querySelectorAll("li");
    items.forEach(li => li.style.backgroundColor = "yellow");
  });

  // Remove all items
  removebutton.addEventListener("click", () => {
    list.innerHTML = "";
    input.focus();
  });
});
