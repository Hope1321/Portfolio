function Work() {
  const skills = [
    { name: "JavaScript", percent: 90 },
    { name: "ReactJS", percent: 85 },
    { name: "NextJS", percent: 80 },
    { name: "HTML", percent: 95 },
    { name: "CSS", percent: 88 }
  ];

  return (
    <section id="work">
      <h2>My Skills</h2>
      {skills.map((skill, i) => (
        <div key={i} style={{ marginBottom: "15px" }}>
          {/* Label on left */}
          <div style={{ marginBottom: "5px", fontWeight: "bold" }}>
            {skill.name} {skill.percent}%
          </div>

          {/* Colored percentage line */}
          <div
            style={{
              background: "#ddd",
              height: "6px",
              borderRadius: "3px",
              overflow: "hidden"
            }}
          >
            <div
              style={{
                width: `${skill.percent}%`,
                height: "100%",
                background: "linear-gradient(90deg, #7b2f07ff, #d36709ff, #cc7000ff)"
              }}
            ></div>
          </div>
        </div>
      ))}
    </section>
  );
}

export default Work;
