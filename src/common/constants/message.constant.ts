
const generateMessage = (entity: string) => ({
  notFound: `${entity} not found`,
  alredyExist: `${entity} alredy exist`,
  created: `${entity} created successfully`,
  updated: `${entity} updated successfully`,
  deleted: `${entity} deleted successfully`,
  failToCreate: `Failed to create ${entity}`,
  failToUpdate: `Failed to update ${entity}`,
  failToDelete: `Failed to delete ${entity}`,
});

export const MESSAGE = {
  category: generateMessage('Category'),
  brand: generateMessage('Brand'),
  customer: generateMessage('Customer'),
  product: generateMessage('Product'),
  order: generateMessage('Order'),
  coupon: generateMessage('Coupon'),
};
