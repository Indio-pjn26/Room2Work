import { Room, User, Owner, Message, Conversation, OwnerStats } from '../types';

export const mockRooms: Room[] = [
  {
    id: '1',
    name: 'Sala Executiva Premium',
    description: 'Sala moderna e espaçosa ideal para reuniões executivas e apresentações. Totalmente equipada com tecnologia de ponta.',
    images: [
      'https://images.unsplash.com/photo-1703355685952-03ed19f70f51?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBtZWV0aW5nJTIwcm9vbXxlbnwxfHx8fDE3NzMzMTg4MzN8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1687945727613-a4d06cc41024?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25mZXJlbmNlJTIwcm9vbSUyMGludGVyaW9yfGVufDF8fHx8MTc3MzQwMzY0NXww&ixlib=rb-4.1.0&q=80&w=1080'
    ],
    price: {
      hourly: 150,
      daily: 800
    },
    size: 35,
    location: {
      city: 'São Paulo',
      neighborhood: 'Jardins',
      address: 'Av. Paulista, 1000'
    },
    amenities: ['WiFi', 'TV', 'Projetor', 'Ar Condicionado', 'Quadro Branco', 'Mesa de Reunião'],
    rating: 4.8,
    reviewsCount: 42,
    ownerId: 'owner1',
    ownerName: 'WorkHub SP',
    isFurnished: true
  },
  {
    id: '2',
    name: 'Estação de Trabalho Individual',
    description: 'Espaço privativo perfeito para trabalho focado. Ambiente silencioso e produtivo.',
    images: [
      'https://images.unsplash.com/photo-1650387220683-f9720bd98b55?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3dvcmtpbmclMjBzcGFjZSUyMGRlc2t8ZW58MXx8fHwxNzczNDAzNjQ1fDA&ixlib=rb-4.1.0&q=80&w=1080'
    ],
    price: {
      hourly: 50,
      daily: 300
    },
    size: 12,
    location: {
      city: 'São Paulo',
      neighborhood: 'Vila Madalena',
      address: 'Rua Harmonia, 500'
    },
    amenities: ['WiFi', 'Computador', 'Ar Condicionado', 'Café'],
    rating: 4.6,
    reviewsCount: 28,
    ownerId: 'owner2',
    ownerName: 'Coworking Criativo',
    isFurnished: true
  },
  {
    id: '3',
    name: 'Sala de Conferência Grande',
    description: 'Ampla sala de conferências com capacidade para até 20 pessoas. Ideal para eventos corporativos.',
    images: [
      'https://images.unsplash.com/photo-1633431303895-8236f0a04b46?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG1lZXRpbmclMjByb29tJTIwdGFibGV8ZW58MXx8fHwxNzczNDAzNjQ2fDA&ixlib=rb-4.1.0&q=80&w=1080'
    ],
    price: {
      hourly: 200,
      daily: 1200
    },
    size: 50,
    location: {
      city: 'São Paulo',
      neighborhood: 'Pinheiros',
      address: 'Rua dos Pinheiros, 800'
    },
    amenities: ['WiFi', 'TV', 'Projetor', 'Sistema de Som', 'Ar Condicionado', 'Café'],
    rating: 4.9,
    reviewsCount: 56,
    ownerId: 'owner1',
    ownerName: 'WorkHub SP',
    isFurnished: true
  },
  {
    id: '4',
    name: 'Escritório Privativo',
    description: 'Escritório completo e privativo para sua equipe. Ambiente profissional e moderno.',
    images: [
      'https://images.unsplash.com/photo-1716703435698-031227389c1c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcml2YXRlJTIwb2ZmaWNlJTIwd29ya3NwYWNlfGVufDF8fHx8MTc3MzM5MjExMnww&ixlib=rb-4.1.0&q=80&w=1080'
    ],
    price: {
      hourly: 180,
      daily: 1000
    },
    size: 40,
    location: {
      city: 'Rio de Janeiro',
      neighborhood: 'Leblon',
      address: 'Av. Ataulfo de Paiva, 300'
    },
    amenities: ['WiFi', 'Ar Condicionado', 'Mesa de Trabalho', 'Armário', 'Janela'],
    rating: 4.7,
    reviewsCount: 34,
    ownerId: 'owner3',
    ownerName: 'Office Rio',
    isFurnished: true
  },
  {
    id: '5',
    name: 'Sala Executiva Elite',
    description: 'Sala de alto padrão com vista panorâmica. Perfeita para impressionar clientes.',
    images: [
      'https://images.unsplash.com/photo-1771270759486-1f7703945072?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxleGVjdXRpdmUlMjBvZmZpY2UlMjByb29tfGVufDF8fHx8MTc3MzQwMzY0N3ww&ixlib=rb-4.1.0&q=80&w=1080'
    ],
    price: {
      hourly: 250,
      daily: 1500
    },
    size: 45,
    location: {
      city: 'São Paulo',
      neighborhood: 'Itaim Bibi',
      address: 'Av. Brigadeiro Faria Lima, 2000'
    },
    amenities: ['WiFi', 'TV', 'Projetor', 'Ar Condicionado', 'Vista Panorâmica', 'Recepção'],
    rating: 5.0,
    reviewsCount: 18,
    ownerId: 'owner1',
    ownerName: 'WorkHub SP',
    isFurnished: true
  },
  {
    id: '6',
    name: 'Espaço Colaborativo',
    description: 'Ambiente descontraído para equipes criativas. Ideal para startups e brainstorms.',
    images: [
      'https://images.unsplash.com/photo-1681366099753-f904192f17bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGFydHVwJTIwb2ZmaWNlJTIwc3BhY2V8ZW58MXx8fHwxNzczMzM5ODE5fDA&ixlib=rb-4.1.0&q=80&w=1080'
    ],
    price: {
      hourly: 80,
      daily: 450
    },
    size: 25,
    location: {
      city: 'São Paulo',
      neighborhood: 'Vila Olímpia',
      address: 'Rua Funchal, 400'
    },
    amenities: ['WiFi', 'TV', 'Quadro Branco', 'Café', 'Sofá'],
    rating: 4.5,
    reviewsCount: 22,
    ownerId: 'owner2',
    ownerName: 'Coworking Criativo',
    isFurnished: true
  }
];

export const mockCurrentUser: User = {
  id: 'user1',
  name: 'João Silva',
  email: 'joao@email.com',
  type: 'client',
  createdAt: new Date('2025-01-01')
};

export const mockOwner: Owner = {
  id: 'owner1',
  name: 'WorkHub SP',
  email: 'contato@workhub.com',
  type: 'owner',
  businessName: 'WorkHub SP Coworking',
  verified: true,
  createdAt: new Date('2024-01-01')
};

export const mockMessages: Message[] = [
  {
    id: 'msg1',
    senderId: 'user1',
    receiverId: 'owner1',
    roomId: '1',
    content: 'Olá, gostaria de saber mais sobre a disponibilidade da sala executiva.',
    timestamp: new Date('2026-03-13T10:30:00'),
    read: true
  },
  {
    id: 'msg2',
    senderId: 'owner1',
    receiverId: 'user1',
    roomId: '1',
    content: 'Olá! Ficamos felizes com seu interesse. A sala está disponível. Qual horário você precisa?',
    timestamp: new Date('2026-03-13T10:35:00'),
    read: true
  },
  {
    id: 'msg3',
    senderId: 'user1',
    receiverId: 'owner1',
    roomId: '1',
    content: 'Preciso para amanhã das 14h às 18h. Está disponível?',
    timestamp: new Date('2026-03-13T10:37:00'),
    read: false
  }
];

export const mockConversations: Conversation[] = [
  {
    id: 'conv1',
    participants: ['user1', 'owner1'],
    lastMessage: mockMessages[2],
    room: mockRooms[0]
  }
];

export const mockOwnerStats: OwnerStats = {
  totalRooms: 3,
  totalViews: 1284,
  totalBookings: 156,
  monthlyRevenue: 48500
};

export const availableAmenities = [
  'WiFi',
  'TV',
  'Projetor',
  'Computador',
  'Ar Condicionado',
  'Quadro Branco',
  'Sistema de Som',
  'Café',
  'Recepção',
  'Vista Panorâmica',
  'Mesa de Reunião',
  'Armário',
  'Janela',
  'Sofá'
];
