// ===== حماية الصفحة =====  
if (localStorage.getItem("loggedIn") !== "true") {  
  window.location.href = "../login/login.html";  
}  

// ===== عرض الاسم =====  
document.getElementById("userName").innerText = localStorage.getItem("username") || "المستخدم";  

// ===== رفع صورة التصميم =====
const designInput = document.getElementById("designInput");
let selectedDesign = null;

designInput.addEventListener("change", () => {
  const file = designInput.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    selectedDesign = reader.result;
    localStorage.setItem("uploadedDesign", reader.result); // حفظ مؤقت
  };
  reader.readAsDataURL(file);
});

// ===== نشر =====  
document.getElementById("publishBtn").addEventListener("click", () => {  
  const password = prompt("اكتب باسورد النشر");  

  if (password !== "3524") {  
    alert("باسورد غلط ");  
    return;  
  }  

  if (!selectedDesign) {  
    alert("مفيش تصميم مرفوع");  
    return;  
  }  

  const posts = JSON.parse(localStorage.getItem("posts")) || [];  

  posts.unshift({  
    designerName: localStorage.getItem("username"),  
    designerJob: "Web Designer",  
    designerImg: localStorage.getItem("profileImage") || "../images/profile.jpg",  
    designImg: selectedDesign // استخدم الصورة الجديدة
  });  

  localStorage.setItem("posts", JSON.stringify(posts));  

  alert("تم النشر بنجاح ");  
  window.location.href = "../index.html";  
});

// ===== عرض المنشورات داخل البروفايل =====
const postsContainer = document.getElementById("postsContainer");
const posts = JSON.parse(localStorage.getItem("posts")) || [];

posts.forEach((post) => {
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
      <div>
        <button class="action-btn fav-btn">🤍</button>
      </div>
      <div>
        <button class="action-btn send-btn">📤</button>
      </div>
      <div>
        <button class="action-btn delete-btn">🗑️</button>
      </div>
    </div>
  `;

  postsContainer.appendChild(card);
});

// ===== أحداث الأزرار =====
document.addEventListener("click", (e) => {
  const card = e.target.closest(".design-card");
  if (!card) return;

  const img = card.querySelector(".design-img").src;
  const name = card.querySelector(".designer-details h3").innerText;

  // مفضل
  if (e.target.classList.contains("fav-btn")) {
    e.target.classList.toggle("active");
    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
    const exists = favorites.find(item => item.img === img);
    if (exists) {
      favorites = favorites.filter(item => item.img !== img);
    } else {
      favorites.push({ img, name });
    }
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }

// إرسال واتساب
if (e.target.classList.contains("send-btn")) {
  const msg = encodeURIComponent("مرحبا");

  localStorage.setItem("whatsappSent", "true");

  window.open(`https://wa.me/201027524168?text=${msg}`, "_blank");
}


  // حذف المنشور
if (e.target.classList.contains("delete-btn")) {

  const password = prompt("اكتب باسورد الحذف");

  if (password !== "3524") {
    alert("باسورد غلط ");
    return;
  }

  let allPosts = JSON.parse(localStorage.getItem("posts")) || [];
  allPosts = allPosts.filter(p => p.designImg !== img);
  localStorage.setItem("posts", JSON.stringify(allPosts));

  card.remove();
  alert("تم حذف المنشور ");
}

  // عرض التصميم
  if (e.target.classList.contains("view-btn")) {
    window.location.href = "../design/design.html";
  }
});