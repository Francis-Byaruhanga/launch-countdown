const output = document.querySelector(".output");
output.textContent = "";

let i = 10;

while (i >= 0) {
    //We'll add code here
    const para = document.createElement("p");
    output.appendChild(para);
    i--;
}

