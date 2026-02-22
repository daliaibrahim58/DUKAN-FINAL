export interface ICategory {
    _id: string;
    name: string;
    description: string;
    parent: string | null;
    slug: string;
    image: string;
    isActive: boolean;
    isDeleted: boolean;
    createdAt: Date;
    updatedAt: Date;
    __v: number;
    children?: ICategory[];
}