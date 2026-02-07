# 🚀 Know Thyself React - Quick Setup Guide

## ⚡ 3-Step Setup

### Step 1: Install Dependencies
```bash
cd know-thyself-react
npm install
```

### Step 2: Add Your Images
Place your images in `/public/assets/`:
- `zeus.jpg` (your profile photo)
- `dawn-light-softens-the-tall-dense-trees-in-a-peaceful-forest-mist-weaving-through-the-undergrowth--589427877.jpeg` (background)

**Don't have images yet?** Use placeholders:
- Profile: https://via.placeholder.com/500
- Background: https://picsum.photos/1920/1080

You can update the image URLs in:
- `src/components/Hero.jsx` (line 48-49)
- `src/App.css` (line 39-40)

### Step 3: Run Development Server
```bash
npm run dev
```

Your app opens at `http://localhost:3000` 🎉

---

## 📦 What You Got

✅ **Hero Section** - Animated profile & background
✅ **3-Question Journal** - Self-discovery journey
✅ **Offers Section** - Membership, course, coffee
✅ **Articles Section** - Medium article links
✅ **LocalStorage** - Answers saved locally
✅ **Smooth Animations** - Professional feel
✅ **Fully Responsive** - Mobile-ready

---

## 🎨 Quick Customization

### Change Your Info

**Profile Image:**
Edit `src/components/Hero.jsx`:
```javascript
<img src="/assets/your-photo.jpg" alt="Your Name" />
```

**Name & Tagline:**
Edit `src/components/Hero.jsx`:
```javascript
<h1>Your Name</h1>
<p>Your tagline here.</p>
```

**Footer:**
Edit `src/components/Footer.jsx`:
```javascript
<p>© {currentYear} Your Name | <a href="...">@yourhandle</a></p>
```

### Change Questions

Edit `src/components/Journal.jsx`:
```javascript
const questions = [
  "Your question 1?",
  "Your question 2?",
  "Your question 3?",
];
```

### Update Offers

Edit `src/components/Offers.jsx`:
```javascript
{
  title: 'Your Offer',
  description: 'Description',
  buttonText: 'Action →',
  link: 'https://...'
}
```

### Add Articles

Edit `src/components/Articles.jsx`:
```javascript
{
  title: 'Article Title',
  url: 'https://medium.com/...'
}
```

---

## 🚀 Build & Deploy

### Build for Production
```bash
npm run build
```

### Deploy Options

**Vercel** (Easiest):
1. Install: `npm install -g vercel`
2. Run: `vercel deploy`
3. Done! ✨

**Netlify**:
1. Build: `npm run build`
2. Drag `dist` folder to Netlify
3. Done! ✨

**Any Static Host**:
1. Build: `npm run build`
2. Upload `dist` folder contents
3. Done! ✨

---

## 🎯 Features Explained

### Journal System
- **3 Questions**: Deep self-reflection prompts
- **Progress Bar**: Visual tracking
- **Auto-Save**: Saves to localStorage
- **Complete Screen**: Shows after all 3 answered
- **Reset Option**: Start over anytime

### LocalStorage
- Key: `knowThyself3`
- Stores: Array of 3 answers
- Privacy: Never leaves your device
- Persistence: Survives page refreshes

---

## 🐛 Common Issues

**Q: Images not showing?**
A: Check they're in `/public/assets/` with exact names

**Q: Port 3000 already in use?**
A: Change port in `vite.config.js`:
```javascript
server: { port: 3001 }
```

**Q: npm install fails?**
A: Clear cache and retry:
```bash
npm cache clean --force
rm -rf node_modules
npm install
```

**Q: LocalStorage not working?**
A: Check browser privacy settings allow storage

---

## 💡 Pro Tips

1. **Use High-Quality Images**
   - Profile: At least 500x500px
   - Background: At least 1920x1080px

2. **Test on Mobile**
   - Open DevTools (F12)
   - Toggle device toolbar
   - Test all screen sizes

3. **Customize Colors**
   - Edit `App.css`
   - Search for `#667eea` (purple)
   - Replace with your brand color

4. **Add Analytics**
   - Add Google Analytics to `index.html`
   - Track conversions on offer clicks

---

## 📞 Need Help?

1. Check the README.md
2. Open browser console (F12)
3. Look for error messages
4. Verify Node.js version: `node --version` (need 16+)

---

## ✅ Checklist

Before going live:
- [ ] Add your images
- [ ] Update name & info
- [ ] Test journal flow
- [ ] Update offer links
- [ ] Add your articles
- [ ] Test on mobile
- [ ] Build for production
- [ ] Deploy to host

---

**You're all set! 🎉**

Your Know Thyself app is ready to help others discover themselves.

"Know thyself" — Ancient Greek aphorism
