#  Ask the santa

a tiny christmas website where you shake santa and a random gift falls out of his sack. there's also a section where you can see how christmas looks in india, the uk and the us.
just plain html, css and javascript.

## why i made this

i started with a "shake the snowglobe" project that gave you a random kind message. it was cute,
but then december happened and i thought, wait, what if it was santa instead? so i swapped the globe for santa, the messages for gifts, and kept going from there.

i also wanted to practice stuff i'd been learning: 
css animations, picking random things with js, and building more than one page. 

## how it works

**the shake**
when you click the button, javascript adds a `shaking` class to santa, which plays a css animation for 600ms.
then it removes the class again so you can shake him as many times as you want.

**the gift**
there's an array of gifts in `script.js`, and each one has a picture, a description and a message.
every click picks a random one. i added a check so you never get the same gift twice in a row,
because that felt kind of boring. the gift picture drops in after the shake with a little bounce.

**the countries**
the three buttons on the home page are just links to india.html, uk.html and us.html


**the background**
the confetti is a picture 

## key features

-  random gift every time you shake santa
-  never the same gift twice in a row
-  separate pages for christmas in india, the uk and the us
-  confetti background
  

## thing i got to know

we can use direct url from google as a background damn i dont know that 

## things i want to add later

- more gifts
- more countries
- snow falling in the background
- a sound when you shake santa

  ## demo link

  https://github.com/bhavanasrinamthabad1809-hub/christmas/deployments/github-pages

## credits

made by bhavanasri. photos are from pinterest, and they belong to their owners.

happy holidays 🎄
