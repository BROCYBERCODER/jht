import { prisma } from '../config/prisma.js';
import { NotFoundError, ValidationError } from '../utils/errors.js';
import { v4 as uuidv4 } from 'uuid';

export interface CreateQuoteInput {
  userId: string;
  projectType: string;
  projectDescription?: string;
  requirements?: string;
  notes?: string;
  items: Array<{
    productId?: string;
    itemDescription?: string;
    quantity: number;
    unitPrice?: number;
  }>;
}

export const createQuote = async (input: CreateQuoteInput) => {
  if (!input.projectType || !input.items || input.items.length === 0) {
    throw new ValidationError(
      'Missing required fields: projectType, items array'
    );
  }

  // Create quote with items
  const quote = await prisma.quote.create({
    data: {
      userId: input.userId,
      quoteNo: `QT-${Date.now()}-${uuidv4().substring(0, 8)}`,
      projectType: input.projectType,
      projectDescription: input.projectDescription,
      requirements: input.requirements,
      notes: input.notes,
      status: 'PENDING',
      items: {
        create: input.items.map((item) => ({
          productId: item.productId,
          itemDescription: item.itemDescription,
          quantity: item.quantity,
          unitPrice: item.unitPrice,
          totalPrice: (item.unitPrice || 0) * item.quantity,
        })),
      },
    },
    include: { items: true },
  });

  return quote;
};

export const getQuotes = async (filters?: {
  userId?: string;
  status?: string;
  skip?: number;
  take?: number;
}) => {
  const skip = filters?.skip || 0;
  const take = filters?.take || 20;

  const where: any = {};

  if (filters?.userId) {
    where.userId = filters.userId;
  }

  if (filters?.status) {
    where.status = filters.status;
  }

  const [quotes, total] = await Promise.all([
    prisma.quote.findMany({
      where,
      include: { items: true, user: { select: { name: true, email: true } } },
      orderBy: { createdAt: 'desc' },
      skip,
      take,
    }),
    prisma.quote.count({ where }),
  ]);

  return {
    data: quotes,
    pagination: { total, skip, take, pages: Math.ceil(total / take) },
  };
};

export const getQuoteById = async (id: string) => {
  const quote = await prisma.quote.findUnique({
    where: { id },
    include: {
      items: true,
      user: { select: { name: true, email: true, phone: true } },
    },
  });

  if (!quote) {
    throw new NotFoundError('Quote not found');
  }

  return quote;
};

export const updateQuoteStatus = async (id: string, status: string) => {
  const validStatuses = [
    'PENDING',
    'UNDER_REVIEW',
    'QUOTED',
    'APPROVED',
    'REJECTED',
    'CONVERTED',
    'EXPIRED',
  ];

  if (!validStatuses.includes(status)) {
    throw new ValidationError('Invalid quote status');
  }

  const quote = await prisma.quote.findUnique({ where: { id } });

  if (!quote) {
    throw new NotFoundError('Quote not found');
  }

  const updated = await prisma.quote.update({
    where: { id },
    data: { status },
  });

  return updated;
};

export const respondToQuote = async (
  id: string,
  estimatedTotal: number,
  validUntil: Date
) => {
  const quote = await prisma.quote.findUnique({ where: { id } });

  if (!quote) {
    throw new NotFoundError('Quote not found');
  }

  const updated = await prisma.quote.update({
    where: { id },
    data: {
      status: 'QUOTED',
      estimatedTotal,
      validUntil,
    },
  });

  return updated;
};

export const approveQuote = async (id: string) => {
  const quote = await prisma.quote.findUnique({ where: { id } });

  if (!quote) {
    throw new NotFoundError('Quote not found');
  }

  const updated = await prisma.quote.update({
    where: { id },
    data: { status: 'APPROVED' },
  });

  return updated;
};

export const rejectQuote = async (id: string) => {
  const quote = await prisma.quote.findUnique({ where: { id } });

  if (!quote) {
    throw new NotFoundError('Quote not found');
  }

  const updated = await prisma.quote.update({
    where: { id },
    data: { status: 'REJECTED' },
  });

  return updated;
};
