# Frontend Mentor - Social media dashboard with theme switcher solution

This is a solution to the [Social media dashboard with theme switcher challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/social-media-dashboard-with-theme-switcher-6oY8ozp_H). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
- [Author](#author)
- [Acknowledgments](#acknowledgments)


## Overview

### The challenge

Users should be able to:

- View the optimal layout for the site depending on their device's screen size
- See hover states for all interactive elements on the page
- Toggle color theme to their preference

### Screenshot

![](./Screenshot_28-11-2025_141112_127.0.0.1.jpeg)



### Links

- Solution URL: [https://github.com/Ot-Charlie/social-media-dashboard]
- Live Site URL: [https://ot-charlie.github.io/social-media-dashboard/]

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- Mobile-first workflow





### What I learned
Through this challenge, I learned how to create a dynamic theme switch using modern CSS and JavaScript practices. I implemented the color scheme using CSS Custom Properties (--), defining defaults in :root and overriding them under the .dark-mode class for efficient styling. Crucially, I used JavaScript to toggle this class and integrated Local Storage to ensure the user's theme preference is saved and persists across sessions, enhancing overall user experience.


```html
<label class="switch">
    <input type="checkbox" id="toggle-dark-mode" aria-label="Toggle Dark Mode" role="switch">
    <span class="slider"></span>
  </label>
```
```css
.switch {
  position: relative;
  display: inline-block;
  width: 60px; /* Width of the entire switch */
  height: 25px; /* Height of the entire switch */
}

.switch input {/* Hide the default HTML checkbox */
  opacity: 1;
  width: 0;
  height: 0;
}
.slider { /*  The track */
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: hsl(230, 22%, 74%); /* Off state color */
  transition: .4s;
}
.slider:before { /* The 'thumb' or circle part of the switch */
  position: absolute;
  content: "";
  height: 20px; /* Height of the circle */
  width: 20px; /* Width of the circle */
  left: 36px;
  bottom: 3px;
  background-color: hsl(0, 100%, 100%);
  transition: .4s;
  border-radius: 50%; 
}
.slider{
  border-radius: 34px;
}
.slider:hover,
input:checked + .slider { /* Styling when the checkbox is CHECKED (ON state) */
  background-image: linear-gradient(to right, hsl(210, 79%, 56%), hsl(146, 68%, 55%)); /* On state color */
}
input:checked + .slider:before {
  transform: translateX(-33px); /* Moves the circle to the left */
background-color: hsl(230, 17%, 14%);
}
```
```


### Continued development
I want to focus on honing my skills by achieving pixel-perfect accuracy in design recreations, as well as significantly advance my JavaScript proficiency.


## Author

- Website - [https://onwuli-charles-netlify.app]
- Frontend Mentor - [@yourusername](https://www.frontendmentor.io/profile/ot.charlie)
- Twitter - [@kingcharlie01] (https://www.twitter.com/kingcharlie01)




