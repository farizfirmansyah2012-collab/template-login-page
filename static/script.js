// =====================================================
// 3D LOGIN CARD
//
// Efek kartu mengikuti arah mouse.
//
// Pengaturan yang bisa diubah:
// - 18  = tingkat kemiringan kartu.
// - 1000px = perspektif 3D.
// - translateY = efek kartu sedikit terangkat.
// =====================================================

const card = document.querySelector(".login-container");

card.addEventListener("mousemove", (e) => {

    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateY = ((x / rect.width) - 0.5) * 18;
    const rotateX = -((y / rect.height) - 0.5) * 18;

    card.style.transform = `
        perspective(1000px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        translateY(-3px)
    `;

    // Posisi cahaya (glare)
    card.style.setProperty("--x", x + "px");
    card.style.setProperty("--y", y + "px");

});

// Saat mouse keluar, kartu kembali normal
card.addEventListener("mouseleave", () => {

    card.style.transform = `
        perspective(1000px)
        rotateX(0deg)
        rotateY(0deg)
    `;

});



// =====================================================
// METEOR SYSTEM
//
// Semua pengaturan meteor berada di bawah.
// =====================================================

const field = document.getElementById("meteorField");
const flash = document.getElementById("flash");



// =====================================================
// WARNA METEOR
//
// Tambahkan object baru jika ingin warna meteor baru.
//
// head = kepala meteor
// glow = cahaya meteor
// tail = warna ekor meteor
// =====================================================

const colors = [

{
    head:"#9ddcff",
    glow:"#3b82f6",
    tail:"linear-gradient(to left,#9ddcff,#3b82f6,transparent)"
},

{
    head:"#ffcf6a",
    glow:"#ff7b00",
    tail:"linear-gradient(to left,#ffcf6a,#ff7b00,transparent)"
},

{
    head:"#dfb3ff",
    glow:"#8b5cf6",
    tail:"linear-gradient(to left,#dfb3ff,#8b5cf6,transparent)"
},

{
    head:"#a8ffd5",
    glow:"#10b981",
    tail:"linear-gradient(to left,#a8ffd5,#10b981,transparent)"
}

];



// =====================================================
// MEMBUAT SATU METEOR
//
// Fungsi ini dipanggil otomatis.
// Tidak perlu dipanggil manual.
// =====================================================

function createMeteor(){

    const meteor = document.createElement("div");
    meteor.className = "meteor";

    // Pilih warna meteor secara acak
    const color =
        colors[Math.floor(Math.random()*colors.length)];

    // Kemungkinan meteor besar
    // 0.05 = 5% (sekitar 1 dari 20 meteor)
    const bigMeteor = Math.random() < 0.05;

    meteor.style.setProperty("--head", color.head);
    meteor.style.setProperty("--glow", color.glow);
    meteor.style.setProperty("--tail", color.tail);

    // Posisi awal meteor
    meteor.style.left =
        window.innerWidth + 100 + "px";

    meteor.style.top =
        (-150 + Math.random()*250) + "px";

    // Sudut meteor
    // Semakin besar angkanya semakin miring
    meteor.style.setProperty(
        "--angle",
        (130 + Math.random()*12) + "deg"
    );

    // Panjang meteor
    // Meteor besar otomatis lebih panjang
    meteor.style.setProperty(
        "--length",
        (
            bigMeteor
            ? 180 + Math.random()*80
            : 70 + Math.random()*70
        ) + "px"
    );

    // Jarak tempuh meteor
    meteor.style.setProperty(
        "--distance",
        (900 + Math.random()*600) + "px"
    );

    // Blur meteor
    // Semakin besar blur semakin lembut
    meteor.style.filter =
        `blur(${Math.random()*1.5}px) drop-shadow(0 0 8px ${color.glow})`;

    // =================================================
    // KECEPATAN METEOR
    //
    // Angka lebih kecil = lebih cepat
    // Angka lebih besar = lebih lambat
    // =================================================

    const duration =
        bigMeteor
        ? 1 + Math.random()*0.3
        : 0.35 + Math.random()*0.25;

    meteor.style.animation =
        `meteor ${duration}s linear forwards`;

    field.appendChild(meteor);



    // =================================================
    // FLASH
    //
    // Kilatan hanya muncul saat meteor besar lewat.
    // =================================================

    if(bigMeteor && flash){

        flash.classList.remove("show");
        void flash.offsetWidth;
        flash.classList.add("show");

    }



    // =================================================
    // SPARK / PERCIKAN
    //
    // Jumlah percikan dapat diubah.
    // Saat ini: 5 percikan.
    // =================================================

    for(let i=0;i<5;i++){

        const spark = document.createElement("div");

        spark.className = "spark";

        spark.style.left = meteor.style.left;
        spark.style.top = meteor.style.top;

        spark.style.setProperty("--head", color.head);
        spark.style.setProperty("--glow", color.glow);

        spark.style.setProperty("--rX", Math.random());
        spark.style.setProperty("--rY", Math.random());

        spark.style.animationDelay =
            (i*40)+"ms";

        field.appendChild(spark);

        spark.onanimationend = () => spark.remove();

    }

    meteor.onanimationend = () => meteor.remove();

}



// =====================================================
// SPAWN METEOR
//
// Mengatur seberapa sering meteor muncul.
//
// 2500 = waktu minimum (ms)
// 4500 = tambahan waktu acak (ms)
//
// Contoh:
//
// 1000 + Math.random()*2000
// = meteor jauh lebih sering.
//
// 5000 + Math.random()*6000
// = meteor lebih jarang.
// =====================================================

(function spawn(){

    createMeteor();

    // =================================================
    // METEOR KEMBAR
    //
    // 25% kemungkinan muncul meteor kedua.
    // Ubah 0.25 jika ingin lebih sering.
    // =================================================

    if(Math.random() < 0.25){

        setTimeout(createMeteor,150);

    }

    setTimeout(

        spawn,

        2500 + Math.random()*4500

    );

})();