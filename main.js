// ================== التنقل ==================
document.getElementById("loginBtn")?.addEventListener("click", () => {
  window.location.href = "login/login.html";
});

document.getElementById("profileIcon")?.addEventListener("click", () => {
  window.location.href = "profile/profile.html";
});

document.getElementById("homeBtn")?.addEventListener("click", () => {
  window.location.href = "index.html";
});

document.getElementById("favPageBtn")?.addEventListener("click", () => {
  window.location.href = "favorite/favorite.html";
});

document.getElementById("profileBtn")?.addEventListener("click", () => {
  window.location.href = "profile/profile.html";
});

// ================== عرض المنشورات ==================
const designsContainer = document.getElementById("designsContainer");

if (designsContainer) {
  const posts = JSON.parse(localStorage.getItem("posts")) || [];

  posts.forEach((post, index) => {
    const card = document.createElement("div");
    card.className = "design-card";

    card.innerHTML = `
      <div class="designer-info">
        <img src="${post.designerImg}" alt="">
        <div class="designer-details">
          <h3>${post.designerName}</h3>
          <p>${post.designerJob}</p>
        </div>
      </div>

      <div class="design-img-container">
        <img src="${post.designImg}" class="design-img">
        <div class="design-overlay">
          <button class="view-btn">عرض التصميم</button>
        </div>
      </div>

      <div class="actions">
        <button class="action-btn fav-btn">🤍<br><small>مفضل</small></button>
        <button class="action-btn send-btn">📤<br><small>إرسال</small></button>
        <button class="action-btn delete-btn" data-index="${index}">🗑️<br><small>حذف</small></button>
      </div>
    `;

    designsContainer.appendChild(card);
  });
}

// ================== أحداث الأزرار (بعد الإنشاء) ==================
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("view-btn")) {
    window.location.href = "design/design.html";
  }

  if (e.target.classList.contains("fav-btn")) {
    const btn = e.target;
    btn.classList.toggle("active");
    const card = btn.closest(".design-card");
    const img = card.querySelector(".design-img").src;
    const name = card.querySelector(".designer-details h3").innerText;

    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
    const exists = favorites.find(item => item.img === img);
    if (exists) favorites = favorites.filter(item => item.img !== img);
    else favorites.push({ img, name });
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }



// إرسال واتساب
if (e.target.classList.contains("send-btn")) {
  const msg = encodeURIComponent("مرحبا");

  localStorage.setItem("whatsappSent", "true");

  window.open(`https://wa.me/201027524168?text=${msg}`, "_blank");
}


if (e.target.classList.contains("delete-btn")) {

  const password = prompt("اكتب باسورد الحذف");

  if (password !== "3524") {
    alert("باسورد غلط ");
    return;
  }

  const card = e.target.closest(".design-card");
  const img = card.querySelector(".design-img").src;

  let posts = JSON.parse(localStorage.getItem("posts")) || [];
  posts = posts.filter(p => p.designImg !== img);
  localStorage.setItem("posts", JSON.stringify(posts));

  card.remove();
  alert("تم حذف المنشور ");
}
});

// ================== اسم المستخدم ==================
const username = localStorage.getItem("username");
const loggedIn = localStorage.getItem("loggedIn");
const usernameDisplay = document.getElementById("usernameDisplay");
const loginBtn = document.getElementById("loginBtn");

if (loggedIn === "true" && username && usernameDisplay) {
  usernameDisplay.textContent = username;
  if (loginBtn) loginBtn.style.display = "none";
}