// Contenu du jeu. Types de cartes : qcm, tf, order, match.
// Les images intégrées sont accompagnées d'un crédit et d'un lien vers leur source.
window.EMOTIONS = ["😮 Surpris", "😄 Amusé", "🤔 Perplexe", "😌 Apaisé", "😠 Agacé", "🌀 Fasciné"];

window.UNITS = [
  { id: "u1", title: "Ruptures", years: "1910–1940", color: "#e4572e", lessons: [
    { id: "l1", title: "Un objet qui change les règles", hook: {
        work: "Fountain", artist: "Marcel Duchamp", year: 1917,
        image: "images/fountain-stieglitz.jpg", width: 968, height: 1024,
        description: "Sur une photo en noir et blanc, un urinoir en porcelaine blanche est posé à l'envers sur un socle. Une inscription manuscrite figure près de son bord.",
        source: "https://commons.wikimedia.org/wiki/File:Duchamp_Fountaine.jpg",
        credit: "Photographie d’Alfred Stieglitz, 1917 · domaine public",
        reveal: "Un urinoir en porcelaine, signé « R. Mutt », envoyé à une exposition new-yorkaise sans jury. Refusé ! Duchamp démontre que choisir un objet suffit à en faire une œuvre : c'est le « readymade »." },
      related: [
        ["l2", "Duchamp détourne un objet ordinaire ; au Cabaret Voltaire, Hugo Ball détourne les codes de la poésie en récitant des mots inventés."],
        ["l3", "Deux façons de bousculer les règles : Duchamp choisit un objet ordinaire, Malevitch peint une forme qui ne représente aucun objet."]
      ],
      cards: [
        { t: "qcm", q: "Qu'est-ce qu'un « readymade » ?", options: ["Un tableau peint très vite", "Un objet manufacturé promu œuvre par le choix de l'artiste", "Une sculpture en bronze", "Une copie d'un chef-d'œuvre"], a: 1, e: "L'idée (le choix) compte plus que le geste manuel." },
        { t: "tf", q: "Fountain a été acceptée et exposée en 1917.", a: false, e: "Elle a été refusée, alors que l'exposition était censée accepter toute œuvre payante." },
        { t: "qcm", q: "Sous quel nom Duchamp a-t-il signé Fountain ?", options: ["R. Mutt", "M. Ray", "H. Ball", "J. Dada"], a: 0, e: "Un pseudonyme : il cache sa propre identité pour brouiller l'auteur." },
        { t: "match", q: "Associe l'œuvre à l'artiste", pairs: [["Fountain", "Duchamp"], ["Carré noir", "Malevitch"], ["Number 1", "Pollock"]], e: "Trois ruptures, trois artistes." },
        { t: "tf", q: "Duchamp pensait qu'une œuvre devait d'abord être belle.", a: false, e: "Il voulait un art « de l'idée », pas seulement « rétinien »." }
      ] },
    { id: "l2", title: "Dada, le rire face à la guerre", hook: {
        work: "Hugo Ball en costume dada", artist: "Hugo Ball", year: 1916,
        image: "images/hugo-ball.jpg", width: 507, height: 691,
        description: "Sur une photo en noir et blanc, un homme porte un haut chapeau cylindrique et un costume de carton qui lui enveloppe le corps.",
        source: "https://commons.wikimedia.org/wiki/File:Hugo_Ball_Cabaret_Voltaire.jpg",
        credit: "Photographie d’archive, auteur inconnu · domaine public",
        reveal: "En 1916, au Cabaret Voltaire de Zurich, Hugo Ball récite des poèmes faits de syllabes inventées. En pleine guerre, Dada bouscule les conventions, jusque dans le langage. En 1919, Duchamp joue lui aussi avec le non-sens et la provocation : il ajoute une moustache et un bouc à une reproduction de la Joconde, qu’il intitule L.H.O.O.Q.",
        extra: { title: "Découvrir L.H.O.O.Q. de Duchamp", source: "https://fr.wikipedia.org/wiki/L.H.O.O.Q." } },
      related: [
        ["l1", "Ball déjoue ce qu’on attend d’un poème ; Duchamp déjoue ce qu’on attend d’une sculpture en présentant un urinoir."]
      ],
      cards: [
        { t: "qcm", q: "Où naît Dada en 1916 ?", options: ["Paris", "Zurich", "New York", "Berlin"], a: 1, e: "Au Cabaret Voltaire, à Zurich, ville neutre pendant la guerre." },
        { t: "qcm", q: "Dada est surtout une réaction à…", options: ["La photographie", "La Première Guerre mondiale", "Internet", "Le marché de l'art"], a: 1, e: "Absurdité et provocation répondent à l'absurdité de la guerre." },
        { t: "order", q: "Remets dans l'ordre chronologique", items: [["Carré noir", "1915"], ["Dada à Zurich", "1916"], ["Fountain", "1917"]], e: "Trois ans, trois révolutions." },
        { t: "tf", q: "Dans L.H.O.O.Q., Duchamp a repeint entièrement la Joconde.", a: false, e: "Il a simplement ajouté moustache et bouc sur une reproduction." }
      ] },
    { id: "l3", title: "L'abstraction : peindre sans sujet", hook: {
        work: "Carré noir sur fond blanc", artist: "Kasimir Malevitch", year: 1915,
        image: "images/black-square.jpg", width: 2494, height: 2500,
        description: "Un carré noir légèrement irrégulier flotte sur un fond blanc. Un réseau de fines craquelures traverse sa surface.",
        source: "https://commons.wikimedia.org/wiki/File:Malevich.black-square.jpg",
        credit: "Première version, 1915 · Galerie Tretiakov · domaine public",
        reveal: "Un carré noir. Rien d'autre. Malevitch fonde le suprématisme : la peinture n'a plus à représenter le monde, elle existe pour elle-même. Il l'accroche comme une icône, dans l'angle haut de la salle." },
      related: [
        ["l4", "Deux peintures abstraites, deux manières de diriger le regard : un carré au centre chez Malevitch, des traces qui se croisent partout chez Pollock."],
        ["l1", "Presque à la même époque, Duchamp pose une autre question : faut-il même fabriquer quelque chose pour faire œuvre ?"]
      ],
      cards: [
        { t: "qcm", q: "Malevitch appelle son mouvement…", options: ["Le suprématisme", "Le cubisme", "Le fauvisme", "Le surréalisme"], a: 0, e: "Suprématie de la sensation pure en art." },
        { t: "tf", q: "Une peinture abstraite ne représente pas d'objet reconnaissable.", a: true, e: "Formes et couleurs deviennent le sujet." },
        { t: "qcm", q: "Kandinsky est célèbre pour…", options: ["Ses premiers readymades", "Ses premières peintures abstraites", "Ses performances", "Ses photographies"], a: 1, e: "Vers 1910-1913, il ouvre la voie à l'abstraction." },
        { t: "match", q: "Associe le mouvement à l'idée", pairs: [["Dada", "Absurde et provocation"], ["Suprématisme", "Formes pures"], ["Readymade", "Objet choisi"]], e: "Trois façons de rompre avec le tableau classique." }
      ] }
  ] },
  { id: "u2", title: "Après-guerre", years: "1945–1960", color: "#3a86ff", lessons: [
    { id: "l4", title: "Pollock : peindre avec tout le corps", hook: {
        work: "Number 1, 1950 (Lavender Mist)", artist: "Jackson Pollock", year: 1950,
        description: "Des filaments noirs, blancs et gris s'entrecroisent sur toute la largeur d'une grande toile. L’œil ne trouve ni silhouette ni point central où s’arrêter.",
        source: "https://www.nga.gov/artworks/55819-number-1-1950-lavender-mist",
        reveal: "Toile posée au sol, peinture versée et projetée : c'est le « dripping ». Le geste devient l'œuvre, d'où le terme « action painting ». New York prend à Paris le rôle de capitale de l'art." },
      related: [
        ["l5", "Dans le New York d’après-guerre, Rothko explore lui aussi l’abstraction, mais remplace l’entrelacs de gestes par de grandes plages de couleur."],
        ["l3", "Chez Malevitch, une seule forme occupe le centre ; chez Pollock, le regard peut entrer par n’importe quel endroit de la toile."]
      ],
      cards: [
        { t: "qcm", q: "Comment Pollock peint-il ?", options: ["Toile au sol, peinture versée", "Au chevalet, au pinceau fin", "À l'aérographe", "Par collage uniquement"], a: 0, e: "Il tourne autour de la toile, dans la peinture." },
        { t: "tf", q: "Après 1945, New York devient un centre majeur de l'art.", a: true, e: "L'expressionnisme abstrait marque ce basculement." },
        { t: "qcm", q: "« Action painting » signifie que…", options: ["Le geste fait partie de l'œuvre", "Le tableau est un film", "On peint en public uniquement", "On peint des scènes d'action"], a: 0, e: "La toile garde la trace de l'action." }
      ] },
    { id: "l5", title: "Rothko : la couleur qui enveloppe", hook: {
        work: "Orange et jaune", artist: "Mark Rothko", year: 1956,
        description: "Deux grandes plages de couleur chaude se superposent sur une toile verticale. Leurs contours flous semblent se dissoudre dans le fond.",
        source: "https://buffaloakg.org/artworks/k19568-orange-and-yellow",
        reveal: "De grands rectangles aux bords flous, pensés pour être vus de près. Rothko voulait que le spectateur ressente, et certains pleurent devant. Cela ressemble à ta façon de regarder l'art !" },
      related: [
        ["l3", "Observe les contours : la forme noire se détache du fond chez Malevitch ; chez Rothko, les plages de couleur semblent se fondre dans le fond."],
        ["l4", "Aux grandes plages de couleur de Rothko répondent les traces serrées de Pollock : deux façons de faire de la toile une expérience physique."]
      ],
      cards: [
        { t: "qcm", q: "Rothko appartient au courant des…", options: ["Champs colorés (color field)", "Nouveaux réalistes", "Dadaïstes", "Pop artistes"], a: 0, e: "De larges champs de couleur, pour l'émotion pure." },
        { t: "tf", q: "Rothko souhaitait des tableaux regardés de loin, froidement.", a: false, e: "Il voulait une expérience intime, de près." },
        { t: "order", q: "Remets dans l'ordre chronologique", items: [["Fountain", "1917"], ["Number 1", "1950"], ["Orange et jaune", "1956"]], e: "De la rupture conceptuelle à l'émotion abstraite." }
      ] }
  ] },
  { id: "u3", title: "Pop & Nouveau Réalisme", years: "années 60", color: "#ffbe0b", lessons: [
    { id: "l6", title: "Une sculpture qui ne dure qu’un soir", hook: {
        work: "Homage to New York", artist: "Jean Tinguely", year: 1960,
        description: "Dans un jardin, une grande machine de bric et de broc s’agite : roues, morceaux de métal et objets récupérés entrent en mouvement.",
        source: "https://www.moma.org/collection/works/81174",
        reveal: "Dans le jardin du MoMA, Tinguely met en marche une machine conçue pour s’autodétruire. Elle ne se détruit que partiellement, mais ce qui compte, c’est le spectacle de sa transformation. La même année, Tinguely participe à la fondation du Nouveau Réalisme, dont les artistes font entrer des fragments du quotidien dans l’art." },
      related: [
        ["l1", "Duchamp choisit un objet manufacturé ; Tinguely assemble des objets récupérés et les met en mouvement."],
        ["l7", "Tinguely récupère des objets, Warhol en peint l’image : deux façons de faire entrer le quotidien dans l’art."]
      ],
      cards: [
        { t: "qcm", q: "Que devait faire la machine une fois mise en marche ?", options: ["Peindre un portrait", "S’autodétruire", "Fonctionner sans interruption"], a: 1, e: "Son démantèlement faisait partie de l’œuvre, même s’il n’a été que partiel." },
        { t: "tf", q: "Le mouvement et la durée font partie de l’œuvre.", a: true, e: "Une photo montre la machine, mais pas ce qui s’est produit quand elle a démarré." },
        { t: "qcm", q: "Qu’est-ce qui rapproche Tinguely du Nouveau Réalisme ?", options: ["Le retour à la peinture d’histoire", "L’imitation fidèle de la nature", "L’usage d’objets et de matériaux du quotidien"], a: 2, e: "Il prélève des objets du monde réel et les transforme en sculpture." }
      ] },
    { id: "l7", title: "Quand le supermarché entre au musée", hook: {
        work: "Campbell’s Soup Cans", artist: "Andy Warhol", year: 1962,
        description: "Des boîtes de soupe rouges et blanches se succèdent. Leurs étiquettes semblent identiques, jusqu’à ce qu’on remarque que les noms des saveurs changent.",
        source: "https://www.moma.org/collection/works/79809",
        reveal: "Warhol peint 32 toiles, une pour chaque variété de soupe Campbell’s alors proposée. Leur première présentation, sur une étagère étroite, rappelle un rayon de magasin. Le Pop Art s’empare ainsi d’images banales : emballages, publicités ou bandes dessinées." },
      related: [
        ["l8", "Warhol emprunte au supermarché, Lichtenstein à la bande dessinée : tous deux agrandissent la place des images populaires au musée."],
        ["l1", "Duchamp présente un objet manufacturé ; Warhol peint son équivalent visuel, l’emballage familier d’un produit de masse."]
      ],
      cards: [
        { t: "qcm", q: "Qu’est-ce qui varie d’une toile à l’autre ?", options: ["L’arrière-plan", "La taille de la toile", "La variété de soupe"], a: 2, e: "Une même apparence d’ensemble, 32 variétés : c’est la répétition qui rend les écarts visibles." },
        { t: "tf", q: "Warhol expose ici de vraies boîtes de soupe.", a: false, e: "Ce sont des toiles peintes, pas des produits posés sur une étagère de supermarché." },
        { t: "qcm", q: "À quel courant rattache-t-on cette série ?", options: ["Au Pop Art", "Au suprématisme", "À l’expressionnisme abstrait"], a: 0, e: "Le Pop Art puise dans les images de la consommation et des médias." }
      ] },
    { id: "l8", title: "Une case de BD en format géant", hook: {
        work: "Whaam!", artist: "Roy Lichtenstein", year: 1963,
        description: "Sur deux grands panneaux, un avion tire à gauche, une explosion jaune et rouge remplit la droite. Des contours noirs et des points réguliers rappellent une bande dessinée imprimée.",
        source: "https://www.tate.org.uk/art/artworks/lichtenstein-whaam-t00897",
        reveal: "Lichtenstein s’inspire d’une image de bande dessinée et la recompose sur deux toiles : c’est un diptyque. Il imite les points de l’impression commerciale. Ce qu’on lirait en une seconde dans une BD devient une image devant laquelle on peut s’arrêter." },
      related: [
        ["l7", "Lichtenstein imite le langage de l’imprimé ; Warhol reprend celui de l’emballage. Tous deux transforment le familier en sujet de peinture."],
        ["l3", "Chez Malevitch, la forme existe sans récit ; chez Lichtenstein, la disposition des formes guide l’œil d’une action à sa conséquence."]
      ],
      cards: [
        { t: "qcm", q: "Que rappellent les points réguliers de la peinture ?", options: ["Des craquelures de la toile", "L’impression d’une bande dessinée", "Des projections de peinture au hasard"], a: 1, e: "Les points évoquent les procédés de reproduction des images imprimées." },
        { t: "tf", q: "Un diptyque est une œuvre composée de deux panneaux.", a: true, e: "Ici, le regard passe du tir à l’explosion d’un panneau à l’autre." },
        { t: "order", q: "Remets ces œuvres des années 1960 dans l’ordre", items: [["Homage to New York", "1960"], ["Campbell’s Soup Cans", "1962"], ["Whaam!", "1963"]], e: "Objets récupérés, emballages, bande dessinée : trois manières de prendre le quotidien pour matière." }
      ] }
  ] },
  { id: "u4", title: "Minimal & Conceptuel", years: "1965–75", color: "#8338ec", lessons: [] },
  { id: "u5", title: "Corps, performance, land art", years: "1960–80", color: "#06d6a0", lessons: [] },
  { id: "u6", title: "Années 80–2000", years: "1980–2000", color: "#ef476f", lessons: [] },
  { id: "u7", title: "Aujourd'hui", years: "2000→", color: "#118ab2", lessons: [] }
];
