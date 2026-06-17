import { Link } from 'react-router';
import { Star, MapPin, Maximize } from 'lucide-react';
import { Room } from '../types';
import { Badge } from './ui/badge';

interface RoomCardProps {
  room: Room;
}

export function RoomCard({ room }: RoomCardProps) {
  return (
    <Link to={`/room/${room.id}`} className="group block">
      <div className="bg-white rounded-xl overflow-hidden border hover:shadow-lg transition-shadow duration-300">
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={room.images[0]}
            alt={room.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {room.isFurnished && (
            <Badge className="absolute top-3 right-3 bg-blue-600 text-white">
              Mobiliado
            </Badge>
          )}
        </div>

        <div className="p-4">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="text-lg font-semibold text-gray-900 line-clamp-1 group-hover:text-blue-600 transition-colors">
              {room.name}
            </h3>
            <div className="flex items-center gap-1 shrink-0">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-medium">{room.rating}</span>
              <span className="text-xs text-gray-500">({room.reviewsCount})</span>
            </div>
          </div>

          <div className="flex items-center gap-1 text-sm text-gray-600 mb-3">
            <MapPin className="w-4 h-4" />
            <span>{room.location.neighborhood}, {room.location.city}</span>
          </div>

          <div className="flex items-center gap-3 mb-3">
            <div className="flex items-center gap-1 text-sm text-gray-600">
              <Maximize className="w-4 h-4" />
              <span>{room.size}m²</span>
            </div>
            <div className="text-sm text-gray-600">
              {room.amenities.slice(0, 2).join(' • ')}
            </div>
          </div>

          <div className="flex items-baseline gap-2 pt-3 border-t">
            <span className="text-2xl font-bold text-gray-900">
              R$ {room.price.hourly}
            </span>
            <span className="text-sm text-gray-500">/hora</span>
            <span className="text-sm text-gray-400 ml-auto">
              ou R$ {room.price.daily}/dia
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
