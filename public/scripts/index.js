const BASE_URL = "https://api.github.com/users/";

document.addEventListener("DOMContentLoaded", () => {
  getProfile();
  getRepositories();
});

const USERNAME = "dennisse257";
function getProfile() {
  fetch(`${BASE_URL}dennisse257`)
    .then((res) => res.json())
    .then((data) => {
      document.getElementById("profile-picture-github").src = data.avatar_url;
      document.querySelectorAll(".github-username").forEach((elem) => {
        elem.textContent = data.name;
      });

      // document.getElementById("").textContent = data.login;
      document.getElementById("github-bio").textContent = data.bio;
    });
}
const projects_container = document.getElementById("projects-container");
function getRepositories() {
  fetch(`${BASE_URL}${USERNAME}/repos?_page=100`)
    .then((res) => res.json())
    .then((data) => {
      projects_container.innerHTML = "";
      data.forEach((repo) => {
        const artcile = document.createElement("article");
        artcile.classList.add("projects");
        artcile.innerHTML = `
            <article class="projects">
                <header class="project-header">
                    <span class="project-name">${repo.name}</span>
                </header>
                <ul id="projects-topics">
                    ${repo.topics.map(
                      (topic) => `<li class="project-topic">${topic}</li>`
                    )}
                </ul>

                <section>
                    <a class="bgtn_primary" href="${repo.svn_url}" target="_blank">
                     ir al repositorio
                    </a>
                </section>   
            </article>`;
        projects_container.appendChild(artcile);
      });
    });
}
