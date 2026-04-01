const btnNav = document.querySelector('.btn-nav');


btnNav.addEventListener('click', function(e) {
  e.preventDefault();
  alert("Selamat datang di TaskFlow!");
});
//btn-nav-salah tidak ada di html makanya jadi error di addEventListener


const heading = document.getElementById('hero-heading');

heading.innerHTML = 'TaskFlow – Solusi Tim Modern';
//teks heading hero tidak bisa berubah karena belum diberikan id di html dari hero nya


const cards = document.querySelectorAll('.feature-card');

let total = 0;
for (let i = 0; i < cards.length; i++) {
  total++;
}

console.log('Jumlah fitur: ' + total);
//= di 0; i < cards.length; harus dihapus sehingga dia ga melakukan looping lagi 



//soal b1
const btn = document.getElementById('btn-prim');
btn.addEventListener('click',() =>{
    btn.style.backgroundColor = "#94a3b8"

    setTimeout(() => {
        btn.style.backgroundColor = '';
        btn.innerText = "Mendaftar..";
    }, 2000);
})


//soal b2
const fcard = document.querySelectorAll('.feature-card');
fcard.forEach(function(card){
    card.addEventListener('click',function(){
        fcard.forEach(function(c){
            c.classList.remove('active');
        });
        card.classList.add('active');
    });
});

//soal b3
const revinput = document.getElementById('review-input');
const revbtn = document.getElementById('review-btn');
const revmsg = document.getElementById('review-msg');
revbtn.addEventListener('click', function(){
    const value = revinput.value.trim();
    if (value===""){
        revmsg.innerText = "ulasan tidak boleh kosong";
        revmsg.style.color = "#ef4444";
    }
    else if (value.length<10){
        revmsg.innerText = "ulasan terlalu singkat,minimal 10 karakter";
        revmsg.style.color = "#f97316";
    }
    else {
        revmsg.innerText = "ulasan berhasil dikirim!terimakasih";
        revmsg.style.color = "#22c55e";
        revinput.value="";
    }
});
