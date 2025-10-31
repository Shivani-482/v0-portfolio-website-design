export default function About() {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <div className="px-4 py-2 bg-primary/10 border border-primary/30 rounded-full">
              <p className="text-sm font-medium text-primary">About Myself</p>
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">About Me</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary to-accent rounded-full mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-lg text-foreground leading-relaxed">
              I'm a passionate software engineer and UI/UX designer with a deep interest in building scalable
              applications and exploring AI/ML technologies.
            </p>
            <p className="text-lg text-foreground leading-relaxed">
              With experience in full-stack development, I love creating solutions that combine elegant design with
              robust functionality. I'm always eager to learn new technologies and tackle challenging problems.
            </p>
            <p className="text-lg text-foreground leading-relaxed">
              When I'm not coding, you'll find me exploring new design trends, contributing to open-source projects, or
              sharing knowledge with the developer community.
            </p>
          </div>

          <div className="group bg-gradient-to-br from-card to-background border border-primary/20 rounded-2xl p-8 space-y-6 hover:border-primary/40 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5">
            <div className="space-y-2">
              <h3 className="text-xl font-semibold text-foreground">Quick Facts</h3>
              <div className="w-12 h-1 bg-gradient-to-r from-primary to-accent rounded-full"></div>
            </div>
            <div className="space-y-4">
              <div className="p-3 rounded-lg bg-primary/5 hover:bg-primary/10 transition-colors">
                <p className="text-sm font-semibold text-primary">Location</p>
                <p className="text-foreground">Based in India</p>
              </div>
              <div className="p-3 rounded-lg bg-primary/5 hover:bg-primary/10 transition-colors">
                <p className="text-sm font-semibold text-primary">Experience</p>
                <p className="text-foreground">5+ years in software development</p>
              </div>
              <div className="p-3 rounded-lg bg-primary/5 hover:bg-primary/10 transition-colors">
                <p className="text-sm font-semibold text-primary">Specialization</p>
                <p className="text-foreground">Full-stack development, AI/ML, UI/UX Design</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
