# Mohamed Abdiwahab Adan - Portfolio Website

A modern, responsive portfolio website showcasing graphic design work and professional skills.

## Features

- **Modern Design**: Clean, professional aesthetic with smooth animations
- **Responsive Layout**: Fully optimized for desktop, tablet, and mobile devices
- **Interactive Portfolio Gallery**: Click-through modal gallery with keyboard navigation
- **Smooth Scrolling**: Seamless navigation between sections
- **Dynamic Typing Effect**: Animated text in hero section
- **Contact Form**: Integrated email contact functionality

## Sections

1. **Hero Section**: Eye-catching introduction with animated typing effect
2. **About Me**: Professional background and personal information
3. **Skills**: Core competencies in graphic design, procurement & logistics
4. **Portfolio**: Showcase of 10 design projects with interactive modal gallery
5. **Contact**: Contact form and social media links

## How to Use

1. Open `index.html` in a web browser
2. Navigate through sections using the top menu or scroll
3. Click on portfolio items to view larger versions with descriptions
4. Use the contact form to get in touch

## Technologies Used

- HTML5
- CSS3 (with modern features like Grid, Flexbox, animations)
- JavaScript (ES6+)
- Font Awesome Icons
- Google Fonts (Poppins)

## Customization

### Update Social Media Links

Edit the social media links in the contact section (around line 235 in `index.html`):

```html
<a href="YOUR_LINKEDIN_URL" class="social-icon"><i class="fab fa-linkedin-in"></i></a>
<a href="YOUR_BEHANCE_URL" class="social-icon"><i class="fab fa-behance"></i></a>
<a href="YOUR_DRIBBBLE_URL" class="social-icon"><i class="fab fa-dribbble"></i></a>
<a href="YOUR_INSTAGRAM_URL" class="social-icon"><i class="fab fa-instagram"></i></a>
```

### Add Profile Photo

Replace the placeholder in the hero section by updating line 46-50 in `index.html`:

```html
<div class="image-placeholder">
    <img src="path/to/your/photo.jpg" alt="Mohamed" style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%;">
</div>
```

### Modify Colors

Update the color scheme in `styles.css` by changing the CSS variables (lines 10-18):

```css
:root {
    --primary-color: #6366f1;
    --secondary-color: #8b5cf6;
    --accent-color: #ec4899;
    /* ... */
}
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

© 2025 Mohamed Abdiwahab Adan. All rights reserved.

## Contact

- **Email**: mohamedabdiwahaabaadan@gmail.com
- **Location**: Mogadishu, Somalia

