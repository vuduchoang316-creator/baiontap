let inputEl = document.getElementById("title");
let texEl = document.getElementById("reason");
let btn_add = document.getElementById("btn-add");
let btn_clear = document.getElementById("btn-clear");
let listFilm = document.getElementById("list-film");
let now = new Date();
let cart = JSON.parse(localStorage.getItem("listFilm")) || [];

const renderData = () => {
    listFilm.innerHTML = "";
    if (cart.length === 0) {
        listFilm.innerHTML += `<p>Danh sách phim trống</p>`;
        return;
    }
    cart.forEach((f) => {
        let div = document.createElement("div");
        div.classList.add("list")
        div.innerHTML = `
        <div class="film">
                    <div class="icon">
                        <span>🎥</span>
                        <span>❌</span>
                    </div>
                    <p><strong>${f.titel}</strong></p>
                    <p>${f.description}</p>
                    <p>${f.date}</p>
                </div>
    `
        listFilm.appendChild(div);
        inputEl.value = '';
        texEl.value = '';
    });
}
renderData();
btn_add.addEventListener("click", (e) => {
    e.preventDefault();
    let film = {
        id: Date.now(),
        titel: inputEl.value,
        description: texEl.value,
        date: `${now.getHours()}:${now.getMinutes()}:${now.getSeconds()} ${now.getDate()}/${now.getMonth() + 1}/${now.getFullYear()}`
    };
    cart.push(film);
    localStorage.setItem("listFilm", JSON.stringify(cart));
    renderData();
    alert("ĐÃ THÊM THÀNH CÔNG PHIM VÀO DANH SÁCH");

});
btn_clear.addEventListener("click", () => {
    let oke = confirm("Bạn có muốn xóa toàn bộ phim không");
    if(oke == false){
        return;
    }
        cart = [];
        localStorage.setItem("listFilm", JSON.stringify(cart));
        renderData();
    


});