import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router';
import { RoomCard } from '../components/RoomCard';
import { SearchFilters } from '../components/SearchFilters';
import { mockRooms } from '../data/mockData';
import { SearchFilters as Filters, Room } from '../types';

export function Search() {
  const [searchParams] = useSearchParams();
  const [filters, setFilters] = useState<Filters>({
    city: searchParams.get('q') || ''
  });
  const [filteredRooms, setFilteredRooms] = useState<Room[]>(mockRooms);

  useEffect(() => {
    let results = [...mockRooms];

    // Filter by city
    if (filters.city) {
      results = results.filter(room =>
        room.location.city.toLowerCase().includes(filters.city!.toLowerCase()) ||
        room.location.neighborhood.toLowerCase().includes(filters.city!.toLowerCase())
      );
    }

    // Filter by neighborhood
    if (filters.neighborhood) {
      results = results.filter(room =>
        room.location.neighborhood.toLowerCase().includes(filters.neighborhood!.toLowerCase())
      );
    }

    // Filter by price
    if (filters.minPrice !== undefined) {
      results = results.filter(room => room.price.hourly >= filters.minPrice!);
    }
    if (filters.maxPrice !== undefined) {
      results = results.filter(room => room.price.hourly <= filters.maxPrice!);
    }

    // Filter by size
    if (filters.minSize !== undefined) {
      results = results.filter(room => room.size >= filters.minSize!);
    }
    if (filters.maxSize !== undefined) {
      results = results.filter(room => room.size <= filters.maxSize!);
    }

    // Filter by furnished
    if (filters.isFurnished !== undefined) {
      results = results.filter(room => room.isFurnished === filters.isFurnished);
    }

    // Filter by amenities
    if (filters.amenities && filters.amenities.length > 0) {
      results = results.filter(room =>
        filters.amenities!.every(amenity => room.amenities.includes(amenity))
      );
    }

    setFilteredRooms(results);
  }, [filters]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl mb-6">
          {filters.city ? `Resultados para "${filters.city}"` : 'Buscar Salas'}
        </h1>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <SearchFilters filters={filters} onFiltersChange={setFilters} />
          </div>

          {/* Results */}
          <div className="lg:col-span-3">
            <div className="mb-4 text-gray-600">
              {filteredRooms.length} {filteredRooms.length === 1 ? 'sala encontrada' : 'salas encontradas'}
            </div>

            {filteredRooms.length === 0 ? (
              <div className="bg-white rounded-xl border p-12 text-center">
                <p className="text-gray-500 text-lg">
                  Nenhuma sala encontrada com os filtros selecionados.
                </p>
                <p className="text-gray-400 mt-2">
                  Tente ajustar os filtros de busca.
                </p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredRooms.map((room) => (
                  <RoomCard key={room.id} room={room} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
