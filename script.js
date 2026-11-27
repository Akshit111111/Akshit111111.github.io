(() => {
  const projectData = window.portfolioProjects || [];
  const skillGroups = [
    { title: "Languages", skills: ["Python", "Java", "C", "C++", "JavaScript"] },
    { title: "Python libraries", skills: ["Pandas", "NumPy", "TensorFlow", "Keras", "OpenCV"] },
    { title: "ML / AI", skills: ["Machine Learning", "Deep Learning", "CNN", "Image Processing", "Model Evaluation", "Gemini API"] },
    { title: "Databases", skills: ["SQL", "MySQL (queries, joins, aggregations, data extraction and validation)"] },
    { title: "Web", skills: ["React", "Chart.js", "Node.js", "Express", "Server-Sent Events", "Streamlit", "Full-Stack Web Development Fundamentals"] },
    { title: "Core CS", skills: ["DSA", "OOP", "Operating Systems", "DBMS", "Computer Networks", "IoT Systems"] },
    { title: "Embedded", skills: ["Ultrasonic and moisture sensor integration"] },
    { title: "Tools", skills: ["Git", "GitHub", "VS Code", "Jupyter Notebook", "MS Office", "AI-assisted development"] }
  ];
  const linkedSkills = [...new Set(projectData.flatMap((project) => project.skills))];
  const skillProjectMap = new Map(linkedSkills.map((skill) => [
    skill,
    projectData.filter((project) => project.skills.includes(skill)).map((project) => project.id)
  ]));
  const projectList = document.querySelector("#project-list");
  const dialog = document.querySelector("#project-dialog");
  const dialogContent = document.querySelector("#dialog-content");
  const dialogClose = document.querySelector("#dialog-close");
  const skillGraph = document.querySelector("#skill-graph");
  const skillGroupsElement = document.querySelector("#skill-groups");
  const skillFeedback = document.querySelector("#skill-feedback");
  let lastFocusedElement = null;
  let networkPulseAt = 0;

  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);

  const renderProjectVisual = (project) => {
    if (project.id === "launchbrief") {
      return `<div class="diagram-flow" aria-hidden="true">
        <span class="flow-node">Idea + audience</span><span class="flow-connector"></span>
        <span class="flow-node">Gemini API</span><span class="flow-connector"></span>
        <span class="flow-node">Editable brief</span>
      </div><span class="project-visual-note">VALIDATED · MARKDOWN</span>`;
    }
    if (project.id === "invar") {
      return `<div class="mini-chart" aria-hidden="true">
        <div class="chart-col"><div class="chart-bar" style="height:62%"></div><span>CPU</span></div>
        <div class="chart-col"><div class="chart-bar" style="height:83%"></div><span>MEM</span></div>
        <div class="chart-col"><div class="chart-bar" style="height:45%"></div><span>DISK</span></div>
      </div><span class="chart-axis" aria-hidden="true"></span><span class="project-visual-note">SIMULATED METRICS</span>`;
    }
    if (project.id === "retinopathy") {
      return `<div class="diagram-flow" aria-hidden="true">
        <span class="flow-node">Image</span><span class="flow-connector"></span>
        <span class="flow-node">Preprocess</span><span class="flow-connector"></span>
        <span class="flow-node">CNN</span><span class="flow-connector"></span>
        <span class="flow-node">Stage</span>
      </div><span class="project-visual-note">CLASSIFICATION FLOW</span>`;
    }
    return `<div class="flow-column" aria-hidden="true">
      <div class="flow-branch"><span class="flow-node">Sensors</span><span class="flow-connector"></span><span class="flow-node">Fill level</span><span class="flow-connector"></span><span class="flow-node">Alerts + dashboard</span></div>
      <div class="flow-branch"><span class="flow-node">Sensors</span><span class="flow-connector"></span><span class="flow-node">Wet/dry segregation</span></div>
    </div><span class="project-visual-note">TWO SENSOR FLOWS</span>`;
  };

  const projectCodeLink = (project) => project.github
    ? `<a class="text-button project-code-link" href="${escapeHtml(project.github)}" target="_blank" rel="noopener noreferrer">View code <span aria-hidden="true">↗</span></a>`
    : "";

  const renderProjects = () => {
    projectList.innerHTML = projectData.map((project) => `
      <article class="project-card" id="project-${escapeHtml(project.id)}" data-project-id="${escapeHtml(project.id)}">
        <div class="project-card-copy">
          <span class="project-number">${escapeHtml(project.number)} / PROJECT</span>
          <h3>${escapeHtml(project.title)}</h3>
          <p>${escapeHtml(project.short)}</p>
          <ul class="tech-list" aria-label="Technologies">${project.tech.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
          <div class="project-card-actions">
            <button class="text-button project-open" type="button" data-project-id="${escapeHtml(project.id)}" aria-haspopup="dialog">Explore project <span aria-hidden="true">→</span></button>
            ${projectCodeLink(project)}
          </div>
        </div>
        <div class="project-card-visual" aria-hidden="true">${renderProjectVisual(project)}</div>
      </article>
    `).join("");
  };

  const renderSkillGroups = () => {
    skillGroupsElement.innerHTML = skillGroups.map((group) => `
      <section class="skill-group">
        <h3>${escapeHtml(group.title)}</h3>
        <p>${group.skills.map(escapeHtml).join(" · ")}</p>
      </section>
    `).join("");
  };

  const renderSkillGraph = () => {
    const center = document.createElement("span");
    center.className = "graph-center";
    center.setAttribute("aria-hidden", "true");
    center.textContent = "AKSHITA";
    center.style.cssText = "position:absolute;z-index:0;left:50%;top:50%;transform:translate(-50%,-50%);color:rgba(203,196,230,.45);font:10px var(--mono);letter-spacing:.15em";
    skillGraph.append(center);
    linkedSkills.forEach((skill, index) => {
      const skillsPerRing = 6;
      const ring = Math.floor(index / skillsPerRing);
      const positionInRing = index % skillsPerRing;
      const angle = -Math.PI / 2 + (2 * Math.PI * (positionInRing + (ring % 2) / 2) / skillsPerRing);
      const radiusX = [37, 29, 20][ring] || 14;
      const radiusY = [41, 31, 20][ring] || 14;
      const node = document.createElement("button");
      node.type = "button";
      node.className = "skill-node is-linked";
      node.dataset.skill = skill;
      node.textContent = skill;
      node.setAttribute("aria-label", `${skill}; highlights ${skillProjectMap.get(skill).map((id) => projectData.find((project) => project.id === id).title).join(", ")}`);
      node.style.left = `${50 + Math.cos(angle) * radiusX}%`;
      node.style.top = `${50 + Math.sin(angle) * radiusY}%`;
      node.style.transform = "translate(-50%, -50%)";
      skillGraph.append(node);
    });
  };

  const clearSkillFilter = () => {
    document.querySelectorAll(".skill-node").forEach((node) => node.classList.remove("is-active", "is-unlinked"));
    document.querySelectorAll(".project-card").forEach((card) => card.classList.remove("is-filtered-out"));
    skillFeedback.textContent = "";
  };

  const selectSkill = (skill, node) => {
    if (node.classList.contains("is-active")) {
      clearSkillFilter();
      return;
    }
    const relatedIds = skillProjectMap.get(skill) || [];
    document.querySelectorAll(".skill-node").forEach((item) => {
      item.classList.toggle("is-active", item === node);
      item.classList.toggle("is-unlinked", item !== node);
    });
    document.querySelectorAll(".project-card").forEach((card) => {
      card.classList.toggle("is-filtered-out", !relatedIds.includes(card.dataset.projectId));
    });
    const names = projectData.filter((project) => relatedIds.includes(project.id)).map((project) => project.title);
    skillFeedback.textContent = names.length ? `${skill} → ${names.join(" · ")}` : `${skill} has no linked project.`;
  };

  const flowList = (items) => `<ol class="detail-flow">${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ol>`;
  const bulletList = (items) => `<ul>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
  const detailBlock = (title, body) => `<section class="detail-block"><h3>${escapeHtml(title)}</h3>${body}</section>`;

  const renderInvarDetails = (project) => {
    const media = (project.media || []).map((item) => {
      if (item.type === "image") {
        return `<figure class="optional-media" hidden><img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.alt)}"><figcaption>${escapeHtml(item.alt)}</figcaption></figure>`;
      }
      return `<figure class="optional-media" hidden><video controls preload="metadata" aria-label="${escapeHtml(item.label)}"><source src="${escapeHtml(item.src)}" type="video/mp4">Your browser does not support this video.</video><figcaption>${escapeHtml(item.label)}</figcaption></figure>`;
    }).join("");
    const mediaSection = media.length ? `<div class="detail-media" aria-label="Invar project media">${media}</div>` : "";
    return `
      ${detailBlock("Problem addressed", `<p>${escapeHtml(project.problem)}</p>`)}
      ${detailBlock("How it works · storage", `${flowList(project.storageFlow)}<p>Saved in batches every 2 seconds.</p>`)}
      ${detailBlock("How it works · live", flowList(project.liveFlow))}
      ${detailBlock("Features", bulletList(project.features))}
      ${detailBlock("Tools", `<p>${project.tech.map(escapeHtml).join(" · ")}</p>`)}
      ${detailBlock("Limitations", `<p>${escapeHtml(project.limitation)}</p>`)}
      ${mediaSection}
    `;
  };

  const renderProjectDetails = (project) => {
    if (project.id === "launchbrief") {
      return `
        ${detailBlock("Problem addressed", `<p>${escapeHtml(project.problem)}</p>`)}
        ${detailBlock("Brief contents", bulletList(project.briefSections))}
        ${detailBlock("How it works", flowList(project.flow))}
        ${detailBlock("Features", bulletList(project.features))}
        ${detailBlock("Testing and prompt iteration", `<p>${escapeHtml(project.testing)}</p><p>${escapeHtml(project.promptIteration)}</p>`)}
        ${detailBlock("Tools", `<p>${project.tech.map(escapeHtml).join(" · ")}</p>`)}
        ${detailBlock("Limitations", `<p>${escapeHtml(project.limitation)}</p>`)}
        ${detailBlock("Development note", `<p>${escapeHtml(project.developmentNote)}</p>`)}
        ${detailBlock("Source code", projectCodeLink(project))}
      `;
    }
    if (project.id === "invar") return renderInvarDetails(project);
    if (project.id === "retinopathy") {
      return `
        ${detailBlock("Problem addressed", `<p>${escapeHtml(project.problem)}</p><p>Dataset: ${escapeHtml(project.dataset)}</p>`)}
        ${detailBlock("Preprocessing", bulletList(project.preprocessing))}
        ${detailBlock("Model flow", flowList(project.flow))}
        ${detailBlock("Evaluation", `${bulletList(project.evaluation)}<p><strong>${escapeHtml(project.result)}</strong></p>`)}
        ${detailBlock("Tools", `<p>${project.tech.map(escapeHtml).join(" · ")}</p>`)}
        ${detailBlock("Important limitation", `<p>${escapeHtml(project.limitation)}</p>`)}
      `;
    }
    return `
      ${detailBlock("Problem addressed", `<p>${escapeHtml(project.problem)}</p>`)}
      ${project.flows.map((flow, index) => detailBlock(index === 0 ? "Fill-level monitoring" : "Wet/dry segregation", flowList(flow))).join("")}
      ${detailBlock("Features", bulletList(project.features))}
      ${detailBlock("Result", `<p>${escapeHtml(project.result)}</p>`)}
      ${detailBlock("Tools and integration", `<p>${project.tech.map(escapeHtml).join(" · ")}</p>`)}
    `;
  };

  const openProject = (projectId, trigger) => {
    const project = projectData.find((item) => item.id === projectId);
    if (!project) return;
    lastFocusedElement = trigger;
    dialogContent.innerHTML = `
      <p class="eyebrow">${escapeHtml(project.number)} / PROJECT DETAIL</p>
      <h2 id="dialog-title">${escapeHtml(project.title)}</h2>
      <p class="dialog-lead">${escapeHtml(project.description)}</p>
      <div class="detail-grid">${renderProjectDetails(project)}</div>
    `;
    const images = dialogContent.querySelectorAll("img");
    images.forEach((image) => {
      image.addEventListener("load", () => { image.closest(".optional-media").hidden = false; }, { once: true });
      image.addEventListener("error", () => { image.closest(".optional-media").remove(); }, { once: true });
    });
    dialogContent.querySelectorAll("video").forEach((video) => {
      video.addEventListener("loadedmetadata", () => { video.closest(".optional-media").hidden = false; }, { once: true });
      video.addEventListener("error", () => { video.closest(".optional-media").remove(); }, { once: true });
    });
    dialog.showModal();
    dialogClose.focus();
  };

  renderProjects();
  renderSkillGroups();
  renderSkillGraph();

  skillGraph.addEventListener("click", (event) => {
    const node = event.target.closest(".skill-node");
    if (node) selectSkill(node.dataset.skill, node);
  });
  skillGraph.addEventListener("keydown", (event) => {
    if (event.key === "Escape") clearSkillFilter();
  });
  projectList.addEventListener("click", (event) => {
    const trigger = event.target.closest(".project-open");
    if (trigger) openProject(trigger.dataset.projectId, trigger);
  });
  dialogClose.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      dialog.close();
    }
  });
  dialog.addEventListener("close", () => {
    if (lastFocusedElement) lastFocusedElement.focus();
  });

  document.querySelector("#run-model").addEventListener("click", () => {
    networkPulseAt = performance.now();
    document.querySelector("#projects").scrollIntoView({ behavior: "smooth" });
    const section = document.querySelector(".projects-section");
    section.classList.remove("model-pulse");
    void section.offsetWidth;
    section.classList.add("model-pulse");
    window.setTimeout(() => section.classList.remove("model-pulse"), 1700);
  });

  const initializeNetwork = () => {
    const canvas = document.querySelector("#network-canvas");
    const context = canvas.getContext("2d");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hero = document.querySelector(".hero");
    let width = 0;
    let height = 0;
    let frame = 0;
    let points = [];
    const pointer = { x: -1000, y: -1000, active: false };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.max(20, Math.min(54, Math.floor(width / 20)));
      points = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        dx: (Math.random() - .5) * .28,
        dy: (Math.random() - .5) * .28,
        radius: Math.random() > .83 ? 2 : 1.25
      }));
      if (reducedMotion) draw(false);
    };

    const draw = (animate = true) => {
      context.clearRect(0, 0, width, height);
      const pulseProgress = networkPulseAt ? (performance.now() - networkPulseAt) / 1100 : 2;
      const pulseRadius = pulseProgress * Math.max(width, height) * 1.2;
      const pulseActive = pulseProgress >= 0 && pulseProgress <= 1;
      for (let i = 0; i < points.length; i += 1) {
        const point = points[i];
        if (animate && !reducedMotion) {
          point.x += point.dx;
          point.y += point.dy;
          if (point.x < 0 || point.x > width) point.dx *= -1;
          if (point.y < 0 || point.y > height) point.dy *= -1;
        }
        for (let j = i + 1; j < points.length; j += 1) {
          const other = points[j];
          const dx = point.x - other.x;
          const dy = point.y - other.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < 116) {
            const midpointX = (point.x + other.x) / 2;
            const midpointY = (point.y + other.y) / 2;
            const centerX = width * .51;
            const centerY = height * .48;
            const midpointRadius = Math.sqrt((midpointX - centerX) ** 2 + (midpointY - centerY) ** 2);
            const pulseGlow = pulseActive && Math.abs(midpointRadius - pulseRadius) < 34;
            const alpha = (1 - distance / 116) * .25;
            context.strokeStyle = pulseGlow ? `rgba(102, 228, 237, ${.82 - Math.abs(midpointRadius - pulseRadius) / 60})` : `rgba(143, 125, 218, ${alpha})`;
            context.lineWidth = .7;
            context.beginPath();
            context.moveTo(point.x, point.y);
            context.lineTo(other.x, other.y);
            context.stroke();
          }
        }
        if (pointer.active) {
          const dx = point.x - pointer.x;
          const dy = point.y - pointer.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < 145) {
            context.strokeStyle = `rgba(102, 228, 237, ${(1 - distance / 145) * .65})`;
            context.lineWidth = .8;
            context.beginPath();
            context.moveTo(point.x, point.y);
            context.lineTo(pointer.x, pointer.y);
            context.stroke();
          }
        }
        context.beginPath();
        context.arc(point.x, point.y, point.radius, 0, Math.PI * 2);
        const pointRadius = Math.sqrt((point.x - width * .51) ** 2 + (point.y - height * .48) ** 2);
        const isPulsePoint = pulseActive && Math.abs(pointRadius - pulseRadius) < 26;
        context.fillStyle = isPulsePoint || point.radius > 1.5 ? "#66e4ed" : "#aaa0da";
        context.fill();
      }
      if (animate && !reducedMotion) frame = requestAnimationFrame(() => draw(true));
    };

    hero.addEventListener("pointermove", (event) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = true;
    });
    hero.addEventListener("pointerleave", () => { pointer.active = false; });
    window.addEventListener("resize", () => {
      cancelAnimationFrame(frame);
      resize();
      if (!reducedMotion) draw(true);
    });
    resize();
    if (!reducedMotion) draw(true);
  };

  initializeNetwork();
})();
