class Project {
    #title;
    #description;
    #techStack;

    constructor(title, description, techStack = []) {
        if (!title || title.trim() === '') {
            throw new Error('유효한 project title이 아닙니다.');
        }
        this.#title = title;
        this.#description = description;
        this.#techStack = [...techStack];
    }

    get title() { return this.#title; }
    get description() { return this.#description; }
    get techStack() { return [...this.#techStack]; }
}

class ProjectRepository {
    #projects = [];

    add(project) {
        if (!(project instanceof Project)) {
            throw new Error('유효한 Project 인스턴스가 아닙니다.');
        }
        this.#projects.push(project);
    }

    getByTitle(title) {
        for (const project of this.#projects) {
            if (project.title === title) {
                return project;
            }
        }
        return null;
    }

    getAll() {
        return [...this.#projects];
    }
}

class ProjectRenderer {
  constructor(repository, containerElement) {
    this.repository = repository;
    this.container = containerElement;
  }

  render() {
    const projects = this.repository.getAll();

    this.container.innerHTML = projects.map(project => `
      <li class="item-card project-card">
        <div class="project-info">
          <span class="item-title">${project.title}</span>
          <p class="project-desc">${project.description}</p>
        </div>
        <span class="item-date">${project.techStack.join(' · ')}</span>
      </li>
    `).join('');
  }
}

async function initProjects() {
  const repo = new ProjectRepository();

  try {
    const response = await fetch('./projects.json');
    if (!response.ok) {
      throw new Error(`파일 불러오기 실패 (${response.status})`);
    }

    const rawDataList = await response.json();

    rawDataList.forEach((item, index) => {
      try {
        const project = new Project(
          item.title,
          item.description,
          item.techStack
        );
        repo.add(project);
      } catch (itemError) {
        console.warn(`${index + 1}번째 프로젝트 데이터가 유효하지 않아 제외되었습니다:`, itemError.message);
      }
    });

    const listEl = document.getElementById('project-list');
    const renderer = new ProjectRenderer(repo, listEl);
    renderer.render();
  } catch (error) {
    console.error('프로젝트 데이터를 불러오는 중 오류가 발생했습니다:', error);
  }
}

initProjects()