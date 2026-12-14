// Q1
// HTML templates in JavaScript are HTML structures created using strings that can be inserted into a webpage dynamically.
// They allow us to generate HTML elements such as headings, paragraphs, cards, lists, and tables using JavaScript.
// 1. Easy variable insertion: We can insert variables using ${}.
// 2. Multiline HTML: We can write HTML across multiple lines.
// 3. Readable code: HTML structure becomes easier to understand.
// 4. Dynamic content: We can generate HTML using changing data.
// 5. Less complicated: No need to concatenate multiple strings using +.

// Q2
let product = "Smartphone";
let price = 25000;
let html = `
<div>
    <h2>${product}</h2>
    <p>Price: Rs. ${price}</p>
</div>
`;
console.log(html);
//<div>
//    <h2>Smartphone</h2>
//    <p>Price: Rs. 25000</p>
//</div>

// Q3
let course = "Full Stack Development";
let duration = "6 Months";
let card = `
<div>
    <h2>${course}</h2>
    <p>${duration}</p>
</div>
`;
console.log(card);

// Q4
let bookName = "JavaScript for Beginners"
let author = "John Smith"
let price1 = 499
let bookCard = `
    <div class="book-card">
        <h2>${bookName}</h2>
        <p><strong>Author:</strong> ${author}</p>
        <p><strong>Price:</strong> ₹${price1}</p>
    </div>
`
console.log(bookCard)

// Q5
let dishName = "Paneer Butter Masala"
let category = "Main Course"
let price2 = 250
let menuItem = `
    <div class="menu-item">
        <h2>${dishName}</h2>
        <p>Category: ${category}</p>
        <p>Price: ₹${price2}</p>
    </div>
`;
console.log(menuItem)

// Q6
let employeeName = "Rahul Sharma"
let designation = "Software Developer"
let department = "IT Department"
let experience = 3
let employeeProfile = `
    <div>
        <h2>${employeeName}</h2>
        <p>
            <span>Designation:</span> ${designation}
        </p>
        <p>
            <span>Department:</span> ${department}
        </p>
        <p>
            <span>Experience:</span> ${experience} years
        </p>
    </div>
`
console.log(employeeProfile)

// Q7
let productName = "Wireless Headphones"
let price3 = 2000
let discount = 20
let stockStatus = "In Stock"
let productCard = `
    <div class="product-card">
        <h2>${productName}</h2>
        <p>Original Price: ₹${price3}</p>
        <p>Discount: ${discount}%</p>
        <p>Discounted Price: ₹${price3 - (price3 * discount / 100)}</p>
        <p>Stock Status: ${stockStatus}</p>
    </div>
`
console.log(productCard)