const startBtn = document.getElementById("StartBtn");
const time = document.getElementById("Time");
const cells = document.querySelectorAll(".Board > div");

let second = 0;
let click = false;    
let timer = null;     
let mix = null;

let moveCount = 0; // Dem so buoc di chuyen
let history = [];  

//Tim o den
const getBlackIndex = ()=>{
    for (let i=0;i<cells.length;i++)
        if (cells[i].classList.contains("bg-black"))
            return i;
    return 11; 
    
}

function Mix(dx) {
    const blackIndex = getBlackIndex();
    const next = blackIndex + dx;

    if (next < 0 || next >= 12) return;
    if (dx === -1 && blackIndex % 4 === 0) return;
    if (dx === 1 && blackIndex % 4 === 3) return;

    let x = cells[blackIndex];
    let y = cells[next];
    
    [x.innerHTML, y.innerHTML] = [y.innerHTML, x.innerHTML];
    [x.className, y.className] = [y.className, x.className];
    y.className = "h-40 w-40 bg-black rounded shadow flex items-center justify-center text-3xl font-bold";
}

const move = (dx)=>{
    const blackIndex = getBlackIndex();
    const next = blackIndex + dx;

    //ko bi trang ra ngoai 
    if(next <0 || next >= cells.length) return false;
    if(dx === -1 && blackIndex %4 ===0) return false;
    if(dx ===1 && blackIndex %4 ===3) return false;

    let x = cells[blackIndex];
    let y = cells[next];
    
    //swap
    [x.innerHTML, y.innerHTML] =[y.innerHTML, x.innerHTML];
    [x.className ,y.className] =[y.className , x.className];

    y.className = "bg-black";
    moveCount++;
    return true;
}

function startMixing() {
    let dem = 0;
    mix = setInterval(() => {
        const directions = [-4, 4, -1, 1];
        Mix(directions[Math.floor(Math.random() * directions.length)]);
        dem++;
        if (dem >= 100) {
            clearInterval(mix);
            mix = null;
        }
    }, 0);
}

function TimeCount() {
    timer = setInterval(() => {
        second++;
        let phut = Math.floor(second / 60);
        let giay = second % 60;
        time.textContent = 
            (phut < 10 ? "0" + phut : phut) + ":" + 
            (giay < 10 ? "0" + giay : giay);
    }, 1000);
}

startBtn.onclick = function() {
    if (!click) {
        click = true;
        startBtn.textContent = "Kết thúc";
        startBtn.style.backgroundColor = "red";
        second = 0;
        time.textContent = "00:00";
        TimeCount();     
        startMixing();
        moveCount = 0;  

        document.getElementById("winMessage").classList.add("hidden");
    } else {
        click = false;
        startBtn.textContent = "Bắt đầu";
        startBtn.style.backgroundColor = "green";
        clearInterval(timer);
        clearInterval(mix);
        second = 0;
        time.textContent = "00:00";
    }
};

// Di chuyen 
document.addEventListener("keydown", function(event) {
    if (!click) return;
    let moved = false;
    switch(event.key) {
        case "a":
        case "A":
        case "ArrowLeft":
            moved = move(-1);
            break;
        case "d":
        case "D":
        case "ArrowRight":
            moved = move(1);
            break;
        case "w":
        case "W":
        case "ArrowUp":
            moved = move(-4);
            break;
        case "s":
        case "S":
        case "ArrowDown":
            moved = move(4);
            break;
    }
    if (moved) {
        event.preventDefault(); 
        if (checkWin()) {
            showWin();
        }
    }
});

function checkWin() {
    const correct = ["1","2","3","4","5","6","7","8","9","10","11",""];
    for (let i = 0; i < 12; i++) {
        if (cells[i].innerHTML.trim() !== correct[i]) return false;
    }
    return true;
}

function showWin() {
    clearInterval(timer);

    //Lưu lích sử
    history.push({
        moves: moveCount,
        time: time.textContent
    });

    document.getElementById("winMessage").classList.remove("hidden");

    // HIỂN THỊ LỊCH SỬ
    const tbody = document.getElementById("historyBody");
    tbody.innerHTML = "";

    history.forEach((item, index) => {
        const row = document.createElement("tr");
        row.className = "border-b hover:bg-gray-50";
        row.innerHTML = `
            <td class="p-3 font-bold">${index + 1}</td>
            <td class="p-3">${item.moves} bước</td>
            <td class="p-3 text-emerald-600 font-bold">${item.time}</td>
        `;
        tbody.appendChild(row);
    });
    moveCount = 0;
}
       