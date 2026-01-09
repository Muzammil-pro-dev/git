document.getElementById('searchButton').addEventListener('click', function () {
    const searchTerm = document.getElementById('searchInput').value.trim();
    if (searchTerm) {
        searchGitHubUsers(searchTerm);
    }
});

document.getElementById('searchInput').addEventListener('keydown', function (event) {
    if (event.key === 'Enter') {
        const searchTerm = document.getElementById('searchInput').value.trim();
        if (searchTerm) {
            searchGitHubUsers(searchTerm);
        }
    }
});

let searchGitHubUsers = (query) => {
    const url = `https://api.github.com/search/users?q=${query}&page=1&per_page=10`;

    fetch(url)
        .then((res) => res.json())
        .then((data) => {
            if (data.items && data.items.length > 0) {
                displayUsers(data.items);
            } else {
                document.getElementById('userResults').innerHTML = `<p style="color: red;">No users found for "${query}".</p>`;
            }
        })
        .catch((error) => {
            console.error('Error fetching data:', error);
            document.getElementById('userResults').innerHTML = `<p style="color: red;">Error fetching data. Please try again later.</p>`;
        });
};

function displayUsers(users) {
    const userResults = document.getElementById('userResults');
    userResults.innerHTML = '';

    users.forEach((user) => {
        const userCard = document.createElement('div');
        userCard.classList.add('user-card');

        const userImage = document.createElement('img');
        userImage.src = user.avatar_url;

        const userInfo = document.createElement('div');
        const userName = document.createElement('h3');
        userName.textContent = user.login;

        const userRepoLink = document.createElement('a');
        userRepoLink.href = user.html_url;
        userRepoLink.textContent = 'View Profile';
        userRepoLink.target = '_blank';

        userInfo.appendChild(userName);
        userInfo.appendChild(userRepoLink);

        userCard.appendChild(userImage);
        userCard.appendChild(userInfo);

        userCard.addEventListener('click', () => {
            fetchUserDetails(user.login);
        });

        userResults.appendChild(userCard);
    });
}

function fetchUserDetails(username) {
    const url = `https://api.github.com/users/${username}`;

    fetch(url)
        .then((res) => res.json())
        .then((data) => {
            displayUserDetails(data);
        })
        .catch((error) => {
            console.error('Error fetching user details:', error);
        });
}

function displayUserDetails(data) {
    const userResults = document.getElementById('userResults');
    userResults.innerHTML = '';

    const userCard = document.createElement('div');
    userCard.classList.add('user-card');

    const userImage = document.createElement('img');
    userImage.src = data.avatar_url;

    const userInfo = document.createElement('div');
    const userName = document.createElement('h3');
    userName.textContent = data.name || 'No name available';

    const userBio = document.createElement('p');
    userBio.textContent = data.bio || 'No bio available';

    const userRepoLink = document.createElement('a');
    userRepoLink.href = data.html_url;
    userRepoLink.textContent = 'View Profile';
    userRepoLink.target = '_blank';

    const userReposLink = document.createElement('a');
    userReposLink.href = `${data.html_url}?tab=repositories`;
    userReposLink.textContent = `View ${data.public_repos} Repositories`;
    userReposLink.target = '_blank';

    userInfo.appendChild(userName);
    userInfo.appendChild(userBio);
    userInfo.appendChild(userRepoLink);
    userInfo.appendChild(userReposLink);

    userCard.appendChild(userImage);
    userCard.appendChild(userInfo);

    userResults.appendChild(userCard);
}
