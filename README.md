# Muhammad Hassan - Portfolio Website

A modern, responsive portfolio website built with React, Vite, and Framer Motion.

![Portfolio Preview](https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1200&h=600&fit=crop)

## ✨ Features

- **Modern UI/UX** - Clean, dark theme with gradient accents
- **Fully Responsive** - Works on all devices
- **Smooth Animations** - Powered by Framer Motion
- **Accessibility** - ARIA labels, keyboard navigation, reduced motion support
- **SEO Optimized** - Meta tags, structured data, Open Graph
- **Contact Form** - Ready for n8n webhook integration

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📧 Contact Form Setup (n8n)

The contact form is configured to submit to an n8n webhook. To set it up:

1. Create an n8n account at [n8n.io](https://n8n.io)
2. Create a new workflow with a **Webhook** trigger node
3. Set the webhook to accept POST requests
4. Copy your webhook URL
5. Update `src/components/Contact.jsx` line 42:

```javascript
const response = await fetch('https://your-n8n-instance.com/webhook/contact-form', {
```

Replace `https://your-n8n-instance.com/webhook/contact-form` with your actual webhook URL.

### Recommended n8n Workflow

1. **Webhook** (Trigger) → Receives form data
2. **Set** → Format the data
3. **Email** → Send notification to your email
4. **Google Sheets** (Optional) → Log submissions

## 📁 Project Structure

```
src/
├── components/
│   ├── About.jsx       # About section
│   ├── Contact.jsx     # Contact form with n8n integration
│   ├── Hero.jsx        # Landing hero section
│   ├── Navbar.jsx      # Navigation with active states
│   ├── Projects.jsx    # Project showcase
│   ├── ScrollToTop.jsx # Scroll to top button
│   └── Skills.jsx      # Skills grid
├── App.jsx             # Main app component
├── main.jsx            # Entry point
└── index.css           # Global styles & CSS variables
```

## 🎨 Customization

### Colors (CSS Variables)

Edit `src/index.css` to customize the color scheme:

```css
:root {
  --bg-color: #050505;
  --primary-color: #3b82f6;
  --secondary-color: #8b5cf6;
  /* ... more variables */
}
```

### Content Updates

- **Hero**: Edit `src/components/Hero.jsx` for name, title, and description
- **About**: Edit `src/components/About.jsx` for bio and stats
- **Skills**: Edit the `skills` array in `src/components/Skills.jsx`
- **Projects**: Edit the `projects` array in `src/components/Projects.jsx`
- **Contact**: Update contact info in `src/components/Contact.jsx`

### Resume

Replace `public/resume.pdf` with your actual resume PDF.

## 🔧 Tech Stack

- **React 19** - UI library
- **Vite** - Build tool
- **Framer Motion** - Animations
- **React Icons** - Icon library
- **CSS Variables** - Theming

## 📱 Responsive Breakpoints

- Mobile: < 480px
- Tablet: < 768px  
- Desktop: < 968px
- Large: > 968px

## ♿ Accessibility

- Semantic HTML
- ARIA labels
- Keyboard navigation
- Focus indicators
- Reduced motion support
- Screen reader friendly

## 🔍 SEO

- Meta description & keywords
- Open Graph tags
- Twitter Card tags
- JSON-LD structured data
- Semantic HTML

## 📄 License

MIT License - feel free to use this template for your own portfolio!

## 🤝 Contact

- **Email**: mahassan1509@gmail.com
- **LinkedIn**: [muhammadhassan1509](https://www.linkedin.com/in/muhammadhassan1509/)
- **GitHub**: [MuhammadHassan1509](https://github.com/MuhammadHassan1509)
