// 1. Script Fade-in saat Scroll (Punya kamu)
const cards = document.querySelectorAll('.card');

window.addEventListener('scroll', () => {
    cards.forEach(card => {
        const pos = card.getBoundingClientRect().top;
        if (pos < window.innerHeight - 100) {
            // Pastikan di CSS .card ada opacity awal: 0 biar efeknya jalan
            card.style.opacity = 1; 
            card.style.transform = "translateY(0)";
        }
    });
});

// Mata Beruang Ngikutin Mouse (Baru)
const pupils = document.querySelectorAll('.pupil');

document.addEventListener('mousemove', (e) => {
    pupils.forEach((pupil) => {
        const rect = pupil.getBoundingClientRect();
        const x = (rect.left + rect.right) / 2;
        const y = (rect.top + rect.bottom) / 2;

        const xMove = (e.clientX - x) / 10; // Angka makin besar = gerak makin dikit
        const yMove = (e.clientY - y) / 10;

        // Batasi pergerakan biar pupil gak keluar mata (maksimal 7px)
        const limit = 3;
        const xFinal = Math.min(limit, Math.max(-limit, xMove));
        const yFinal = Math.min(limit, Math.max(-limit, yMove));

        pupil.style.transform = `translate(${xFinal}px, ${yFinal}px)`;
    });
});

if (body.classList.contains("dark-mode")) {
    body.classList.remove("dark-mode"); // Kalau ada, hapus
} else {
    body.classList.add("dark-mode");    // Kalau gak ada, tambah
}