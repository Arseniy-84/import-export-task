import Game, { 
  GameSavingData, 
  readGameSaving as loadGame, 
  writeGameSaving as saveGame 
} from './game.js';

const game = new Game();
game.start();

// Демонстрация работы импортов
console.log('Game class imported:', Game);
console.log('GameSavingData class imported:', GameSavingData);
console.log('loadGame function imported:', loadGame);
console.log('saveGame function imported:', saveGame);

// Проверка создания экземпляров
const saving = new GameSavingData();
console.log('GameSavingData instance created:', saving);

loadGame();
saveGame();