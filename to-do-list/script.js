function add() {
    const input = document.getElementById("input-text");
    const list = document.getElementById("the-list");

    // list
    const li = document.createElement("li");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    if (input.value === "") return;

    // filter
    checkbox.addEventListener("change", function () {
        li.classList.toggle("finished", checkbox.checked)
    });

    const span = document.createElement("span");
    span.textContent = input.value;

    li.appendChild(checkbox);
    li.appendChild(span);
    list.appendChild(li);
    input.value = "";

}

function filterlist(type) {
    const items = document.querySelectorAll("#the-list li");

    items.forEach(function (li) {
        const checkbox = li.querySelector("input");

        if (type === "all") {
            li.classList.remove("hide");
        }

        if (type === "finished") {
            if (checkbox.checked) {
                li.classList.remove("hide");
            } else {
                li.classList.add("hide");
            }
        }

        if (type === "unfinished") {
            if (!checkbox.checked) {
                li.classList.remove("hide");
            } else {
                li.classList.add("hide");
            }
        }
    });
}
