import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Search, MapPin, Briefcase, Shield, Clock } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { RoomCard } from '../components/RoomCard';
import { mockRooms } from '../data/mockData';

export function Home() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const recommendedRooms = mockRooms.slice(0, 3);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-700 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl mb-6">
            Encontre o Espaço de Trabalho Perfeito
          </h1>
          <p className="text-xl md:text-2xl mb-10 text-blue-100">
            Salas para reuniões, atendimentos e trabalho por hora ou diária
          </p>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
            <div className="bg-white rounded-full shadow-lg p-2 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-gray-400 ml-4" />
              <Input
                type="text"
                placeholder="Digite a cidade ou bairro..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 border-0 focus-visible:ring-0 text-gray-900"
              />
              <Button type="submit" size="lg" className="rounded-full px-8 bg-blue-600 hover:bg-blue-700">
                <Search className="w-5 h-5 mr-2" />
                Buscar
              </Button>
            </div>
          </form>

          {/* Popular Searches */}
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <span className="text-blue-100 text-sm">Buscas populares:</span>
            {['São Paulo', 'Jardins', 'Pinheiros', 'Vila Madalena'].map((term) => (
              <button
                key={term}
                onClick={() => {
                  setSearchQuery(term);
                  navigate(`/search?q=${encodeURIComponent(term)}`);
                }}
                className="text-sm bg-blue-500/30 hover:bg-blue-500/50 px-4 py-1 rounded-full transition-colors"
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl text-center mb-12">Por que escolher o Room2Work?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Briefcase className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl mb-3">Variedade de Espaços</h3>
              <p className="text-gray-600">
                Desde estações individuais até grandes salas de conferência
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl mb-3">Flexibilidade Total</h3>
              <p className="text-gray-600">
                Alugue por hora ou por dia, conforme sua necessidade
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl mb-3">Espaços Verificados</h3>
              <p className="text-gray-600">
                Todos os estabelecimentos são verificados e avaliados
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Recommended Rooms */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl">Salas Recomendadas</h2>
            <Button variant="link" onClick={() => navigate('/search')}>
              Ver todas
            </Button>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recommendedRooms.map((room) => (
              <RoomCard key={room.id} room={room} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl mb-6">
            Tem salas ou escritórios disponíveis?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Anuncie seus espaços e comece a receber clientes hoje mesmo
          </p>
          <Button
            size="lg"
            variant="secondary"
            className="bg-white text-blue-600 hover:bg-gray-100"
            onClick={() => navigate('/owner-dashboard')}
          >
            Cadastrar Estabelecimento
          </Button>
        </div>
      </section>
    </div>
  );
}
