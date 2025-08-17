// main.js
import { dialog } from './dialog.js';
import { dialogTree } from './story.js';

function runGame(startNodeId = "start") {
  const node = dialogTree[startNodeId];
  
  if (!node) return;

  dialog.showNode(node, (nextNodeId) => {
    runGame(nextNodeId);
  });
}

runGame();