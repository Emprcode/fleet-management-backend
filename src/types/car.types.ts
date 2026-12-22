export interface Fleet {
    id: string;
    name: string;
    plate: string;
    photo: string | null;
    createdAt: Date;
    updatedAt: Date;
}

export interface CreateFleetInput {
    name: string;
    plate: string;
    photo?: string;
}