import { prisma } from '../config/prisma.js';
import { NotFoundError, ValidationError } from '../utils/errors.js';

export interface AddToCartInput {
  userId: string;
  productId: string;
  variantId?: string;
  quantity: number;
}

export interface UpdateCartItemInput {
  quantity: number;
}

export const addToCart = async (input: AddToCartInput) => {
  const { userId, productId, variantId, quantity } = input;

  if (quantity <= 0) {
    throw new ValidationError('Quantity must be greater than 0');
  }

  // Verify product exists
  const product = await prisma.product.findUnique({
    where: { id: productId },
  });

  if (!product) {
    throw new NotFoundError('Product not found');
  }

  // Check stock if variant specified
  if (variantId) {
    const variant = await prisma.productVariant.findUnique({
      where: { id: variantId },
    });

    if (!variant) {
      throw new NotFoundError('Product variant not found');
    }

    if (variant.stockQty < quantity) {
      throw new ValidationError('Insufficient stock available');
    }
  }

  // Add or update cart item
  const cartItem = await prisma.cartItem.upsert({
    where: {
      userId_productId_variantId: {
        userId,
        productId,
        variantId: variantId || '',
      },
    },
    update: {
      quantity,
    },
    create: {
      userId,
      productId,
      variantId,
      quantity,
      addedPrice: product.basePrice,
    },
    include: {
      product: true,
      variant: true,
    },
  });

  return cartItem;
};

export const getCart = async (userId: string) => {
  const cartItems = await prisma.cartItem.findMany({
    where: { userId },
    include: {
      product: { include: { images: { where: { isPrimary: true } } } },
      variant: true,
    },
  });

  // Calculate totals
  let subtotal = 0;
  const items = cartItems.map((item) => {
    const price = item.variant?.price || item.product.basePrice;
    const itemTotal = price * item.quantity;
    subtotal += itemTotal;

    return {
      ...item,
      currentPrice: price,
      itemTotal,
    };
  });

  const taxAmount = (subtotal * 18) / 100;
  const shippingFee = 0; // To be calculated based on address
  const grandTotal = subtotal + taxAmount + shippingFee;

  return {
    items,
    summary: {
      subtotal,
      taxAmount,
      shippingFee,
      grandTotal,
      itemCount: cartItems.length,
    },
  };
};

export const updateCartItem = async (
  userId: string,
  productId: string,
  variantId: string | undefined,
  input: UpdateCartItemInput
) => {
  if (input.quantity <= 0) {
    throw new ValidationError('Quantity must be greater than 0');
  }

  const cartItem = await prisma.cartItem.findUnique({
    where: {
      userId_productId_variantId: {
        userId,
        productId,
        variantId: variantId || '',
      },
    },
  });

  if (!cartItem) {
    throw new NotFoundError('Cart item not found');
  }

  const updated = await prisma.cartItem.update({
    where: {
      id: cartItem.id,
    },
    data: { quantity: input.quantity },
    include: {
      product: true,
      variant: true,
    },
  });

  return updated;
};

export const removeFromCart = async (
  userId: string,
  productId: string,
  variantId?: string
) => {
  const cartItem = await prisma.cartItem.findUnique({
    where: {
      userId_productId_variantId: {
        userId,
        productId,
        variantId: variantId || '',
      },
    },
  });

  if (!cartItem) {
    throw new NotFoundError('Cart item not found');
  }

  await prisma.cartItem.delete({
    where: { id: cartItem.id },
  });

  return { message: 'Item removed from cart' };
};

export const clearCart = async (userId: string) => {
  await prisma.cartItem.deleteMany({
    where: { userId },
  });

  return { message: 'Cart cleared' };
};
