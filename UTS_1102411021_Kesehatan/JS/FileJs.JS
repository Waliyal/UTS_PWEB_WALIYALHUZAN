// Validasi Form
document.getElementById("formKontak").addEventListener("submit", function(e){
    e.preventDefault();

    let nama = document.getElementById("nama").value.trim();
    let hp = document.getElementById("hp").value.trim();
    let email = document.getElementById("email").value.trim();
    let pesan = document.getElementById("pesan").value.trim();

    if(nama === "" || hp === "" || email === "" || pesan === ""){
        alert("Semua field harus diisi!");
        return; // STOP di sini
    } 
    
    alert("Pesan berhasil dikirim!");

    // pindah ke beranda
    window.location.href = "#home";

    // reset form (biar kosong lagi)
    document.getElementById("formKontak").reset();
});

alert("Selamat datang di HealthyCare! Kami menyediakan informasi kesehatan terpercaya untuk Anda.");
confirm("Apakah Anda ingin menjelajahi fitur-fitur kami?") ? alert("Silakan jelajahi dan temukan informasi kesehatan yang Anda butuhkan!"): null;

// Efek Scrol Navbar
window.addEventListener("scroll", function() {
    let navbar = document.getElementById("navbar");

    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});

// Efek ketikan
const words = ["Websitee", "Healthyy", "Medicall", "Wellnesss"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeLoop() {
    const currentWord = words[wordIndex];
    const typingElement = document.getElementById("typing");

    if (isDeleting) {
        typingElement.innerHTML = currentWord.substring(0, charIndex--);
    } else {
        typingElement.innerHTML = currentWord.substring(0, charIndex++);
    }

    let speed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentWord.length) {
        speed = 2000; // pause setelah selesai ngetik
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        speed = 500; // jeda sebelum kata baru
    }

    setTimeout(typeLoop, speed);
}

window.onload = typeLoop;