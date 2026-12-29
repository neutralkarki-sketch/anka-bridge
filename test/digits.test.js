import test from 'node:test';
import assert from 'node:assert/strict';
import {toNepali, toEnglish, formatDecimal, normalizeDecimal} from '../index.js';

test('maps all ten digits in both directions', () => {
  assert.equal(toNepali('0123456789'), '०१२३४५६७८९');
  assert.equal(toEnglish('०१२३४५६७८९'), '0123456789');
});

test('preserves identifiers and spreadsheet delimiters', () => {
  assert.equal(toEnglish('००२३\tB-१\r\n+९७७ ०१'), '0023\tB-1\r\n+977 01');
});

test('preserves prose, emoji and unrelated scripts', () => {
  assert.equal(toNepali('कक्षा 8 📚 ۹ ３ ४'), 'कक्षा ८ 📚 ۹ ３ ४');
  assert.equal(toEnglish(''), '');
});

test('normalizes mixed text idempotently', () => {
  const sample = '०0-१2३';
  for (const fn of [toNepali, toEnglish]) assert.equal(fn(fn(sample)), fn(sample));
});

test('rejects non-strings before losing precision', () => {
  for (const fn of [toNepali, toEnglish, normalizeDecimal, formatDecimal]) {
    for (const value of [null, 0, 1n, [], undefined]) assert.throws(() => fn(value), TypeError);
  }
});

test('preserves signs, leading zeros, trailing zeros and mixed digits', () => {
  assert.equal(normalizeDecimal('  +००,१२,३45.६०० '), '+0012345.600');
  assert.equal(formatDecimal('-0.00'), '-०.००');
});

test('accepts both grouping conventions', () => {
  assert.equal(formatDecimal('12,345,678.90'), '१,२३,४५,६७८.९०');
  assert.equal(formatDecimal('१,२३,४५,६७८.९०', {digits:'en', grouping:'western'}), '12,345,678.90');
  assert.equal(formatDecimal('123,456', {grouping:'none'}), '१२३४५६');
});

test('rejects malformed or ambiguous numbers', () => {
  for (const input of ['', ' ', '.1', '3.', '1.2.3', '1,2', '123,45,678', '12,345,67,890',
    ',123', '1,,234', '1,', '1e9', '१२ ३', '--1', '1\n2', 'रु १', '1.2,345', 'NaN']) {
    assert.throws(() => normalizeDecimal(input), RangeError, input);
  }
});

test('invalid settings fail explicitly', () => {
  assert.throws(() => formatDecimal('1', {digits:'np'}), RangeError);
  assert.throws(() => formatDecimal('1', {grouping:'in'}), RangeError);
});

test('matches the platform formatter at integer boundaries', () => {
  for (const [locale, digits, grouping] of [['ne-NP','ne','ne'], ['en-US','en','western']]) {
    const reference = new Intl.NumberFormat(locale);
    for (let i = 0n; i <= 30n; i++) {
      for (const n of [10n ** i - 1n, 10n ** i, 10n ** i + 1n]) {
        assert.equal(formatDecimal(String(n), {digits, grouping}), reference.format(n));
      }
    }
  }
});

test('long decimals survive all six output combinations', () => {
  const raw = '-' + '0123456789'.repeat(1000) + '.0000000000000000001';
  for (const digits of ['ne','en']) {
    for (const grouping of ['ne','western','none']) {
      assert.equal(normalizeDecimal(formatDecimal(raw, {digits, grouping})), raw);
    }
  }
});
