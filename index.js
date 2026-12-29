/** Digit conversion and exact string formatting. No numeric coercion. */
const NEPALI = '०१२३४५६७८९';
const ASCII = '0123456789';

function asText(value) {
  if (typeof value !== 'string') {
    throw new TypeError('Pass a string to preserve every digit.');
  }
  return value;
}

/** Convert only ASCII digits, leaving all other characters unchanged. */
export function toNepali(text) {
  return asText(text).replace(/[0-9]/g, digit => NEPALI[ASCII.indexOf(digit)]);
}

/** Convert only Devanagari digits, leaving all other characters unchanged. */
export function toEnglish(text) {
  return asText(text).replace(/[०-९]/g, digit => ASCII[NEPALI.indexOf(digit)]);
}

// The rightmost group has three digits. Earlier groups have two or three,
// depending on the grouping system. Ungrouped digits are always accepted.
function validInteger(integer) {
  const parts = integer.split(',');
  if (!parts.every(part => /^[0-9]+$/.test(part))) return false;
  if (parts.length === 1) return true;
  if (parts.pop().length !== 3) return false;
  const first = parts.shift();
  return [2, 3].some(size =>
    first.length <= size && parts.every(part => part.length === size)
  );
}

/** Validate one decimal and return ungrouped ASCII text, including its sign. */
export function normalizeDecimal(input) {
  const raw = toEnglish(input).trim();
  const sign = /^[+-]/.test(raw) ? raw[0] : '';
  const parts = raw.slice(sign.length).split('.');
  const [integer, fraction] = parts;
  if (parts.length > 2 || !validInteger(integer) ||
      (fraction !== undefined && !/^[0-9]+$/.test(fraction))) {
    throw new RangeError('Enter one number, such as १२,३४५.६० or 12345.60.');
  }
  return sign + integer.replaceAll(',', '') +
    (fraction === undefined ? '' : '.' + fraction);
}

/** Format a single exact decimal. Text mode is better for phone numbers or IDs. */
export function formatDecimal(input, { digits = 'ne', grouping = 'ne' } = {}) {
  if (!['ne', 'en'].includes(digits) || !['ne', 'western', 'none'].includes(grouping)) {
    throw new RangeError('Unknown digits or grouping option.');
  }
  const raw = normalizeDecimal(input);
  const sign = /^[+-]/.test(raw) ? raw[0] : '';
  let [integer, fraction] = raw.slice(sign.length).split('.');
  if (grouping !== 'none' && integer.length > 3) {
    const width = grouping === 'ne' ? 2 : 3;
    const groups = [integer.slice(-3)];
    for (let end = integer.length - 3; end > 0; end -= width) {
      groups.push(integer.slice(Math.max(0, end - width), end));
    }
    integer = groups.reverse().join(',');
  }
  const result = sign + integer + (fraction === undefined ? '' : '.' + fraction);
  return digits === 'ne' ? toNepali(result) : result;
}
