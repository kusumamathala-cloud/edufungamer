# EduFun Games - Educational Gaming Website

A Flask-based educational gaming website featuring interactive games for learning math, memory, vocabulary, and geography.

## Features

- **Math Quiz**: Test arithmetic skills with random addition, subtraction, multiplication, and division
- **Memory Flip**: Match pairs of cards to improve memory and concentration
- **Word Builder**: Unscramble letters to form correct words and enhance vocabulary
- **Capital Cities**: Learn world geography by matching countries with their capitals
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Modern UI**: Beautiful gradient design with smooth animations

## Installation

1. **Clone or download the project files**

2. **Install Python dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

3. **Run the Flask application**:
   ```bash
   python app.py
   ```

4. **Open your browser and visit**:
   ```
   http://localhost:5000
   ```

## Project Structure

```
gaming-website/
├── app.py                 # Main Flask application
├── requirements.txt       # Python dependencies
├── README.md             # This file
├── templates/            # HTML templates (auto-created)
│   ├── index.html
│   ├── about.html
│   ├── games.html
│   └── contact.html
└── src/                  # Static files
    ├── style.css         # Main stylesheet
    └── scripts/
        └── main.js       # Game logic and interactions
```

## How to Play

### Math Quiz
- Answer random arithmetic questions
- Use addition (+), subtraction (-), multiplication (×), and division (÷)
- Type your answer and press Enter or click Submit

### Memory Flip
- Click cards to reveal their numbers
- Find matching pairs
- Complete all pairs to win
- Try to use the fewest moves possible

### Word Builder
- Unscramble the given letters to form a word
- Type your answer and press Enter or click Submit
- Play 10 rounds and see your final score

### Capital Cities
- Choose the correct capital city for each country
- Click on one of the four options
- Learn geography while having fun

## Technical Details

- **Backend**: Flask (Python)
- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Styling**: Custom CSS with gradients and animations
- **Responsive**: Mobile-first design approach
- **No Database**: All game data is client-side

## Customization

### Adding New Games
1. Add game logic to `src/scripts/main.js`
2. Create a new game function (e.g., `startNewGame()`)
3. Add the game to the `showGame()` function
4. Update the HTML templates to include the new game

### Modifying Styles
- Edit `src/style.css` to change colors, fonts, and layout
- The design uses CSS Grid and Flexbox for responsive layouts
- Color scheme: Blue gradient theme (#2e86de, #1e3a8a)

### Adding More Questions
- Math Quiz: Questions are generated randomly
- Word Builder: Add words to the `words` array in `startWordGame()`
- Capital Cities: Add country-capital pairs to the `qa` array in `startCapitalGame()`

## Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## License

This project is open source and available under the MIT License.

## Contact

For questions or suggestions, please contact: contact@edufungames.com

---

**Enjoy learning while playing! 🎮📚**
