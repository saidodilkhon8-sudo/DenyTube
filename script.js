// Список видео (можешь дополнять)
const videos = [
    { id: "dQw4w9WgXcQ", title: "Legendary Video" },
    { id: "V-_O7nl0Ii0", title: "Funny Cat" },
    { id: "lXMskKTw3Bc", title: "Epic Meme" },
    { id: "kXYiU_JCYtU", title: "Numb - Linkin Park" },
    { id: "3JZ_D3ELwOQ", title: "Алгоритмы для детей" },
    { id: "hY7m5jjJ9mM", title: "Самый милый котик" }
];

// Загружает случайное видео
function loadRandomVideo() {
    const random = videos[Math.floor(Math.random() * videos.length)];
    loadVideo(random.id);
}

// Установить iframe
function loadVideo(id) {
    const player = document.getElementById("player");
    player.src = `https://www.youtube.com/embed/${id}`;
}

// Заполняем рекомендации
function loadList() {
    const list = document.getElementById("list");
    list.innerHTML = "";

    videos.forEach(v => {
        const item = document.createElement("div");
        item.className = "video-item";
        item.innerHTML = `
            <img class="thumb" src="https://img.youtube.com/vi/${v.id}/0.jpg">
            <div class="title">${v.title}</div>
        `;
        item.onclick = () => loadVideo(v.id);
        list.appendChild(item);
    });
}

// Авто старт
loadRandomVideo();
loadList();
