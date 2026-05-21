import { prisma } from '../config/prisma.js';
import { NotFoundError, ValidationError, ConflictError } from '../utils/errors.js';
import { v4 as uuidv4 } from 'uuid';

export interface CreateOrderInput {
  userId: string;
  items: Array<{
    productId: string;
    variantId?: string;
    quantity: number;
  }>;
  shippingFee?: number;
}

export const createOrder = async (input: CreateOrderInput) => {
  if (!input.items || input.items.length === 0) {
    throw new ValidationError('Order must contain at least one item');
  }

  let subtotal = 0;
  const orderItems: any[] = [];

  // Calculate subtotal and prepare items
  for (const item of input.items) {
    const product = await prisma.product.findUnique({
      where: { id: item.productId },
    });

    if (!product) {
      throw new NotFoundError(`Product ${item.productId} not found`);
    }

    let unitPrice = product.basePrice;

    // If variant specified, use variant price
    if (item.variantId) {
      const variant = await prisma.productVariant.findUnique({
        where: { id: item.variantId },
      });

      if (!variant) {
        throw new NotFoundError(`Product variant not found`);
      }

      unitPrice = variant.price;

      if (variant.stockQty < item.quantity) {
        throw new ValidationError(
          `Insufficient stock for ${variant.variantName}`
        );
      }
    }

    const itemTotal = unitPrice * item.quantity;
    subtotal += itemTotal;

    orderItems.push({
      productId: item.productId,
      variantId: item.variantId,
      quantity: item.quantity,
      unitPrice,
      gstRate: product.gstRate,
      totalPrice: itemTotal,
    });
  }

  const taxAmount = (subtotal * 18) / 100; // Default 18% GST
  const shippingFee = input.shippingFee || 0;
  const grandTotal = subtotal + taxAmount + shippingFee;

  // Create order
  const order = await prisma.order.create({
    data: {
      userId: input.userId,
      orderNo: `ORD-${Date.now()}-${uuidv4().substring(0, 8)}`,
      subtotal,
      taxAmount,
      shippingFee,
      grandTotal,
      items: {
        create: orderItems,
      },
    },
    include: { items: true },
  });

  return order;
};

export const getOrders = async (
  filters?: {
    userId?: string;
    status?: string;
    skip?: number;
    take?: number;
  }
) => {
  const skip = filters?.skip || 0;
  const take = filters?.take || 20;

  const where: any = {};

  if (filters?.userId) {
    where.userId = filters.userId;
  }

  if (filters?.status) {
    where.orderStatus = filters.status;
  }

  const [orders, total] = await Promise.all([
    prisma.order.findMany({
      where,
      include: { items: true, payment: true },
      orderBy: { createdAt: 'desc' },
      skip,
      take,
    }),
    prisma.order.count({ where }),
  ]);

  return {
    data: orders,
    pagination: {
      total,
      skip,
      take,
      pages: Math.ceil(total / take),
    },
  };
};

export const getOrderById = async (id: string) => {
  const order = await prisma.order.findUnique({
    where: { id },
    include: {
      items: { include: { product: true } },
      payment: true,
      invoice: true,
      user: { select: { id: true, name: true, email: true, phone: true } },
    },
  });

  if (!order) {
    throw new NotFoundError('Order not found');
  }

  return order;
};

export const updateOrderStatus = async (id: string, status: string) => {
  const validStatuses = [
    'CONFIRMED',
    'PROCESSING',
    'PACKING',
    'DISPATCHED',
    'DELIVERED',
    'RETURNED',
    'CANCELLED',
  ];

  if (!validStatuses.includes(status)) {
    throw new ValidationError('Invalid order status');
  }

  const order = await prisma.order.findUnique({ where: { id } });

  if (!order) {
    throw new NotFoundError('Order not found');
  }

  const updated = await prisma.order.update({
    where: { id },
    data: { orderStatus: status },
  });

  return updated;
};

export const cancelOrder = async (id: string) => {
  const order = await prisma.order.findUnique({ where: { id } });

  if (!order) {
    throw new NotFoundError('Order not found');
  }

  if (order.orderStatus === 'DELIVERED' || order.orderStatus === 'DISPATCHED') {
    throw new ValidationError('Cannot cancel delivered or dispatched orders');
  }

  const updated = await prisma.order.update({
    where: { id },
    data: { orderStatus: 'CANCELLED' },
  });

  return updated;
};
