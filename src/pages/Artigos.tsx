import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BlogGrid from '@/components/BlogGrid';
import { Search, Filter, SortDesc } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const Artigos = () => {
  const totalPosts = 156;
  const categories = ['Todos', 'Design', 'Desenvolvimento', 'Performance', 'Acessibilidade', 'JavaScript', 'React'];
  const sortOptions = ['Mais recentes', 'Mais populares', 'Mais comentados'];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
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
            
            {/* Reuse BlogGrid component without the header */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Blog posts will be rendered here - using same structure as BlogGrid */}
              {Array.from({length: 12}).map((_, index) => (
                <article
                  key={index}
                  className="group cursor-pointer animate-fade-in hover-lift"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="bg-card border border-border rounded-lg overflow-hidden shadow-elegant h-full">
                    <div className="bg-gradient-primary h-48 flex items-center justify-center relative overflow-hidden">
                      <div className="text-6xl font-display font-bold text-primary-foreground/20">
                        {(index % 5) + 1}
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded">
                          {categories[(index % (categories.length - 1)) + 1]}
                        </span>
                        <div className="flex items-center text-xs text-muted-foreground space-x-3">
                          <span>Mar {15 - index}</span>
                          <span>{5 + (index % 10)} min</span>
                        </div>
                      </div>
                      <h3 className="font-display font-semibold text-foreground mb-3 group-hover:text-accent transition-colors text-lg">
                        Artigo de Exemplo {index + 1}: Título Interessante
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                        Este é um resumo do artigo que explica brevemente o conteúdo e atrai o leitor para continuar lendo.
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
      </main>
      
      <Footer />
    </div>
  );
};

export default Artigos;