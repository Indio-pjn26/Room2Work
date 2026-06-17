import { Search, SlidersHorizontal } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Slider } from './ui/slider';
import { Checkbox } from './ui/checkbox';
import { SearchFilters as Filters } from '../types';
import { availableAmenities } from '../data/mockData';
import { useState } from 'react';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from './ui/sheet';

interface SearchFiltersProps {
  filters: Filters;
  onFiltersChange: (filters: Filters) => void;
}

export function SearchFilters({ filters, onFiltersChange }: SearchFiltersProps) {
  const [priceRange, setPriceRange] = useState([filters.minPrice || 0, filters.maxPrice || 500]);
  const [sizeRange, setSizeRange] = useState([filters.minSize || 0, filters.maxSize || 100]);

  const handleAmenityToggle = (amenity: string) => {
    const currentAmenities = filters.amenities || [];
    const newAmenities = currentAmenities.includes(amenity)
      ? currentAmenities.filter(a => a !== amenity)
      : [...currentAmenities, amenity];
    
    onFiltersChange({ ...filters, amenities: newAmenities });
  };

  const applyPriceFilter = () => {
    onFiltersChange({
      ...filters,
      minPrice: priceRange[0],
      maxPrice: priceRange[1]
    });
  };

  const applySizeFilter = () => {
    onFiltersChange({
      ...filters,
      minSize: sizeRange[0],
      maxSize: sizeRange[1]
    });
  };

  const FilterContent = () => (
    <div className="space-y-6">
      {/* City Search */}
      <div>
        <Label htmlFor="city" className="mb-2 block">Cidade</Label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            id="city"
            placeholder="Buscar por cidade..."
            value={filters.city || ''}
            onChange={(e) => onFiltersChange({ ...filters, city: e.target.value })}
            className="pl-9"
          />
        </div>
      </div>

      {/* Neighborhood */}
      <div>
        <Label htmlFor="neighborhood" className="mb-2 block">Bairro</Label>
        <Input
          id="neighborhood"
          placeholder="Digite o bairro..."
          value={filters.neighborhood || ''}
          onChange={(e) => onFiltersChange({ ...filters, neighborhood: e.target.value })}
        />
      </div>

      {/* Price Range */}
      <div>
        <Label className="mb-3 block">
          Preço por Hora: R$ {priceRange[0]} - R$ {priceRange[1]}
        </Label>
        <Slider
          value={priceRange}
          onValueChange={setPriceRange}
          onValueCommit={applyPriceFilter}
          min={0}
          max={500}
          step={10}
          className="mb-2"
        />
      </div>

      {/* Size Range */}
      <div>
        <Label className="mb-3 block">
          Tamanho: {sizeRange[0]}m² - {sizeRange[1]}m²
        </Label>
        <Slider
          value={sizeRange}
          onValueChange={setSizeRange}
          onValueCommit={applySizeFilter}
          min={0}
          max={100}
          step={5}
          className="mb-2"
        />
      </div>

      {/* Furnished */}
      <div className="flex items-center gap-2">
        <Checkbox
          id="furnished"
          checked={filters.isFurnished || false}
          onCheckedChange={(checked) => 
            onFiltersChange({ ...filters, isFurnished: checked as boolean })
          }
        />
        <Label htmlFor="furnished" className="cursor-pointer">
          Apenas salas mobiliadas
        </Label>
      </div>

      {/* Amenities */}
      <div>
        <Label className="mb-3 block">Equipamentos e Comodidades</Label>
        <div className="grid grid-cols-2 gap-3">
          {availableAmenities.map((amenity) => (
            <div key={amenity} className="flex items-center gap-2">
              <Checkbox
                id={`amenity-${amenity}`}
                checked={filters.amenities?.includes(amenity) || false}
                onCheckedChange={() => handleAmenityToggle(amenity)}
              />
              <Label
                htmlFor={`amenity-${amenity}`}
                className="text-sm cursor-pointer"
              >
                {amenity}
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Clear Filters */}
      <Button
        variant="outline"
        className="w-full"
        onClick={() => {
          setPriceRange([0, 500]);
          setSizeRange([0, 100]);
          onFiltersChange({});
        }}
      >
        Limpar Filtros
      </Button>
    </div>
  );

  return (
    <div>
      {/* Desktop Filters */}
      <div className="hidden lg:block bg-white rounded-xl border p-6">
        <h3 className="text-lg font-semibold mb-4">Filtros de Busca</h3>
        <FilterContent />
      </div>

      {/* Mobile Filters */}
      <div className="lg:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" className="w-full gap-2">
              <SlidersHorizontal className="w-4 h-4" />
              Filtros
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="overflow-y-auto">
            <SheetHeader>
              <SheetTitle>Filtros de Busca</SheetTitle>
              <SheetDescription>
                Refine sua busca com os filtros abaixo
              </SheetDescription>
            </SheetHeader>
            <div className="mt-6">
              <FilterContent />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  );
}
