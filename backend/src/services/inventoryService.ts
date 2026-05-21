import { prisma } from '../config/prisma.js';
import { NotFoundError, ValidationError } from '../utils/errors.js';

export interface UpdateInventoryInput {
  availableQty?: number;
  reservedQty?: number;
  reorderLevel?: number;
  warehouseLocation?: string;
}

export const getInventory = async (filters?: {
  productId?: string;
  variantId?: string;
  lowStockOnly?: boolean;
  skip?: number;
  take?: number;
}) => {
  const skip = filters?.skip || 0;
  const take = filters?.take || 20;

  const where: any = {};

  if (filters?.productId) {
    where.productId = filters.productId;
  }

  if (filters?.variantId) {
    where.variantId = filters.variantId;
  }

  if (filters?.lowStockOnly) {
    where.availableQty = { lte: where.reorderLevel };
  }

  const [inventory, total] = await Promise.all([
    prisma.inventory.findMany({
      where,
      include: {
        product: true,
        variant: true,
      },
      skip,
      take,
    }),
    prisma.inventory.count({ where }),
  ]);

  return {
    data: inventory,
    pagination: { total, skip, take, pages: Math.ceil(total / take) },
  };
};

export const getInventoryById = async (id: string) => {
  const inventory = await prisma.inventory.findUnique({
    where: { id },
    include: {
      product: true,
      variant: true,
    },
  });

  if (!inventory) {
    throw new NotFoundError('Inventory record not found');
  }

  return inventory;
};

export const updateInventory = async (id: string, input: UpdateInventoryInput) => {
  const inventory = await prisma.inventory.findUnique({ where: { id } });

  if (!inventory) {
    throw new NotFoundError('Inventory record not found');
  }

  const updated = await prisma.inventory.update({
    where: { id },
    data: {
      ...input,
      lastStockUpdate: new Date(),
    },
  });

  return updated;
};

export const adjustStock = async (
  id: string,
  quantityChange: number,
  reason: string = 'Manual adjustment'
) => {
  if (quantityChange === 0) {
    throw new ValidationError('Quantity change cannot be zero');
  }

  const inventory = await prisma.inventory.findUnique({ where: { id } });

  if (!inventory) {
    throw new NotFoundError('Inventory record not found');
  }

  const newQty = inventory.availableQty + quantityChange;

  if (newQty < 0) {
    throw new ValidationError('Insufficient stock for this adjustment');
  }

  const updated = await prisma.inventory.update({
    where: { id },
    data: {
      availableQty: newQty,
      lastStockUpdate: new Date(),
    },
  });

  return updated;
};

export const reserveStock = async (id: string, quantity: number) => {
  if (quantity <= 0) {
    throw new ValidationError('Quantity must be greater than 0');
  }

  const inventory = await prisma.inventory.findUnique({ where: { id } });

  if (!inventory) {
    throw new NotFoundError('Inventory record not found');
  }

  if (inventory.availableQty < quantity) {
    throw new ValidationError('Insufficient available stock');
  }

  const updated = await prisma.inventory.update({
    where: { id },
    data: {
      availableQty: inventory.availableQty - quantity,
      reservedQty: inventory.reservedQty + quantity,
      lastStockUpdate: new Date(),
    },
  });

  return updated;
};

export const releaseReservedStock = async (id: string, quantity: number) => {
  if (quantity <= 0) {
    throw new ValidationError('Quantity must be greater than 0');
  }

  const inventory = await prisma.inventory.findUnique({ where: { id } });

  if (!inventory) {
    throw new NotFoundError('Inventory record not found');
  }

  if (inventory.reservedQty < quantity) {
    throw new ValidationError('Cannot release more than reserved');
  }

  const updated = await prisma.inventory.update({
    where: { id },
    data: {
      availableQty: inventory.availableQty + quantity,
      reservedQty: inventory.reservedQty - quantity,
      lastStockUpdate: new Date(),
    },
  });

  return updated;
};

export const getLowStockAlerts = async () => {
  const alerts = await prisma.inventory.findMany({
    where: {
      availableQty: {
        lte: prisma.raw('reorder_level'),
      },
    },
    include: {
      product: true,
      variant: true,
    },
    orderBy: { availableQty: 'asc' },
  });

  return alerts;
};
