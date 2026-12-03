
var watchlist = JSON.parse(localStorage.getItem("butterscotchWatchlist")) || [];
var watchedList = JSON.parse(localStorage.getItem("butterscotchWatched")) || [];
var reviews = JSON.parse(localStorage.getItem("butterscotchReviews")) || [];
var currentList = "watchlist";
var currentRatingFilter = "all";
var movieCards = document.getElementsByClassName("movie");
var searchInput = document.getElementById("movieSearch");
var searchMessage = document.getElementById("searchMessage");

function saveData() {
    localStorage.setItem("butterscotchWatchlist", JSON.stringify(watchlist));
    localStorage.setItem("butterscotchWatched", JSON.stringify(watchedList));
    localStorage.setItem("butterscotchReviews", JSON.stringify(reviews));
}

function hasTitle(list, title) {
    for (var i = 0; i < list.length; i++) {
        if (list[i].title === title) {
                return true;
        }
    }
    return false;
}

function updateMovieButtons() {
    for (var i = 0; i < movieCards.length; i++) {
        var card = movieCards[i];
        var title = card.getAttribute("data-title");
                var addButton = card.querySelector(".watchlist-button");
                var watchedButton = card.querySelector(".watched-button");

                if (hasTitle(watchlist, title)) {
                    addButton.innerText = "✓ Added to list";
                    addButton.classList.add("added");
                } else {
                    addButton.innerText = "＋ Watchlist";
                    addButton.classList.remove("added");
                }

                if (hasTitle(watchedList, title)) {
                    watchedButton.innerText = "✓ Watched";
                    watchedButton.classList.add("added");
                } else {
                    watchedButton.innerText = "Mark watched";
                    watchedButton.classList.remove("added");
                }
            }
        }

        function showSavedList() {
            var savedList = document.getElementById("savedList");
            var listToShow = currentList === "watchlist" ? watchlist : watchedList;

            document.getElementById("watchCount").innerText = watchlist.length;
            document.getElementById("navCount").innerText = watchlist.length;
            savedList.innerHTML = "";

            if (listToShow.length === 0) {
                var emptyText = document.createElement("p");
                emptyText.className = "empty-message";
                emptyText.innerText = currentList === "watchlist"
                    ? "Your list is empty for now. Add a title from Trending!"
                    : "You have not marked any titles as watched yet.";
                savedList.appendChild(emptyText);
                return;
            }

            for (var i = 0; i < listToShow.length; i++) {
                var item = listToShow[i];
                var row = document.createElement("div");
                row.className = "saved-item";

                var title = document.createElement("strong");
                title.innerText = item.title;

                var rating = document.createElement("span");
                rating.innerText = item.rating.toUpperCase().replace("GO", "GO FOR IT");

                var removeButton = document.createElement("button");
                removeButton.innerText = currentList === "watchlist" ? "Remove" : "Move back";
                removeButton.setAttribute("data-title", item.title);
                removeButton.addEventListener("click", function() {
                    var selectedTitle = this.getAttribute("data-title");
                    if (currentList === "watchlist") {
                        watchlist = watchlist.filter(function(movie) {
                            return movie.title !== selectedTitle;
                        });
                    } else {
                        watchedList = watchedList.filter(function(movie) {
                            return movie.title !== selectedTitle;
                        });
                    }
                    saveData();
                    showSavedList();
                    updateMovieButtons();
                });

                row.appendChild(title);
                row.appendChild(rating);
                row.appendChild(removeButton);
                savedList.appendChild(row);
            }
        }

        // Add or remove a title from the watchlist.
        function toggleWatchlist(title, rating) {
            if (hasTitle(watchlist, title)) {
                watchlist = watchlist.filter(function(movie) {
                    return movie.title !== title;
                });
            } else {
                watchlist.push({ title: title, rating: rating });
                // A watched title should not also stay in the watchlist.
                watchedList = watchedList.filter(function(movie) {
                    return movie.title !== title;
                });
            }
            saveData();
            showSavedList();
            updateMovieButtons();
        }

        // Move a title between the watchlist and watched list.
        function markAsWatched(title, rating) {
            if (hasTitle(watchedList, title)) {
                watchedList = watchedList.filter(function(movie) {
                    return movie.title !== title;
                });
            } else {
                watchedList = watchedList.filter(function(movie) {
                    return movie.title !== title;
                });
                watchedList.push({ title: title, rating: rating });
            }
            saveData();
            showSavedList();
            updateMovieButtons();
        }

        // Search titles and apply a Butter Meter filter at the same time.
        function searchMovies() {
            var searchText = searchInput.value.toLowerCase().trim();
            var visibleMovies = 0;

            for (var i = 0; i < movieCards.length; i++) {
                var title = movieCards[i].getAttribute("data-title").toLowerCase();
                var rating = movieCards[i].getAttribute("data-rating");
                var matchesSearch = title.includes(searchText);
                var matchesRating = currentRatingFilter === "all" || rating === currentRatingFilter;

                if (matchesSearch && matchesRating) {
                    movieCards[i].style.display = "";
                    visibleMovies++;
                } else {
                    movieCards[i].style.display = "none";
                }
            }

            if (visibleMovies === 0) {
                searchMessage.innerText = "No matching titles found. Try another search or clear the filter.";
            } else {
                searchMessage.innerText = "Showing " + visibleMovies + " title(s).";
            }
        }

        // Add click actions to the buttons on every movie card.
        for (var i = 0; i < movieCards.length; i++) {
            (function(card) {
                var title = card.getAttribute("data-title");
                var rating = card.getAttribute("data-rating");

                card.querySelector(".watchlist-button").addEventListener("click", function() {
                    toggleWatchlist(title, rating);
                });

                card.querySelector(".watched-button").addEventListener("click", function() {
                    markAsWatched(title, rating);
                });
            })(movieCards[i]);
        }

        document.getElementById("searchButton").addEventListener("click", searchMovies);
        searchInput.addEventListener("input", searchMovies);
        searchInput.addEventListener("keydown", function(event) {
            if (event.key === "Enter") {
                searchMovies();
            }
        });

        document.getElementById("clearSearch").addEventListener("click", function() {
            searchInput.value = "";
            currentRatingFilter = "all";
            document.querySelectorAll(".meter-filter").forEach(function(button) {
                button.classList.remove("selected");
            });
            searchMovies();
        });
    document.querySelectorAll(".meter-filter").forEach(function(button) {
        button.addEventListener("click", function() {
            var selectedRating = this.getAttribute("data-filter");
            currentRatingFilter = currentRatingFilter === selectedRating ? "all" : selectedRating;
            document.querySelectorAll(".meter-filter").forEach(function(item) {
            item.classList.remove("selected");
            });

        if (currentRatingFilter !== "all") {
                    this.classList.add("selected");
    }

        searchMovies();
        document.getElementById("trending").scrollIntoView({ behavior: "smooth" });
        });
    });

        document.querySelectorAll(".list-tab").forEach(function(button) {
            button.addEventListener("click", function() {
                currentList = this.getAttribute("data-list");
                document.querySelectorAll(".list-tab").forEach(function(tab) {
                    tab.classList.remove("active");
                });
                this.classList.add("active");
                showSavedList();
    });
});
    document.getElementById("reviewForm").addEventListener("submit", function(event) {
        event.preventDefault();

    var name = document.getElementById("reviewName").value.trim();
    var title = document.getElementById("reviewTitle").value.trim();
    var rating = document.getElementById("reviewRating").value;
    var reviewText = document.getElementById("reviewText").value.trim();

        if (name === "" || title === "" || rating === "" || reviewText === "") {
                document.getElementById("reviewMessage").innerText = "Please fill in all the fields.";
                return;
            }

    reviews.unshift({ name: name, title: title, rating: rating, text: reviewText });
    saveData();
    showReviews();
    this.reset();
    document.getElementById("reviewMessage").innerText = "Your review has been added!";
});
function showReviews() {
            var reviewArea = document.getElementById("userReviews");
            reviewArea.innerHTML = "";

            for (var i = 0; i < reviews.length; i++) {
            var review = reviews[i];
            var card = document.createElement("article");
                card.className = "review";

            var top = document.createElement("div");
                top.className = "review-top";

            var avatar = document.createElement("span");
                avatar.className = "avatar";
                avatar.innerText = review.name.charAt(0).toUpperCase();

            var details = document.createElement("div");
            var name = document.createElement("h3");
                name.innerText = review.name;
            var title = document.createElement("p");
                title.innerText = "Reviewing " + review.title;
                details.appendChild(name);
                details.appendChild(title);

            var rating = document.createElement("span");
            rating.className = "rating " + review.rating;
            var ratingNames = {
                peak: "✦ PEAK",
                go: "✦ GO FOR IT",
                timepass: "✦ TIMEPASS",
                skip: "✦ SKIP IT"
            };
            rating.innerText = ratingNames[review.rating];

            var quote = document.createElement("blockquote");
            quote.innerText = "“" + review.text + "”";

            top.appendChild(avatar);
            top.appendChild(details);
            top.appendChild(rating);
            card.appendChild(top);
            card.appendChild(quote);
            reviewArea.appendChild(card);
    }
}

var pageSections = document.querySelectorAll("main section[id]");
var navLinks = document.querySelectorAll(".navigation a");

    window.addEventListener("scroll", function() {
        var currentSection = "home";

        pageSections.forEach(function(section) {
            if (window.scrollY >= section.offsetTop - 130) {
                    currentSection = section.id;
            }
        });

        navLinks.forEach(function(link) {
            link.classList.toggle("active", link.getAttribute("href") === "#" + currentSection);
    });
});
 

updateMovieButtons();
showSavedList();
showReviews();
searchMovies();
