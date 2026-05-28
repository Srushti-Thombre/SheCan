# She Can Foundation - Volunteer Website

## Deployment Link:

[Live Link (Ctrl + Click to open in a new tab)](shecanngo.netlify.app)

## Project Overview

This is a dynamic, animated website for the She Can Foundation featuring a volunteer sign-up form with comprehensive validation. The website uses red and black colors to match the foundation's branding.

## Features Implemented

### ✨ Design & Animation

- **Responsive Design**: Fully responsive layout that works on desktop, tablet, and mobile devices
- **Smooth Animations**:
  - Fade-in animations on page load
  - Floating circle animations in the hero section
  - Hover effects on buttons and cards
  - Smooth scrolling navigation
  - Scale and slide animations throughout

- **Color Scheme**: Professional red and black gradient design
  - Primary Red: #e74c3c
  - Dark Red: #c0392b
  - Black: #1a1a1a

### 📝 Form Features

**Form Fields:**

- Full Name (required)
- Email Address (required)
- Phone Number (optional)
- Skills/Experience (required)
- Message (required)
- Agreement Checkbox (required)

**Validation Features:**

- ✅ Real-time field validation (on blur)
- ✅ Email validation with @ symbol requirement
- ✅ Phone number validation (if provided)
- ✅ Name validation (letters and spaces only)
- ✅ Minimum character length for text fields (10 characters for message/skills)
- ✅ Error messages display for each field
- ✅ Success message shows "Form Submitted Successfully" after validation
- ✅ Form data logged to browser console (ready for server integration)
- ✅ Red error styling on invalid fields

### 📱 Sections

1. **Navigation Bar**: Sticky header with logo and navigation links
2. **Hero Section**: Eye-catching banner with call-to-action button and animated circles
3. **About Section**: Information about She Can Foundation with impact statement
4. **Mission Section**: 4 impact cards showcasing the foundation's work
5. **Team Section**: Team member showcase (with placeholders)
6. **Volunteer Form Section**: Main volunteer application form with validation
7. **Footer**: Links, social media (LinkedIn), and copyright information

## File Structure

```
SheCan/
├── index.html          # Main HTML file with structure
├── styles.css          # Styling with animations and responsive design
├── script.js           # Form validation and interactivity
├── images/
│   ├── logo.jfif       # She Can Foundation logo
│   ├── Image1.avif     # Hero section background
│   ├── Image2.jpg      # About section image
│   ├── member1.png     # Team member 1 photo
│   ├── member2.png     # Team member 2 photo
│   └── member3.png     # Team member 3 photo
└── README.md           # This file
```

## 🖼️ Images Used

The website includes the following images:

### 1. **Hero Section Background**

- File: `images/Image1.avif`
- Location: Hero section background
- Size: 1920x1080px (recommended)
- Format: AVIF

### 2. **About Section Image**

- File: `images/Image2.jpg`
- Location: About section, left side
- Size: 500x400px
- Format: JPEG

### 3. **Team Member Photos**

- File: `images/member1.png` - Team Member 1
- File: `images/member2.png` - Team Member 2
- File: `images/member3.png` - Team Member 3
- Location: Team section below mission
- Size: 200x200px per member
- Format: PNG

### 4. **Foundation Logo**

- File: `images/logo.jfif`
- Location: Navigation bar and various sections
- Format: JPEG

## How to Use

### To View the Website:

1. Open `index.html` in a web browser
2. Navigate through sections using the navigation bar
3. Scroll down to find the volunteer form
4. Fill out the form with valid data to test validation

### To Test Form Validation:

- **Valid Email Example**: volunteer@example.com
- **Invalid Email**: missing @ symbol will show error
- **Name Validation**: Must be letters and spaces only, at least 2 characters
- **Message/Skills**: Must be at least 10 characters
- **Phone**: Optional, but if provided must be valid format

### To Add Real Backend:

1. Replace the form submission handler in `script.js` (lines 150-170)
2. Send data to your backend API using `fetch()` or `axios`
3. Example endpoint: `POST /api/volunteer-applications`

## Form Validation Rules

| Field     | Rule                                                        |
| --------- | ----------------------------------------------------------- |
| Name      | Required, 2+ characters, letters and spaces only            |
| Email     | Required, must contain @ symbol and valid format            |
| Phone     | Optional, but if provided must be valid format (10+ digits) |
| Skills    | Required, 10+ characters                                    |
| Message   | Required, 10+ characters                                    |
| Agreement | Must be checked                                             |

## Customization Guide

### Change Colors:

Edit `:root` variables in `styles.css`:

```css
:root {
  --primary-red: #e74c3c;
  --dark-red: #c0392b;
  --black: #1a1a1a;
  /* ... other colors ... */
}
```

### Change Content:

- Hero title/subtitle: Edit `<h1>` and `<p>` in hero section
- About text: Edit paragraphs in about section
- Form fields: Edit labels and placeholders in volunteer form
- Footer text: Edit footer-content section

### Add More Animations:

- Add new `@keyframes` in `styles.css`
- Apply animation to any element using `animation` property

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Android)

## Next Steps for Enhancement

### Suggested Improvements:

1. ✅ Add real image files to replace placeholders
2. ✅ Connect form to backend database
3. ✅ Add email confirmation system
4. ✅ Implement admin dashboard to view submissions
5. ✅ Add more pages (Blog, Events, Success Stories)
6. ✅ Add newsletter subscription
7. ✅ Add testimonials section
8. ✅ Implement accessibility features (ARIA labels)

## Technical Details

- **HTML5**: Semantic HTML structure
- **CSS3**: Modern CSS with animations and flexbox/grid
- **JavaScript (Vanilla)**: No frameworks, lightweight validation
- **Responsive**: Mobile-first approach with media queries

## Form Data Logging

When a form is submitted successfully, the data is logged to the browser console in the following format:

```javascript
{
  name: "John Doe",
  email: "john@example.com",
  phone: "123-456-7890",
  skills: "Web development and UI design",
  message: "I want to help empower women in tech",
  submittedAt: "5/28/2026, 10:30:00 AM"
}
```

## Support & Maintenance

For any questions or issues:

- Visit: https://shecanfoundation.org/
- LinkedIn: https://www.linkedin.com/company/shecanfoundation/

---

**Last Updated**: May 28, 2026
**Version**: 1.0
