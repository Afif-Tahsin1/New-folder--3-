function done() {
    const inp = document.getElementById("inp").value.trim();
    if (inp === "") {
        document.getElementById("res").innerHTML = "Please input any text!";
    } else {
        const ol = document.getElementById("ol");
        const li = document.createElement("li");
        const deleteBtn = document.createElement("button");
        deleteBtn.className = "Delete";
        deleteBtn.innerHTML = "Delete";
        li.textContent = inp;
        li.appendChild(deleteBtn);
        deleteBtn.onclick = function() {
            ol.removeChild(li); 
        }
        ol.appendChild(li);
        document.getElementById("inp").value = "";
    }
}
