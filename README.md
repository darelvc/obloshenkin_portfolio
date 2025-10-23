# Personal Portfolio - Oleg Bloshenkin

Modern, professional single-page portfolio website for an Engineering Manager / DevOps Lead with Linux/Developer terminal theme.

🌐 **Live Demo**: https://obloshenkin.github.io

## 🚀 Features

- **Fully Responsive Design** - Perfect on mobile, tablet, and desktop
- **Developer Terminal Theme** - Linux/IDE-inspired dark theme with monospace fonts
- **SEO & ATS Optimized** - Structured data (JSON-LD), meta tags, sitemap.xml for recruiters
- **HR-Friendly** - Clear achievements with metrics, keyword-rich content
- **Smooth Animations** - Scroll reveal effects and smooth transitions
- **Interactive Elements** - Contact form, navigation, and hover effects
- **Performance Optimized** - Fast loading, optimized images

## 📋 Sections

1. **Hero** - Profile image, headline, and CTA buttons
2. **About** - Professional summary with key metrics
3. **Experience** - Timeline of work history with achievements
4. **Skills** - Categorized technical and leadership skills
5. **Projects** - Featured projects with metrics and descriptions
6. **Recommendations** - Testimonials from colleagues
7. **Contact** - Contact information and form
8. **Footer** - Social links and copyright

## 🎨 Design Features

- **Color Scheme**: Dark terminal theme with professional green (#4ade80) and blue accents
- **Typography**: JetBrains Mono monospace font for authentic developer aesthetic
- **Terminal Elements**: Command-line prefixes (`>`, `$`, `//`, `=>`, `@`)
- **Layout**: CSS Grid and Flexbox for responsive layouts
- **Animations**: Intersection Observer API for scroll reveals
- **Mobile Menu**: Hamburger navigation for mobile devices
- **Professional**: Perfect balance between developer style and HR-friendly presentation

## 🛠️ Technologies

- HTML5 (Semantic markup)
- CSS3 (Grid, Flexbox, Custom Properties)
- Vanilla JavaScript (ES6+)
- Google Fonts (Inter, JetBrains Mono)

## 📦 File Structure

```
.
├── index.html      # Main HTML file with SEO optimization
├── style.css       # All styles and responsive design (terminal theme)
├── script.js       # Interactive features and animations
├── profile.jpg     # Profile photo
├── sitemap.xml     # SEO sitemap for search engines
├── robots.txt      # Crawler instructions
└── README.md       # This file
```

## 🚀 Deployment Options

### GitHub Pages

1. Create a new repository on GitHub
2. Push these files to the repository:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio commit"
   git branch -M main
   git remote add origin https://github.com/obloshenkin/obloshenkin.git
   git push -u origin main
   ```
3. Go to repository Settings → Pages
4. Select "main" branch and root folder
5. Your site will be live at `https://obloshenkin.github.io/obloshenkin/`

### Netlify

1. Drag and drop the folder to [Netlify Drop](https://app.netlify.com/drop)
2. Your site will be instantly deployed with a custom URL
3. Optional: Connect to GitHub for automatic deployments

### Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in the project directory
3. Follow the prompts to deploy

## ✏️ Customization

### Update Personal Information

1. **index.html** - Update personal information:
   - Replace profile.jpg with your photo
   - Update name and job titles
   - Change email: `darelvc@gmail.com` → your email
   - Update LinkedIn/GitHub URLs
   - Modify work experience details
   - Adjust skills and achievements

2. **style.css** - Customize colors in `:root`:
   ```css
   --primary-color: #4ade80;  /* Main green */
   --secondary-color: #60a5fa; /* Blue accent */
   --accent-color: #f59e0b;    /* Orange/yellow */
   ```

3. **script.js** - Configure form submission:
   - Add email service integration (EmailJS, FormSpree)
   - Update CV download link

### Add Real Contact Form

Replace form submission in `script.js` with a service like:

**EmailJS:**
```javascript
emailjs.sendForm('service_id', 'template_id', contactForm)
  .then(() => showNotification('Message sent!', 'success'))
  .catch(() => showNotification('Error sending message', 'error'));
```

**FormSpree:**
```html
<form action="https://formspree.io/f/YOUR_ID" method="POST">
```

### Add CV Download

1. Add your CV PDF to the repository
2. Update download button links:
   ```html
   <a href="./Oleg_Bloshenkin_CV.pdf" download class="btn btn-primary">
   ```

## 🎯 SEO & ATS Optimization

The page includes extensive optimization for recruiters and ATS systems:

✅ **Structured Data (JSON-LD)** - Schema.org Person markup for Google Jobs
✅ **Meta Tags** - Title, description, Open Graph, Twitter Cards
✅ **Keywords** - Engineering Manager, DevOps, Kubernetes, AWS, Platform Engineering
✅ **Semantic HTML5** - Proper heading hierarchy and ARIA labels
✅ **Sitemap.xml** - For search engine indexing
✅ **Robots.txt** - Crawler permissions
✅ **ATS-Friendly** - Clear job titles, companies, dates, achievements with metrics
✅ **HR Call-to-Action** - "Currently open to opportunities" prominently displayed

### Recommended Next Steps:

1. ✅ Structured data - **Already implemented**
2. ✅ Open Graph tags - **Already implemented**
3. ✅ sitemap.xml - **Already created**
4. ✅ robots.txt - **Already created**
5. Submit to Google Search Console after deployment
6. Optional: Add Google Analytics for visitor tracking

## 🔧 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📱 Mobile Optimization

- Touch-friendly navigation
- Optimized font sizes
- Responsive images
- Mobile-first approach
- Fast loading on slow connections

## 📄 License

This project is free to use for personal portfolios. Feel free to customize and deploy your own version.

## 🤝 Contributing

This is a personal portfolio template. Feel free to fork and customize for your own use.

## 📧 Contact

For questions or feedback about this portfolio:
- Email: oleg.bloshenkin@example.com
- LinkedIn: [linkedin.com/in/obloshenkin](https://linkedin.com/in/obloshenkin)
- GitHub: [github.com/obloshenkin](https://github.com/obloshenkin)

---

Built with ❤️ by Oleg Bloshenkin

