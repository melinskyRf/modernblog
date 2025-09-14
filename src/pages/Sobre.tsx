import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Code, Palette, Rocket, Heart, Github, Linkedin, Mail, Download } from 'lucide-react';

const Sobre = () => {
  const skills = [
    { name: 'Frontend Development', level: 95, category: 'Desenvolvimento' },
    { name: 'React & TypeScript', level: 90, category: 'Desenvolvimento' },
    { name: 'UI/UX Design', level: 85, category: 'Design' },
    { name: 'CSS & Tailwind', level: 92, category: 'Design' },
    { name: 'Performance Optimization', level: 88, category: 'Desenvolvimento' },
    { name: 'Accessibility', level: 80, category: 'Design' }
  ];

  const technologies = [
    'React', 'TypeScript', 'JavaScript', 'Next.js', 'Tailwind CSS', 'Node.js',
    'Figma', 'Git', 'Vite', 'Webpack', 'Jest', 'Cypress'
  ];

  const projects = [
    {
      title: 'E-commerce Platform',
      description: 'Plataforma completa de e-commerce com React, TypeScript e Stripe',
      tech: ['React', 'TypeScript', 'Tailwind', 'Stripe'],
      status: 'Finalizado'
    },
    {
      title: 'Design System',
      description: 'Sistema de design escalável com componentes reutilizáveis',
      tech: ['React', 'Storybook', 'CSS', 'Figma'],
      status: 'Em andamento'
    },
    {
      title: 'Dashboard Analytics',
      description: 'Dashboard responsivo para análise de dados com gráficos interativos',
      tech: ['React', 'D3.js', 'TypeScript', 'Node.js'],
      status: 'Finalizado'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-surface py-16 lg:py-24">
          <div className="container mx-auto px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                {/* Content */}
                <div className="animate-fade-in">
                  <Badge className="mb-4 bg-accent/10 text-accent border-accent/20">
                    <Heart className="w-3 h-3 mr-1" />
                    Projeto de Portfólio
                  </Badge>
                  
                  <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-6">
                    Sobre o <span className="text-gradient">ModernBlog</span>
                  </h1>
                  
                  <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                    Este projeto foi desenvolvido para demonstrar habilidades avançadas em 
                    <strong className="text-foreground"> desenvolvimento frontend</strong> e 
                    <strong className="text-foreground"> design de interfaces</strong> modernas.
                  </p>
                  
                  <p className="text-muted-foreground leading-relaxed mb-8">
                    O ModernBlog representa a união entre funcionalidade e estética, 
                    implementando as melhores práticas de desenvolvimento web, design responsivo 
                    e experiência do usuário. Cada detalhe foi cuidadosamente pensado para 
                    criar uma experiência digital excepcional.
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button className="bg-accent hover:bg-accent-hover text-accent-foreground">
                      <Download className="w-4 h-4 mr-2" />
                      Ver Código no GitHub
                    </Button>
                    <Button variant="outline">
                      <Mail className="w-4 h-4 mr-2" />
                      Entrar em Contato
                    </Button>
                  </div>
                </div>

                {/* Profile Card */}
                <div className="animate-scale-in">
                  <div className="bg-card border border-border rounded-lg p-8 shadow-elegant">
                    <div className="w-24 h-24 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-6">
                      <Code className="w-12 h-12 text-primary-foreground" />
                    </div>
                    
                    <h3 className="text-xl font-display font-semibold text-center text-foreground mb-2">
                      Desenvolvedor Frontend
                    </h3>
                    
                    <p className="text-center text-muted-foreground mb-6">
                      Especializado em React, TypeScript e Design Systems
                    </p>
                    
                    <div className="flex justify-center space-x-4">
                      <Button variant="outline" size="sm">
                        <Github className="w-4 h-4" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <Linkedin className="w-4 h-4" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <Mail className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section className="py-16">
          <div className="container mx-auto px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-display font-bold text-foreground text-center mb-12">
                Habilidades Técnicas
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {skills.map((skill, index) => (
                  <div
                    key={skill.name}
                    className="animate-fade-in"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-foreground">{skill.name}</span>
                      <span className="text-sm text-muted-foreground">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className="bg-accent h-2 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Technologies */}
        <section className="py-16 bg-gradient-surface">
          <div className="container mx-auto px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-display font-bold text-foreground mb-8">
                Tecnologias Utilizadas
              </h2>
              
              <div className="flex flex-wrap justify-center gap-3">
                {technologies.map((tech, index) => (
                  <Badge
                    key={tech}
                    variant="secondary"
                    className="text-sm py-2 px-4 animate-fade-in hover:bg-accent hover:text-accent-foreground transition-colors cursor-pointer"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Projects Showcase */}
        <section className="py-16">
          <div className="container mx-auto px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl font-display font-bold text-foreground text-center mb-12">
                Outros Projetos em Destaque
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project, index) => (
                  <div
                    key={project.title}
                    className="bg-card border border-border rounded-lg p-6 shadow-elegant hover-lift animate-fade-in"
                    style={{ animationDelay: `${index * 150}ms` }}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="font-display font-semibold text-foreground text-lg">
                        {project.title}
                      </h3>
                      <Badge 
                        variant={project.status === 'Finalizado' ? 'default' : 'secondary'}
                        className="text-xs"
                      >
                        {project.status}
                      </Badge>
                    </div>
                    
                    <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                      {project.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    
                    <Button variant="outline" size="sm" className="w-full">
                      Ver Projeto
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container mx-auto px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <Rocket className="w-12 h-12 mx-auto mb-6 text-accent-foreground" />
              <h2 className="text-3xl font-display font-bold mb-4">
                Gostou do que viu?
              </h2>
              <p className="text-lg text-primary-foreground/90 mb-8">
                Este é apenas um exemplo do que posso criar. Vamos conversar sobre seu próximo projeto!
              </p>
              <Button size="lg" className="bg-accent hover:bg-accent-hover text-accent-foreground">
                <Mail className="w-4 h-4 mr-2" />
                Vamos conversar
              </Button>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Sobre;