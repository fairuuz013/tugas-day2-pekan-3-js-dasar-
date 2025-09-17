//soal 1
let dataSiswa = {
        nama : "rico",
        umur : 17, 
        jurusan : "IPA"
}

// console.log(" data siswa yang anomali", JSON.stringify(dataSiswa));


//soal 2 
let produkLaptop = {
    produk: "laptop",
    harga : 7500000,
    stok : 10
}

// console.log("keterangan produk " , JSON.stringify(produkLaptop));

//soal 3 
let barangBelanjaan = [
    {nama : "RTX 5090" , jumlah : 2 , harga : 41900000},
    {nama : "Monitor" , jumlah : 2 , harga : 1200000}
]
// let barang = JSON.stringify(barangBelanjaan);
// console.log(barang);

//soal 4
let dataBudi = `{"nama" : "budi ", "usia" : "21", "status": "mahasiswa"}`
let bdi = JSON.parse(dataBudi)
// console.log('Nama', bdi.nama);
// console.log('Usia budi ',bdi.usia);
// console.log("Status budi adalah",bdi.status);


//SOAL 5
let buah = `["apel", "jeruk", "pisang"]`
let buahBuah = JSON.parse(buah)
buahBuah.forEach(namaBuah=> {
    // console.log('buah:', namaBuah);
        
});

//soal 6 
let mobilStr =`{"merk": "Honda", "model": "Civic", "tahun": 2022}`
let mobil =  JSON.parse(mobilStr)
for(let key in mobil) {
    // console.log(key, ":" ,mobil [key]);
    
}

// soal 7 
// function sapaUser (nama, callback){
//     console.log('Halo ' + nama);
//     callback()
// }
// sapaUser('Fairuuz', function(){
//     console.log("Selamat Belajar JSON I can`t do it ")
// })

//soal 8 
function hitungLuas (panjang, lebar, callback ){
    let luas = panjang * lebar
    callback(luas)
}

hitungLuas(5,3, function(hasil) {
    // console.log('Hasil Hitung Luas nya ', (hasil));
})


//soal 9 
function prosesData (data, callback){
    if (Array.isArray(data)){
        let jumlah =  data.length
        callback(jumlah)
    } else{
        // console.log("Data Bukan array!");
    }    
}

// pake fungsi
prosesData(["apel", "jeruk", "pisang"], function(jumlah){
    // console.log("jumlah item ", jumlah);
    
})


// soal 10
function sapaUser(nama1, callback){
    console.log("halo " + nama1)
    callback(); // jalanin callback 
}

//panggil dengan callback anonim 
sapaUser("Aisyah", function() {
    console.log("Sampai Jumpa!");
    
})

// soal 11
function kirimPesan(pesan, callback){
    callback (pesan)
}
// panggil dengan callback 
kirimPesan("belajar JSON itu seru ",function(msg) {
    console.log(msg.toUpperCase());
    
})

// soal 12 
function prosesAsync(callback){
    setTimeout(function(){
        callback("Proses selesai setelah 2 detik")
    }, 2000) // 2000 ms = 2 detik 
}
// pakai fungsi 
prosesAsync(function(pesan) {
    console.log(pesan);
})

// soal 13 
 function ambilData(callback){
    setTimeout(function(){
        let data =  {id: 1, nama: "laptop"}
        callback(data)
    },3000) // 3000 ms = 3 detik 
 }
 ambilData(function(result){
    console.log("Data diterima ", result);
    
 })