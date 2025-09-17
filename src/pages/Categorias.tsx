import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { BookOpen, TrendingUp, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

const Categorias = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  
  const categories = [
    {
      name: 'Design',
      description: 'UI/UX, Design Systems, Prototipagem e tendências visuais',
      postCount: 45,
      color: 'bg-blue-500',
      trending: true,
      tags: ['UI/UX', 'Figma', 'Design Systems', 'Prototipagem']
    },
    {
      name: 'Desenvolvimento',
      description: 'JavaScript, React, TypeScript e desenvolvimento frontend',
      postCount: 62,
      color: 'bg-green-500',
      trending: true,
      tags: ['JavaScript', 'React', 'TypeScript', 'Node.js']
    },
    {
      name: 'Performance',
      description: 'Otimização, Core Web Vitals e melhores práticas',
      postCount: 28,
      color: 'bg-orange-500',
      trending: false,
      tags: ['Otimização', 'Performance', 'SEO', 'Web Vitals']
    },
    {
      name: 'Acessibilidade',
      description: 'Inclusão digital, WCAG e design universal',
      postCount: 15,
      color: 'bg-purple-500',
      trending: false,
      tags: ['A11y', 'WCAG', 'Inclusão', 'Screen Readers']
    },
    {
      name: 'CSS & Styling',
      description: 'CSS moderno, animations, layouts e styling',
      postCount: 33,
      color: 'bg-pink-500',
      trending: true,
      tags: ['CSS', 'Tailwind', 'Animations', 'Grid/Flexbox']
    },
    {
      name: 'Ferramentas',
      description: 'VSCode, Git, webpack, Vite e produtividade',
      postCount: 21,
      color: 'bg-indigo-500',
      trending: false,
      tags: ['Git', 'VSCode', 'Webpack', 'Vite']
    }
  ];

  const totalPosts = categories.reduce((sum, cat) => sum + cat.postCount, 0);

  const handleCategoryClick = (categoryName: string) => {
    setSelectedCategory(categoryName);
    navigate(`/artigos?categoria=${encodeURIComponent(categoryName)}`);
  };

  const handleTagClick = (tag: string) => {
    navigate(`/artigos?tag=${encodeURIComponent(tag)}`);
  };

  return (
    <div>
        {/* Page Header */}
        <section className="bg-gradient-surface py-16 lg:py-20">
          <div className="container mx-auto px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
                Categorias
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                Explore nossos artigos organizados por categorias. 
                Total de <span className="font-semibold text-foreground">{totalPosts} artigos</span> em{' '}
                <span className="font-semibold text-foreground">{categories.length} categorias</span>.
              </p>
              
              {/* Stats */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto">
                <div className="text-center">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                    <BookOpen className="w-6 h-6 text-accent" />
                  </div>
                  <div className="text-2xl font-bold text-foreground">{totalPosts}</div>
                  <div className="text-sm text-muted-foreground">Total de Artigos</div>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                    <TrendingUp className="w-6 h-6 text-primary" />
                  </div>
                  <div className="text-2xl font-bold text-foreground">3</div>
                  <div className="text-sm text-muted-foreground">Em Destaque</div>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                    <Calendar className="w-6 h-6 text-success" />
                  </div>
                  <div className="text-2xl font-bold text-foreground">2x</div>
                  <div className="text-sm text-muted-foreground">Por Semana</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Categories Grid */}
        <section className="py-16">
          <div className="container mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {categories.map((category, index) => (
                <div
                  key={category.name}
                  className="group cursor-pointer animate-fade-in hover-lift"
                  style={{ animationDelay: `${index * 100}ms` }}
                  onClick={() => handleCategoryClick(category.name)}
                >
                  <div className="bg-card border border-border rounded-lg overflow-hidden shadow-elegant h-full p-6">
                    {/* Category Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className={`w-12 h-12 ${category.color} rounded-lg flex items-center justify-center`}>
                          <span className="text-white font-bold text-lg">
                            {category.name.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <h3 className="font-display font-semibold text-foreground text-xl group-hover:text-accent transition-colors">
                            {category.name}
                          </h3>
                          <div className="flex items-center space-x-2 mt-1">
                            <span className="text-sm text-muted-foreground">
                              {category.postCount} artigos
                            </span>
                            {category.trending && (
                              <Badge variant="secondary" className="text-xs">
                                <TrendingUp className="w-3 h-3 mr-1" />
                                Em alta
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                      {category.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {category.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded-md cursor-pointer hover:bg-accent hover:text-accent-foreground transition-colors"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleTagClick(tag);
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Action */}
                    <Button 
                      variant="outline" 
                      className="w-full group-hover:border-accent group-hover:text-accent transition-colors"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCategoryClick(category.name);
                      }}
                    >
                      Ver artigos de {category.name}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Popular Tags */}
        <section className="py-16 bg-gradient-surface">
          <div className="container mx-auto px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-display font-bold text-foreground mb-4">
                Tags Populares
              </h2>
              <p className="text-muted-foreground">
                Encontre conteúdo específico através das tags mais utilizadas
              </p>
            </div>
            
            <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
              {[
                'React', 'TypeScript', 'CSS', 'JavaScript', 'Design Systems', 'UI/UX',
                'Performance', 'Accessibility', 'Frontend', 'Tailwind CSS', 'Figma',
                'Git', 'VSCode', 'Web Development', 'Responsive Design', 'Animation'
              ].map((tag, index) => (
                <Button
                  key={tag}
                  variant="outline"
                  size="sm"
                  className="hover:bg-accent hover:text-accent-foreground transition-colors"
                  style={{ animationDelay: `${index * 50}ms` }}
                  onClick={() => handleTagClick(tag)}
                >
                  {tag}
                </Button>
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  };

export default Categorias;