import { extractSpecialAttacks } from '../special';

describe('extractSpecialAttacks', () => {
  test('должен корректно обрабатывать все атаки с описанием', () => {
    const character = {
      special: [
        { id: 8, name: 'Двойной выстрел', icon: 'http://...', description: 'Двойной урон' },
        { id: 9, name: 'Нокаутирующий удар', icon: 'http://...', description: 'Мощный удар' }
      ]
    };
    const expected = [
      { id: 8, name: 'Двойной выстрел', description: 'Двойной урон', icon: 'http://...' },
      { id: 9, name: 'Нокаутирующий удар', description: 'Мощный удар', icon: 'http://...' }
    ];
    expect(extractSpecialAttacks(character)).toEqual(expected);
  });

  test('должен подставлять дефолтное описание, если description отсутствует', () => {
    const character = {
      special: [
        { id: 8, name: 'Двойной выстрел', icon: 'http://...', description: 'Двойной урон' },
        { id: 9, name: 'Нокаутирующий удар', icon: 'http://...' } 
      ]
    };
    const expected = [
      { id: 8, name: 'Двойной выстрел', description: 'Двойной урон', icon: 'http://...' },
      { id: 9, name: 'Нокаутирующий удар', description: 'Описание недоступно', icon: 'http://...' }
    ];
    expect(extractSpecialAttacks(character)).toEqual(expected);
  });

  test('должен подставлять дефолтное описание для всех атак, если ни у одной нет description', () => {
    const character = {
      special: [
        { id: 8, name: 'Двойной выстрел', icon: 'http://...' },
        { id: 9, name: 'Нокаутирующий удар', icon: 'http://...' }
      ]
    };
    const expected = [
      { id: 8, name: 'Двойной выстрел', description: 'Описание недоступно', icon: 'http://...' },
      { id: 9, name: 'Нокаутирующий удар', description: 'Описание недоступно', icon: 'http://...' }
    ];
    expect(extractSpecialAttacks(character)).toEqual(expected);
  });

  test('должен возвращать пустой массив, если special пуст', () => {
    const character = { special: [] };
    expect(extractSpecialAttacks(character)).toEqual([]);
  });

  test('должен возвращать пустой массив, если поле special отсутствует', () => {
    const character = { name: 'Лучник' }; 
    expect(extractSpecialAttacks(character)).toEqual([]);
  });

  test('должен возвращать пустой массив, если аргумент не передан', () => {
    expect(extractSpecialAttacks()).toEqual([]);
  });

  test('не должен мутировать исходный объект', () => {
    const character = {
      special: [
        { id: 8, name: 'Двойной выстрел', icon: 'http://...' }
      ]
    };
    const original = JSON.parse(JSON.stringify(character));
    extractSpecialAttacks(character);
    expect(character).toEqual(original);
  });
});