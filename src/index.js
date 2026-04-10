import Team from './js/Team';
import Character from './js/Character';

// Пример использования
const team = new Team();
const archer = new Character('Лучник', 'Bowman', 1);
const swordsman = new Character('Мечник', 'Swordsman', 2);
const mage = new Character('Маг', 'Mage', 3);

team.add(archer);
team.addAll(swordsman, mage, archer);

console.log('Команда:', team.toArray());
console.log('Размер команды:', team.members.size);