// ===== حماية الصفحة (اختياري) =====
if (localStorage.getItem("loggedIn") !== "true") {
  window.location.href = "../login/login.html";
}

// ===== عرض المفضلة =====
const favContainer = document.getElementById("favoritesContainer");
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

if (favContainer) {
  if (favorites.length === 0) {
    favContainer.innerHTML = "<p style='text-align:center'>لا يوجد تصاميم في المفضلة 🤍</p>";
  }

  favorites.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = "design-card";

    card.innerHTML = `
      <div class="designer-info">
        <div class="designer-details">
          <h3>${item.name || "مصمم"}</h3>
        </div>
      </div>

      <div class="design-img-container">
        <img src="${item.img}" class="design-img">
      </div>

      <div class="actions">
        <div>
          <button class="action-btn send-btn">📤</button>
          <p>إرسال</p>
        </div>
        <div>
          <button class="action-btn delete-btn" data-index="${index}">🗑️</button>
          <p>حذف</p>
        </div>
      </div>
    `;

    favContainer.appendChild(card);
  });
}

// ===== أحداث الأزرار =====
document.addEventListener("click", (e) => {

  // إرسال واتساب
  if (e.target.classList.contains("send-btn")) {
    const msg = encodeURIComponent("مرحبا");
    window.open(`https://wa.me/201027524168?text=${msg}`, "_blank");
  }

  // حذف من المفضلة
  if (e.target.classList.contains("delete-btn")) {
    const index = e.target.dataset.index;
    favorites.splice(index, 1);
    localStorage.setItem("favorites", JSON.stringify(favorites));
    location.reload();
  }
});