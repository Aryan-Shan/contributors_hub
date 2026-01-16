export interface MockImage {
    id: string
    path: string
    thumbnailPath: string
    date: string
    tags?: string[]
    isFavourite?: boolean
}

export const mockImages: MockImage[] = [
    {
        id: '1',
        path: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
        thumbnailPath: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400',
        date: '2026-01-15',
        tags: ['nature', 'landscape', 'mountains'],
        isFavourite: true
    },
    {
        id: '2',
        path: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800',
        thumbnailPath: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400',
        date: '2026-01-14',
        tags: ['nature', 'forest', 'trees']
    },
    {
        id: '3',
        path: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=800',
        thumbnailPath: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=400',
        date: '2026-01-13',
        tags: ['nature', 'sunset', 'ocean'],
        isFavourite: true
    },
    {
        id: '4',
        path: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800',
        thumbnailPath: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=400',
        date: '2026-01-12',
        tags: ['nature', 'fog', 'mountains']
    },
    {
        id: '5',
        path: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800',
        thumbnailPath: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400',
        date: '2026-01-11',
        tags: ['nature', 'forest', 'path']
    },
    {
        id: '6',
        path: 'https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=800',
        thumbnailPath: 'https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=400',
        date: '2026-01-10',
        tags: ['nature', 'mountains', 'lake']
    },
    {
        id: '7',
        path: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=800',
        thumbnailPath: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=400',
        date: '2026-01-09',
        tags: ['nature', 'mountains', 'snow']
    },
    {
        id: '8',
        path: 'https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?w=800',
        thumbnailPath: 'https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?w=400',
        date: '2026-01-08',
        tags: ['nature', 'sunset', 'beach']
    }
]

export const mockFaceClusters = [
    { id: '1', name: 'Person 1', count: 12 },
    { id: '2', name: 'Person 2', count: 8 },
    { id: '3', name: 'Unknown', count: 5 }
]

export const mockAlbums = [
    { id: '1', name: 'Vacation 2026', count: 45 },
    { id: '2', name: 'Family Photos', count: 32 },
    { id: '3', name: 'Nature', count: 67 }
]
