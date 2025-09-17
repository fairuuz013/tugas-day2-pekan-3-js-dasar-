const orangSukses = `{
    "nama" : "fairuuz",
    "umur" : 19,
    "hobi" : "koleksi mobil sport dan hypercars",
    "bisaNgoding" : true,
    "tempatTinggal" : ["Bekasi", "BSD", "jaksel", "NYC", "LA"],
     "Kesukaan":{
        "mobil": ["Ferrari", "Porcshe", "Lamborgini"]
    }
     
    }`  


    const namaSantri = {call :"fairuuz", jago: "ngoding" }
    const stringify = JSON.stringify(namaSantri)
    // 
    const persejson = JSON.parse(orangSukses)
    // console.log("nama dari json:",persejson.nama);
    // console.log("umur dari json", persejson.umur);
    // console.log("hobi dari json", persejson.hobi);
    // console.log("gw pasti bisa ngoding ", persejson.bisaNgoding);
    // console.log("tempat tinggal gw nich", persejson.tempatTinggal);
    // console.log("kesukaan gw biasa aja ko ", persejson.Kesukaan );

// loop 
persejson.tempatTinggal.forEach((tempat, index) => {
  // console.log(`Tempat ke-${index+1}: ${tempat}`);
});

  


const dataBenar = `{
  "nama": "fairuuz",
  "umur": 19
}`;

const dataSalah = `{
  nama: "fairuuz",
  umur: 19
}`; // ❌ salah format, key gak pake tanda kutip

function parseJson(jsonString) {
  try {
    const result = JSON.parse(jsonString);
    console.log("Hasil parse:", result);
  } catch (error) {
    console.log("Ups, ada error pas parsing JSON:", error.message);
  }
}
















///INI CALLBACK 
    // function sayhelloName(nama, callback) {
//     console.log("Hai Nama kamu, " + nama)
//     callback()
// }

// function afterHello() {
//     console.log("Terima kasih sudah menyapa")
// }

// sayhelloName("Fikri", afterHello)

// anonim
// function sapaUser(nama, callback) {
//     console.log("hai " + nama)
//     callback()
// }

// sapaUser("Aisyah", function() {
//     console.log("sampai jumpa")
// })

// callback asynchronus
function sapaUser(nama, callback) {
    // console.log("hai " + nama)
    callback()
}

// sapaUser("Aisyah", function() {
//     setTimeout(()=> {
//         // console.log("sampai jumpa")
//     }, 10000)
// })

// console.log("ini nomor 3")
    
    