// Computational Thinking, gampangnya itu adalah Berfikir Seperti Komputer, yang jalanin instruksi langkah demi langkah, step by step

// let i kan deklarasi variable
// i = 1 assing variable
// let i = 1;
let i; // deklrasi
i = 1; // assign nilai ke variabl
for (;;) {
    // console.log("Do");
    
    if (i <= 3) {
        console.log("Hello");
    } else {
        break;
    }

    i = i + 1; //biar sometime, suatu ketika nanti itu masuk ke break

    // iterasi looping ke 1
    // i = 1 + 1
    // i = 2
}

for (let i = 1; i <= 3; i=i + 1) {
   console.log("Hello");
}


for (let i = 1; i <= 100; i=i + 1) {
   console.log("Hello");
}

for (let i = 5; i > 0; i= i - 1) {
   console.log("Hello: " + i);
}

// looping adalah otomatisasi sesuatu yang berulang
console.log("hello");
console.log("hello");
console.log("hello");
console.log("hello");
console.log("hello");
console.log("hello");
console.log("hello");
console.log("hello");
console.log("hello");
console.log("hello");
console.log("hello");
console.log("hello");
console.log("hello");
console.log("hello");
console.log("hello");
console.log("hello");
console.log("hello");
console.log("hello");
console.log("hello");
console.log("hello");
console.log("hello");
console.log("hello");
console.log("hello");
console.log("hello");

for (let i = 0; i <= 23; i=i+1) {
    // console.log("jam", i);
    for (let j = 0; j <= 59; j=j+1) {
        // console.log("menit", j);

        let displayJamDanMenit = ""
        // jam
        if (i < 10) {
            displayJamDanMenit += "0";
        }
        displayJamDanMenit += i;

        // pemisah
        displayJamDanMenit += ":"

        // menit
        if (j<10) {
            displayJamDanMenit += "0";
        }
        displayJamDanMenit += j;

        console.log(displayJamDanMenit);
    }
}

// HH:MM

// aktual saat ini
// saat ini itu lognya adalah "1:3"

// ekspektasi
// yang saya mau lognya adalah "01:03"
