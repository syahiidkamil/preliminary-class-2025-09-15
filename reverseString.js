// gunakan pengetahuan kalian dalam string, looping, array, tambah2 string


function kembalikanKebalikan(stringParamInput) {
    let stringKebalikan = ""
    // lanjutkan
    return stringKebalikan;
}

console.log(kembalikanKebalikan("DUKU")); // UKUD

console.log(kembalikanKebalikan("KASUR")); // RUSAK

console.log(kembalikanKebalikan("ENIGMA")); // AMGINE

console.log(kembalikanKebalikan("GEN Z")); // Z NEG

// let duku = "DUKU";

// let ukud = "";

// ukud = duku[0] + duku[1] + duku[2] + duku[3]

// ukud = ukud + duku[3]
// ukud = ukud + duku[2]
// ukud = ukud + duku[1]
// ukud = ukud + duku[0]

// console.log("ukud", ukud);

let duku = "DUKU";
let ukud = "";
// ukud = ukud + duku[3]
// ukud = ukud + duku[2]
// ukud = ukud + duku[1]
// ukud = ukud + duku[0]
for (let index = 1; index <= array.length; index = index + 1) {
    ukud = ukud + duku[array.length - index]   
}

console.log("ukud", ukud);