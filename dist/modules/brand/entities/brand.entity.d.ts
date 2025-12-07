import { Types } from 'mongoose';
export declare class Brand {
    readonly _id: Types.ObjectId;
    name: string;
    slug: string;
    createdBy: Types.ObjectId;
    updatedBy: Types.ObjectId;
    logo: Object;
}
