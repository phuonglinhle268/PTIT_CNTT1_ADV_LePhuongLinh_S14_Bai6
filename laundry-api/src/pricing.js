// Tính tiền đơn giặt và dòng hóa đơn in ở quầy.
// Viết từ 2024, sửa nhiều lần theo bảng giá dán ở quầy.
// order = { service, kg, item_count, rush, member }
const { vnd } = require('./utils/money');

const KG_PRICING = {
  wash_dry: { label: 'Giặt sấy', rate: 15000, minKg: 3, rushPercent: 50 },
  wash_iron: { label: 'Giặt ủi', rate: 25000, minKg: 3, rushPercent: 50 },
  iron: { label: 'Ủi', rate: 12000, minKg: 2, rushPercent: 30 },
};

function normalizeKg(kg, minKg) {
  const clamped = kg < minKg ? minKg : kg;
  return Math.ceil(clamped * 2) / 2;
}

function calculatePrice(order) {
  const rule = KG_PRICING[order.service];
  if (rule) {
    const kg = normalizeKg(order.kg, rule.minKg);
    let total = kg * rule.rate;
    if (order.member && kg > 5) total = total - total * 10 / 100;
    if (order.rush) total = total + total * rule.rushPercent / 100;
    return Math.round(total / 1000) * 1000;
  }
  if (order.service === 'dry_clean') {
    const itemCount = order.item_count || 0;
    let total = itemCount * 60000;
    if (order.member && itemCount > 5) total = total - total * 10 / 100;
    if (order.rush) total = total + total * 50 / 100;
    return Math.round(total / 1000) * 1000;
  }
  return -1;
}

function invoiceLine(order) {
  const rule = KG_PRICING[order.service];
  if (rule) {
    const kg = normalizeKg(order.kg, rule.minKg);
    let line = `${rule.label} ${String(kg).replace('.', ',')} kg x ${vnd(rule.rate)}`;
    if (order.member && kg > 5) line += ', thành viên -10%';
    if (order.rush) line += `, gấp +${rule.rushPercent}%`;
    return `${line} = ${vnd(calculatePrice(order))}`;
  }
  if (order.service === 'dry_clean') {
    const itemCount = order.item_count || 0;
    let line = `Giặt khô ${itemCount} món x ${vnd(60000)}`;
    if (order.member && itemCount > 5) line += ', thành viên -10%';
    if (order.rush) line += ', gấp +50%';
    return `${line} = ${vnd(calculatePrice(order))}`;
  }
  return 'Dịch vụ không rõ: ' + order.service;
}

module.exports = { calculatePrice, invoiceLine };
