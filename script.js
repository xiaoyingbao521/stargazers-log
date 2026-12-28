const list = document.querySelector("#repository-list");
const status = document.querySelector("#status");

function renderRepositories(repositories) {
  list.replaceChildren();

  for (const repository of repositories) {
    const item = document.createElement("li");
    item.className = "repository-card";

    const link = document.createElement("a");
    link.href = repository.url;
    link.textContent = repository.repository;

    const description = document.createElement("p");
    description.textContent = repository.description;

    const date = document.createElement("time");
    date.dateTime = repository.starred_at;
    date.textContent = `收藏于 ${repository.starred_at}`;

    item.append(link, description, date);
    list.append(item);
  }

  status.textContent = repositories.length
    ? `共收藏 ${repositories.length} 个仓库`
    : "暂时还没有收藏的仓库。";
}

async function loadRepositories() {
  try {
    const response = await fetch("./events.json");
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const repositories = await response.json();
    if (!Array.isArray(repositories)) {
      throw new Error("Repository data must be a JSON array");
    }

    renderRepositories(repositories);
  } catch (error) {
    console.error("Could not load starred repositories:", error);
    status.textContent = "无法加载收藏列表，请稍后重试。";
  }
}

loadRepositories();
