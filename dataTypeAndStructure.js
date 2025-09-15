const nama = "Syahiid";
console.log("Tipe data dari nama: " + typeof nama); // string

let umur = 30;
console.log("Tipe data dari umur: " + typeof umur); // number

console.log("Tipe data dari 1 + '2' " + typeof (1 + '2')); // string (apapun yang ditambah string akan jadi string)


const objectManusia1 = {
    nama: "Syahiid",
    umur: 30,
    bersuara: function bersuara() {
        console.log("Halo teman-teman");
    }
}
console.log("Tipe data dari objectManusia1 " + typeof objectManusia1); //object
console.log("Tipe data dari objectManusia1.bersuara " + typeof objectManusia1.bersuara); //function

objectManusia1.bersuara()

// ada null ada undefined

