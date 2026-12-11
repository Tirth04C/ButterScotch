# Butterscotch

**Discover. Rate. Share.**

Butterscotch is a student web development project designed to help users
discover movies, TV series and anime, organise titles they want to
watch, explore simple recommendations, and share short reviews.

The project is built with **HTML, CSS and vanilla JavaScript**. It is a
front-end website and currently uses the browser's `localStorage` to
save watchlists and reviews.

## Table of Contents

-   [Features](#features)
-   [Project Structure](#project-structure)
-   [Technologies Used](#technologies-used)
-   [Getting Started](#getting-started)
-   [How to Use](#how-to-use)
-   [How the Project Works](#how-the-project-works)
-   [Team Workflow](#team-workflow)
-   [Data Storage](#data-storage)
-   [Current Limitations](#current-limitations)
-   [Future Improvements](#future-improvements)

## Features

### 1. Home Page and Navigation

-   A landing section introducing Butterscotch.
-   Navigation links to the main sections of the website.
-   A sticky navigation bar and active-section indication while
    scrolling.
-   A counter showing the number of titles in the watchlist.

### 2. Trending Titles

-   A collection of featured movies, series and animation.
-   Poster images, title information and Butter Meter ratings.
-   A search field to find titles by name.

### 3. My List

-   Add titles to a personal watchlist.
-   View titles marked as watched.
-   Remove titles from the watchlist or move watched titles back.
-   View the number of saved watchlist titles.

### 4. Butter Meter

The Butter Meter uses four simple rating categories:

  Rating          Meaning
  --------------- ------------------------------------------
  **Peak**        An amazing watch; highly recommended.
  **Go For It**   Definitely worth spending your time on.
  **Timepass**    Good enough for a relaxed, casual watch.
  **Skip It**     Probably not worth your time.

Selecting a rating filters the trending titles by that category. The
search field and rating filter can be used together.

### 5. Collections

The website includes three themed collections: - Comfort Movies -
Mind-Bending Stories - Anime Favourites

These are currently presentation sections for discovery and inspiration.

### 6. Community Reviews

-   Displays sample community reviews.
-   Provides a form to submit a review with a name, title, Butter Meter
    rating and review text.
-   Displays submitted reviews on the page.
-   Saves submitted reviews in the current browser.

### 7. Login and Sign-up Interface

-   Separate login page.
-   Switch between login and create-account form layouts.
-   Show or hide the password.
-   Basic front-end validation for name, email and password.
-   Demo messages explain that a backend is required for real account
    services.

## Project Structure

Keep all six files in the same project folder:

``` text
Butterscotch/
├── index.html       # Main website structure and content
├── style.css        # Main website styling and responsive layout
├── script.js        # Main website interactions and local data handling
├── login.html       # Login and sign-up page structure
├── login.css        # Login page styling and responsive layout
└── login.js         # Login form interactions and front-end validation
```

### File Responsibilities

  -----------------------------------------------------------------------
  File                                Responsibility
  ----------------------------------- -----------------------------------
  `index.html`                        Defines the home page, trending
                                      cards, watchlist, Butter Meter,
                                      collections, review form and
                                      footer.

  `style.css`                         Controls the appearance, layout,
                                      colours, cards, navigation and
                                      responsive behaviour of the main
                                      page.

  `script.js`                         Handles searching, rating filters,
                                      watchlist actions, watched-list
                                      display, review submission and
                                      `localStorage`.

  `login.html`                        Defines the login and
                                      create-account interface.

  `login.css`                         Styles the login page, form fields,
                                      buttons, messages and mobile
                                      layout.

  `login.js`                          Switches login/sign-up modes,
                                      toggles password visibility and
                                      validates form input.
  -----------------------------------------------------------------------

## Technologies Used

-   **HTML5** --- page structure and forms.
-   **CSS3** --- styling, Flexbox, CSS Grid, hover effects, transitions
    and media queries.
-   **JavaScript** --- DOM manipulation, event listeners, form
    validation, search and interactive features.
-   **Web Storage API (`localStorage`)** --- saves watchlist,
    watched-list and review data in the browser.
-   **External image URLs** --- movie and series poster images are
    loaded from external image sources.

No JavaScript framework or backend service is configured in the current
project.

## Getting Started

### Requirements

-   A modern web browser such as Chrome, Firefox, Edge or Safari.
-   A code editor such as Visual Studio Code (optional, but useful).

### Run the Project

1.  Download or clone the project folder.
2.  Make sure all six files are in the same folder.
3.  Open `index.html` in a web browser.

For a development workflow, you can open the folder in Visual Studio
Code and use the **Live Server** extension to launch `index.html`.

To open the login page directly, open `login.html`, or use the Login
link in the website navigation.

> An internet connection may be needed for poster images because they
> are loaded from external URLs.

## How to Use

1.  Open `index.html`.
2.  Browse the titles in **Trending right now**.
3.  Enter a title in the search field to find it.
4.  Use the **Butter Meter** categories to filter titles by rating.
5.  Select **Watchlist** on a movie card to add or remove it from your
    list.
6.  Select **Mark watched** to add a title to the watched list.
7.  Open **My List** and switch between **Want to watch** and **Already
    watched**.
8.  Visit **Collections** for themed viewing inspiration.
9.  Use **Share your own review** to submit a review.
10. Open **Login** to try the demonstration login and sign-up interface.

## How the Project Works

The project separates structure, presentation and behaviour:

-   HTML provides the page elements and content.
-   CSS styles those elements and adapts the layout for smaller screens.
-   JavaScript selects HTML elements, listens for user actions, updates
    the page and stores selected data in the browser.

The main page loads `style.css` in its `<head>` and `script.js` near the
end of the page. The login page similarly loads `login.css` and
`login.js`.

## Team Workflow

The project work is divided into three areas:

1.  **HTML and basic CSS team** --- creates the page structure and
    foundational styling.
2.  **Advanced CSS team** --- improves the visual design, layouts, hover
    effects and responsive behaviour.
3.  **JavaScript team** --- adds search, filters, watchlist
    interactions, review handling, local storage and login-form
    interactions.

The teams' work is integrated through shared HTML class names, IDs and
data attributes. For example, HTML provides a movie card and its
buttons, CSS styles the card, and JavaScript responds when a user clicks
those buttons.

## Data Storage

The main website uses the browser's `localStorage` with these keys:

-   `butterscotchWatchlist`
-   `butterscotchWatched`
-   `butterscotchReviews`

This means saved lists and submitted reviews remain available in the
same browser profile after a page refresh. They are not stored in a
shared online database and are not automatically available on another
device or browser.

## Current Limitations

-   **No backend:** the project is currently a front-end demonstration.
-   **Demo authentication:** login and sign-up validate entered details
    in the browser, but do not create accounts, verify passwords or
    authenticate users.
-   **Password recovery is not connected:** the forgot-password link
    displays an explanatory demo message.
-   **Browser-specific storage:** watchlists and reviews are stored
    locally, not synchronised between users or devices.
-   **Static catalogue:** the trending titles are written into the HTML;
    there is no movie database API or live catalogue integration.
-   **Collections are static:** the collection panels currently provide
    themed suggestions rather than interactive catalogue filters.
-   **Watched-list behaviour:** the current `markAsWatched()`
    implementation adds/removes a title in the watched list, but does
    not remove it from the watchlist when marking it as watched. The
    code comment describes a move, so this is an item to fix in a future
    update.

## Future Improvements

-   Add a backend and database for user accounts, authentication and
    shared reviews.
-   Connect a movie/TV database API to load current titles and details
    dynamically.
-   Synchronise watchlists across devices for signed-in users.
-   Complete and test the move-between-lists behaviour.
-   Make collections interactive and connect them to title filtering.
-   Add stronger validation, accessibility checks and broader browser
    testing.

------------------------------------------------------------------------

**Project:** Butterscotch\
**Type:** Student Web Development Project\
**Purpose:** Movie, series and anime discovery, personal watch tracking,
ratings and community reviews.
