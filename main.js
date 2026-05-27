const context = {
  title: 'Welcome to Musicon',
  body: 'Musicon is a budding musical storefront with a mission to share the joy of music. These magnificent auditory tools are designed with musical creators, like you, in mind. Hobbyists, beginners, and experts alike can appreciate the resplendent sounds supplied by each and every instrument we carry. Join us in delivering the euphoric vibrations of melodia to the citizens of the world!',
  instruments: [
    {
      image: 'https://content.codecademy.com/courses/learn-handlebars/musicon/electronic-keyboard.png',
      name: 'Electronic Keyboard',
      description: 'A piano welcomed to the 21th century. Pianists celebrate the compact form factor and the diversity of synthesized rhythms all in one masterful musical machine.',
      price: '$1,999.00',
      sale: '$1,699.89'
    },
    {
      image: 'https://content.codecademy.com/courses/learn-handlebars/musicon/electric-guitar.png',
      name: 'Electric Guitar',
      description: 'Join the legends of the \'50s and \'60s when the marriage of guitar and electricity created the most influential instrument of a generation. Note: picks sold separately.',
      price: '$599.99'
    },
    {
      image: 'https://content.codecademy.com/courses/learn-handlebars/musicon/bass-guitar.png',
      name: 'Bass Guitar',
      description: 'Experience the embodiment of funkadelic frequencies that is the bass guitar. Let the deep low notes of the bass guitar resonate with heartbeats everywhere.',
      price: '$624.99'
    },
    {
      image: 'https://content.codecademy.com/courses/learn-handlebars/musicon/drum-kit.png',
      name: 'Drum Kit',
      description: 'Ever thought, "one instrument isn\'t enough?" Find an answer in the drum kit. Coordinate a collections of drums and cymbals to dictate the rhythm of musical masterpiece.',
      price: '$649.00',
      sale: '$349.00'
    },
    {
      image: 'https://content.codecademy.com/courses/learn-handlebars/musicon/violin.png',
      name:'Violin',
      description: 'A versatile instrument that is suited for any and all occasions. Those wearing tuxedos can strum together a classic. Others who prefer overalls can call it a fiddle and play some folk songs.',
      price: '$245.00'
    },
    {
      image:'https://www.google.com/url?sa=t&source=web&rct=j&url=https%3A%2F%2Fwww.adsrsounds.com%2Fproduct%2Fsoftware%2Fserum%2F%3Fsrsltid%3DAfmBOortiAnCZRBulgvLNbJMlZL9haAqHtZt7QgPsFF1uGwDGJVpHbRd&ved=0CBYQjRxqFwoTCLiB84qA2pQDFQAAAAAdAAAAABAG&opi=89978449',
      name: 'Serum 2',
      description: 'Xfer Serum 2 is a powerful wavetable synthesizer used for creating modern electronic sounds, from deep basses and sharp leads to atmospheric pads and cinematic textures. It features advanced sound design tools, high-quality effects, and a highly customizable interface popular among music producers and sound designers.',
      price: '$180.00'
    }
  ]
};


/*This gets the element with the mentioned Id which will grabe the template to insert the content processed with handlebars*/ 
const templateElement = document.getElementById('templateHB');

/*This variable grabs the html content from the element with the previous id*/
const templateSource = templateElement.innerHTML;

/*This runs the handlebars compiler in the previous variable we created to process the html content with handlebars */
const template = Handlebars.compile(templateSource);

/*in this variable we run the handlebars function through our array avobe with all isntruments*/
const compiledHtml = template(context);

/* And finally in the content we have run the function through, which is 
our html content already processed, we insert it inside the html section with the id information*/
document.getElementById('information').innerHTML = compiledHtml;