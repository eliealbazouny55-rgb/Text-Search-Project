const ARTICLES = [
    {
        title: "Understanding the difference between grid-template and grid-auto",
        date: "Oct 09, 2018",
        content: "With all the new properties related to CSS Grid Layout, one of the distinctions that always confused me was the difference between the grid-template-* and grid-auto-* properties. Specifically the difference between grid-template-rows/columns and grid-auto-rows/columns."
    },
    {
        title: "Recreating the GitHub Contribution Graph with CSS Grid Layout",
        date: "May 15, 2019",
        content: "A fun way to learn about a new technology is to try to recreate something you are familiar with. In this tutorial, we will be using CSS Grid to build a replica of the GitHub contribution graph."
    },
    {
        title: "A simple guide to auto-fill and auto-fit in CSS Grid",
        date: "Jan 22, 2020",
        content: "CSS Grid provides two powerful keywords, auto-fill and auto-fit, for creating responsive layouts without media queries. Understanding their differences is key to mastering grid layouts."
    }
];
const searchInput = document.getElementById('searchInput');
const resultsContainer = document.getElementById('resultsContainer');
function displayArticles(articlesToDisplay) {
    if (articlesToDisplay.length === 0) {
        resultsContainer.innerHTML = '<p>No articles found.</p>';
        return;
    }
    articlesToDisplay.forEach(article => {
        const articleDiv = document.createElement('div');
        articleDiv.className = 'article';
        articleDiv.innerHTML = `
            <h2>${article.title}</h2>
            <p>${article.content}</p>
        `;
        resultsContainer.appendChild(articleDiv);
    });
}
function handleSearch() {
    const searchTerm = searchInput.value.trim().toLowerCase();
    if (searchTerm === '') {
        displayArticles(ARTICLES);
        return;
    }
    const filteredArticles = ARTICLES.filter(article =>
        article.title.toLowerCase().includes(searchTerm) ||
        article.content.toLowerCase().includes(searchTerm)
    );
    const highlightedArticles = filteredArticles.map(article => {
        const regex = new RegExp(searchTerm, 'gi');
        const highlightedTitle = article.title.replace(regex, (match) => <mark>${match}</mark>);
        const highlightedContent = article.content.replace(regex, (match) => <mark>${match}</mark>);
        
        return { ...article, title: highlightedTitle, content: highlightedContent };
    });
    displayArticles(highlightedArticles);
}
searchInput.addEventListener('input', handleSearch);
displayArticles(ARTICLES);