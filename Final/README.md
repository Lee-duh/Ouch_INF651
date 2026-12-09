:::writing{variant="document" id="73184"}
# Tiger Resource Hub

## 1. Project Overview

Tiger Resource Hub is a student-created web application designed to help Fort Hays State University (FHSU) students discover campus resources and organize their next steps.

College students may face challenges related to academics, basic needs, finances, transportation, technology, wellness, and career planning. This application brings selected FHSU resources together in one place so students can more easily find information and identify practical steps they can take.

This project is an informational student prototype and is not an official FHSU university service.

## 2. Main Features

### Resource Directory
- Displays 12 selected FHSU resources.
- Organizes resources into different categories.
- Provides descriptions, intended audiences, locations, and contact information.
- Includes links to official FHSU resource pages.
- Allows users to expand resource cards to view additional details.

### Search and Filters
- Search resources by name or description.
- Filter resources by category.
- Filter resources by location or availability.
- Clear all filters with one button.
- Display a message when no resources match the search.

### Bookmarks
- Bookmark favorite resources.
- Remove bookmarked resources.
- View saved resources in a separate section.
- Preserve bookmarks after refreshing the browser using localStorage.

### My Action List
- Add personal tasks.
- Optionally connect tasks to an FHSU resource.
- Set optional due dates.
- Edit task descriptions and due dates.
- Mark tasks as completed.
- Undo task completion.
- Delete tasks.
- Separate upcoming and completed tasks.
- Sort tasks by due date, placing tasks without due dates last.
- Preserve tasks after refreshing the browser using localStorage.
- Display confirmation messages when tasks are added, updated, completed, or deleted.

### Responsive Design
- Supports desktop, laptop, tablet, and mobile screens.
- Uses FHSU-inspired black and gold colors.
- Includes a sticky navigation header with the FHSU logo.
- Provides mobile-friendly layouts and navigation.

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Creates the structure and content of the application. |
| CSS3 | Handles styling, colors, layouts, and responsive design. |
| JavaScript | Implements application functionality and interactions. |
| localStorage | Saves bookmarks and tasks in the browser. |

The application uses vanilla JavaScript without an external framework, backend, database, or external API.

## 4. JavaScript Concepts Used

The project demonstrates several JavaScript concepts practiced in class.

- **Arrays:** Store resource records, bookmarks, and tasks.
- **Objects:** Represent individual resources and tasks with their properties.
- **Functions:** Organize repeated operations such as displaying resources, filtering results, saving bookmarks, and managing tasks.
- **Event Listeners:** Respond to user actions such as searching, selecting filters, bookmarking, and submitting forms.
- **Array Methods:** Use methods such as `filter()`, `map()`, `find()`, `forEach()`, and `includes()` to process data.
- **DOM Manipulation:** Create, update, and display resource cards and task cards dynamically.
- **Template Literals:** Generate resource card HTML.
- **localStorage:** Preserve bookmarks and tasks between browser sessions.
- **JSON:** Convert saved data to and from JSON using `JSON.stringify()` and `JSON.parse()`.
- **Conditional Statements:** Determine resource matches, bookmark status, and task completion status.
- **Form Validation:** Check required task descriptions and validate edited task information.
- **Date Handling:** Format due dates and sort tasks by their deadlines.
- **Event Delegation:** Handle bookmark and task button clicks through their parent containers.

## 5. How to Run the Project

No installation or additional software is required to run the application in a modern web browser.

1. Download or locate the Tiger Resource Hub project folder.
2. Open the folder in Visual Studio Code.
3. Make sure all project files and folders are in the correct locations.
4. Open `index.html` using the Live Server extension in Visual Studio Code, or open the HTML file directly in a web browser.
5. The application should load in the browser.

### Project Structure

```text
Tiger-Resource-Hub/
│
├── index.html
│   Main HTML structure of the application.
│
├── style.css
│   Styling and responsive layouts.
│
├── script.js
│   Resource data and application functionality.
│
├── assets/
│   └── fhsu-logo.png
│       FHSU logo used in the header.
│
└── README.md
    Project documentation.
```

## 6. Local Storage Information

The application uses browser localStorage to preserve user information.

| Storage Key | Information Stored |
|---|---|
| `tigerBookmarks` | IDs of bookmarked resources. |
| `tigerTasks` | Saved task information, including descriptions, connected resources, due dates, and completion status. |

Data is stored locally in the browser. It is not connected to a university account or shared with other users.

Clearing browser site data may remove saved bookmarks and tasks.

## 7. FHSU Resources and Sources

The application includes 12 selected resources from official Fort Hays State University webpages.

The following resource information was checked on **December 6, 2026**.

| Resource | Category | Official FHSU Link |
|---|---|---|
| Free Tutoring | Academic Support | https://www.fhsu.edu/success/asp/free-tutoring/ |
| Success Coaching | Academic Support | https://www.fhsu.edu/success/asp/success-coaching/ |
| Writing Center | Academic Support | https://www.fhsu.edu/writingcenter/ |
| Academic Success | Academic Support | https://www.fhsu.edu/success/ |
| Tiger Pantry | Basic Needs | https://www.fhsu.edu/food-and-hunger/ |
| Student Fiscal Services | Financial Support | https://www.fhsu.edu/sfs/ |
| Tiger Transport | Transportation | https://www.fhsu.edu/international/international-services/tiger-transport/ |
| TigerTech HelpDesk | Technology | https://www.fhsu.edu/technology/support-students |
| Tebo Library Technology Help | Technology | https://www.fhsu.edu/library/tlc/technology-help |
| Career Development | Career Services | https://www.fhsu.edu/career/students/ |
| Student Accessibility Services | Accessibility | https://www.fhsu.edu/health-and-wellness/accessibility/ |
| Counseling Services | Wellness | https://www.fhsu.edu/health-and-wellness/counseling/ |

Resource information, availability, contact details, and requirements may change. Users should visit the official FHSU webpages or contact the appropriate university office for the most current information.

## 8. Limitations and Future Improvements

This project is an informational prototype and has some limitations.

- Resource information is stored directly in the JavaScript file and must be manually updated.
- Bookmarks and tasks are saved only in the user's local browser.
- Data is not synchronized between different devices.
- There is no login system, backend, or database.
- Editing a task currently uses browser prompt dialogs rather than an integrated editing form.
- The application does not automatically verify changes to official university resources.

Possible future improvements include:
- Adding a backend and database for persistent storage.
- Creating user accounts and synchronized data.
- Improving the task editing interface.
- Adding more verified campus resources.
- Adding a dashboard showing resource categories and task progress.

## 9. Project Disclaimer

Tiger Resource Hub is a student-created class project intended to make selected FHSU resources easier to discover.

It is not an official Fort Hays State University service and is not affiliated with or officially adopted by the university.

The application does not determine student eligibility for services, provide professional advice, or collect sensitive personal information.
:::
