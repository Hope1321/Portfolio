function Projects() {
  const projectList = [
    { title: "Portfolio Website", desc: "A personal portfolio to showcase my work." },
    { title: "Weather App", desc: "Displays real-time weather data from an API." }
  ];

  return (
    <section>
      <h2>Projects</h2>
      {projectList.map((p, i) => (
        <div key={i} className="project-card">
          <h3>{p.title}</h3>
          <p>{p.desc}</p>
        </div>
      ))}
    </section>
  );
}

export default Projects;
