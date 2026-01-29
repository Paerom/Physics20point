// ================== Quiz ==================
function submitQuiz() {
  let score = 0;
  const total = 10;

  for (let i = 1; i <= total; i++) {
    const answers = document.getElementsByName(`q${i}`);
    const card = answers[0].closest(".card");
    const explain = card.querySelector(".explain");

    let answered = false;
    let correct = false;
    let correctText = "";

    answers.forEach(ans => {
      if (ans.checked) {
        answered = true;
        if (ans.value === "1") correct = true;
      }
      if (ans.value === "1") {
        correctText = ans.parentElement.textContent.trim();
      }
      ans.disabled = true; // ล็อกคำตอบ
    });

    // ถ้าไม่ตอบครบ → แสดงข้อความในข้อสอบ (ไม่ใช้ alert)
    if (!answered) {
      explain.textContent = "❗ กรุณาเลือกคำตอบ";
      explain.style.color = "orange";
      card.classList.add("warn");
      return;
    }

    // ตรวจคำตอบ
    if (correct) {
      score++;
      explain.textContent = "✔ ตอบถูก";
      explain.style.color = "green";
      card.classList.add("correct");
    } else {
      explain.innerHTML = `✘ ตอบผิด <br> เฉลย: <b>${correctText}</b>`;
      explain.style.color = "red";
      card.classList.add("wrong");
    }
  }

  // แสดงผลรวม
  const percent = Math.round((score / total) * 100);
  const result = document.getElementById("result");

  result.innerHTML = `
    <h2>📊 ผลคะแนน</h2>
    <p>ได้ <b>${score}</b> / ${total} คะแนน</p>
    <p>คิดเป็น <b>${percent}%</b></p>
    <p>${getFeedback(percent)}</p>
  `;
  result.classList.add("show-result");
}

// ================== Feedback ==================
function getFeedback(percent) {
  if (percent >= 80) return "🏆 ยอดเยี่ยมมาก";
  if (percent >= 70) return "👍 ดีมาก";
  if (percent >= 60) return "🙂 ผ่าน";
  return "📖 ควรทบทวนบทเรียนอีกครั้ง";
}

// ================== Card Animation ==================
const cards = document.querySelectorAll('.card');

function revealCards() {
  cards.forEach(card => {
    const cardTop = card.getBoundingClientRect().top;
    const screenHeight = window.innerHeight;

    if (cardTop < screenHeight - 80) {
      card.classList.add('show');
    }
  });
}

window.addEventListener('scroll', revealCards);
window.addEventListener('load', revealCards);
