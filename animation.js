 // Animasi awal halaman
gsap.from("h1", {
    opacity: 0,
    y: -50,
    duration: 1
});

gsap.from("p", {
    opacity: 0,
    duration: 1,
    delay: 0.5
});

gsap.from("#lingkaran", {
    scale: 0,
    duration: 1,
    delay: 1
});

gsap.from("#tombol", {
    opacity: 0,
    duration: 1,
    delay: 1.5
});

// Fitur lingkaran membesar dan mengecil saat tombol diklik
document.getElementById("tombol").addEventListener("click", function() {

    gsap.timeline()
        .to("#lingkaran", {
            scale: 1.5,
            duration: 0.5
        })
        .to("#lingkaran", {
            scale: 0.7,
            duration: 0.5
        })
        .to("#lingkaran", {
            scale: 1,
            duration: 0.5
        });

});
