interface SearchPost {
  title: string;
  description?: string;
  tags?: string[];
  slug: string;
  content: string;
}
const dialog = document.getElementById("search-dialog") as HTMLDialogElement;
const input = document.getElementById("search-input") as HTMLInputElement;
const results = document.getElementById("search-results")!;
const status = document.getElementById("search-status")!;
const retry = document.getElementById("search-retry")!;
let data: SearchPost[] | undefined;
let pending: Promise<void> | undefined;

// Use text nodes for source content and literal matching for user queries.
function highlighted(text: string, query: string) {
  const fragment = document.createDocumentFragment();
  let start = 0;
  const normalized = text.toLowerCase();
  let index = normalized.indexOf(query);
  while (index !== -1) {
    fragment.append(document.createTextNode(text.slice(start, index)));
    const mark = document.createElement("mark");
    mark.textContent = text.slice(index, index + query.length);
    fragment.append(mark);
    start = index + query.length;
    index = normalized.indexOf(query, start);
  }
  fragment.append(document.createTextNode(text.slice(start)));
  return fragment;
}
function search() {
  results.replaceChildren();
  if (!data) return;
  const query = input.value.trim().toLowerCase();
  if (!query) {
    status.textContent = "Type a few words to start exploring.";
    return;
  }
  const matches = data.filter((post) =>
    `${post.title} ${post.description || ""} ${post.content} ${(post.tags || []).join(" ")}`
      .toLowerCase()
      .includes(query),
  );
  status.textContent = matches.length
    ? `${matches.length} article${matches.length === 1 ? "" : "s"} found`
    : "No articles found. Try another word or a topic like Terraform.";
  for (const post of matches) {
    const item = document.createElement("li");
    const link = document.createElement("a");
    link.className = "search-result";
    link.href = `/blog/${post.slug}/`;
    const title = document.createElement("h3");
    title.append(highlighted(post.title, query));
    link.append(title);
    const description = document.createElement("p");
    const index = post.content.toLowerCase().indexOf(query);
    const excerpt =
      index >= 0
        ? `${index > 60 ? "…" : ""}${post.content.slice(Math.max(0, index - 60), index + query.length + 120)}…`
        : post.description || (post.tags || []).join(", ");
    description.append(highlighted(excerpt, query));
    link.append(description);
    item.append(link);
    results.append(item);
  }
}
async function load() {
  if (data) {
    search();
    return;
  }
  if (pending) return pending;
  retry.hidden = true;
  status.textContent = "Loading articles…";
  pending = (async () => {
    try {
      const response = await fetch("/api/search.json");
      if (!response.ok) throw new Error("Search unavailable");
      data = await response.json();
      search();
    } catch {
      status.textContent =
        "Could not load the articles. Check your connection and try again.";
      retry.hidden = false;
    } finally {
      pending = undefined;
    }
  })();
  return pending;
}
function openSearch() {
  if (!dialog.open) dialog.showModal();
  input.focus();
  void load();
}
document.getElementById("search-button")?.addEventListener("click", openSearch);
document
  .getElementById("close-search")
  ?.addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  const box = dialog.getBoundingClientRect();
  if (
    event.target === dialog &&
    (event.clientX < box.left ||
      event.clientX > box.right ||
      event.clientY < box.top ||
      event.clientY > box.bottom)
  )
    dialog.close();
});
input.addEventListener("input", search);
retry.addEventListener("click", () => void load());
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && dialog.open) {
    event.preventDefault();
    dialog.close();
    return;
  }
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    openSearch();
  }
});
