// ========== SIGN UP ==========
function registrar() {
  const nombres = document.getElementById("nombres").value.trim();
  const apellidos = document.getElementById("apellidos").value.trim();
  const email = document.getElementById("email").value.trim();
  const telefono = document.getElementById("telefono").value.trim();
  let usuario = document.getElementById("nuevoUsuario").value.trim().toLowerCase();
  const clave = document.getElementById("nuevaClave").value.trim();
  const clave2 = document.getElementById("confirmarClave")
    ? document.getElementById("confirmarClave").value.trim()
    : clave;

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const telRegex = /^[0-9]{7,10}$/;

  if (!nombres || !apellidos || !email || !telefono || !usuario || !clave) {
    alert("⚠️ Todos los campos son obligatorios");
    return;
  }
  if (!emailRegex.test(email)) {
    alert("⚠️ Correo electrónico no válido");
    return;
  }
  if (!telRegex.test(telefono)) {
    alert("⚠️ Teléfono no válido (7 a 10 dígitos)");
    return;
  }
  if (clave !== clave2) {
    alert("⚠️ Las contraseñas no coinciden");
    return;
  }

  if (localStorage.getItem(usuario)) {
    alert("⚠️ El usuario ya existe. Elige otro.");
    return;
  }

  const userData = { nombres, apellidos, email, telefono, usuario, clave };
  localStorage.setItem(usuario, JSON.stringify(userData));

  console.log("✅ Usuario registrado:", userData);
  alert(`✅ Registro exitoso\nUsuario: ${usuario}`);
  localStorage.setItem("sesionActiva", usuario);

  location.href = "index.html";
}

// ========== LOG IN ==========
function login() {
  const usuarioEl = document.getElementById("usuario");
  const claveEl = document.getElementById("clave");
  if (!usuarioEl || !claveEl) return;

  let usuario = usuarioEl.value.trim().toLowerCase();
  const clave = claveEl.value.trim();

  console.log("👉 Intento de inicio de sesión con:", usuario);

  const storedUser = localStorage.getItem(usuario);
  if (!storedUser) {
    alert("❌ Usuario no encontrado. Regístrate primero.");
    return;
  }

  const userData = JSON.parse(storedUser);

  if (userData.clave === clave) {
    alert("✅ Inicio de sesión exitoso. Bienvenido " + userData.nombres);
    console.log("✅ Usuario autenticado:", userData);
    localStorage.setItem("sesionActiva", usuario);
    location.href = "index.html";
  } else {
    alert("❌ Contraseña incorrecta");
    console.warn("❌ Contraseña incorrecta para usuario:", usuario);
  }
}

// ========== LOG OUT ==========
function logout() {
  localStorage.removeItem("sesionActiva");
  console.log("👋 Sesión cerrada");
  alert("👋 Sesión cerrada");
  location.href = "admin.html";
}

// ========== MENÚ ==========
function actualizarMenu() {
  const sesion = localStorage.getItem("sesionActiva");

  const adminTab = document.getElementById("tab-admin");
  const signupTab = document.getElementById("tab-signup");
  const logoutTab = document.getElementById("tab-logout");

  if (sesion) {
    if (adminTab) adminTab.style.display = "none";
    if (signupTab) signupTab.style.display = "none";
    if (logoutTab) logoutTab.style.display = "inline-block";
  } else {
    if (adminTab) adminTab.style.display = "inline-block";
    if (signupTab) signupTab.style.display = "inline-block";
    if (logoutTab) logoutTab.style.display = "none";
  }
}

// ========== BUSCAR ==========
function buscar() {
  const s = document.getElementById("search");
  if (!s) return;
  const query = s.value.toLowerCase().trim();

  console.log("🔎 Búsqueda:", query);

  // Filtrar noticias (artículos)
  const noticias = document.querySelectorAll(".noticias article");
  noticias.forEach(noticia => {
    const texto = noticia.innerText.toLowerCase();
    noticia.style.display = texto.includes(query) ? "" : "none";
  });

  // Filtrar enlaces de la tabla
  const enlaces = document.querySelectorAll(".tabla-links a");
  enlaces.forEach(link => {
    const texto = link.innerText.toLowerCase();
    const parent = link.closest("li") || link.closest("td");
    if (parent) {
      parent.style.display = texto.includes(query) ? "" : "none";
    }
  });
}

// ========== TABS MISION / VISION / EQUIPO ==========
function activarTabs() {
  const tabs = document.querySelectorAll(".mv-tab");
  const cards = document.querySelectorAll(".mv-card");

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      cards.forEach(c => c.classList.remove("active"));

      tab.classList.add("active");
      const targetId = tab.dataset.target;
      const targetCard = document.getElementById(targetId);
      if (targetCard) targetCard.classList.add("active");
    });
  });
}

// ========== INICIALIZACIÓN ==========
document.addEventListener("DOMContentLoaded", () => {
  // Conectar botones
  const btnSearch = document.getElementById("btn-search");
  if (btnSearch) btnSearch.addEventListener("click", buscar);

  const btnLogin = document.getElementById("btn-login");
  if (btnLogin) btnLogin.addEventListener("click", login);

  const btnSignup = document.getElementById("btn-signup");
  if (btnSignup) btnSignup.addEventListener("click", registrar);

  const btnLogout = document.getElementById("btn-logout");
  if (btnLogout) btnLogout.addEventListener("click", logout);

  // Tabs
  activarTabs();

  // Menú
  actualizarMenu();
});
