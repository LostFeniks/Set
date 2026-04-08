import Character from '../src/js/Character';

describe('Character class', () => {
    test('should create character with name, type and default level', () => {
        const character = new Character('Лучник', 'Bowman');
        expect(character.name).toBe('Лучник');
        expect(character.type).toBe('Bowman');
        expect(character.level).toBe(1);
    });

    test('should create character with custom level', () => {
        const character = new Character('Мечник', 'Swordsman', 5);
        expect(character.name).toBe('Мечник');
        expect(character.type).toBe('Swordsman');
        expect(character.level).toBe(5);
    });

    test('should create different characters with unique properties', () => {
        const archer = new Character('Лучник', 'Bowman', 1);
        const mage = new Character('Маг', 'Mage', 3);
        
        expect(archer.name).not.toBe(mage.name);
        expect(archer.type).not.toBe(mage.type);
        expect(archer.level).not.toBe(mage.level);
    });
});