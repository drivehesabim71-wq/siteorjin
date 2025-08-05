// Sayfa yüklendiğinde animasyonları başlat
document.addEventListener("DOMContentLoaded", () => {
    // Fade-in animasyonu
    document.querySelectorAll(".fade-in").forEach((el, index) => {
        setTimeout(() => {
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
            el.style.transition = "all 0.8s ease";
        }, index * 300);
    });

    // Slide-up animasyonu
    document.querySelectorAll(".slide-up").forEach((el, index) => {
        setTimeout(() => {
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
            el.style.transition = "all 1s ease";
        }, index * 400);
    });
});

// Modal kontrolü
const rezBtn = document.getElementById("rezBtn");
const modal = document.getElementById("rezModal");
const closeBtn = document.querySelector(".close");
const onayBtn = document.getElementById("onayBtn");
const otelSec = document.getElementById("otelSec");

// "Hemen Rezervasyon Yap" butonu → Modal aç
rezBtn.addEventListener("click", (e) => {
    e.preventDefault();
    modal.style.display = "block";
});

// Kapatma butonu → Modal kapat
closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
});

// Modal dışına tıklayınca kapat
window.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
    }
});

// Onay butonu → Rezervasyon mesajı
onayBtn.addEventListener("click", () => {
    if (otelSec.value === "") {
        alert("Lütfen bir otel seçin!");
    } else {
        // Modal kapat
        modal.style.display = "none";

        // Onay mesajı kutusu oluştur
        const confirmBox = document.createElement("div");
        confirmBox.classList.add("confirm-box");
        confirmBox.innerText = `✅ Rezervasyonunuz "${otelSec.value}" için alınmıştır. Teşekkür ederiz!`;

        // Body içine ekle
        document.body.appendChild(confirmBox);

        // 3 saniye sonra kutuyu kaldır
        setTimeout(() => {
            confirmBox.remove();
        }, 3000);
    }
});
