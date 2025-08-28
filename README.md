# Team Introduction Web App

A beautiful and modern React web application designed to introduce your team members to the rest of the organization. The app features a responsive design with separate sections for team leads and team members, complete with profile images, bios, and contact information.

## Features

- **Team Lead Section**: Prominently displays the team lead with a larger card design
- **Team Members Grid**: Responsive grid layout showing all team members
- **Profile Images**: Circular profile images with fallback placeholders
- **Contact Information**: Email and LinkedIn links for each team member
- **Team Management**: Add, edit, and remove team members with a user-friendly interface
- **Navigation**: Easy switching between team display and management views
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Modern UI**: Beautiful navy blue and white color scheme with professional styling
- **Accessibility**: Proper alt tags and semantic HTML structure

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. Clone or download this project to your local machine
2. Navigate to the project directory in your terminal
3. Install the dependencies:

```bash
npm install
```

### Running the Application

Start the development server:

```bash
npm start
```

The application will open in your default browser at `http://localhost:3000`.

### Building for Production

To create a production build:

```bash
npm run build
```

This will create an optimized build in the `build` folder.

## Using the Team Management

The application now includes a team management interface that allows you to:

- **Add new team members** with a user-friendly form
- **Edit existing team members** by clicking the edit button
- **Remove team members** with confirmation dialog
- **Switch between views** using the navigation buttons

### Manual Customization

To manually customize the team information, edit the `initialTeamData` object in `src/App.js`:

```javascript
const teamData = {
  teamLead: {
    name: "Your Team Lead Name",
    role: "Team Lead",
    image: "URL to team lead image",
    bio: "Team lead bio description",
    email: "teamlead@company.com",
    linkedin: "https://linkedin.com/in/teamlead"
  },
  teamMembers: [
    {
      name: "Team Member Name",
      role: "Role Title",
      image: "URL to member image",
      bio: "Team member bio description",
      email: "member@company.com",
      linkedin: "https://linkedin.com/in/member"
    }
    // Add more team members as needed
  ]
};
```

### Image Requirements

- Use square images (1:1 aspect ratio) for best results
- Recommended size: 400x400 pixels or larger
- Supported formats: JPG, PNG, WebP
- If an image fails to load, a placeholder with the person's initial will be displayed

## Project Structure

```
src/
├── components/
│   ├── TeamLead.js          # Team lead component
│   ├── TeamLead.css         # Team lead styles
│   ├── TeamMember.js        # Team member component
│   ├── TeamMember.css       # Team member styles
│   ├── TeamManagement.js    # Team management component
│   └── TeamManagement.css   # Team management styles
├── App.js                   # Main application component
├── App.css                  # App-specific styles
├── index.js                 # Application entry point
└── index.css                # Global styles
```

## Technologies Used

- **React 18**: Modern React with hooks and functional components
- **CSS3**: Custom styling with flexbox and grid layouts
- **Responsive Design**: Mobile-first approach with media queries
- **Modern JavaScript**: ES6+ features and modern syntax

## Browser Support

The application supports all modern browsers:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

Feel free to customize and extend this application for your specific needs. You can:

- Add more team member fields (skills, projects, etc.)
- Implement filtering or search functionality
- Add animations or transitions
- Integrate with external APIs for team data
- Add dark mode or theme switching

## License

This project is open source and available under the MIT License.

## Support

If you have any questions or need help customizing the application, feel free to reach out!
