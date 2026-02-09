const rooms = [
    {
        id: 0,
        name: "Entrén",
        description: "Du står vid slottets stora entré. Väggarna är låsta! Du behöver låsa upp dom med nycklar som du får genom matematiska formler. En skylt säger: Samla alla 5 nycklar för att fly slottet!",
        puzzle: "Vad är 5 + 7 + 5 + 4?",
        correctAnswer: 21,
        keyFound: false,
        exits: { north: 1, east: 2 }
    },
    {
        id: 1,
        name: "Biblioteket",
        description: "Ett story bibliotek fyllt med gamla matteböcker. Det var en gammal biblotikarie här får många år sedan men inget har sett henne på mer än 10 år",
        puzzle: "Vad är 8 × 6?",
        correctAnswer: 48,
        keyFound: false,
        exits: { south: 0, east: 3 }
    },
    {
        id: 2,
        name: "Laboratiet",
        description: "Ett gammalt vetenskapslaboratorium med provrör och burkar. På en tavla står en matematisk gåta som kan ge en nyckel, men bara om du har rätt.",
        puzzle: "Vad är 100 - 37?",
        correctAnswer: 63,
        keyFound: false,
        exits: { west: 0, north: 3 }
    },
    {
        id: 3,
        name: "Skattkammaren",
        description: "En stor skattkammare! Guld och juveler överallt, men du behöver lösa pusslet för att få nyckeln.",
        puzzle: "Vad är 15 ÷ 3?",
        correctAnswer: 5,
        keyFound: false,
        exits: { south: 2, west: 1, east: 4 }
    },
    {
        id: 4,
        name: "Tronrummet",
        description: "Det majestätiska tronrummet. På tronen ligger den sista nyckeln... om du kan lösa det svåraste pusslet!",
        puzzle: "Om x + 5 = 12, vad är x?",
        correctAnswer: 7,
        keyFound: false,
        exits: { west: 3 }
    }
];

let gameState = {
    currentRoomId: 0,
    inventory: [],
    keysCollected: 0,
    totalKeys: 5
};

function initGame() {
    loadGame();
    updateDisplay();
    showMessage("Välkommen till det Matematiska Slottet! Samla alla nycklar för att fly.");
}

function updateDisplay() {
    const currentRoom = rooms[gameState.currentRoomId];
    
    document.getElementById('room-name').textContent = currentRoom.name;
    document.getElementById('room-description').textContent = currentRoom.description;
    document.getElementById('room-image').textContent = currentRoom.emoji;
    
    document.getElementById('key-count').textContent = `Nycklar: ${gameState.keysCollected}/${gameState.totalKeys}`;
    
    updateInventory();
    
    updatePuzzle();
    
    updateNavigation();
    
    checkWinCondition();
}

function updateInventory() {
    const inventoryDiv = document.getElementById('inventory-items');
    
    if (gameState.inventory.length === 0) {
        inventoryDiv.textContent = 'Tomt';
    } else {
        inventoryDiv.innerHTML = gameState.inventory
            .map(item => `<span class="item">${item}</span>`)
            .join('');
    }
}

function updatePuzzle() {
    const currentRoom = rooms[gameState.currentRoomId];
    const puzzleArea = document.getElementById('puzzle-area');
    
    if (currentRoom.keyFound) {
        puzzleArea.classList.add('hidden');
    } else {
        puzzleArea.classList.remove('hidden');
        document.getElementById('puzzle-question').textContent = currentRoom.puzzle;
        document.getElementById('answer-input').value = '';
        document.getElementById('puzzle-feedback').textContent = '';
    }
}


function updateNavigation() {
    const currentRoom = rooms[gameState.currentRoomId];
    const exitsDiv = document.getElementById('exits');
    
    const directionNames = {
        north: 'Norr',
        south: 'Söder',
        east: 'Öster',
        west: 'Väster'
    };
    
    exitsDiv.innerHTML = '';
    
    for (const [direction, roomId] of Object.entries(currentRoom.exits)) {
        const button = document.createElement('button');
        button.textContent = directionNames[direction];
        button.className = 'btn btn-nav';
        button.onclick = () => moveToRoom(roomId);
        exitsDiv.appendChild(button);
    }
}

function moveToRoom(roomId) {
    gameState.currentRoomId = roomId;
    updateDisplay();
    showMessage(`Du går till ${rooms[roomId].name}`);
    saveGame();
}

function checkAnswer() {
    const currentRoom = rooms[gameState.currentRoomId];
    const answerInput = document.getElementById('answer-input');
    const feedback = document.getElementById('puzzle-feedback');
    const userAnswer = parseInt(answerInput.value);
    
    if (isNaN(userAnswer)) {
        feedback.textContent = 'Ange ett nummer!';
        feedback.className = 'feedback incorrect';
        return;
    }
    
    if (userAnswer === currentRoom.correctAnswer) {
        feedback.textContent = 'Rätt! Du hittar en gyllene nyckel!';
        feedback.className = 'feedback correct';
        
        collectKey(currentRoom);
    } else {
        feedback.textContent = 'Fel svar, försök igen!';
        feedback.className = 'feedback incorrect';
    }
}

function collectKey(room) {
    room.keyFound = true;
    gameState.keysCollected++;
    gameState.inventory.push(`Nyckel från ${room.name}`);
    
    setTimeout(() => {
        updateDisplay();
        showMessage(`Du hittade en nyckel! (${gameState.keysCollected}/${gameState.totalKeys})`);
        saveGame();
    }, 1500);
}

function showMessage(message) {
    const messageArea = document.getElementById('message-area');
    messageArea.textContent = message;
    messageArea.classList.remove('hidden');
    
    setTimeout(() => {
        messageArea.classList.add('hidden');
    }, 4000);
}

function checkWinCondition() {
    if (gameState.keysCollected === gameState.totalKeys) {
        setTimeout(() => {
            alert('GRATTIS! Du har samlat alla nycklar och kan nu fly det Matematiska Slottet! Du vann spelet!');
        }, 500);
    }
}

function saveGame() {
    const saveData = {
        gameState: gameState,
        rooms: rooms
    };
    
    localStorage.setItem('mysteryGameSave', JSON.stringify(saveData));
    console.log('Spelet sparat!');
}

function loadGame() {
    const savedData = localStorage.getItem('mysteryGameSave');
    
    if (savedData) {
        try {
            const parsedData = JSON.parse(savedData);
            gameState = parsedData.gameState;
            
            parsedData.rooms.forEach((savedRoom, index) => {
                rooms[index].keyFound = savedRoom.keyFound;
            });
            
            console.log('Sparat spel laddat!');
        } catch (error) {
            console.error('Kunde inte ladda sparat spel:', error);
        }
    }
}

function resetGame() {
    if (confirm('Är du säker på att du vill starta om spelet? All progress försvinner!')) {
        gameState = {
            currentRoomId: 0,
            inventory: [],
            keysCollected: 0,
            totalKeys: 5
        };
        
        rooms.forEach(room => {
            room.keyFound = false;
        });
        
        localStorage.removeItem('mysteryGameSave');
        
        updateDisplay();
        showMessage('Spelet har startats om! Lycka till!');
    }
}

window.onload = initGame;