import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Mail, Phone, MapPin, Send, Clock, MessageCircle, Github, Linkedin } from 'lucide-react';

const Contato = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'contato@modernblog.dev',
      description: 'Resposta em até 24h'
    },
    {
      icon: Phone,
      label: 'Telefone',
      value: '+55 (11) 99999-9999',
      description: 'Segunda a sexta, 9h às 18h'
    },
    {
      icon: MapPin,
      label: 'Localização',
      value: 'São Paulo, SP',
      description: 'Disponível para projetos remotos'
    }
  ];

  const socialLinks = [
    { icon: Github, label: 'GitHub', url: '#', description: 'Veja meus projetos' },
    { icon: Linkedin, label: 'LinkedIn', url: '#', description: 'Conecte-se comigo' },
    { icon: Mail, label: 'Email', url: '#', description: 'Envie uma mensagem' }
  ];

  const faqItems = [
    {
      question: 'Como posso entrar em contato?',
      answer: 'Você pode me contactar através do formulário abaixo, email ou redes sociais. Respondo normalmente em até 24 horas.'
    },
    {
      question: 'Aceita projetos freelance?',
      answer: 'Sim! Estou sempre aberto a novos projetos interessantes. Entre em contato para discutirmos sua ideia.'
    },
    {
      question: 'Qual é o prazo médio dos projetos?',
      answer: 'Depende da complexidade, mas projetos pequenos levam 1-2 semanas, médios 3-4 semanas, e grandes 2-3 meses.'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-surface py-16 lg:py-20">
          <div className="container mx-auto px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <Badge className="mb-4 bg-accent/10 text-accent border-accent/20">
                <MessageCircle className="w-3 h-3 mr-1" />
                Vamos conversar
              </Badge>
              
              <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-6">
                Entre em <span className="text-gradient">Contato</span>
              </h1>
              
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
                Tem um projeto em mente? Quer discutir uma oportunidade? 
                Ou apenas quer bater um papo sobre tecnologia? Ficarei feliz em conversar!
              </p>
              
              <div className="flex items-center justify-center space-x-6 text-sm text-muted-foreground">
                <div className="flex items-center">
                  <Clock className="w-4 h-4 mr-2 text-accent" />
                  Resposta rápida
                </div>
                <div className="flex items-center">
                  <MessageCircle className="w-4 h-4 mr-2 text-accent" />
                  Conversas produtivas
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Form & Info */}
        <section className="py-16">
          <div className="container mx-auto px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Contact Form */}
                <div className="animate-fade-in">
                  <h2 className="text-2xl font-display font-bold text-foreground mb-6">
                    Envie uma Mensagem
                  </h2>
                  
                  <form className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Nome *
                        </label>
                        <Input placeholder="Seu nome completo" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Email *
                        </label>
                        <Input type="email" placeholder="seu@email.com" />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Assunto *
                      </label>
                      <Input placeholder="Sobre o que você gostaria de conversar?" />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Tipo de Projeto
                      </label>
                      <select className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground">
                        <option value="">Selecione uma opção</option>
                        <option value="website">Website/Landing Page</option>
                        <option value="webapp">Aplicação Web</option>
                        <option value="ecommerce">E-commerce</option>
                        <option value="dashboard">Dashboard/Admin</option>
                        <option value="consultoria">Consultoria</option>
                        <option value="outro">Outro</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Mensagem *
                      </label>
                      <Textarea 
                        placeholder="Conte-me mais sobre seu projeto, prazos, orçamento e qualquer detalhe relevante..."
                        rows={6}
                      />
                    </div>
                    
                    <Button size="lg" className="w-full bg-accent hover:bg-accent-hover text-accent-foreground">
                      <Send className="w-4 h-4 mr-2" />
                      Enviar Mensagem
                    </Button>
                  </form>
                </div>

                {/* Contact Info & Social */}
                <div className="animate-fade-in" style={{ animationDelay: '200ms' }}>
                  <h2 className="text-2xl font-display font-bold text-foreground mb-6">
                    Informações de Contato
                  </h2>
                  
                  {/* Contact Cards */}
                  <div className="space-y-4 mb-8">
                    {contactInfo.map((info, index) => (
                      <div
                        key={info.label}
                        className="bg-card border border-border rounded-lg p-4 hover-lift"
                      >
                        <div className="flex items-start space-x-4">
                          <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                            <info.icon className="w-5 h-5 text-accent" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-medium text-foreground">{info.label}</h4>
                            <p className="text-foreground font-medium">{info.value}</p>
                            <p className="text-sm text-muted-foreground">{info.description}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Social Links */}
                  <h3 className="text-lg font-display font-semibold text-foreground mb-4">
                    Redes Sociais
                  </h3>
                  
                  <div className="grid grid-cols-1 gap-3">
                    {socialLinks.map((social, index) => (
                      <a
                        key={social.label}
                        href={social.url}
                        className="flex items-center space-x-4 p-3 bg-card border border-border rounded-lg hover:border-accent transition-colors group"
                      >
                        <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-accent/10 transition-colors">
                          <social.icon className="w-4 h-4 text-primary group-hover:text-accent transition-colors" />
                        </div>
                        <div>
                          <p className="font-medium text-foreground group-hover:text-accent transition-colors">
                            {social.label}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {social.description}
                          </p>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 bg-gradient-surface">
          <div className="container mx-auto px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-display font-bold text-foreground text-center mb-12">
                Perguntas Frequentes
              </h2>
              
              <div className="space-y-6">
                {faqItems.map((item, index) => (
                  <div
                    key={index}
                    className="bg-card border border-border rounded-lg p-6 animate-fade-in"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <h4 className="font-display font-semibold text-foreground text-lg mb-3">
                      {item.question}
                    </h4>
                    <p className="text-muted-foreground leading-relaxed">
                      {item.answer}
                    </p>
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
              <h2 className="text-3xl font-display font-bold mb-4">
                Pronto para começar?
              </h2>
              <p className="text-lg text-primary-foreground/90 mb-8">
                Seja para um projeto, parceria ou apenas uma conversa, 
                estou sempre disponível para novas oportunidades.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-accent hover:bg-accent-hover text-accent-foreground">
                  <Mail className="w-4 h-4 mr-2" />
                  Enviar Email Direto
                </Button>
                <Button variant="outline" size="lg" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                  <Phone className="w-4 h-4 mr-2" />
                  Agendar Ligação
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Contato;