export const products = [
 {id:'khalas', en:'Khalas dates — demo', ar:'تمر خلاص — تجريبي', packEn:'1 kg box', packAr:'علبة 1 كجم'},
 {id:'gift', en:'Date gift box — demo', ar:'علبة هدايا تمور — تجريبية', packEn:'500 g box', packAr:'علبة 500 جم'}
];
export function makeEnquiry({productId, quantity, producer, language='en'}) {
  const product = products.find(p => p.id === productId);
  if (!product) throw new Error('Choose a product');
  const n = Number(quantity);
  if (!Number.isInteger(n) || n < 1 || n > 20) throw new Error('Quantity must be 1–20');
  const name = String(producer || '').trim();
  if (!name || name.length > 80) throw new Error('Producer name must be 1–80 characters');
  if (language === 'ar') return `مسودة تجريبية — لم تُرسل\nمرحبًا ${name}، أرغب في الاستفسار عن ${n} × ${product.ar} (${product.packAr}). هل المنتج متاح؟ يرجى تأكيد السعر وخيارات الاستلام أو التوصيل قبل أي طلب. هذه رسالة استفسار وليست طلب شراء. لا توجد دفعة أو حجز.`;
  return `DEMO DRAFT — NOT SENT\nHello ${name}, I would like to enquire about ${n} × ${product.en} (${product.packEn}). Is it available? Please confirm the price and collection or delivery options before any order. This is an enquiry, not a purchase order. No payment or reservation has been made.`;
}
