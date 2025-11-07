function calculateBooks() {
    let speed = parseInt(document.getElementById("speed").value); 
    let timePerDay = parseInt(document.getElementById("timePerDay").value); 
    let duration = parseInt(document.getElementById("duration").value); 

    let hoursPerDay = timePerDay / 60;
    let pagesPerDay = speed * hoursPerDay;
    let totalPages = pagesPerDay * duration;

    let pagesPerBook = 300; 
    let totalBooks = Math.floor(totalPages / pagesPerBook);

    document.getElementById("result").innerHTML = totalBooks < 1 ? 
        "Almost one book &#128214;" : // 📖
        `You can read approximately <strong>${totalBooks}</strong> book(s).`;

    let booksDiv = document.getElementById("books");
    booksDiv.innerHTML = "";

    // Example book covers
    const covers = [
        "https://m.media-amazon.com/images/I/71KSpVjctXL._SY425_.jpg",
        "https://m.media-amazon.com/images/I/61KzpshHPZL._SY425_.jpg",
        "https://m.media-amazon.com/images/I/71t1zLjp8uL._SY425_.jpg",
        "https://m.media-amazon.com/images/I/71Lkoauu7+L._SY385_.jpg",
        "https://m.media-amazon.com/images/I/91ZVf3kNrcL._SY425_.jpg",
		"https://m.media-amazon.com/images/I/81kg51XRc1L._SY425_.jpg",
		"https://m.media-amazon.com/images/I/81m6Y9Zl3nL._SY425_.jpg",
		"https://m.media-amazon.com/images/I/91+NmjDsLOL._SY425_.jpg",
		"https://m.media-amazon.com/images/I/61IxJuRI39L._SY385_.jpg",
		"https://m.media-amazon.com/images/I/81lbmz5t2sL._SY425_.jpg",
		"https://m.media-amazon.com/images/I/71DmY4e1tiL._SY342_.jpg"
    ];
    // Example Amazon affiliate links
    const amazonLinks = [
        "https://amzn.to/3VeE3zl",
        "https://amzn.to/47Eorwy",
        "https://amzn.to/4nvUYJT",
        "https://amzn.to/4m76dap",
        "https://amzn.to/4mYgYwZ",
		"https://amzn.to/3Vc6sWI",
		"https://amzn.to/4nvVlEh",
		"https://amzn.to/3HRn4jG",
		"https://amzn.to/4mfdk0L",
		"https://amzn.to/4nug4by",
		"https://amzn.to/4m7PbsD"
    ];
    for (let i = 0; i < totalBooks; i++) {
        let card = document.createElement("div");
        card.className = "book-card";

        let img = document.createElement("img");
        img.src = covers[i % covers.length];
        img.alt = "Book " + (i+1);

        card.onclick = function() {
            window.open(amazonLinks[i % amazonLinks.length], "_blank");
        };

        card.appendChild(img);
        booksDiv.appendChild(card);
    }
}

// Auto-calculate on change
document.getElementById("speed").addEventListener("change", calculateBooks);
document.getElementById("timePerDay").addEventListener("change", calculateBooks);
document.getElementById("duration").addEventListener("change", calculateBooks);

// Initial calculation
calculateBooks();
