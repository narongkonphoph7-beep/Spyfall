const gameData = [
        { 
            place: "โรงพยาบาล", 
            img: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=600&q=80",
            roles: ["หมอ", "พยาบาล", "คนไข้", "ภารโรง", "เภสัชกร", "ผอ.โรงพยาบาล",""] 
        },
        { 
            place: "โรงเรียน", 
            img: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=600&q=80",
            roles: ["ครูใหญ่", "นักเรียน", "ภารโรง", "แม่ค้าขายข้าวแกง", "ครู", "นักเรียนโดดเรียน","เด็กเนิร์ด"] 
        },
        { 
            place: "ร้านหมูกระทะ", 
            img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80", 
            roles: ["คนย่าง", "เด็กเสิร์ฟ", "เจ้าของร้าน", "คนล้างจาน", "ลูกค้าหิวโซ", "นักรีวิวอาหาร"] 
        },
        { 
            place: "สถานีตำรวจ", 
            img: "https://images.unsplash.com/photo-1596568288597-d86b9766bb74?auto=format&fit=crop&w=600&q=80", 
            roles: ["ตำรวจ", "ผู้ร้าย", "เหยื่อ", "ทนายความ", "นักข่าว", "พยานปากเอก"] 
        },
         { 
            place: "สวนสัตว์", 
            img: "https://images.unsplash.com/photo-1551986782-d244d7d9498a?auto=format&fit=crop&w=600&q=80", 
            roles: ["ผู้ดูแลสัตว์", "นักท่องเที่ยว", "จิตรกรวาดรูป", "ผู้บรรยาย", "คนขายตั๋ว", "นักวิจัยสัตว์"] 
        },
        { 
            place: "คอนเสิร์ตดนตรี", 
            img: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=600&q=80", 
            roles: ["นักร้อง", "นักดนตรี", "โปรดิวเซอร์", "คนขายตั๋ว", "แฟนคลับ", "เจ้าหน้าที่รักษาความปลอดภัย","แดนเซอร์"] 
        },
        { 
            place: "สำนักงาน", 
            img: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=600&q=80", 
            roles: ["ผู้จัดการ", "พนักงาน", "สตรีสเลสเตอร์", "เลขาฯ", "นักบัญชี", "ภารโรง"] 
        },
        { 
            place: "พิพิธภัณฑ์", 
            img: "https://images.unsplash.com/photo-1564399579883-451a5d44ec08?auto=format&fit=crop&w=600&q=80", 
            roles: ["ผู้ดูแลพิพิธภัณฑ์", "นักท่องเที่ยว", "จิตรกร", "ผู้บรรยาย", "คนขายตั๋ว", "นักประวัติศาสตร์","โจรขโมยงานศิลป์"] 
        },
        { 
            place: "โรงภาพยนตร์", 
            img: "https://images.unsplash.com/photo-1489599849228-ed4dc59b2e9f?auto=format&fit=crop&w=600&q=80", 
            roles: ["แคชเชียร์", "ผู้ชม", "ผู้จัดการโรง", "คนขายป๊อปคอร์น", "ผู้ชม", "ยามรักษาความปลอดภัย"] 
        },
        { 
            place: "ชายหาด", 
            img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80",
            roles: ["นักท่องเที่ยว", "คนขายมะพร้าว", "ไลฟ์การ์ด", "นักเล่นเซิร์ฟ", "ปูเสฉวน", "คนก่อกองทราย"] 
        },
        { 
            place: "เครื่องบิน", 
            img: "https://images.unsplash.com/photo-1470281795453-269865dcb203?auto=format&fit=crop&w=600&q=80",
            roles: ["นักบิน", "พนักงานต้อนรับ", "ผู้โดยสาร", "แพทย์ประจำเครื่อง", "คนขี้กลัว", "ผู้ดูแลรักษาความปลอดภัย"]
        },
        { 
            place: "ร้านเสริมสวย", 
            img: "https://images.unsplash.com/photo-1560066620-3b7e73b19fb5?auto=format&fit=crop&w=600&q=80",
            roles: ["ช่างตัดผม", "ลูกค้า", "ผู้จัดการร้าน", "ช่างนวด", "ช่างเสริมสวย", "พนักงานทำความสะอาด"]
        },
        { 
            place: "โรงแรม", 
            img: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=600&q=80",
            roles: ["ผู้บริหารโรงแรม", "ลูกค้า", "พนักงานต้อนรับ", "พนักงานแม่บ้าน", "แคชเชียร์", "พนักงานขนของ"]
        },
        { 
            place: "สวนสัตว์น้ำ", 
            img: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?auto=format&fit=crop&w=600&q=80",
            roles: ["ผู้ดูแลสัตว์น้ำ", "นักท่องเที่ยว", "นักวิจัย", "ผู้อำนวยการ", "พนักงานขายตั๋ว", "ยามรักษาความปลอดภัย", "พนักงานขายไอศครีม"]
        },
        { 
            place: "ร้านเล่นเกม", 
            img: "https://images.unsplash.com/photo-1538481143235-5d8eb90cbbb1?auto=format&fit=crop&w=600&q=80",
            roles: ["พนักงาน", "ผู้เล่น", "ผู้จัดการ", "วิศวกรบำรุงคอม", "เจ้าของร้าน", "ผู้เล่นมือใหม่", "คนขายของว่าง"]
        },
        { 
            place: "ฟาร์ม", 
            img: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=600&q=80",
            roles: ["ชาวนา", "คนเลี้ยงสัตว์", "คนเก็บเกี่ยว", "พ่อค้า", "นักท่องเที่ยว", "ผู้จัดการฟาร์ม"]
        },
        { 
            place: "สวนน้ำ", 
            img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80",
            roles: ["ผู้จัดการสวนน้ำ", "พนักงานขายตั๋ว", "นักท่องเที่ยว", "ผู้ดูแลความปลอดภัย", "พนักงานบำรุงรักษา", "ครูสอนว่ายน้ำ"]
        },
        { 
            place: "ธนาคาร", 
            img: "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=600&q=80",
            roles: ["ผู้จัดการธนาคาร", "พนักงานจัดการเอกสาร", "ลูกค้า", "พนักงานรักษาความปลอดภัย", "พนักงานประกัน", "พนักงานจัดการหนี้สิน"]
        }

    ];

    let totalPlayers = 0;
    let currentPlayer = 0;
    let spyId = 0;
    let selectedPlace = {};
    let availableRoles = [];
    let isRevealing = false; // สถานะว่ากำลังเปิดดูบทบาทอยู่หรือป่าว
    let playerRoles = []; // เพิ่ม: เก็บบทของแต่ละคน (รวม Spy)

    function startGame() {
        totalPlayers = parseInt(document.getElementById("player-count").value);
        if (!Number.isInteger(totalPlayers) || totalPlayers < 3) { alert("เล่นน้อยไป! ขอ 3 คนขึ้นไปครับ"); return; }

        // เซ็ตสถานะ
        currentPlayer = 0;
        isRevealing = false;
        spyId = Math.floor(Math.random() * totalPlayers);
        let randPlaceIndex = Math.floor(Math.random() * gameData.length);
        selectedPlace = gameData[randPlaceIndex];

        let cleanRoles = [...new Set(selectedPlace.roles.map(r => (r || "").trim()).filter(r => r !== ""))];

        playerRoles = new Array(totalPlayers).fill("ชาวบ้าน");
        let nonSpyIndexes = [...Array(totalPlayers).keys()].filter(i => i !== spyId);
        
        function shuffle(arr){ for(let i=arr.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]];} return arr; }
        let shuffledRoles = shuffle([...cleanRoles]);
        nonSpyIndexes.forEach((pIdx, idx) => {
            playerRoles[pIdx] = shuffledRoles[idx] || "ชาวบ้าน";
        });

        document.getElementById("setup-screen").style.display = "none";
        document.getElementById("game-screen").style.display = "block";
        
        // --- 🔥 เพิ่มบรรทัดนี้: ซ่อนกล่องความลับก่อนเริ่มเกม ---
        document.getElementById("secret-card").style.display = "none"; 
        
        document.getElementById("action-btn").innerText = "👁️ กดเพื่อดูบทบาท";
        document.getElementById("action-btn").style.backgroundColor = "#2196F3";
        updateScreenText();
    }

    function handleButtonClick() {
        let secretCard = document.getElementById("secret-card");
        let btn = document.getElementById("action-btn");
        let statusText = document.getElementById("status-text");

        if (!isRevealing) {
            // --- จังหวะเปิดดูบท ---
            revealRole();
            
            // 🔥 สั่งโชว์กล่อง (ใช้ flex เพราะใน CSS คุณตั้งเป็น flex)
            secretCard.style.display = "flex"; 

            btn.innerText = "✅ จำได้แล้ว (ส่งต่อ)";
            btn.style.backgroundColor = "#4caf50"; 
            statusText.innerText = "ผู้เล่นคนที่ " + (currentPlayer + 1);
            isRevealing = true; 
        } else {
            // --- จังหวะส่งต่อ (ปิดบท) ---
            isRevealing = false; 
            currentPlayer++;

            if (currentPlayer >= totalPlayers) {
                finishGame();
            } else {
                // 🔥 สั่งซ่อนกล่อง (กรอบสี่เหลี่ยมจะหายไป)
                secretCard.style.display = "none";

                // รีเซ็ตค่าต่างๆ (เผื่อไว้)
                document.getElementById("role-display").innerText = ""; 
                document.getElementById("place-display").innerText = "";
                document.getElementById("role-display").classList.remove("spy-text");
                document.getElementById("place-img").style.display = "none";
                
                btn.innerText = "👁️ กดเพื่อดูบทบาท";
                btn.style.backgroundColor = "#2196F3"; 
                statusText.innerText = "ส่งมือถือให้ผู้เล่นคนที่ " + (currentPlayer + 1);
            }
        }
    }
    // --- 🔥 ไฮไลท์: ฟังก์ชันโชว์รูปและบทบาท ---
    function revealRole() {
        let roleText = "";
        let placeText = "";
        let roleDisplay = document.getElementById("role-display");
        let placeImg = document.getElementById("place-img");

        if (currentPlayer === spyId) {
            roleText = "🤫 คุณคือ SPY !!!";
            placeText = "ภารกิจ: เนียนให้ได้ และทายสถานที่ให้ถูก!";
            roleDisplay.classList.add("spy-text");
            placeImg.style.display = "none";
        } else {
            roleDisplay.classList.remove("spy-text");
            roleText = playerRoles[currentPlayer] || "ชาวบ้าน";
            placeText = "สถานที่: " + selectedPlace.place;
            placeImg.src = selectedPlace.img;
            placeImg.style.display = "block";
        }

        document.getElementById("role-display").innerText = roleText;
        document.getElementById("place-display").innerText = placeText;
    }

    function finishGame() {
        // แสดงผู้เป็น Spy และสถานที่ที่ใช้
        let allImagesHtml = "";
        gameData.forEach(item => {
            allImagesHtml += `
                <div style="width: 150px; margin: 15px; background: #2a2a2a; padding: 12px; border-radius: 15px; border: 2px solid #ffffff; box-shadow: 0 8px 16px rgba(0,0,0,0.3);">
                    <img src="${item.img}" style="width: 100%; height: 100px; object-fit: cover; border-radius: 10px; border: 1px solid #555;">
                    <div style="font-size: 20px; font-weight: bold; margin-top: 12px; color: #fff; text-shadow: 1px 1px 2px black;">
                        ${item.place}
                    </div>
                </div>
            `;
        });

        // ไม่แสดง Spy หรือสถานที่ที่เล่นในหน้าสุดท้าย
        document.getElementById("game-screen").innerHTML = `
            <h2>🎉 แจกบทครบทุกคนแล้ว!</h2>
            <p style="color: #ffffff; margin-bottom: 10px;">@จัดทำโดย Pondgto </p>
            <button onclick="location.reload()" style="background-color: #ff5252; margin-bottom: 20px; padding: 15px 40px; font-size: 20px;">🔄 เล่นรอบใหม่</button>
           <div style="display: flex; flex-wrap: wrap; justify-content: center; padding-bottom: 50px;">
                ${allImagesHtml}
            </div>
        `;
    }

    function updateScreenText() {
        document.getElementById("status-text").innerText = "ส่งมือถือให้ผู้เล่นคนที่ " + (currentPlayer + 1);
    }

    // เพิ่ม event: กด Enter ในช่องจำนวนผู้เล่นก็เริ่มได้
    document.getElementById("player-count").addEventListener("keydown", function(e){
        if(e.key === "Enter") startGame();
    });