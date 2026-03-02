let input1 = document.querySelector('.a1');
let input2 = document.querySelector('.a2');
let hasil = document.querySelector('.hasil');
let ax = document.querySelector('.ax');
let reset = document.querySelector('.btnR');

let angka1 = Math.round(Math.random() * 99 + 1);
let angka2 = Math.round(Math.random() * 99 + 1);

input1.value = angka1;
input2.value = angka2;

hasil.addEventListener('click', function() {
    let jawaban = Number(document.querySelector('.jawaban').value);
    let operator = document.getElementById('operator').value;

    let benar;

    switch(operator) {
        case '+':
            benar = angka1 + angka2;
            break;
        case '-':
            benar = angka1 - angka2;
            break;
        case '*':
            benar = angka1 * angka2;
            break;
        case '/':
            benar = angka1 / angka2;
            break;
    }

    if (jawaban === benar) {
        ax.innerHTML = 'Jawaban Benar!';
        ax.style.color = 'green';
    } else {
        ax.innerHTML = `Jawaban Salah! Seharusnya ${benar}`;
        ax.style.color = 'red';
    }
});

reset.addEventListener('click', function() {
    location.reload(true);
})