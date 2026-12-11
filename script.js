
// Smooth scrolling for navigation links

document.querySelectorAll('.nav-links a').forEach(function(link) {

    link.addEventListener('click', function(event) {

        const target = document.querySelector(
            this.getAttribute('href')
        );

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: 'smooth'
            });
        }

    });

});


// Welcome message in console

console.log("Welcome to Charuka's Portfolio!");


// Display current year in footer

const footer = document.querySelector('footer p');

if (footer) {
    footer.innerHTML =
        "© " + new Date().getFullYear() +
        " Charuka Vimalarathna. All Rights Reserved.";
}
