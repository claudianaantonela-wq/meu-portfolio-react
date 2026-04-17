import projects from "../data/projects";

function Projects() {
  return (
    <section>
      <h2>Meus Projetos</h2>

      {projects.map((project, index) => (
        <div key={index}>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <a href={project.link} target="_blank">Ver projeto</a>
        </div>
      ))}

    </section>
  );
}

export default Projects;