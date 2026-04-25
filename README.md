# Timeless Classics - Premium Heritage Website

A minimalist, luxurious website celebrating timeless elegance and classical excellence, inspired by Baccarat.com's refined aesthetic.

## Features

✨ **Premium Design**
- Dark background with gold accents
- Serif typography for timeless elegance
- Minimalist, clean layout with generous white space
- Smooth fade-in animations throughout

🎵 **Background Music**
- "Für Elise" by Ludwig van Beethoven
- Fixed audio player with play/pause control
- Volume slider for user control
- Elegant player design that complements the aesthetic

📚 **Content Sections**
- **Hero Section**: Captivating entrance with smooth animations
- **Classic Disciplines**: Showcases Classical Music, Literature, Visual Arts, Architecture, Design & Craftsmanship, and Heritage
- **Heritage Section**: Exploration of why classics endure
- **Featured Classic**: Spotlight on "Für Elise"
- **Contact Section**: Professional contact form
- **Responsive Navigation**: Smooth scrolling navigation

🎨 **Design Elements**
- Fixed navigation bar with logo
- Luxury color palette (Gold #d4af37, Dark Background)
- Hover effects and transitions
- Mobile-responsive grid layout
- Professional contact form
- Elegant footer

## How to Use

1. **Open the Website**: Open `index.html` in your web browser
2. **Play Music**: Click the play button in the audio player (top-right)
3. **Adjust Volume**: Use the volume slider in the audio player
4. **Navigate**: Use the navigation menu to scroll smoothly to different sections
5. **Contact**: Fill out the contact form to get in touch

## Audio Setup

The website currently uses an online Für Elise track. To use a local file:

1. Download a royalty-free "Für Elise" MP3
2. Add it to your project folder as `fur_elise.mp3`
3. Update the audio source in `script.js` line 7:
   ```javascript
   audio.src = 'fur_elise.mp3';
   ```

## Customization

### Colors
Edit the CSS variables in `styles.css`:
```css
:root {
    --gold: #d4af37;        /* Primary accent color */
    --dark-bg: #0a0a0a;     /* Background color */
    --text-light: #e8e8e8;  /* Light text color */
}
```

### Typography
All headings use serif fonts (Georgia, Garamond). Adjust in `styles.css`:
```css
font-family: 'Georgia', 'Garamond', serif;
```

### Content
Edit `index.html` to modify:
- Hero section text
- Classic discipline descriptions
- Contact form fields

## Browser Compatibility

✅ Chrome/Chromium
✅ Firefox
✅ Safari
✅ Edge
✅ Mobile browsers

## Features Breakdown

### Audio Player
- Fixed position in top-right corner
- Shows track title and artist
- Play/pause functionality
- Volume slider (0-100%)
- Gold border with subtle blur effect

### Animations
- Hero section: Staggered fade-in text
- On scroll: Cards fade in as they enter viewport
- Hover effects: Cards lift and highlight on hover
- Smooth transitions: All interactive elements

### Responsive Design
- Mobile: Single column layout, optimized touch targets
- Tablet: 2-column grid
- Desktop: 3-column grid with full spacing

## Credits

- Design inspiration: Baccarat.com
- Audio: Für Elise by Ludwig van Beethoven (public domain)
- Font: Georgia (system font)

## License

Free to use and modify for your projects.

---

**Enjoy exploring the world of timeless elegance and classical excellence!** ✨👑
