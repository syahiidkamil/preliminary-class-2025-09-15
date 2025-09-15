const rakPiringArray = ["piring a", "piring b", "piring c", "piring d"]

console.log(typeof rakPiringArray); // typeof untuk output tipe data adalah object

// karena array adalah struktur data, karena javascript adanya tipe data object

const piringA = rakPiringArray[0];
const piringB = rakPiringArray[1];
const piringC = rakPiringArray[2];
const piringD = rakPiringArray[3];

console.log("piringA", piringA);
console.log("piringB", piringB);
console.log("piringC", piringC);
console.log("piringD", piringD);

console.log("rakPiringArray", rakPiringArray);

rakPiringArray[2] = "Ditimpa";

console.log("rakPiringArray", rakPiringArray);

rakPiringArray.push("piring e")

console.log("rakPiringArray", rakPiringArray);

rakPiringArray.pop() // data terakhir dari array diambil lagi

console.log("rakPiringArray", rakPiringArray);

console.log("rakPiringArray.length", rakPiringArray.length); // ada berapa banyak data sih?
