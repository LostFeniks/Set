import Team from './js/Team';
import Character from './js/Character';

// Пример использования
const team = new Team();
const archer = new Character('Лучник', 'Bowman');
const swordsman = new Character('Мечник', 'Swordsman');
const mage = new Character('Маг', 'Mage');

team.add(archer);
team.addAll(swordsman, mage, archer); // archer не добавится повторно

console.log(team.toArray());