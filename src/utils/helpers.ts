export function getRandomWord(length: number = 8): string {
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return `test_${result}`;
}

export function parsePriceToNumber(priceString: string) {
  const cleanPriceStr = parseFloat(
    priceString.replace(/,/g, '').replace(/[^\d.]/g, '')
  );
  return Number(cleanPriceStr);
}