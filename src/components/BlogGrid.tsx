import { Calendar, Clock, ArrowRight, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const BlogGrid = () => {
  const blogPosts = [
    {
      id: 1,
      title: 'O Futuro do Design de Interfaces: Tendências para 2024',
      excerpt: 'Exploramos as principais tendências que estão moldando o design de interfaces modernas, desde micro-interações até design de sistemas complexos.',
      category: 'Design',
      readTime: '8 min',
      publishDate: '15 Mar 2024',
      featured: true,
      tags: ['UI/UX', 'Tendências', 'Design Systems']
    },
    {
      id: 2,
      title: 'React Server Components: Guia Completo',
      excerpt: 'Entenda como os Server Components revolucionam a forma como construímos aplicações React, melhorando performance e experiência do usuário.',
      category: 'Desenvolvimento',
      readTime: '12 min',
      publishDate: '10 Mar 2024',
      featured: false,
      tags: ['React', 'Performance', 'Frontend']
    },
    {
      id: 3,
      title: 'Construindo um Design System Escalável',
      excerpt: 'Aprenda a estruturar e implementar um design system que cresce com sua empresa, garantindo consistência e eficiência.',
      category: 'Design',
      readTime: '15 min',
      publishDate: '5 Mar 2024',
      featured: false,
      tags: ['Design System', 'Componentes', 'Escalabilidade']
    },
    {
      id: 4,
      title: 'TypeScript: Dicas Avançadas para Projetos Reais',
      excerpt: 'Técnicas avançadas de TypeScript que farão a diferença em projetos complexos, incluindo utility types e design patterns.',
      category: 'Desenvolvimento',
      readTime: '10 min',
      publishDate: '1 Mar 2024',
      featured: false,
      tags: ['TypeScript', 'JavaScript', 'Desenvolvimento']
    },
    {
      id: 5,
      title: 'A Importância da Acessibilidade no Design',
      excerpt: 'Como criar experiências digitais inclusivas que funcionam para todos os usuários, independente de suas limitações.',
      category: 'Acessibilidade',
      readTime: '6 min',
      publishDate: '25 Fev 2024',
      featured: false,
      tags: ['Acessibilidade', 'Inclusão', 'UX']
    },
    {
      id: 6,
      title: 'Performance Web: Otimizações Essenciais',
      excerpt: 'Estratégias práticas para otimizar a performance de aplicações web modernas, incluindo Core Web Vitals e lazy loading.',
      category: 'Performance',
      readTime: '9 min',
      publishDate: '20 Fev 2024',
      featured: false,
      tags: ['Performance', 'Otimização', 'Web']
    }
  ];

  const categories = ['Todos', 'Design', 'Desenvolvimento', 'Performance', 'Acessibilidade'];

  return (
    <section className="py-16 lg:py-24 bg-gradient-surface">
      <div className="container mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            Últimos Artigos
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Descubra insights valiosos sobre desenvolvimento, design e tecnologia 
            através de artigos cuidadosamente selecionados.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category, index) => (
            <Button
              key={category}
              variant={index === 0 ? "default" : "outline"}
              size="sm"
              className={index === 0 ? "bg-primary hover:bg-primary-hover" : ""}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <article
              key={post.id}
              className={`group cursor-pointer animate-fade-in hover-lift ${
                post.featured && index === 0 
                  ? 'md:col-span-2 lg:col-span-2' 
                  : ''
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="bg-card border border-border rounded-lg overflow-hidden shadow-elegant h-full">
                {/* Image Placeholder */}
                <div className={`bg-gradient-primary ${
                  post.featured && index === 0 ? 'h-64' : 'h-48'
                } flex items-center justify-center relative overflow-hidden`}>
                  <div className="text-6xl font-display font-bold text-primary-foreground/20">
                    {post.category.charAt(0)}
                  </div>
                  {post.featured && (
                    <Badge className="absolute top-4 left-4 bg-accent text-accent-foreground">
                      Destaque
                    </Badge>
                  )}
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Category and Meta */}
                  <div className="flex items-center justify-between mb-3">
                    <Badge variant="secondary" className="text-xs">
                      {post.category}
                    </Badge>
                    <div className="flex items-center text-xs text-muted-foreground space-x-3">
                      <span className="flex items-center">
                        <Calendar className="w-3 h-3 mr-1" />
                        {post.publishDate}
                      </span>
                      <span className="flex items-center">
                        <Clock className="w-3 h-3 mr-1" />
                        {post.readTime}
                      </span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className={`font-display font-semibold text-foreground mb-3 group-hover:text-accent transition-colors ${
                    post.featured && index === 0 ? 'text-xl' : 'text-lg'
                  }`}>
                    {post.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {post.excerpt}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1 mb-4">
                    {post.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center text-xs text-muted-foreground bg-muted px-2 py-1 rounded-md"
                      >
                        <Tag className="w-2 h-2 mr-1" />
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Read More */}
                  <div className="flex items-center text-sm font-medium text-accent group-hover:text-accent-hover transition-colors">
                    Ler artigo
                    <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg">
            Carregar mais artigos
          </Button>
        </div>
      </div>
    </section>
  );
};

export default BlogGrid;