import { prisma } from '../config/prisma.js';
import { NotFoundError, ValidationError } from '../utils/errors.js';

export interface CreateProductInput {
  categoryId: string;
  brandId?: string;
  name: string;
  slug: string;
  sku: string;
  description?: string;
  shortDescription?: string;
  basePrice: number;
  gstRate?: number;
  warranty?: string;
  warranty_period?: string;
}

export interface UpdateProductInput {
  name?: string;
  description?: string;
  shortDescription?: string;
  basePrice?: number;
  gstRate?: number;
  warranty?: string;
  warranty_period?: string;
  isActive?: boolean;
}

export const createProduct = async (input: CreateProductInput) => {
  // Validation
  if (!input.name || !input.sku || !input.categoryId || !input.basePrice) {
    throw new ValidationError('Missing required fields: name, sku, categoryId, basePrice');
  }

  // Check if category exists
  const category = await prisma.category.findUnique({
    where: { id: input.categoryId },
  });

  if (!category) {
    throw new NotFoundError('Category not found');
  }

  // Check if SKU is unique
  const existingSku = await prisma.product.findUnique({
    where: { sku: input.sku },
  });

  if (existingSku) {
    throw new ValidationError('SKU already exists');
  }

  // Create product
  const product = await prisma.product.create({
    data: {
      categoryId: input.categoryId,
      brandId: input.brandId,
      name: input.name,
      slug: input.slug,
      sku: input.sku,
      description: input.description,
      shortDescription: input.shortDescription,
      basePrice: input.basePrice,
      gstRate: input.gstRate || 18,
      warranty: input.warranty,
      warranty_period: input.warranty_period,
      isActive: true,
    },
  });

  return product;
};

export const getProducts = async (filters?: {
  categoryId?: string;
  brandId?: string;
  search?: string;
  skip?: number;
  take?: number;
}) => {
  const skip = filters?.skip || 0;
  const take = filters?.take || 20;

  const where: any = { isActive: true };

  if (filters?.categoryId) {
    where.categoryId = filters.categoryId;
  }

  if (filters?.brandId) {
    where.brandId = filters.brandId;
  }

  if (filters?.search) {
    where.OR = [
      { name: { contains: filters.search, mode: 'insensitive' } },
      { description: { contains: filters.search, mode: 'insensitive' } },
      { sku: { contains: filters.search, mode: 'insensitive' } },
    ];
  }

  const [products, total] = await Promise.all([
    prisma.product.findMany({
      where,
      include: {
        category: true,
        brand: true,
        images: { where: { isPrimary: true } },
        variants: true,
      },
      skip,
      take,
    }),
    prisma.product.count({ where }),
  ]);

  return {
    data: products,
    pagination: {
      total,
      skip,
      take,
      pages: Math.ceil(total / take),
    },
  };
};

export const getProductById = async (id: string) => {
  const product = await prisma.product.findUnique({
    where: { id },
    include: {
      category: true,
      brand: true,
      images: true,
      variants: true,
      specs: { orderBy: { specOrder: 'asc' } },
      reviews: { take: 5, orderBy: { createdAt: 'desc' } },
    },
  });

  if (!product) {
    throw new NotFoundError('Product not found');
  }

  return product;
};

export const updateProduct = async (id: string, input: UpdateProductInput) => {
  const product = await prisma.product.findUnique({ where: { id } });

  if (!product) {
    throw new NotFoundError('Product not found');
  }

  const updated = await prisma.product.update({
    where: { id },
    data: input,
  });

  return updated;
};

export const deleteProduct = async (id: string) => {
  const product = await prisma.product.findUnique({ where: { id } });

  if (!product) {
    throw new NotFoundError('Product not found');
  }

  // Soft delete by marking as inactive
  await prisma.product.update({
    where: { id },
    data: { isActive: false },
  });

  return { message: 'Product deleted successfully' };
};
