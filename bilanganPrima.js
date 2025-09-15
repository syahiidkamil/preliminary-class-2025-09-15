function apakahBilanganPrima(suatuAngka) {
    let hitungHabisDibagi = 0;
    for (let i = 1; i <= suatuAngka; i=i+1) {
        if (suatuAngka % i === 0) { // apakah suatuAngka habis dibagi
            hitungHabisDibagi = hitungHabisDibagi + 1;
        }
    }
    return hitungHabisDibagi === 2; // bilangan prima itu hanya habis dibagi 2x (habis dibagi 1 atau bilangan itu sendiri)
}

console.log("apakahBilanganPrima(3)", apakahBilanganPrima(3));
// 3 dibagi 1 hitungHabisDibagi +1, 3 dibagi 3 hitungHabisDibagi +1 
// hitungHabisDibagi = 2

console.log("apakahBilanganPrima(4)", apakahBilanganPrima(4));
// 3 dibagi 1 hitungHabisDibagi +1, 4 dibagi 2 hitungHabisDibagi +1, 3 dibagi 3 hitungHabisDibagi +1 
// hitungHabisDibagi = 3
// hitungHabisDibagi === 2 -> false (bukan bilangan prima)

const inputBilangan = [10, 17, 21, 19, 23, 29, 15, 30, 31, 40]

console.log("setelah disaring", inputBilangan.filter((bilangan) => {
    return apakahBilanganPrima(bilangan)
}));
