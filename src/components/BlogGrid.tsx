import { Calendar, Clock, ArrowRight, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import techWorkspace from '@/assets/tech-workspace.jpg';
import codeEditor from '@/assets/code-editor.jpg';
import webDesign from '@/assets/web-design.jpg';

const BlogGrid = () => {
  const blogPosts = [
    {
      id: 1,
      title: 'React 18: Concurrent Features e Suspense na Prática',
      excerpt: 'Descubra como as novas funcionalidades do React 18 podem revolucionar suas aplicações, incluindo Automatic Batching, Transitions e Server Components.',
      category: 'React',
      readTime: '12 min',
      publishDate: '15 Mar 2024',
      featured: true,
      tags: ['React', 'Suspense', 'Performance'],
      image: codeEditor
    },
    {
      id: 2,
      title: 'TypeScript 5.0: Novidades que Todo Dev Precisa Saber',
      excerpt: 'Exploramos as principais melhorias do TypeScript 5.0, incluindo decorators, const assertions e performance otimizations.',
      category: 'TypeScript',
      readTime: '8 min',
      publishDate: '12 Mar 2024',
      featured: false,
      tags: ['TypeScript', 'JavaScript', 'Desenvolvimento'],
      image: techWorkspace
    },
    {
      id: 3,
      title: 'Design Systems Escaláveis com Tailwind CSS',
      excerpt: 'Como construir sistemas de design consistentes e escaláveis usando Tailwind CSS, custom properties e component libraries.',
      category: 'Design System',
      readTime: '15 min',
      publishDate: '10 Mar 2024',
      featured: false,
      tags: ['Design System', 'Tailwind', 'CSS'],
      image: webDesign
    },
    {
      id: 4,
      title: 'Next.js 14: App Router e Server Actions',
      excerpt: 'Um deep dive nas novidades do Next.js 14, explorando o App Router, Server Actions e as melhorias de performance.',
      category: 'Next.js',
      readTime: '10 min',
      publishDate: '8 Mar 2024',
      featured: false,
      tags: ['Next.js', 'React', 'Full-stack'],
      image: codeEditor
    },
    {
      id: 5,
      title: 'Performance Web: Core Web Vitals em 2024',
      excerpt: 'Estratégias avançadas para otimizar LCP, FID e CLS, incluindo resource hints, critical path optimization e lazy loading.',
      category: 'Performance',
      readTime: '18 min',
      publishDate: '5 Mar 2024',
      featured: false,
      tags: ['Performance', 'Core Web Vitals', 'Otimização'],
      image: techWorkspace
    },
    {
      id: 6,
      title: 'Micro-frontends: Arquitetura para Times Ágeis',
      excerpt: 'Como implementar micro-frontends de forma eficiente, abordando Module Federation, shared dependencies e deploy strategies.',
      category: 'Arquitetura',
      readTime: '14 min',
      publishDate: '3 Mar 2024',
      featured: false,
      tags: ['Arquitetura', 'Micro-frontends', 'Escalabilidade'],
      image: webDesign
    }
  ];

  const categories = ['Todos', 'React', 'TypeScript', 'Design System', 'Next.js', 'Performance'];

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
                {/* Image */}
                <div className={`relative overflow-hidden ${
                  post.featured && index === 0 ? 'h-64' : 'h-48'
                }`}>
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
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