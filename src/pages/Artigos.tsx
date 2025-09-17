import BlogGrid from '@/components/BlogGrid';
import { Search, Filter, SortDesc } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const Artigos = () => {
  const totalPosts = 156;
  const categories = ['Todos', 'Design', 'Desenvolvimento', 'Performance', 'Acessibilidade', 'JavaScript', 'React'];
  const sortOptions = ['Mais recentes', 'Mais populares', 'Mais comentados'];

  const articles = [
    {
      id: 1,
      title: "Design Systems Modernos com React e TypeScript",
      description: "Aprenda a criar design systems escaláveis usando as melhores práticas da indústria. Este artigo explora componentes reutilizáveis, tokens de design e documentação automática.",
      category: "Design",
      image: "/src/assets/web-design.jpg",
      date: "Mar 15",
      readTime: "8 min",
      featured: true
    },
    {
      id: 2,
      title: "Performance Frontend: Core Web Vitals na Prática",
      description: "Otimize sua aplicação React para obter as melhores métricas de Core Web Vitals. Técnicas avançadas de lazy loading, code splitting e cache strategies.",
      category: "Performance",
      image: "/src/assets/tech-workspace.jpg",
      date: "Mar 14",
      readTime: "12 min",
      featured: true
    },
    {
      id: 3,
      title: "TypeScript Avançado: Utility Types e Generics",
      description: "Domine os conceitos avançados do TypeScript para escrever código mais seguro e expressivo. Explore utility types, generics condicionais e template literals.",
      category: "Desenvolvimento",
      image: "/src/assets/code-editor.jpg",
      date: "Mar 13",
      readTime: "10 min",
      featured: false
    },
    {
      id: 4,
      title: "Acessibilidade Web: WCAG 2.1 Completo",
      description: "Guia prático para implementar todas as diretrizes WCAG 2.1. Aprenda a criar interfaces inclusivas com foco em screen readers e navegação por teclado.",
      category: "Acessibilidade",
      image: "/src/assets/hero-bg.jpg",
      date: "Mar 12",
      readTime: "15 min",
      featured: true
    },
    {
      id: 5,
      title: "React 18: Concurrent Features e Suspense",
      description: "Explore as novas funcionalidades do React 18, incluindo automatic batching, concurrent rendering e como usar Suspense para melhor UX.",
      category: "React",
      image: "/src/assets/web-design.jpg",
      date: "Mar 11",
      readTime: "9 min",
      featured: false
    },
    {
      id: 6,
      title: "CSS Grid e Flexbox: Layout Moderno",
      description: "Aprenda a combinar CSS Grid e Flexbox para criar layouts responsivos e flexíveis. Exemplos práticos e casos de uso reais.",
      category: "Design",
      image: "/src/assets/tech-workspace.jpg",
      date: "Mar 10",
      readTime: "7 min",
      featured: false
    }
  ];

  return (
    <div>
      
        {/* Page Header */}
        <section className="bg-gradient-surface py-16 lg:py-20">
          <div className="container mx-auto px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
                Todos os Artigos
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                Explore nossa coleção completa de {totalPosts} artigos sobre design, 
                desenvolvimento e tecnologia.
              </p>
              
              {/* Search and Filter Bar */}
              <div className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input 
                    placeholder="Buscar artigos..." 
                    className="pl-10 h-12"
                  />
                </div>
                <Button variant="outline" className="h-12 px-6">
                  <Filter className="w-4 h-4 mr-2" />
                  Filtros
                </Button>
                <Button variant="outline" className="h-12 px-6">
                  <SortDesc className="w-4 h-4 mr-2" />
                  Ordenar
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Categories Filter */}
        <section className="py-8 border-b border-border">
          <div className="container mx-auto px-6 lg:px-8">
            <div className="flex flex-wrap justify-center gap-2">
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
          </div>
        </section>

        {/* Articles Grid */}
        <section className="py-12">
          <div className="container mx-auto px-6 lg:px-8">
            <div className="mb-8 flex items-center justify-between">
              <p className="text-muted-foreground">
                Mostrando <span className="font-medium text-foreground">12</span> de{' '}
                <span className="font-medium text-foreground">{totalPosts}</span> artigos
              </p>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <span>Ordenar por:</span>
                <select className="bg-background border border-border rounded px-2 py-1 text-foreground">
                  {sortOptions.map(option => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>
            </div>
            
            {/* Articles Grid with Real Content */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {articles.concat(Array.from({length: 6}, (_, i) => ({
                id: i + 7,
                title: `Artigo de Exemplo ${i + 7}: Título Interessante sobre ${categories[(i % (categories.length - 1)) + 1]}`,
                description: "Este é um resumo do artigo que explica brevemente o conteúdo e técnicas abordadas, atraindo o leitor para continuar lendo e aprender mais sobre o assunto.",
                category: categories[(i % (categories.length - 1)) + 1],
                image: `/src/assets/${['web-design.jpg', 'tech-workspace.jpg', 'code-editor.jpg', 'hero-bg.jpg'][i % 4]}`,
                date: `Mar ${10 - i}`,
                readTime: `${5 + (i % 8)} min`,
                featured: false
              }))).map((article, index) => (
                <article
                  key={article.id}
                  className="group cursor-pointer animate-fade-in hover-lift"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="bg-card border border-border rounded-lg overflow-hidden shadow-elegant h-full">
                    <div className="relative overflow-hidden h-48">
                      <img
                        src={article.image}
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      {article.featured && (
                        <div className="absolute top-3 left-3">
                          <span className="bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full font-medium">
                            Destaque
                          </span>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent"></div>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded">
                          {article.category}
                        </span>
                        <div className="flex items-center text-xs text-muted-foreground space-x-3">
                          <span>{article.date}</span>
                          <span>{article.readTime}</span>
                        </div>
                      </div>
                      <h3 className="font-display font-semibold text-foreground mb-3 group-hover:text-accent transition-colors text-lg line-clamp-2">
                        {article.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-3">
                        {article.description}
                      </p>
                      <div className="flex items-center text-sm font-medium text-accent group-hover:text-accent-hover transition-colors">
                        Ler artigo
                        <span className="ml-1 group-hover:translate-x-1 transition-transform">→</span>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center mt-12">
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm" disabled>Anterior</Button>
                <Button variant="default" size="sm">1</Button>
                <Button variant="outline" size="sm">2</Button>
                <Button variant="outline" size="sm">3</Button>
                <span className="px-2 text-muted-foreground">...</span>
                <Button variant="outline" size="sm">13</Button>
                <Button variant="outline" size="sm">Próxima</Button>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  };

export default Artigos;