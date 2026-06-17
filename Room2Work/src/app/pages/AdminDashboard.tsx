import { useState } from 'react';
import { 
  Users, 
  Building, 
  DollarSign, 
  TrendingUp,
  CheckCircle,
  XCircle,
  AlertCircle,
  Search,
  MoreVertical,
  Shield,
  MapPin
} from 'lucide-react';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Avatar, AvatarFallback } from '../components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../components/ui/dropdown-menu';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../components/ui/table';
import { mockRooms } from '../data/mockData';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

interface AdminStats {
  totalUsers: number;
  totalOwners: number;
  totalRooms: number;
  totalRevenue: number;
  pendingVerifications: number;
  activeBookings: number;
}

interface OwnerData {
  id: string;
  name: string;
  email: string;
  businessName: string;
  verified: boolean;
  status: 'active' | 'pending' | 'suspended';
  totalRooms: number;
  joinDate: Date;
  revenue: number;
}

interface ClientData {
  id: string;
  name: string;
  email: string;
  joinDate: Date;
  totalBookings: number;
  totalSpent: number;
  status: 'active' | 'suspended';
}

const mockAdminStats: AdminStats = {
  totalUsers: 1847,
  totalOwners: 127,
  totalRooms: 342,
  totalRevenue: 487500,
  pendingVerifications: 8,
  activeBookings: 56
};

const mockOwners: OwnerData[] = [
  {
    id: 'owner1',
    name: 'WorkHub SP',
    email: 'contato@workhub.com',
    businessName: 'WorkHub SP Coworking Ltda',
    verified: true,
    status: 'active',
    totalRooms: 3,
    joinDate: new Date('2024-01-15'),
    revenue: 48500
  },
  {
    id: 'owner2',
    name: 'Coworking Criativo',
    email: 'hello@criativo.com',
    businessName: 'Criativo Espaços Ltda',
    verified: true,
    status: 'active',
    totalRooms: 2,
    joinDate: new Date('2024-03-20'),
    revenue: 32100
  },
  {
    id: 'owner3',
    name: 'Office Rio',
    email: 'contato@officerio.com',
    businessName: 'Office Rio Escritórios',
    verified: false,
    status: 'pending',
    totalRooms: 1,
    joinDate: new Date('2026-03-10'),
    revenue: 0
  },
  {
    id: 'owner4',
    name: 'Sala Premium',
    email: 'info@salapremium.com',
    businessName: 'Sala Premium Locações',
    verified: false,
    status: 'pending',
    totalRooms: 0,
    joinDate: new Date('2026-03-12'),
    revenue: 0
  }
];

const mockClients: ClientData[] = [
  {
    id: 'client1',
    name: 'João Silva',
    email: 'joao@email.com',
    joinDate: new Date('2025-01-01'),
    totalBookings: 12,
    totalSpent: 8400,
    status: 'active'
  },
  {
    id: 'client2',
    name: 'Maria Santos',
    email: 'maria@email.com',
    joinDate: new Date('2025-02-15'),
    totalBookings: 8,
    totalSpent: 5200,
    status: 'active'
  },
  {
    id: 'client3',
    name: 'Pedro Oliveira',
    email: 'pedro@email.com',
    joinDate: new Date('2025-06-10'),
    totalBookings: 24,
    totalSpent: 18600,
    status: 'active'
  },
  {
    id: 'client4',
    name: 'Ana Costa',
    email: 'ana@email.com',
    joinDate: new Date('2025-11-05'),
    totalBookings: 5,
    totalSpent: 3200,
    status: 'active'
  },
  {
    id: 'client5',
    name: 'Carlos Ferreira',
    email: 'carlos@email.com',
    joinDate: new Date('2026-01-20'),
    totalBookings: 15,
    totalSpent: 12500,
    status: 'active'
  }
];

export function AdminDashboard() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTab, setSelectedTab] = useState('overview');

  const handleVerifyOwner = (ownerId: string) => {
    console.log('Verificando proprietário:', ownerId);
    // Implementar lógica de verificação
  };

  const handleSuspendUser = (userId: string, type: 'owner' | 'client') => {
    console.log('Suspendendo usuário:', userId, type);
    // Implementar lógica de suspensão
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-purple-600 to-purple-700 text-white py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-2">
            <Shield className="w-8 h-8" />
            <h1 className="text-3xl">Painel Administrativo</h1>
          </div>
          <p className="text-purple-100">Gerencie toda a plataforma Room2Work</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Overview */}
        <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center shrink-0">
                <Users className="w-5 h-5 text-blue-600" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-gray-600">Usuários</p>
                <p className="text-xl font-bold">{mockAdminStats.totalUsers}</p>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center shrink-0">
                <Building className="w-5 h-5 text-purple-600" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-gray-600">Proprietários</p>
                <p className="text-xl font-bold">{mockAdminStats.totalOwners}</p>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-green-600" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-gray-600">Salas</p>
                <p className="text-xl font-bold">{mockAdminStats.totalRooms}</p>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center shrink-0">
                <DollarSign className="w-5 h-5 text-yellow-600" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-gray-600">Receita</p>
                <p className="text-xl font-bold">
                  {(mockAdminStats.totalRevenue / 1000).toFixed(0)}k
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center shrink-0">
                <AlertCircle className="w-5 h-5 text-orange-600" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-gray-600">Pendentes</p>
                <p className="text-xl font-bold">{mockAdminStats.pendingVerifications}</p>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center shrink-0">
                <TrendingUp className="w-5 h-5 text-teal-600" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-gray-600">Ativos</p>
                <p className="text-xl font-bold">{mockAdminStats.activeBookings}</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab}>
          <TabsList className="mb-6">
            <TabsTrigger value="overview">Visão Geral</TabsTrigger>
            <TabsTrigger value="owners">
              Proprietários
              {mockOwners.filter(o => !o.verified).length > 0 && (
                <Badge className="ml-2 bg-orange-600 text-xs px-1.5 py-0">
                  {mockOwners.filter(o => !o.verified).length}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="clients">Clientes</TabsTrigger>
            <TabsTrigger value="rooms">Salas</TabsTrigger>
          </TabsList>

          {/* Overview */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Recent Owners */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Proprietários Recentes</h3>
                <div className="space-y-3">
                  {mockOwners.slice(0, 5).map((owner) => (
                    <div key={owner.id} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarFallback className="bg-purple-600 text-white">
                            {owner.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{owner.name}</p>
                          <p className="text-sm text-gray-500">
                            {format(owner.joinDate, "dd MMM yyyy", { locale: ptBR })}
                          </p>
                        </div>
                      </div>
                      <Badge variant={owner.verified ? "default" : "secondary"}>
                        {owner.verified ? 'Verificado' : 'Pendente'}
                      </Badge>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Recent Clients */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Clientes Recentes</h3>
                <div className="space-y-3">
                  {mockClients.slice(0, 5).map((client) => (
                    <div key={client.id} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarFallback className="bg-blue-600 text-white">
                            {client.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{client.name}</p>
                          <p className="text-sm text-gray-500">
                            {client.totalBookings} agendamentos
                          </p>
                        </div>
                      </div>
                      <p className="text-sm font-medium text-green-600">
                        R$ {(client.totalSpent / 1000).toFixed(1)}k
                      </p>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </TabsContent>

          {/* Owners Management */}
          <TabsContent value="owners">
            <Card className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-semibold">Gerenciar Proprietários</h3>
                <div className="relative w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    placeholder="Buscar proprietários..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9"
                  />
                </div>
              </div>

              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Proprietário</TableHead>
                      <TableHead>Empresa</TableHead>
                      <TableHead>Salas</TableHead>
                      <TableHead>Receita</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Cadastro</TableHead>
                      <TableHead className="text-right">Ações</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockOwners.map((owner) => (
                      <TableRow key={owner.id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Avatar>
                              <AvatarFallback className="bg-purple-600 text-white">
                                {owner.name.charAt(0)}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium">{owner.name}</p>
                              <p className="text-sm text-gray-500">{owner.email}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>{owner.businessName}</TableCell>
                        <TableCell>{owner.totalRooms}</TableCell>
                        <TableCell>R$ {owner.revenue.toLocaleString()}</TableCell>
                        <TableCell>
                          {owner.verified ? (
                            <Badge className="bg-green-600">
                              <CheckCircle className="w-3 h-3 mr-1" />
                              Verificado
                            </Badge>
                          ) : (
                            <Badge variant="secondary">
                              <AlertCircle className="w-3 h-3 mr-1" />
                              Pendente
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell>
                          {format(owner.joinDate, "dd/MM/yyyy")}
                        </TableCell>
                        <TableCell className="text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <MoreVertical className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              {!owner.verified && (
                                <DropdownMenuItem
                                  onClick={() => handleVerifyOwner(owner.id)}
                                  className="text-green-600"
                                >
                                  <CheckCircle className="w-4 h-4 mr-2" />
                                  Verificar
                                </DropdownMenuItem>
                              )}
                              <DropdownMenuItem>
                                Ver Detalhes
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                onClick={() => handleSuspendUser(owner.id, 'owner')}
                                className="text-red-600"
                              >
                                <XCircle className="w-4 h-4 mr-2" />
                                Suspender
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </Card>
          </TabsContent>

          {/* Clients Management */}
          <TabsContent value="clients">
            <Card className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-semibold">Gerenciar Clientes</h3>
                <div className="relative w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    placeholder="Buscar clientes..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9"
                  />
                </div>
              </div>

              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Cliente</TableHead>
                      <TableHead>Agendamentos</TableHead>
                      <TableHead>Total Gasto</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Cadastro</TableHead>
                      <TableHead className="text-right">Ações</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockClients.map((client) => (
                      <TableRow key={client.id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Avatar>
                              <AvatarFallback className="bg-blue-600 text-white">
                                {client.name.charAt(0)}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium">{client.name}</p>
                              <p className="text-sm text-gray-500">{client.email}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>{client.totalBookings}</TableCell>
                        <TableCell>R$ {client.totalSpent.toLocaleString()}</TableCell>
                        <TableCell>
                          <Badge className="bg-green-600">
                            {client.status === 'active' ? 'Ativo' : 'Suspenso'}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {format(client.joinDate, "dd/MM/yyyy")}
                        </TableCell>
                        <TableCell className="text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <MoreVertical className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>
                                Ver Detalhes
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                Histórico de Agendamentos
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                onClick={() => handleSuspendUser(client.id, 'client')}
                                className="text-red-600"
                              >
                                <XCircle className="w-4 h-4 mr-2" />
                                Suspender
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </Card>
          </TabsContent>

          {/* Rooms Management */}
          <TabsContent value="rooms">
            <Card className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-semibold">Todas as Salas</h3>
                <div className="relative w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    placeholder="Buscar salas..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9"
                  />
                </div>
              </div>

              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Sala</TableHead>
                      <TableHead>Proprietário</TableHead>
                      <TableHead>Localização</TableHead>
                      <TableHead>Preço/Hora</TableHead>
                      <TableHead>Avaliação</TableHead>
                      <TableHead className="text-right">Ações</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockRooms.map((room) => (
                      <TableRow key={room.id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <img
                              src={room.images[0]}
                              alt={room.name}
                              className="w-12 h-12 rounded-lg object-cover"
                            />
                            <div>
                              <p className="font-medium">{room.name}</p>
                              <p className="text-sm text-gray-500">{room.size}m²</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>{room.ownerName}</TableCell>
                        <TableCell>
                          {room.location.neighborhood}, {room.location.city}
                        </TableCell>
                        <TableCell>R$ {room.price.hourly}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <span className="font-medium">{room.rating}</span>
                            <span className="text-gray-500 text-sm">
                              ({room.reviewsCount})
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <MoreVertical className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>
                                Ver Detalhes
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                Editar
                              </DropdownMenuItem>
                              <DropdownMenuItem className="text-red-600">
                                <XCircle className="w-4 h-4 mr-2" />
                                Desativar
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
