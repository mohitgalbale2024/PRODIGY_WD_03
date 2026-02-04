# Task-03: Tic-Tac-Toe Web Application

A modern, interactive Tic-Tac-Toe game built with HTML, CSS, and JavaScript featuring both Player vs Player and Player vs Computer modes.

## 🎮 Features

### Core Functionality
- **Player vs Player Mode**: Play with a friend locally
- **Player vs Computer Mode**: Challenge the AI with intelligent gameplay
- **Interactive Gameplay**: Smooth animations and responsive clicks
- **Win Detection**: Automatic detection of winning combinations
- **Draw Detection**: Identifies when the game ends in a tie
- **Turn Indicator**: Clear display of whose turn it is
- **Game Messages**: Victory and draw announcements
- **Score Tracking**: Keeps track of wins and draws across multiple games

### AI Features
- **Smart Computer Logic**:
  - Attempts to win when possible
  - Blocks player from winning
  - Takes strategic positions (center, corners)
  - Makes random moves when no strategic move is available

### UI/UX Features
- **Modern Design**: Gradient backgrounds and smooth animations
- **Responsive Layout**: Works on desktop, tablet, and mobile devices
- **Visual Feedback**: Hover effects and winning cell highlights
- **Clean Interface**: Easy-to-understand game board
- **Game Controls**: Restart and Reset buttons

## 📋 Requirements Met

✅ Handle user clicks on game board  
✅ Track game state across moves  
✅ Check all winning conditions  
✅ Detect draw conditions  
✅ Player vs Player mode  
✅ Player vs Computer mode with AI logic  
✅ Display current player's turn  
✅ Display winner or draw message  
✅ Restart Game button  
✅ Reset Game button (clears scores)  
✅ Responsive and user-friendly design  

## 🛠️ Technologies Used

- **HTML5**: Semantic structure and game board layout
- **CSS3**: Modern styling with gradients, flexbox, grid, and animations
- **JavaScript (ES6)**: Game logic, AI, and DOM manipulation

## 📁 Project Structure

```
Task-03-Tic-Tac-Toe/
├── index.html          # Main HTML file with game structure
├── css/
│   └── style.css      # Complete styling and animations
├── js/
│   └── script.js      # Game logic and AI implementation
└── README.md          # Project documentation
```

## 🚀 How to Run

1. Download or clone the project
2. Open `index.html` in any modern web browser
3. Start playing immediately - no installation required!

## 💡 How to Play

### Game Modes

**Player vs Player (PvP)**:
1. Click "Player vs Player" button
2. Players take turns clicking empty cells
3. Player X goes first, then Player O
4. First to get 3 in a row wins!

**Player vs Computer (PvC)**:
1. Click "Player vs Computer" button
2. You play as X (first move)
3. Computer plays as O
4. Computer uses smart AI to challenge you

### Winning the Game

Get three of your marks (X or O) in a row:
- Horizontally (any row)
- Vertically (any column)
- Diagonally (corner to corner)

### Game Controls

- **Restart Game**: Start a new round (keeps scores)
- **New Game**: Complete reset (clears scores)

## 🎯 Game Logic

### Win Detection
The game checks 8 possible winning combinations:
- 3 horizontal lines
- 3 vertical lines
- 2 diagonal lines

### Computer AI Strategy
1. **Win**: If computer can win in next move, take it
2. **Block**: If player can win in next move, block it
3. **Center**: Take center position if available
4. **Corners**: Take corner positions strategically
5. **Random**: Take any available position

### Draw Detection
Game is a draw when:
- All 9 cells are filled
- No player has won

## 🎨 Features Breakdown

### Visual Elements
- Gradient backgrounds for modern look
- Smooth pop-in animations for X and O marks
- Winning cells highlighted with special animation
- Color-coded players (X = Blue, O = Red)
- Responsive grid layout using CSS Grid

### Score System
- Tracks Player X wins
- Tracks Player O wins
- Tracks Draw games
- Persists across game restarts
- Only resets with "New Game" button

### User Experience
- Clear turn indication
- Instant feedback on clicks
- Disabled cells during computer's turn
- Celebration animation for winners
- Mobile-friendly touch interface

## 📱 Responsive Design

The game adapts to different screen sizes:
- **Desktop**: Full-size board with large cells
- **Tablet**: Medium-size layout
- **Mobile**: Compact design with touch-friendly cells

Breakpoints:
- 600px: Tablet optimization
- 400px: Small mobile optimization

## 🌐 Browser Compatibility

Works perfectly on:
- Chrome
- Firefox
- Safari
- Edge
- Opera

## 📝 Code Quality

- **Clean Code**: Well-organized and readable
- **Comments**: Extensive documentation in all files
- **Best Practices**: Follows JavaScript and CSS standards
- **Modular**: Functions separated by purpose
- **Beginner-Friendly**: Easy to understand and modify

## 🎓 Learning Outcomes

This project demonstrates:
- DOM manipulation and event handling
- Game state management
- Conditional logic and algorithms
- Array manipulation
- CSS Grid and Flexbox layouts
- Responsive design principles
- Animation and transitions
- Simple AI implementation
- User interface design

## 📦 Deployment

This project is ready for:
- GitHub upload
- Internship submission
- Portfolio showcase
- Live hosting on any static server

## 🤝 Internship Submission

Includes:
- Complete folder structure
- All requirements fulfilled
- Clean, commented code
- Professional documentation
- Zip-ready format

## 🎮 Game Features Summary

| Feature | Status |
|---------|--------|
| Player vs Player | ✅ |
| Player vs Computer | ✅ |
| Win Detection | ✅ |
| Draw Detection | ✅ |
| Turn Indicator | ✅ |
| Winner Message | ✅ |
| Restart Button | ✅ |
| Reset Button | ✅ |
| Score Tracking | ✅ |
| Responsive Design | ✅ |
| Animations | ✅ |
| AI Logic | ✅ |

## 👨‍💻 Author

Created as part of virtual internship requirements - Task-03

## 📄 License

Free to use for educational and personal projects.

---

**Enjoy playing Tic-Tac-Toe! 🎮**
