"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MESSAGE = void 0;
const generateMessage = (entity) => ({
    notFound: `${entity} not found`,
    alredyExist: `${entity} alredy exist`,
    created: `${entity} created successfully`,
    updated: `${entity} updated successfully`,
    deleted: `${entity} deleted successfully`,
    failToCreate: `Failed to create ${entity}`,
    failToUpdate: `Failed to update ${entity}`,
    failToDelete: `Failed to delete ${entity}`,
});
exports.MESSAGE = {
    category: generateMessage('Category'),
    brand: generateMessage('Brand'),
    customer: generateMessage('Customer'),
    product: generateMessage('Product'),
    order: generateMessage('Order'),
    coupon: generateMessage('Coupon'),
};
//# sourceMappingURL=message.constant.js.map