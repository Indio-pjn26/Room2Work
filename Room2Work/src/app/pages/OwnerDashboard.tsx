import { useState } from 'react';
import { Plus, Eye, Calendar, DollarSign, Upload, MapPin, Maximize } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Checkbox } from '../components/ui/checkbox';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Badge } from '../components/ui/badge';
import { mockOwnerStats, mockRooms, availableAmenities } from '../data/mockData';
import { RoomCard } from '../components/RoomCard';

export function OwnerDashboard() {
  const [showAddRoom, setShowAddRoom] = useState(false);
  const ownerRooms = mockRooms.filter(r => r.ownerId === 'owner1');

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl mb-2">Área do Proprietário</h1>
            <p className="text-gray-600">Gerencie seus espaços e acompanhe seus resultados</p>
          </div>
          <Button onClick={() => setShowAddRoom(!showAddRoom)} className="gap-2">
            <Plus className="w-5 h-5" />
            Nova Sala
          </Button>
        </div>

        {/* Stats */}
          <Card className="p-6">
        <div className="grid md:grid-cols-4 gap-6 mb-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <MapPin className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Salas Cadastradas</p>
                <p className="text-2xl font-bold">{mockOwnerStats.totalRooms}</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <Eye className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Visualizações</p>
                <p className="text-2xl font-bold">{mockOwnerStats.totalViews.toLocaleString()}</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Calendar className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Agendamentos</p>
                <p className="text-2xl font-bold">{mockOwnerStats.totalBookings}</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-yellow-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Receita Mensal</p>
                <p className="text-2xl font-bold">
                  R$ {(mockOwnerStats.monthlyRevenue / 1000).toFixed(0)}k
                </p>
              </div>
            </div>
          </Card>
        </div>

        <Tabs defaultValue={showAddRoom ? "add-room" : "rooms"} value={showAddRoom ? "add-room" : undefined}>
          <TabsList className="mb-6">
            <TabsTrigger value="rooms" onClick={() => setShowAddRoom(false)}>
              Minhas Salas
            </TabsTrigger>
            <TabsTrigger value="add-room" onClick={() => setShowAddRoom(true)}>
              Cadastrar Sala
            </TabsTrigger>
            <TabsTrigger value="verification">
              Verificação
            </TabsTrigger>
          </TabsList>

          {/* My Rooms */}
          <TabsContent value="rooms">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {ownerRooms.map((room) => (
                <div key={room.id} className="relative">
                  <RoomCard room={room} />
                  <Badge className="absolute top-4 left-4 bg-green-600">Ativo</Badge>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* Add Room Form */}
          <TabsContent value="add-room">
            <Card className="p-6 max-w-3xl">
              <h2 className="text-2xl mb-6">Cadastrar Nova Sala</h2>
              <form className="space-y-6">
                {/* Basic Info */}
                <div>
                  <Label htmlFor="name">Nome da Sala *</Label>
                  <Input id="name" placeholder="Ex: Sala Executiva Premium" className="mt-2" />
                </div>

                <div>
                  <Label htmlFor="description">Descrição *</Label>
                  <Textarea
                    id="description"
                    placeholder="Descreva os diferenciais da sala..."
                    rows={4}
                    className="mt-2"
                  />
                </div>

                {/* Location */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="city">Cidade *</Label>
                    <Input id="city" placeholder="São Paulo" className="mt-2" />
                  </div>
                  <div>
                    <Label htmlFor="neighborhood">Bairro *</Label>
                    <Input id="neighborhood" placeholder="Jardins" className="mt-2" />
                  </div>
                </div>

                <div>
                  <Label htmlFor="address">Endereço Completo *</Label>
                  <Input id="address" placeholder="Av. Paulista, 1000" className="mt-2" />
                </div>

                {/* Size and Price */}
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="size">Tamanho (m²) *</Label>
                    <div className="relative mt-2">
                      <Maximize className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <Input id="size" type="number" placeholder="35" className="pl-9" />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="hourlyPrice">Preço por Hora (R$) *</Label>
                    <div className="relative mt-2">
                      <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <Input id="hourlyPrice" type="number" placeholder="150" className="pl-9" />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="dailyPrice">Preço por Dia (R$) *</Label>
                    <div className="relative mt-2">
                      <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <Input id="dailyPrice" type="number" placeholder="800" className="pl-9" />
                    </div>
                  </div>
                </div>

                {/* Furnished */}
                <div className="flex items-center gap-2">
                  <Checkbox id="furnished" />
                  <Label htmlFor="furnished" className="cursor-pointer">
                    Sala mobiliada
                  </Label>
                </div>

                {/* Amenities */}
                <div>
                  <Label className="mb-3 block">Equipamentos e Comodidades *</Label>
                  <div className="grid md:grid-cols-3 gap-3">
                    {availableAmenities.map((amenity) => (
                      <div key={amenity} className="flex items-center gap-2">
                        <Checkbox id={`new-amenity-${amenity}`} />
                        <Label htmlFor={`new-amenity-${amenity}`} className="cursor-pointer text-sm">
                          {amenity}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Photos */}
                <div>
                  <Label>Fotos da Sala *</Label>
                  <div className="mt-2 border-2 border-dashed rounded-lg p-8 text-center hover:border-blue-500 transition-colors cursor-pointer">
                    <Upload className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                    <p className="text-gray-600 mb-1">
                      Clique para adicionar fotos ou arraste aqui
                    </p>
                    <p className="text-sm text-gray-400">
                      Recomendamos pelo menos 3 fotos de alta qualidade
                    </p>
                  </div>
                </div>

                {/* Submit */}
                <div className="flex gap-3 pt-4">
                  <Button type="submit" size="lg" className="flex-1">
                    Cadastrar Sala
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="lg"
                    onClick={() => setShowAddRoom(false)}
                  >
                    Cancelar
                  </Button>
                </div>
              </form>
            </Card>
          </TabsContent>

          {/* Verification */}
          <TabsContent value="verification">
            <Card className="p-6 max-w-3xl">
              <h2 className="text-2xl mb-4">Verificação de Documentos</h2>
              <p className="text-gray-600 mb-6">
                Para começar a receber clientes, você precisa enviar os documentos de verificação do seu estabelecimento.
              </p>

              <div className="space-y-4">
                <div className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold">CNPJ do Estabelecimento</h3>
                    <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-300">
                      Pendente
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">
                    Envie uma cópia do CNPJ da sua empresa
                  </p>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Upload className="w-4 h-4" />
                    Enviar Documento
                  </Button>
                </div>

                <div className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold">Comprovante de Endereço</h3>
                    <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-300">
                      Pendente
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">
                    Envie um comprovante de endereço do estabelecimento
                  </p>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Upload className="w-4 h-4" />
                    Enviar Documento
                  </Button>
                </div>

                <div className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold">Alvará de Funcionamento</h3>
                    <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-300">
                      Pendente
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">
                    Envie o alvará de funcionamento do estabelecimento
                  </p>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Upload className="w-4 h-4" />
                    Enviar Documento
                  </Button>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
