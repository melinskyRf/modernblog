import { PenTool, Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Footer = () => {
  const footerLinks = {
    blog: [
      { label: 'Todos os artigos', href: '/artigos' },
      { label: 'Categorias', href: '/categorias' },
      { label: 'Tags populares', href: '/tags' },
      { label: 'Arquivo', href: '/arquivo' },
    ],
    sobre: [
      { label: 'Sobre o projeto', href: '/sobre' },
      { label: 'Política de privacidade', href: '/privacidade' },
      { label: 'Termos de uso', href: '/termos' },
      { label: 'Contato', href: '/contato' },
    ],
    social: [
      { label: 'GitHub', href: '#', icon: Github },
      { label: 'LinkedIn', href: '#', icon: Linkedin },
      { label: 'Email', href: '#', icon: Mail },
    ]
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-6 lg:px-8">
        {/* Main Footer */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                <PenTool className="w-4 h-4 text-accent-foreground" />
              </div>
              <h3 className="text-xl font-display font-bold">
                Modern<span className="text-accent-foreground">Blog</span>
              </h3>
            </div>
            <p className="text-primary-foreground/80 mb-6 max-w-md leading-relaxed">
              Um projeto de portfólio que demonstra habilidades em design moderno, 
              desenvolvimento frontend e criação de experiências digitais excepcionais.
            </p>
            <div className="flex space-x-4">
              {footerLinks.social.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary-foreground/10 hover:bg-accent hover:text-accent-foreground transition-all duration-200"
                  aria-label={link.label}
                >
                  <link.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Blog Links */}
          <div>
            <h4 className="font-display font-semibold mb-4">Blog</h4>
            <ul className="space-y-3">
              {footerLinks.blog.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* About Links */}
          <div>
            <h4 className="font-display font-semibold mb-4">Sobre</h4>
            <ul className="space-y-3">
              {footerLinks.sobre.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/20 py-6 flex flex-col sm:flex-row items-center justify-between">
          <p className="text-primary-foreground/60 text-sm mb-4 sm:mb-0">
            © 2024 ModernBlog. Projeto desenvolvido para portfólio.
          </p>
          <Button
            variant="ghost"
            size="sm"
            onClick={scrollToTop}
            className="text-primary-foreground/70 hover:text-primary-foreground hover:bg-primary-foreground/10"
          >
            <ArrowUp className="w-4 h-4 mr-2" />
            Voltar ao topo
          </Button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;