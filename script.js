const AUTHOR_EMAIL = "chef@tastestream.site";
const AUTHOR_PASSWORD = "Recipe2026!";

const defaultPosts = [
  {
    id: crypto.randomUUID(),
    title: "Сливочная паста с томатами черри",
    category: "recipe",
    description: "Нежная паста с чесноком, сливками и сладкими томатами. Отлично подойдет для уютного ужина дома.",
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=1200&q=80",
    video: "https://www.youtube.com/results?search_query=creamy+tomato+pasta+recipe",
    createdAt: "Сегодня"
  },
  {
    id: crypto.randomUUID(),
    title: "Видео: воздушные панкейки за 15 минут",
    category: "video",
    description: "Короткий ролик с простым рецептом пышных панкейков. Минимум ингредиентов и очень аппетитный результат.",
    image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=1200&q=80",
    video: "https://www.youtube.com/results?search_query=fluffy+pancakes+recipe",
    createdAt: "Вчера"
  }
];

const defaultComments = [
  {
    id: crypto.randomUUID(),
    author: "Маша",
    text: "Очень красивый сайт получился. Уже хочу попробовать пасту.",
    createdAt: "Только что"
  }
];

const postsKey = "taste-stream-posts";
const commentsKey = "taste-stream-comments";
const authKey = "taste-stream-author-auth";

const postsContainer = document.getElementById("postsContainer");
const commentsList = document.getElementById("commentsList");
const loginPanel = document.getElementById("loginPanel");
const authorPanel = document.getElementById("authorPanel");
const loginMessage = document.getElementById("loginMessage");

const loginForm = document.getElementById("loginForm");
const postForm = document.getElementById("postForm");
const commentForm = document.getElementById("commentForm");

const openLoginBtn = document.getElementById("openLoginBtn");
const logoutBtn = document.getElementById("logoutBtn");
const scrollToCommentsBtn = document.getElementById("scrollToCommentsBtn");

function readStorage(key, fallback) {
  const raw = localStorage.getItem(key);
  return raw ? JSON.parse(raw) : fallback;
}

function writeStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

let posts = readStorage(postsKey, defaultPosts);
let comments = readStorage(commentsKey, defaultComments);
let isAuthorLoggedIn = localStorage.getItem(authKey) === "true";

writeStorage(postsKey, posts);
writeStorage(commentsKey, comments);

function formatCategory(category) {
  return category === "video" ? "Видео" : "Рецепт";
}

function renderPosts() {
  postsContainer.innerHTML = "";

  posts
    .slice()
    .reverse()
    .forEach((post) => {
      const article = document.createElement("article");
      article.className = "post-card";
      article.innerHTML = `
        <img class="post-cover" src="${post.image || "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80"}" alt="${post.title}">
        <div class="post-body">
          <div class="post-topline">
            <span class="badge ${post.category}">${formatCategory(post.category)}</span>
            <span class="post-meta">${post.createdAt}</span>
          </div>
          <h4 class="post-title">${post.title}</h4>
          <p class="post-description">${post.description}</p>
          ${post.video ? `<a class="post-link" href="${post.video}" target="_blank" rel="noopener noreferrer">Открыть видео ↗</a>` : ""}
        </div>
      `;
      postsContainer.appendChild(article);
    });
}

function renderComments() {
  commentsList.innerHTML = "";

  comments
    .slice()
    .reverse()
    .forEach((comment) => {
      const card = document.createElement("article");
      card.className = "comment-card";
      card.innerHTML = `
        <div class="comment-head">
          <strong>${comment.author}</strong>
          <span class="post-meta">${comment.createdAt}</span>
        </div>
        <p class="comment-text">${comment.text}</p>
      `;
      commentsList.appendChild(card);
    });
}

function syncPanels() {
  loginPanel.classList.toggle("hidden", isAuthorLoggedIn);
  authorPanel.classList.toggle("hidden", !isAuthorLoggedIn);
  openLoginBtn.textContent = isAuthorLoggedIn ? "Автор вошел" : "Вход для автора";
}

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const email = document.getElementById("emailInput").value.trim();
  const password = document.getElementById("passwordInput").value.trim();

  if (email === AUTHOR_EMAIL && password === AUTHOR_PASSWORD) {
    isAuthorLoggedIn = true;
    localStorage.setItem(authKey, "true");
    loginMessage.textContent = "Успешный вход. Можно публиковать новые материалы.";
    loginMessage.style.color = "#2f6b26";
    loginForm.reset();
    syncPanels();
    return;
  }

  loginMessage.textContent = "Неверная почта или пароль.";
  loginMessage.style.color = "#a6311b";
});

postForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const newPost = {
    id: crypto.randomUUID(),
    title: document.getElementById("titleInput").value.trim(),
    category: document.getElementById("categoryInput").value,
    description: document.getElementById("descriptionInput").value.trim(),
    image: document.getElementById("imageInput").value.trim(),
    video: document.getElementById("videoInput").value.trim(),
    createdAt: "Только что"
  };

  posts.push(newPost);
  writeStorage(postsKey, posts);
  renderPosts();
  postForm.reset();
});

commentForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const comment = {
    id: crypto.randomUUID(),
    author: document.getElementById("commentAuthorInput").value.trim(),
    text: document.getElementById("commentTextInput").value.trim(),
    createdAt: "Только что"
  };

  comments.push(comment);
  writeStorage(commentsKey, comments);
  renderComments();
  commentForm.reset();
});

logoutBtn.addEventListener("click", () => {
  isAuthorLoggedIn = false;
  localStorage.setItem(authKey, "false");
  loginMessage.textContent = "";
  syncPanels();
});

openLoginBtn.addEventListener("click", () => {
  loginPanel.scrollIntoView({ behavior: "smooth", block: "start" });
});

scrollToCommentsBtn.addEventListener("click", () => {
  document.getElementById("commentsSection").scrollIntoView({ behavior: "smooth", block: "start" });
});

renderPosts();
renderComments();
syncPanels();
