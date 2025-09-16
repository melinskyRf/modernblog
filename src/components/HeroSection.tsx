import { ArrowRight, TrendingUp, Users, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroImage from '@/assets/hero-bg.jpg';

const HeroSection = () => {
  const stats = [
    { icon: BookOpen, label: 'Artigos', value: '45+' },
    { icon: Users, label: 'Leitores', value: '2.3k+' },
    { icon: TrendingUp, label: 'Views/mês', value: '12k+' },
  ];

  return (
    <section className="relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Hero Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-accent/80"></div>
      </div>

      {/* Content */}
      <div className="relative container mx-auto px-6 lg:px-8 py-20 lg:py-32">
        <div className="max-w-4xl">
          {/* Badge */}
          <div className="inline-flex items-center rounded-full bg-background/10 px-4 py-2 text-sm text-primary-foreground backdrop-blur-sm border border-background/20 mb-8 animate-fade-in">
            <TrendingUp className="w-4 h-4 mr-2" />
            Blog em destaque no portfólio
          </div>

          {/* Main Title */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary-foreground mb-6 animate-slide-up">
            Desenvolvimento Web
            <span className="block text-accent-foreground">
              Moderno & Escalável
            </span>
          </h1>

          {/* Description */}
          <p className="text-lg md:text-xl text-primary-foreground/90 mb-8 max-w-2xl leading-relaxed animate-fade-in">
            Artigos técnicos sobre React, TypeScript, Next.js e as tecnologias mais atuais do 
            desenvolvimento frontend. Conteúdo prático para desenvolvedores que buscam excelência.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-12 animate-scale-in">
            <Button size="lg" className="bg-accent hover:bg-accent-hover text-accent-foreground group">
              Explorar Artigos
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
            >
              Sobre o Projeto
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-md animate-fade-in">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-background/10 backdrop-blur-sm border border-background/20 mb-3">
                  <stat.icon className="w-5 h-5 text-primary-foreground" />
                </div>
                <div className="text-2xl font-bold text-primary-foreground mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-primary-foreground/80">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary-foreground/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary-foreground/60 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;