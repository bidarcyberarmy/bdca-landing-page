/** Caesar shift for capital letters; everything else is left alone. */
export const shift = (text: string, key: number) =>
  text.replace(/[A-Z]/g, (letter) => String.fromCharCode(65 + (letter.charCodeAt(0) - 65 + key + 26) % 26));

export const MESSAGE_KEY = 3;
