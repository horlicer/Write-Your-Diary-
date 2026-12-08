const button = document.getElementById('buttontest');
const bla = document.getElementById('section-title');
const input = document.getElementById('inputField');
const type = document.getElementById('typedText');
const deleteButton = document.getElementById('erase');
const foo = document.getElementById("foo");
const changeLanguageButton = document.getElementById('changelanguage');
const inputTitle = document.getElementById('inputTitle');
const sectionTitle = document.getElementById('section-title2');

button.addEventListener('click', function() {
    foo.textContent = "";
    if (input.value === '') {
        type.textContent = "Please Make Sure To Enter With Word And Not empty Space";
    }
    else {
        type.textContent = input.value;
    }

    sectionTitle.textContent = inputTitle.value;
});

deleteButton.addEventListener('click', function() {
    input.value = '';
    type.textContent = '';
    inputTitle.value = '';
    sectionTitle.textContent = '';
});

changeLanguageButton.addEventListener('click', function() {
    bla.textContent = "Teks yang Anda ketik:";
    button.textContent = "Klik Saya untuk mengirimnya";
    deleteButton.textContent = "Klik Saya untuk menghapus semua yang Anda ketik";
    input.placeholder = "Masukkan teks di sini...";
    type.textContent = "";
    foo.textContent = "Ingatlah bahwa setiap kondisi yang Anda hadapi adalah kesempatan untuk bersyukur dan berterima kasih kepada Tuhan.";
    inputTitle.placeholder = "Masukkan judul di sini...";
});