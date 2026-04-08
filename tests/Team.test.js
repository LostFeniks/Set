import Team from '../src/js/Team';
import Character from '../src/js/Character';

describe('Team class', () => {
    let team;
    let character1;
    let character2;
    let character3;

    beforeEach(() => {
        team = new Team();
        character1 = new Character('Лучник', 'Bowman', 1);
        character2 = new Character('Мечник', 'Swordsman', 2);
        character3 = new Character('Маг', 'Mage', 3);
    });

    describe('add method', () => {
        test('should add character to team', () => {
            team.add(character1);
            expect(team.members.size).toBe(1);
            expect(team.members.has(character1)).toBe(true);
        });

        test('should throw error when adding duplicate character', () => {
            team.add(character1);
            expect(() => team.add(character1)).toThrow(
                `Персонаж ${character1.name} уже есть в команде!`
            );
        });

        test('should allow adding different characters', () => {
            team.add(character1);
            team.add(character2);
            expect(team.members.size).toBe(2);
            expect(team.members.has(character1)).toBe(true);
            expect(team.members.has(character2)).toBe(true);
        });
    });

    describe('addAll method', () => {
        test('should add multiple characters', () => {
            team.addAll(character1, character2, character3);
            expect(team.members.size).toBe(3);
        });

        test('should not throw error on duplicates', () => {
            team.addAll(character1, character2, character1, character3, character2);
            expect(team.members.size).toBe(3);
        });

        test('should work with no arguments', () => {
            team.addAll();
            expect(team.members.size).toBe(0);
        });

        test('should add characters without duplicating existing ones', () => {
            team.add(character1);
            team.addAll(character1, character2, character3);
            expect(team.members.size).toBe(3);
            expect(team.members.has(character1)).toBe(true);
            expect(team.members.has(character2)).toBe(true);
            expect(team.members.has(character3)).toBe(true);
        });
    });

    describe('toArray method', () => {
        test('should convert empty Set to empty array', () => {
            const arr = team.toArray();
            expect(arr).toEqual([]);
            expect(Array.isArray(arr)).toBe(true);
        });

        test('should convert Set with characters to array', () => {
            team.addAll(character1, character2, character3);
            const arr = team.toArray();
            expect(arr).toEqual([character1, character2, character3]);
            expect(arr.length).toBe(3);
        });

        test('should return new array, not reference to Set', () => {
            team.add(character1);
            const arr1 = team.toArray();
            const arr2 = team.toArray();
            expect(arr1).toEqual(arr2);
            expect(arr1).not.toBe(arr2);
        });

        test('should maintain order of insertion', () => {
            team.addAll(character2, character1, character3);
            const arr = team.toArray();
            expect(arr).toEqual([character2, character1, character3]);
        });
    });
});