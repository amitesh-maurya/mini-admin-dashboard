// Search text goes into a MongoDB $regex, so it has to be matched literally.
export const escapeRegex = (text: string): string =>
  text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
