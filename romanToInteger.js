const daftarRomawi = {
    I: 1,
    V: 5,
    X: 10
}

console.log("daftarRomawi.V", daftarRomawi.V); // 5

console.log("daftarRomawi['V']", daftarRomawi['V']); // 5

const angkaRomawi = "VIII"

let jumlah = 0;
for (let index = 0; index < angkaRomawi.length; index++) {
    const element = angkaRomawi[index]; // "V"
    console.log("element", element);
    
    jumlah = jumlah + daftarRomawi[element];
}

console.log("jumlah", jumlah);
