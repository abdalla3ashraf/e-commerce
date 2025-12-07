import { Types } from 'mongoose';
export declare class Brand {
    readonly _id: Types.ObjectId;
    name: string;
    slug: string;
    createdBy: Types.ObjectId;
    updatedBy: Types.ObjectId;
    logo: object;
}
export declare const brandSchema: import("mongoose").Schema<Brand, import("mongoose").Model<Brand, any, any, any, import("mongoose").Document<unknown, any, Brand, any, {}> & Brand & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Brand, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<Brand>, {}, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & import("mongoose").FlatRecord<Brand> & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}>;
