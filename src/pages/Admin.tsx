import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  BarChart3, 
  Users, 
  FileText, 
  Eye, 
  Edit, 
  Trash2, 
  Plus,
  Search,
  Filter,
  MoreHorizontal,
  TrendingUp,
  Calendar
} from 'lucide-react';

const Admin = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const stats = [
    { icon: FileText, label: 'Total de Artigos', value: '156', change: '+12%' },
    { icon: Users, label: 'Visitantes Únicos', value: '2.3k', change: '+8%' },
    { icon: Eye, label: 'Visualizações', value: '12k', change: '+15%' },
    { icon: TrendingUp, label: 'Taxa de Engajamento', value: '68%', change: '+5%' },
  ];

  const recentArticles = [
    {
      id: 1,
      title: 'Design Systems Modernos com React',
      category: 'Design',
      status: 'Publicado',
      views: 234,
      date: '2024-03-15'
    },
    {
      id: 2,
      title: 'Performance Frontend: Core Web Vitals',
      category: 'Performance',
      status: 'Rascunho',
      views: 0,
      date: '2024-03-14'
    },
    {
      id: 3,
      title: 'TypeScript Avançado: Utility Types',
      category: 'Desenvolvimento',
      status: 'Publicado',
      views: 189,
      date: '2024-03-13'
    }
  ];

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'articles', label: 'Artigos', icon: FileText },
    { id: 'new-article', label: 'Novo Artigo', icon: Plus },
  ];

  const renderDashboard = () => (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-sm text-success">{stat.change}</p>
              </div>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <stat.icon className="w-6 h-6 text-primary" />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Recent Articles */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Artigos Recentes</h3>
        <div className="space-y-4">
          {recentArticles.map((article) => (
            <div key={article.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
              <div className="flex-1">
                <h4 className="font-medium text-foreground">{article.title}</h4>
                <div className="flex items-center space-x-4 mt-2">
                  <Badge variant="secondary">{article.category}</Badge>
                  <span className={`text-xs px-2 py-1 rounded ${
                    article.status === 'Publicado' 
                      ? 'bg-success/10 text-success' 
                      : 'bg-warning/10 text-warning'
                  }`}>
                    {article.status}
                  </span>
                  <span className="text-sm text-muted-foreground">{article.views} views</span>
                  <span className="text-sm text-muted-foreground">{article.date}</span>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm">
                  <Edit className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="sm">
                  <MoreHorizontal className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );

  const renderArticles = () => (
    <div className="space-y-6">
      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input placeholder="Buscar artigos..." className="pl-10" />
        </div>
        <Button variant="outline">
          <Filter className="w-4 h-4 mr-2" />
          Filtros
        </Button>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Novo Artigo
        </Button>
      </div>

      {/* Articles Table */}
      <Card className="p-6">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left text-sm font-medium text-muted-foreground py-3">Título</th>
                <th className="text-left text-sm font-medium text-muted-foreground py-3">Categoria</th>
                <th className="text-left text-sm font-medium text-muted-foreground py-3">Status</th>
                <th className="text-left text-sm font-medium text-muted-foreground py-3">Views</th>
                <th className="text-left text-sm font-medium text-muted-foreground py-3">Data</th>
                <th className="text-left text-sm font-medium text-muted-foreground py-3">Ações</th>
              </tr>
            </thead>
            <tbody>
              {recentArticles.concat([
                {
                  id: 4,
                  title: 'Acessibilidade Web: WCAG 2.1',
                  category: 'Acessibilidade',
                  status: 'Publicado',
                  views: 156,
                  date: '2024-03-12'
                },
                {
                  id: 5,
                  title: 'React 18: Concurrent Features',
                  category: 'React',
                  status: 'Revisão',
                  views: 0,
                  date: '2024-03-11'
                }
              ]).map((article) => (
                <tr key={article.id} className="border-b border-border">
                  <td className="py-4 text-foreground font-medium">{article.title}</td>
                  <td className="py-4">
                    <Badge variant="secondary">{article.category}</Badge>
                  </td>
                  <td className="py-4">
                    <span className={`text-xs px-2 py-1 rounded ${
                      article.status === 'Publicado' 
                        ? 'bg-success/10 text-success' 
                        : article.status === 'Rascunho'
                        ? 'bg-warning/10 text-warning'
                        : 'bg-primary/10 text-primary'
                    }`}>
                      {article.status}
                    </span>
                  </td>
                  <td className="py-4 text-muted-foreground">{article.views}</td>
                  <td className="py-4 text-muted-foreground">{article.date}</td>
                  <td className="py-4">
                    <div className="flex items-center space-x-2">
                      <Button variant="outline" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );

  const renderNewArticle = () => (
    <div className="space-y-6">
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-foreground mb-6">Criar Novo Artigo</h3>
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-foreground">Título</label>
            <Input placeholder="Digite o título do artigo..." className="mt-1" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-foreground">Categoria</label>
              <select className="w-full mt-1 px-3 py-2 border border-border rounded-md bg-background text-foreground">
                <option>Selecione uma categoria</option>
                <option>Design</option>
                <option>Desenvolvimento</option>
                <option>Performance</option>
                <option>Acessibilidade</option>
                <option>JavaScript</option>
                <option>React</option>
              </select>
            </div>
            
            <div>
              <label className="text-sm font-medium text-foreground">Status</label>
              <select className="w-full mt-1 px-3 py-2 border border-border rounded-md bg-background text-foreground">
                <option>Rascunho</option>
                <option>Revisão</option>
                <option>Publicado</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-foreground">Descrição Resumida</label>
            <Textarea 
              placeholder="Escreva uma breve descrição do artigo..."
              className="mt-1"
              rows={3}
            />
          </div>

          <div>
            <label className="text-sm font-medium text-foreground">Conteúdo</label>
            <Textarea 
              placeholder="Escreva o conteúdo completo do artigo..."
              className="mt-1"
              rows={10}
            />
          </div>

          <div>
            <label className="text-sm font-medium text-foreground">Tags</label>
            <Input placeholder="react, typescript, frontend (separadas por vírgula)" className="mt-1" />
          </div>

          <div className="flex items-center space-x-4 pt-4">
            <Button>Salvar Artigo</Button>
            <Button variant="outline">Salvar como Rascunho</Button>
            <Button variant="outline">Pré-visualizar</Button>
          </div>
        </div>
      </Card>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <h1 className="text-xl font-bold text-foreground">Admin Dashboard</h1>
              <Badge variant="secondary">Blog Manager</Badge>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-muted-foreground">Última atualização: há 5 min</span>
              <Button variant="outline" size="sm">Sair</Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-64">
            <nav className="space-y-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                    activeTab === tab.id
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  }`}
                >
                  <tab.icon className="w-5 h-5" />
                  <span>{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {activeTab === 'dashboard' && renderDashboard()}
            {activeTab === 'articles' && renderArticles()}
            {activeTab === 'new-article' && renderNewArticle()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;