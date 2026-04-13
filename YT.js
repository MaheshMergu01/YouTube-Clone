const videos = [
  {
    title: "Learn HTML in 10 Minutes",
    channel: "Code Master",
    thumbnail: "https://i.ytimg.com/vi/UB1030fR-EE/hqdefault.jpg"
  },
  {
    title: "CSS Flexbox Turtorial",
    channel: "Design Pro",
    thumbnail: "https://i.ytimg.com/vi/JJSoEo8JSnc/hqdefault.jpg"
  },
  {
    title: "JavaScript Basics",
    channel: "JS World",
    thumbnail: "https://i.ytimg.com/vi/W6NZfC05SIk/hqdefault.jpg"
  },
  {
    title: "Build Projects Fast",
    channel: "Dev Studio",
    thumbnail: "https://i.ytimg.com/vi/pQN-pnXPaVg/hqdefault.jpg"
  }
];

const videoGrid = document.getElementById("videoGrid");

videos.forEach(video => {
  const cond = document.createElement("div");
  card.classList.add("video-card");

  crad.innerHTML = `
    <img scr="${video.thumbnail}" alt="thumbnail">
    <div class="video-info">
        <div class="video-title">${video.title}</div>
        <div class="video-channel">${video.channel}</div>
    </div>
    `;

  videoGrid.appendChild(card);
});
