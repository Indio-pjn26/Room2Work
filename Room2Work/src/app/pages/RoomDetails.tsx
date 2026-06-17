import { useParams, useNavigate } from 'react-router';
import { useState } from 'react';
import { 
  Star, 
  MapPin, 
  Maximize, 
  Calendar,
  MessageSquare,
  ChevronLeft,
  ChevronRight,
  Check
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Card } from '../components/ui/card';
import { Avatar, AvatarFallback } from '../components/ui/avatar';
import { mockRooms } from '../data/mockData';

export function RoomDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const room = mockRooms.find(r => r.id === id);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!room) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl mb-4">Sala não encontrada</h2>
          <Button onClick={() => navigate('/search')}>Voltar para busca</Button>
        </div>
      </div>
    );
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % room.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + room.images.length) % room.images.length);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Button
          variant="ghost"
          className="mb-4"
          onClick={() => navigate('/search')}
        >
          <ChevronLeft className="w-4 h-4 mr-1" />
          Voltar
        </Button>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image Gallery */}
            <div className="relative aspect-video rounded-xl overflow-hidden bg-gray-900">
              <img
                src={room.images[currentImageIndex]}
                alt={room.name}
                className="w-full h-full object-cover"
              />
              
              {room.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-white rounded-full flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-white rounded-full flex items-center justify-center transition-colors"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                    {room.images.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCurrentImageIndex(idx)}
                        className={`w-2 h-2 rounded-full transition-all ${
                          idx === currentImageIndex
                            ? 'bg-white w-6'
                            : 'bg-white/50'
                        }`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Room Info */}
            <Card className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-3xl mb-2">{room.name}</h1>
                  <div className="flex items-center gap-4 text-gray-600">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      <span>{room.location.neighborhood}, {room.location.city}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Maximize className="w-4 h-4" />
                      <span>{room.size}m²</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  <span className="text-lg font-semibold">{room.rating}</span>
                  <span className="text-gray-500">({room.reviewsCount} avaliações)</span>
                </div>
              </div>

              {room.isFurnished && (
                <Badge className="mb-4 bg-blue-600">Mobiliado</Badge>
              )}

              <p className="text-gray-700 leading-relaxed mb-6">
                {room.description}
              </p>

              {/* Amenities */}
              <div>
                <h3 className="text-lg font-semibold mb-3">Equipamentos e Comodidades</h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {room.amenities.map((amenity) => (
                    <div key={amenity} className="flex items-center gap-2">
                      <Check className="w-5 h-5 text-green-600" />
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            {/* Location */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-3">Localização</h3>
              <div className="space-y-2 text-gray-700">
                <p><strong>Endereço:</strong> {room.location.address}</p>
                <p><strong>Bairro:</strong> {room.location.neighborhood}</p>
                <p><strong>Cidade:</strong> {room.location.city}</p>
              </div>
              <div className="mt-4 h-48 bg-gray-200 rounded-lg flex items-center justify-center text-gray-500">
                Mapa (integração futura)
              </div>
            </Card>

            {/* Owner Info */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Sobre o Anunciante</h3>
              <div className="flex items-center gap-4">
                <Avatar className="w-16 h-16">
                  <AvatarFallback className="text-lg bg-blue-600 text-white">
                    {room.ownerName.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-lg">{room.ownerName}</p>
                  <div className="flex items-center gap-1 text-sm text-gray-600">
                    <Check className="w-4 h-4 text-blue-600" />
                    <span>Verificado</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Booking Sidebar */}
          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-24">
              <div className="mb-6">
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-3xl font-bold">R$ {room.price.hourly}</span>
                  <span className="text-gray-600">/hora</span>
                </div>
                <p className="text-sm text-gray-600">ou R$ {room.price.daily}/dia</p>
              </div>

              <div className="space-y-3">
                <Button className="w-full gap-2" size="lg">
                  <Calendar className="w-5 h-5" />
                  Agendar Visita
                </Button>
                <Button
                  variant="outline"
                  className="w-full gap-2"
                  size="lg"
                  onClick={() => navigate('/chat')}
                >
                  <MessageSquare className="w-5 h-5" />
                  Contatar Proprietário
                </Button>
              </div>

              <div className="mt-6 pt-6 border-t">
                <h4 className="font-semibold mb-3">Horários Disponíveis</h4>
                <p className="text-sm text-gray-600">
                  Entre em contato com o proprietário para verificar a disponibilidade de horários.
                </p>
              </div>

              <div className="mt-6 pt-6 border-t">
                <h4 className="font-semibold mb-2">Política de Cancelamento</h4>
                <p className="text-sm text-gray-600">
                  Cancelamento gratuito até 24 horas antes do horário agendado.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
