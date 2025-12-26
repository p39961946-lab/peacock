// ===== تسجيل الدخول =====
document.getElementById("loginForm")?.addEventListener("submit", function (e) {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  if (username === "" || password === "") {
    alert("اكتب الاسم والباسورد ");
    return;
  }

  // حفظ بيانات الدخول
  localStorage.setItem("loggedIn", "true");
  localStorage.setItem("username", username);

  // تحويل للرئيسية
  window.location.href = "../index.html";
});