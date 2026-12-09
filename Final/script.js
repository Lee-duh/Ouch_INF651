/* TIGER RESOURCE HUB JavaScript */

// Date we checked the official FHSU pages
const sourceChecked = "2026-12-06";

// Store all FHSU resources in an array
const resources = [

    // 1. Free Tutoring
    {
        id: 1,
        name: "Free Tutoring",
        category: "Academic Support",
        description: "Free peer tutoring to help students understand course concepts and improve their academic skills. Available for many general education courses.",
        audience: "FHSU students",
        location: "On Campus and Online",
        availability: "both",
        nextStep: "Visit the Fischli-Wills Center for Student Success, call 785-628-5050, email success@fhsu.edu, or schedule through Navigate360.",
        link: "https://www.fhsu.edu/success/asp/free-tutoring/",
        checkedOn: sourceChecked
    },

    // 2. Success Coaching
    {
        id: 2,
        name: "Success Coaching",
        category: "Academic Support",
        description: "Individualized academic support covering study strategies, time management, note-taking, reading, and test preparation.",
        audience: "FHSU students",
        location: "On Campus and Online",
        availability: "both",
        nextStep: "Call 785-628-5050, email success@fhsu.edu, visit the Center for Student Success, or schedule through Navigate360.",
        link: "https://www.fhsu.edu/success/asp/success-coaching/",
        checkedOn: sourceChecked
    },

    // 3. Writing Center
    {
        id: 3,
        name: "Writing Center",
        category: "Academic Support",
        description: "Free individual writing consultations. Students can get help with brainstorming, organization, research, citations, revisions, and writing assignments.",
        audience: "FHSU students, staff, faculty, and alumni",
        location: "On Campus",
        availability: "on-campus",
        nextStep: "Visit Rarick Hall 157, call 785-628-4106, or email WritingCenter@fhsu.edu to ask about an appointment.",
        link: "https://www.fhsu.edu/writingcenter/",
        checkedOn: sourceChecked
    },

    // 4. Academic Success
    {
        id: 4,
        name: "Academic Success",
        category: "Academic Support",
        description: "Provides academic support through tutoring, success coaching, orientation programs, learning communities, and other student success services.",
        audience: "FHSU students",
        location: "On Campus",
        availability: "on-campus",
        nextStep: "Visit the Fischli-Wills Center for Student Success, Room 113, call 785-628-5080, or email success@fhsu.edu.",
        link: "https://www.fhsu.edu/success/",
        checkedOn: sourceChecked
    },

    // 5. Tiger Pantry
    {
        id: 5,
        name: "Tiger Pantry",
        category: "Basic Needs",
        description: "Provides access to food, nutrition information, personal hygiene items, and some household cleaning supplies for the campus community.",
        audience: "FHSU students, faculty, and staff",
        location: "On Campus",
        availability: "on-campus",
        nextStep: "Visit the Chestnut Room on the first floor of the Memorial Union or contact the Food and Hunger Initiative at 785-628-5424.",
        link: "https://www.fhsu.edu/food-and-hunger/",
        checkedOn: sourceChecked
    },

    // 6. Student Fiscal Services
    {
        id: 6,
        name: "Student Fiscal Services",
        category: "Financial Support",
        description: "Provides information and assistance regarding student billing, tuition payments, financial aid release, refunds, and student account questions.",
        audience: "FHSU students and parents",
        location: "On Campus and Online",
        availability: "both",
        nextStep: "Visit Picken Hall 317, call 785-628-5251, or email sfsmail@fhsu.edu.",
        link: "https://www.fhsu.edu/sfs/",
        checkedOn: sourceChecked
    },

    // 7. Tiger Transport
    {
        id: 7,
        name: "Tiger Transport",
        category: "Transportation",
        description: "A free fixed-route van transportation service connecting campus with Walmart and Big Creek Crossing on its scheduled routes.",
        audience: "FHSU students and the general public",
        location: "On Campus and Off Campus",
        availability: "on-campus",
        nextStep: "Check the official Tiger Transport page for current route information, stops, and schedules.",
        link: "https://www.fhsu.edu/international/international-services/tiger-transport/",
        checkedOn: sourceChecked
    },

    // 8. TigerTech HelpDesk
    {
        id: 8,
        name: "TigerTech HelpDesk",
        category: "Technology",
        description: "Provides technical assistance for FHSU systems, including Blackboard, student email, TigerNetID, Workday, software, and university technology.",
        audience: "FHSU students, faculty, and staff",
        location: "On Campus and Online",
        availability: "both",
        nextStep: "Call 785-628-3478, use online chat, or visit Tomanek Hall 127.",
        link: "https://www.fhsu.edu/technology/support-students",
        checkedOn: sourceChecked
    },

    // 9. Tebo Library Technology Help
    {
        id: 9,
        name: "Tebo Library Technology Help",
        category: "Technology",
        description: "Offers technology assistance and learning support for devices, software, applications, presentations, and video editing.",
        audience: "Library users",
        location: "On Campus",
        availability: "on-campus",
        nextStep: "Contact the library at learningcommons@fhsu.edu to ask about technology assistance and training.",
        link: "https://www.fhsu.edu/library/tlc/technology-help",
        checkedOn: sourceChecked
    },

    // 10. Career Development
    {
        id: 10,
        name: "Career Development",
        category: "Career Services",
        description: "Helps students explore career options, prepare resumes and cover letters, search for internships and jobs, and practice interviewing.",
        audience: "FHSU students",
        location: "On Campus",
        availability: "on-campus",
        nextStep: "Visit the first floor of the Center for Student Success, call 785-628-4260, or email careers@fhsu.edu.",
        link: "https://www.fhsu.edu/career/students/",
        checkedOn: sourceChecked
    },

    // 11. Student Accessibility Services
    {
        id: 11,
        name: "Student Accessibility Services",
        category: "Accessibility",
        description: "Provides information about reasonable accommodations and support for students with documented learning, physical, and psychological disabilities, as well as other accommodation needs.",
        audience: "FHSU students",
        location: "On Campus and Online",
        availability: "both",
        nextStep: "Visit the official accommodations page or contact the office at 785-628-4401.",
        link: "https://www.fhsu.edu/health-and-wellness/accessibility/",
        checkedOn: sourceChecked
    },

    // 12. Counseling Services
    {
        id: 12,
        name: "Counseling Services",
        category: "Wellness",
        description: "Offers professional counseling support for concerns such as stress, anxiety, college transitions, grief, and other personal challenges.",
        audience: "FHSU students",
        location: "On Campus and Online",
        availability: "both",
        nextStep: "Contact Health and Wellness Services at 785-628-4401 to ask about scheduling an appointment.",
        link: "https://www.fhsu.edu/health-and-wellness/counseling/",
        checkedOn: sourceChecked
    }

];


// SEARCH, FILTERS AND BOOKMARKS
// Get HTML elements
const resourceContainer =
    document.getElementById("resourceContainer");

const bookmarkContainer =
    document.getElementById("bookmarkContainer");

const searchInput =
    document.getElementById("searchInput");

const categoryFilter =
    document.getElementById("categoryFilter");

const locationFilter =
    document.getElementById("locationFilter");

const clearFiltersButton =
    document.getElementById("clearFilters");

// Load saved bookmarks from localStorage
let bookmarks = [];

try {
    const savedBookmarks = JSON.parse(
        localStorage.getItem("tigerBookmarks")
    );

    if (Array.isArray(savedBookmarks)) {
        bookmarks = savedBookmarks;
    }
} catch (error) {
    console.error("Could not load bookmarks:", error);
}

// DISPLAY RESOURCE CARDS
function createResourceCard(resource) {

    const isBookmarked = bookmarks.includes(resource.id);

    const card = document.createElement("article");

    card.className = "resource-card";

    card.innerHTML = `
        <span class="category-label">
            ${resource.category}
        </span>

        <h3>${resource.name}</h3>

        <p>${resource.description}</p>

        <details>
            <summary>View Resource Details</summary>

            <p>
                <strong>Who it's for:</strong>
                ${resource.audience}
            </p>

            <p>
                <strong>Location:</strong>
                ${resource.location}
            </p>

            <p>
                <strong>Next step:</strong>
                ${resource.nextStep}
            </p>

            <a
                href="${resource.link}"
                target="_blank"
                rel="noopener noreferrer"
                class="resource-link"
            >
                Visit Official FHSU Page
            </a>

            <p class="source-date">
                Information checked: ${resource.checkedOn}
            </p>
        </details>

        <button
            class="bookmark-button"
            data-bookmark-id="${resource.id}"
            aria-pressed="${isBookmarked}"
        >
            ${isBookmarked ? "★ Remove Bookmark" : "☆ Bookmark"}
        </button>
    `;

    return card;
}

// DISPLAY RESOURCE LIST
function displayResources(resourceList) {

    resourceContainer.innerHTML = "";

    if (resourceList.length === 0) {

        resourceContainer.innerHTML =
            "<p>No resources match your search. Try changing your filters.</p>";

        return;
    }

    resourceList.forEach(function(resource) {

        const card = createResourceCard(resource);

        resourceContainer.appendChild(card);

    });
}

// SEARCH AND FILTER RESOURCES
function filterResources() {

    // Get current search and filter values
    const searchText = searchInput.value
        .toLowerCase()
        .trim();

    const selectedCategory = categoryFilter.value;

    const selectedLocation = locationFilter.value;

    // Filter the resource array
    const filteredResources = resources.filter(
        function(resource) {

            // Search resource name and description
            const matchesSearch =
                resource.name.toLowerCase().includes(searchText) ||
                resource.description.toLowerCase().includes(searchText);

            // Check category
            const matchesCategory =
                selectedCategory === "all" ||
                resource.category === selectedCategory;

            // Check location
            const matchesLocation =
                selectedLocation === "all" ||
                resource.availability === selectedLocation;

            // Only return resources matching all conditions
            return (
                matchesSearch &&
                matchesCategory &&
                matchesLocation
            );

        }
    );

    // Display matching resources
    displayResources(filteredResources);
}

// POPULATE CATEGORY DROPDOWN
function populateCategories() {

    const categories = [
        ...new Set(
            resources.map(function(resource) {
                return resource.category;
            })
        )
    ];

    categories.forEach(function(category) {

        const option = document.createElement("option");

        option.value = category;

        option.textContent = category;

        categoryFilter.appendChild(option);

    });
}

// CLEAR ALL FILTERS
function clearFilters() {

    searchInput.value = "";

    categoryFilter.value = "all";

    locationFilter.value = "all";

    filterResources();

}

// SAVE BOOKMARKS
function saveBookmarks() {

    localStorage.setItem(
        "tigerBookmarks",
        JSON.stringify(bookmarks)
    );

}

// DISPLAY BOOKMARKED RESOURCES
function displayBookmarks() {

    bookmarkContainer.innerHTML = "";

    // Find resources that have been bookmarked
    const savedResources = resources.filter(
        function(resource) {
            return bookmarks.includes(resource.id);
        }
    );

    if (savedResources.length === 0) {

        bookmarkContainer.innerHTML =
            "<p>You haven't bookmarked any resources yet.</p>";

        return;
    }

    savedResources.forEach(function(resource) {

        const card = createResourceCard(resource);

        bookmarkContainer.appendChild(card);

    });

}

// ADD OR REMOVE BOOKMARKS
function toggleBookmark(resourceId) {

    if (bookmarks.includes(resourceId)) {

        // Remove bookmark
        bookmarks = bookmarks.filter(
            function(id) {
                return id !== resourceId;
            }
        );

    } else {

        // Add bookmark
        bookmarks.push(resourceId);

    }

    // Save updated bookmarks
    saveBookmarks();

    // Refresh resource and bookmark displays
    filterResources();

    displayBookmarks();

}

// BOOKMARK BUTTON EVENT LISTENERS
// Use event delegation for resource cards
function handleBookmarkClick(event) {

    const button = event.target.closest("[data-bookmark-id]");

    if (!button) {
        return;
    }

    const resourceId = Number(button.dataset.bookmarkId);

    toggleBookmark(resourceId);

}

resourceContainer.addEventListener(
    "click",
    handleBookmarkClick
);

bookmarkContainer.addEventListener(
    "click",
    handleBookmarkClick
);

// SEARCH AND FILTER EVENT LISTENERS
searchInput.addEventListener(
    "input",
    filterResources
);

categoryFilter.addEventListener(
    "change",
    filterResources
);

locationFilter.addEventListener(
    "change",
    filterResources
);

clearFiltersButton.addEventListener(
    "click",
    clearFilters
);

// START THE APPLICATION
populateCategories();

filterResources();

displayBookmarks();

console.log("Resources loaded:", resources.length);
console.log("Bookmarks loaded:", bookmarks);


/* FOLLOW-UP ACTION LIST */
// Get HTML elements
const taskForm = document.getElementById("taskForm");

const taskInput = document.getElementById("taskInput");

const taskResource = document.getElementById("taskResource");

const taskDueDate = document.getElementById("taskDueDate");

const upcomingTasks = document.getElementById("upcomingTasks");

const completedTasks = document.getElementById("completedTasks");

const taskMessage = document.getElementById("taskMessage");

// LOAD SAVED TASKS
let tasks = [];

try {

    const savedTasks = JSON.parse(
        localStorage.getItem("tigerTasks")
    );

    if (Array.isArray(savedTasks)) {
        tasks = savedTasks;
    }

} catch (error) {

    console.error("Could not load saved tasks:", error);

}

// POPULATE RESOURCE DROPDOWN
function populateTaskResources() {

    resources.forEach(function(resource) {

        const option = document.createElement("option");

        option.value = resource.id;

        option.textContent = resource.name;

        taskResource.appendChild(option);

    });

}

// SAVE TASKS TO LOCAL STORAGE
function saveTasks() {

    localStorage.setItem(
        "tigerTasks",
        JSON.stringify(tasks)
    );

}

// SHOW CONFIRMATION MESSAGE
function showTaskMessage(message) {

    taskMessage.textContent = message;

}

// FORMAT DUE DATE
function formatTaskDate(date) {

    if (!date) {
        return "No due date";
    }

    const dateParts = date.split("-");

    // Use local date components to avoid timezone shifts
    const localDate = new Date(
        Number(dateParts[0]),
        Number(dateParts[1]) - 1,
        Number(dateParts[2])
    );

    return localDate.toLocaleDateString(
        "en-US",
        {
            month: "short",
            day: "numeric",
            year: "numeric"
        }
    );

}

// CREATE A TASK CARD
function createTaskCard(task) {

    const card = document.createElement("article");

    card.className = task.completed
        ? "task-card completed"
        : "task-card";

    // Find the connected resource, if one exists
    const connectedResource = resources.find(
        function(resource) {
            return resource.id === Number(task.resourceId);
        }
    );

    // Task title
    const title = document.createElement("h4");

    title.textContent = task.title;

    card.appendChild(title);

    // Due date
    const dueDate = document.createElement("p");

    dueDate.textContent =
        "Due date: " + formatTaskDate(task.dueDate);

    card.appendChild(dueDate);

    // Connected resource
    const resourceInfo = document.createElement("p");

    resourceInfo.textContent = connectedResource
        ? "Related resource: " + connectedResource.name
        : "Related resource: None";

    card.appendChild(resourceInfo);

    // Task status
    const status = document.createElement("p");

    status.textContent = task.completed
        ? "Status: Completed"
        : "Status: Upcoming";

    card.appendChild(status);

    // Buttons container
    const buttons = document.createElement("div");

    buttons.className = "task-actions";

    // Complete / Undo button
    const completeButton = document.createElement("button");

    completeButton.type = "button";

    completeButton.className = "complete-task-button";

    completeButton.dataset.taskAction = "toggle";

    completeButton.dataset.taskId = task.id;

    completeButton.textContent = task.completed
        ? "Undo"
        : "Mark Complete";

    buttons.appendChild(completeButton);

    // Edit button
    const editButton = document.createElement("button");

    editButton.type = "button";

    editButton.className = "edit-task-button";

    editButton.dataset.taskAction = "edit";

    editButton.dataset.taskId = task.id;

    editButton.textContent = "Edit";

    buttons.appendChild(editButton);

    // Delete button
    const deleteButton = document.createElement("button");

    deleteButton.type = "button";

    deleteButton.className = "delete-task-button";

    deleteButton.dataset.taskAction = "delete";

    deleteButton.dataset.taskId = task.id;

    deleteButton.textContent = "Delete";

    buttons.appendChild(deleteButton);

    card.appendChild(buttons);

    return card;

}

// SORT TASKS BY DUE DATE
function sortTasks(taskList) {

    return [...taskList].sort(function(a, b) {

        // Tasks with no due date appear last
        if (!a.dueDate && !b.dueDate) {
            return 0;
        }

        if (!a.dueDate) {
            return 1;
        }

        if (!b.dueDate) {
            return -1;
        }

        // ISO date strings can be compared directly
        return a.dueDate.localeCompare(b.dueDate);

    });

}

//  DISPLAY UPCOMING AND COMPLETED TASKS
function displayTasks() {

    // Clear previous task cards
    upcomingTasks.innerHTML = "";

    completedTasks.innerHTML = "";

    // Separate upcoming and completed tasks
    const upcoming = sortTasks(
        tasks.filter(function(task) {
            return !task.completed;
        })
    );

    const completed = sortTasks(
        tasks.filter(function(task) {
            return task.completed;
        })
    );

    // Display upcoming tasks
    if (upcoming.length === 0) {

        upcomingTasks.innerHTML =
            '<p class="empty-task-message">No upcoming tasks. Add a task to get started!</p>';

    } else {

        upcoming.forEach(function(task) {

            upcomingTasks.appendChild(
                createTaskCard(task)
            );

        });

    }

    // Display completed tasks
    if (completed.length === 0) {

        completedTasks.innerHTML =
            '<p class="empty-task-message">No completed tasks yet.</p>';

    } else {

        completed.forEach(function(task) {

            completedTasks.appendChild(
                createTaskCard(task)
            );

        });

    }

}

// ADD A NEW TASK
taskForm.addEventListener("submit", function(event) {

    // Prevent the browser from refreshing the page
    event.preventDefault();

    const title = taskInput.value.trim();

    const selectedResource = taskResource.value;

    const dueDate = taskDueDate.value;

    // Validate task description
    if (title === "") {

        showTaskMessage(
            "Please enter a task description."
        );

        taskInput.focus();

        return;

    }

    // Create a new task object
    const newTask = {

        id: Date.now(),

        title: title,

        resourceId: selectedResource
            ? Number(selectedResource)
            : null,

        dueDate: dueDate,

        completed: false

    };

    // Add the task to the array
    tasks.push(newTask);

    // Save and update the page
    saveTasks();

    displayTasks();

    // Reset form
    taskForm.reset();

    // Show confirmation
    showTaskMessage("Your task was successfully added!");

});

// EDIT A TASK
function editTask(taskId) {

    const task = tasks.find(
        function(item) {
            return item.id === taskId;
        }
    );

    if (!task) {
        return;
    }

    // Ask the user for a new task description
    const newTitle = prompt(
        "Edit your task:",
        task.title
    );

    // Stop if the user cancels
    if (newTitle === null) {
        return;
    }

    // Check if the description is empty
    if (newTitle.trim() === "") {

        showTaskMessage(
            "Task description cannot be empty."
        );

        return;

    }

    if (newTitle.trim().length > 120) {

        showTaskMessage(
            "Task description must be 120 characters or fewer."
        );

        return;

    }

    // Ask for a new due date
    const newDueDate = prompt(
        "Enter a new due date (YYYY-MM-DD), or leave blank:",
        task.dueDate || ""
    );

    if (newDueDate === null) {
        return;
    }

    // Validate date format
    if (newDueDate !== "") {

        const validDate = /^\d{4}-\d{2}-\d{2}$/.test(newDueDate);

        const parsedDate = new Date(newDueDate + "T00:00:00");

        if (
            !validDate ||
            Number.isNaN(parsedDate.getTime()) ||
            parsedDate.toISOString().slice(0, 10) !== newDueDate
        ) {

            showTaskMessage(
                "Please enter a valid date in YYYY-MM-DD format."
            );

            return;

        }

    }

    // Update task information
    task.title = newTitle.trim();

    task.dueDate = newDueDate;

    // Save changes
    saveTasks();

    displayTasks();

    showTaskMessage("Your task was successfully updated!");

}

// MARK TASK AS COMPLETED
function toggleTaskComplete(taskId) {

    const task = tasks.find(
        function(item) {
            return item.id === taskId;
        }
    );

    if (!task) {
        return;
    }

    // Change completion status
    task.completed = !task.completed;

    // Save changes
    saveTasks();

    displayTasks();

    showTaskMessage(
        task.completed
            ? "Task marked as completed!"
            : "Task moved back to upcoming tasks."
    );

}

// 12. DELETE A TASK
function deleteTask(taskId) {

    const originalLength = tasks.length;

    tasks = tasks.filter(
        function(task) {
            return task.id !== taskId;
        }
    );

    if (tasks.length === originalLength) {
        return;
    }

    // Save updated task list
    saveTasks();

    displayTasks();

    showTaskMessage("Task successfully deleted.");

}

// HANDLE TASK BUTTON CLICKS
function handleTaskClick(event) {

    const button = event.target.closest("[data-task-action]");

    if (!button) {
        return;
    }

    const taskId = Number(button.dataset.taskId);

    const action = button.dataset.taskAction;

    if (action === "toggle") {

        toggleTaskComplete(taskId);

    } else if (action === "edit") {

        editTask(taskId);

    } else if (action === "delete") {

        deleteTask(taskId);

    }

}

// Event delegation for both task sections
upcomingTasks.addEventListener(
    "click",
    handleTaskClick
);

completedTasks.addEventListener(
    "click",
    handleTaskClick
);

// START THE ACTION LIST
populateTaskResources();

displayTasks();

console.log("Action List is ready!");
