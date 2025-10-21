# Sudharson's Portfolio Website

A modern, responsive personal portfolio website built with Node.js, Express, HTML, CSS, and JavaScript. Features a beautiful UI with Tailwind CSS, smooth animations, and a contact form that stores data locally.

## Features

- **Hero Section**: Eye-catching introduction with name and title
- **About Me**: Personal description focusing on AI, Sustainable Tech, and Innovation
- **Skills**: Interactive cards showcasing C, Python, Java, HTML, and JavaScript
- **Projects**: Three project showcases with descriptions and tech stacks
- **Contact Form**: Functional form that saves submissions to a local JSON file
- **Responsive Design**: Optimized for both desktop and mobile devices
- **Modern UI**: Gradient backgrounds, smooth animations, and hover effects

## Tech Stack

- **Backend**: Node.js, Express.js
- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Styling**: Tailwind CSS
- **Icons**: Font Awesome
- **Fonts**: Google Fonts (Inter)

## Project Structure

```
ai-portfolio/
├── server.js              # Express server
├── package.json           # Dependencies and scripts
├── contacts.json          # Contact form data (created automatically)
├── frontend/
│   ├── index.html         # Main HTML file
│   └── script.js          # JavaScript functionality
└── README.md              # This file
```

## Installation & Setup

### Prerequisites
- Node.js (version 14 or higher)
- npm (Node Package Manager)

### Step 1: Clone or Download
```bash
# If you have git, clone the repository
git clone <repository-url>
cd ai-portfolio

# Or simply download and extract the files to a folder
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Start the Server
```bash
npm start
```

### Step 4: Open in Browser
Open your web browser and navigate to:
```
http://localhost:3000
```

## Development Mode

For development with auto-restart on file changes:
```bash
npm run dev
```

## API Endpoints

### POST /api/contact
Submit contact form data
- **Body**: `{ "name": "string", "email": "string", "message": "string" }`
- **Response**: `{ "success": boolean, "message": "string" }`

### GET /api/contacts
Retrieve all contact submissions (for admin purposes)
- **Response**: `{ "success": boolean, "contacts": array }`

## Features in Detail

### Responsive Design
- Mobile-first approach with Tailwind CSS
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Collapsible mobile navigation menu
- Optimized images and layouts for all screen sizes

### Animations & Effects
- Smooth scrolling navigation
- Fade-in animations on scroll
- Hover effects on cards and buttons
- Typing effect on hero title
- Parallax scrolling on hero section
- Ripple effects on button clicks

### Contact Form
- Client-side validation
- Loading states with spinner
- Success/error message display
- Data persistence in JSON file
- Form reset after successful submission

## Customization

### Personal Information
Edit the following in `frontend/index.html`:
- Name and title in hero section
- About me content
- Skills and technologies
- Project descriptions
- Social media links in footer

### Styling
- Colors and gradients in the `<style>` section
- Tailwind classes for layout and spacing
- Custom CSS for animations and effects

### Backend
- Modify `server.js` for additional API endpoints
- Change port in `server.js` (default: 3000)
- Add database integration if needed

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Troubleshooting

### Port Already in Use
If port 3000 is already in use:
```bash
# Kill process using port 3000
npx kill-port 3000

# Or change the port in server.js
const PORT = process.env.PORT || 3001;
```

### Dependencies Issues
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Contact Form Not Working
- Ensure the server is running
- Check browser console for errors
- Verify the API endpoint is accessible
- Check that contacts.json file is writable

## License

MIT License - feel free to use this template for your own portfolio!

## Contact

For questions or support, reach out through the contact form on the website or create an issue in the repository.

---

**Happy Coding! 🚀**
