# 🧠 Know Thyself - React Version

A modern React web application for self-discovery and personal growth through reflective journaling.

## ✨ Features

- **3-Question Journey**: Deep introspective questions for self-discovery
- **LocalStorage Persistence**: Answers saved locally on your device
- **Progress Tracking**: Visual progress bar through the journey
- **Smooth Animations**: Elegant entrance and scroll animations
- **Responsive Design**: Beautiful on mobile, tablet, and desktop
- **Offers Section**: Premium membership, courses, and support options
- **Articles Integration**: Latest Medium articles
- **Modern UI**: Clean, minimalist design with purple gradient theme

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Navigate to project:**
   ```bash
   cd know-thyself-react
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Add your images** to `/public/assets/`:
   - `zeus.jpg` - Profile image
   - `dawn-light-softens-the-tall-dense-trees-in-a-peaceful-forest-mist-weaving-through-the-undergrowth--589427877.jpeg` - Background

4. **Start development server:**
   ```bash
   npm run dev
   ```

5. **Open browser:**
   ```
   http://localhost:3000
   ```

## 📁 Project Structure

```
know-thyself-react/
├── public/
│   └── assets/          # Your images go here
│       ├── zeus.jpg
│       └── dawn-light...jpeg
├── src/
│   ├── components/
│   │   ├── Hero.jsx     # Hero section
│   │   ├── Journal.jsx  # 3-question journal
│   │   ├── Offers.jsx   # Offers cards
│   │   ├── Articles.jsx # Articles list
│   │   └── Footer.jsx   # Footer
│   ├── App.jsx          # Main app
│   ├── App.css          # Global styles
│   └── main.jsx         # Entry point
├── index.html
├── package.json
└── vite.config.js
```

## 🎯 Key Components

### Hero Section
- Animated profile image
- Gradient background overlay
- Call-to-action button
- Smooth entrance animations

### Journal Component
- 3 introspective questions:
  1. "What fear is quietly holding you back right now?"
  2. "What made you feel most alive when you were younger?"
  3. "One sentence your future self needs to hear today:"
- Progress tracking with visual bar
- LocalStorage persistence
- Completion screen with reset option

### Offers Section
- Premium Membership card
- Digital Course card
- Buy Me a Coffee integration

### Articles Section
- Links to Medium articles
- Hover effects
- External link handling

## 🎨 Customization

### Change Colors

Edit the color scheme in `App.css`:

```css
/* Primary purple */
#667eea

/* Secondary purple */
#764ba2

/* Dark text */
#2d1b4e

/* Background */
#faf9ff
```

### Modify Questions

Edit the questions array in `src/components/Journal.jsx`:

```javascript
const questions = [
  "Your first question?",
  "Your second question?",
  "Your third question?",
];
```

### Update Offers

Edit the offers array in `src/components/Offers.jsx`:

```javascript
const offers = [
  {
    title: 'Your Offer',
    description: 'Description here',
    buttonText: 'Action →',
    link: '#'
  }
];
```

### Add More Articles

Edit the articles array in `src/components/Articles.jsx`:

```javascript
const articles = [
  {
    title: 'Article Title',
    url: 'https://medium.com/...'
  }
];
```

## 📱 Responsive Breakpoints

- **Mobile**: < 480px
- **Tablet**: < 768px
- **Desktop**: ≥ 768px

## 🔧 Available Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

The `dist` folder will contain your optimized production files.

### Deploy To:

**Vercel** (Recommended):
```bash
npm install -g vercel
vercel deploy
```

**Netlify**:
- Drag & drop the `dist` folder to Netlify

**GitHub Pages**:
```bash
npm install --save-dev gh-pages
# Add to package.json scripts:
# "deploy": "gh-pages -d dist"
npm run deploy
```

## 💾 Data Storage

All user data is stored locally using browser `localStorage`:
- Journal answers saved under key: `knowThyself3`
- Data persists across sessions
- Privacy-first: Nothing sent to servers

### Clear Data

Users can reset their answers using the "What's Next" button on the completion screen.

### Programmatically Clear Data

```javascript
localStorage.removeItem('knowThyself3');
```

## ✨ What's Different from Vanilla JS?

### Improvements:

1. **Component-Based Architecture**
   - Reusable components
   - Better code organization
   - Easier to maintain

2. **React State Management**
   - useState for reactive UI
   - useEffect for side effects
   - Better data flow

3. **Modern Build System**
   - Vite for fast development
   - Hot Module Replacement
   - Optimized production builds

4. **Better Code Organization**
   - Separate files for each component
   - Clear separation of concerns
   - Easy to extend

5. **Improved Performance**
   - Virtual DOM updates
   - Optimized re-renders
   - Smaller bundle size

## 🎨 Design Philosophy

- **Minimalist**: Clean, uncluttered interface
- **Purposeful**: Every element serves a function
- **Calm**: Purple gradients promote reflection
- **Accessible**: High contrast, readable fonts
- **Responsive**: Adapts to any screen size

## 🐛 Troubleshooting

**Images not showing?**
- Make sure images are in `/public/assets/`
- Check file names match exactly
- Try using absolute URLs as placeholders

**LocalStorage not working?**
- Check browser privacy settings
- Ensure cookies/storage is enabled
- Try incognito mode

**Animations not smooth?**
- Check if `prefers-reduced-motion` is enabled
- Try a different browser
- Disable browser extensions

**Build fails?**
- Delete `node_modules` and reinstall
- Clear npm cache: `npm cache clean --force`
- Check Node.js version: `node --version`

## 📄 License

Personal and educational use. 

## 🙏 Credits

Original vanilla JS version converted to React.

Created for **Jonathan Nassif** (@jonathannassiff)

---

## 🔮 Future Enhancements

Potential additions:
- [ ] Email integration for answers
- [ ] More question sets
- [ ] Dark mode toggle
- [ ] Social sharing
- [ ] Analytics dashboard
- [ ] Multi-language support
- [ ] PDF export of answers
- [ ] Guided meditation audio

---

**Built with ❤️ to help you know thyself**

"The unexamined life is not worth living." — Socrates
