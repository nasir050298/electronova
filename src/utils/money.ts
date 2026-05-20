export const money = (value: number) => `$${value.toLocaleString()}`;
export const effectivePrice = (price: number, discount?: number) => discount && discount > 0 ? discount : price;
