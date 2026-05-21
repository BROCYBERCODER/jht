import { prisma } from '../config/prisma.js';
import { NotFoundError, ValidationError, ConflictError } from '../utils/errors.js';

export interface CreateCategoryInput {
  name: string;
  slug: string;
  description?: string;
  image?: string;
  parent_id?: string;
}

export interface UpdateCategoryInput {
  name?: string;
  description?: string;
  image?: string;
}

export const createCategory = async (input: CreateCategoryInput) => {
  if (!input.name || !input.slug) {
    throw new ValidationError('Missing required fields: name, slug');
  }

  const existingCategory = await prisma.category.findFirst({
    where: {
      OR: [
        { name: input.name },
        { slug: input.slug },
      ],
    },
  });

  if (existingCategory) {
    throw new ConflictError('Category name or slug already exists');
  }

  // Check if parent category exists
  if (input.parent_id) {
    const parentCategory = await prisma.category.findUnique({
      where: { id: input.parent_id },
    });

    if (!parentCategory) {
      throw new NotFoundError('Parent category not found');
    }
  }

  const category = await prisma.category.create({
    data: {
      name: input.name,
      slug: input.slug,
      description: input.description,
      image: input.image,
      parent_id: input.parent_id,
    },
  });

  return category;
};

export const getCategories = async (parentOnly = false) => {
  if (parentOnly) {
    return await prisma.category.findMany({
      where: { parent_id: null },
      include: {
        children: true,
      },
    });
  }

  return await prisma.category.findMany({
    include: {
      parent: true,
      children: true,
      products: { select: { id: true } },
    },
  });
};

export const getCategoryById = async (id: string) => {
  const category = await prisma.category.findUnique({
    where: { id },
    include: {
      parent: true,
      children: true,
      products: { take: 10 },
    },
  });

  if (!category) {
    throw new NotFoundError('Category not found');
  }

  return category;
};

export const updateCategory = async (id: string, input: UpdateCategoryInput) => {
  const category = await prisma.category.findUnique({ where: { id } });

  if (!category) {
    throw new NotFoundError('Category not found');
  }

  const updated = await prisma.category.update({
    where: { id },
    data: input,
  });

  return updated;
};

export const deleteCategory = async (id: string) => {
  const category = await prisma.category.findUnique({
    where: { id },
    include: { children: true, products: true },
  });

  if (!category) {
    throw new NotFoundError('Category not found');
  }

  if (category.children.length > 0 || category.products.length > 0) {
    throw new ValidationError(
      'Cannot delete category with subcategories or products. Delete those first.'
    );
  }

  await prisma.category.delete({ where: { id } });

  return { message: 'Category deleted successfully' };
};
