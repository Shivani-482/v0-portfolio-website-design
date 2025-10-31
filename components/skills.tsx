export default function Skills() {
  const skills = {
    frontend: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Vue.js"],
    backend: ["Node.js", "Python", "PostgreSQL", "MongoDB", "REST APIs"],
    tools: ["Git", "Docker", "AWS", "Figma", "VS Code"],
  }

  return (
    <section id="skills" className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <div className="px-4 py-2 bg-primary/10 border border-primary/30 rounded-full">
              <p className="text-sm font-medium text-primary">Expertise</p>
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Skills & Expertise</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary to-accent rounded-full mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {Object.entries(skills).map(([category, items]) => (
            <div
              key={category}
              className="group bg-background rounded-2xl p-8 border border-primary/20 hover:border-primary/40 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1"
            >
              <div className="mb-6">
                <h3 className="text-xl font-semibold text-foreground mb-2 capitalize">{category}</h3>
                <div className="h-1 w-8 bg-gradient-to-r from-primary to-accent rounded-full group-hover:w-12 transition-all duration-300"></div>
              </div>
              <div className="flex flex-wrap gap-3">
                {items.map((skill, index) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-gradient-to-br from-primary/10 to-accent/10 text-primary rounded-full text-sm font-medium border border-primary/30 hover:border-primary/60 hover:from-primary/20 hover:to-accent/20 transition-all duration-300 hover:shadow-md hover:shadow-primary/20"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
