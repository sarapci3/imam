import type { CartItem, CartState } from "@/lib/cart-server";
import { CARGO_FEE, FREE_CARGO_LIMIT, getProductById, getSingleVariant, getVariant } from "@/lib/catalog";

export type CartInput = {
  id?: number;
  productId: number;
  variantId?: string;
  quantity: number;
};

export function resolveCartInput(input: CartInput) {
  const productId = Number(input.productId);
  const quantity = Number(input.quantity);
  if (!Number.isInteger(productId) || !Number.isFinite(quantity) || quantity < 1) return null;
  const product = getProductById(productId);
  if (!product) return null;
  const variantId = input.variantId ? String(input.variantId) : null;
  const variant = getVariant(product, variantId) ?? getSingleVariant(product);
  if (!variant || !variant.inStock) return null;
  return { product, variant, quantity: Math.min(50, Math.floor(quantity)) };
}

export function finalizeCart(items: CartItem[]): CartState {
  const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0);
  const cargo = subtotal === 0 || subtotal >= FREE_CARGO_LIMIT ? 0 : CARGO_FEE;
  return {
    items,
    count: items.reduce((sum, item) => sum + item.quantity, 0),
    subtotal,
    cargo,
    total: subtotal + cargo,
    freeCargoRemaining: Math.max(0, FREE_CARGO_LIMIT - subtotal),
  };
}

export function buildCartFromInputs(inputs: CartInput[]): CartState {
  const items = inputs.flatMap((input, index): CartItem[] => {
    const resolved = resolveCartInput(input);
    if (!resolved) return [];
    const { product, variant, quantity } = resolved;
    const numericId = Number(input.id);
    return [{
      id: Number.isFinite(numericId) && numericId !== 0 ? numericId : -(index + 1),
      productId: product.id,
      variantId: variant.id,
      variantLabel: variant.label,
      quantity,
      name: product.name,
      slug: product.slug,
      image: product.image,
      price: variant.price,
      lineTotal: variant.price * quantity,
    }];
  });
  return finalizeCart(items);
}

export function cartToInputs(cart: CartState): CartInput[] {
  return cart.items.map((item) => ({ id: item.id, productId: item.productId, variantId: item.variantId, quantity: item.quantity }));
}

export function addInputToCart(cart: CartState, input: CartInput) {
  const resolved = resolveCartInput(input);
  if (!resolved) return cart;
  const inputs = cartToInputs(cart);
  const existing = inputs.find((item) => item.productId === resolved.product.id && item.variantId === resolved.variant.id);
  if (existing) existing.quantity = Math.min(50, existing.quantity + resolved.quantity);
  else inputs.push({ id: -Date.now(), productId: resolved.product.id, variantId: resolved.variant.id, quantity: resolved.quantity });
  return buildCartFromInputs(inputs);
}

export function updateCartItemQuantity(cart: CartState, itemId: number, quantity: number) {
  const inputs = cartToInputs(cart)
    .map((item) => item.id === itemId ? { ...item, quantity } : item)
    .filter((item) => item.quantity > 0);
  return buildCartFromInputs(inputs);
}

export function removeCartItem(cart: CartState, itemId: number) {
  return buildCartFromInputs(cartToInputs(cart).filter((item) => item.id !== itemId));
}

export function reconcileCartIds(localCart: CartState, serverCart: CartState) {
  const inputs = cartToInputs(localCart).map((input) => {
    const match = serverCart.items.find((item) => item.productId === input.productId && item.variantId === input.variantId);
    return match ? { ...input, id: match.id } : input;
  });
  return buildCartFromInputs(inputs);
}
