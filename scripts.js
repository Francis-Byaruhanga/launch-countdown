const output = document.querySelector(".output");
output.textContent = "";

let i = 10;

while (i >= 0) {
    //We'll add code here
    const para = document.createElement("p");

    if (i === 10) {
        para.textContent = "Countdown 10";
    } else if (i === 0) {
        para.textContent = "Blast Off";
    } else {
        para.textContent = "i";
    }

    output.appendChild(para);
    i--;
}

