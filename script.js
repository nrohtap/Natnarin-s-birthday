// ปิด popup
function toggleMusic() {
  if (!isPlaying) {
    player.playVideo();
    player.unMute();
    document.getElementById("play").innerText = "play";
    isPlaying = true;
    document.getElementById("popup").style.display = "none";
    document.querySelector(".password").style.display = "block";
  }
}

let player;
let isPlaying = false;

// โหลด YouTube API
let tag = document.createElement('script');
tag.src = "https://www.youtube.com/iframe_api";
document.body.appendChild(tag);

// สร้าง player
function onYouTubeIframeAPIReady() {
    player = new YT.Player('player', {
        height: '1',
        width: '1',
        videoId: 'SdIEjgvid5s', // 👈 ใส่ ID เพลง
        playerVars: {
            autoplay: 0,
            loop: 1,
            playlist: 'SdIEjgvid5s',
            playsinline: 1
        }
    });
}

// password
let password = "";
const maxLength = 6;

function num(n) {
  console.log(n);
  if (password.length < maxLength) {
    password += n;
    updateDisplay();

    document.querySelectorAll(".number")[password.length - 1]
      .classList.add("active");
  }

  if (password.length === maxLength) {
    setTimeout(() => {

      if (password === "270604") {

        document.querySelector(".password").style.display = "none";

        const birthday = document.getElementById("birthday");
        const message = document.getElementById("message");

        // แสดง birthday
        birthday.style.display = "flex";

        setTimeout(() => {
          birthday.style.opacity = "1";
        }, 100);

        // ⏳ รอ 10 วิ
        setTimeout(() => {

          // fade out
          birthday.style.opacity = "0";

          // ⏳ รอ fade เสร็จ
          setTimeout(() => {

            birthday.style.display = "none";

            // ✅ โชว์ message หลังจาก birthday หายจริง ๆ
            message.style.display = "flex";

          }, 2000);

        }, 2000);
      }
      else {
        document.querySelector(".password").classList.add("shake");
        setTimeout(() => {
          document.querySelector(".password").classList.remove("shake");
        }, 300);

        password = "";
        updateDisplay();

        document.querySelectorAll(".number").forEach(n => {
          n.classList.remove("active");
        });
      }

    }, 500);
  }
}

function clearPass() {
  password = "";
  updateDisplay();
}

// อัปเดตตัวเลข
function updateDisplay() {
  const dots = document.querySelectorAll(".number");

  dots.forEach((dot, index) => {
    if (index < password.length) {
      dot.textContent = password[index];
    } else {
      dot.textContent = "";
    }
  });
}

function closePage() {
  document.getElementById("message").style.display = "none";
  document.getElementById("frame1").style.display = "flex";
}

function updateClock() {
    const now = new Date();

    // เวลา
    const time = now.toLocaleTimeString('en-EN', {
        hour: '2-digit',
        minute: '2-digit'
    });

    // วัน + วันที่
    const date = now.toLocaleDateString('en-EN', {
        weekday: 'long',
        day: 'numeric',
        month: 'long'
    });

    document.querySelectorAll(".time").forEach(el => el.innerText = time);
    document.querySelectorAll(".date").forEach(el => el.innerText = date);
}

setInterval(updateClock, 1000);
updateClock();

function Blowcake() {
  document.getElementById("frame1").style.display = "none";
  document.getElementById("frame3").style.display = "flex";
}

function Notblow() {
  document.getElementById("frame1").style.display = "none";
  document.getElementById("frame2").style.display = "flex";
}