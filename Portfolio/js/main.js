
async function loadProjects() {
    const projectList = document.getElementById("project-list");

    try {
        const response = await fetch("data/projects.json");
        const projects = await response.json();

        projectList.innerHTML = projects.map(project => `
            <div class="card">
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <p>${project.technologies.join(" | ")}</p>
                <a href="${project.link}">View Project</a>
            </div>
        `).join("");
    } catch (error) {
        projectList.textContent = "Projects could not be loaded.";
    }
}

loadProjects();
