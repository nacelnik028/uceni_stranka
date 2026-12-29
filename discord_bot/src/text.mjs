export const plain = text => text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
export const escape = text => text.replace(/[\\[\]*_~`|<>]/g, '\\$&');
export const clip = (text, max) => (text.length > max ? `${text.slice(0, max - 1)}…` : text);
