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
        { t: "match", q: "Retrouve les indices de Fountain", pairs: [["Artiste", "Duchamp"], ["Signature", "R. Mutt"], ["Matériau", "Porcelaine"]], e: "L’artiste et le nom signé sur l’objet ne sont pas les mêmes." },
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
        work: "Number 1, 1950 (Lavender Mist)", quizTitle: "Number 1 (Lavender Mist)", artist: "Jackson Pollock", year: 1950, illustration: "u2",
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
        work: "Whaam!", artist: "Roy Lichtenstein", year: 1963, illustration: "u3",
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
  { id: "u4", title: "Minimal & Conceptuel", years: "1965–1975", color: "#8338ec", lessons: [
    { id: "l9", title: "Combien de chaises vois-tu ?", hook: {
        work: "One and Three Chairs", artist: "Joseph Kosuth", year: 1965,
        description: "Une chaise en bois contre un mur. À gauche, une photo de cette même chaise à taille réelle. À droite, la définition du mot « chaise » agrandie sur un panneau.",
        source: "https://en.wikipedia.org/wiki/One_and_Three_Chairs",
        reveal: "Tu ne peux t’asseoir que sur une seule des trois ! Kosuth rapproche un objet, son image et le mot qui le désigne. Pour réinstaller l’œuvre ailleurs, on photographie la chaise dans son nouveau lieu. Ce qui reste, c’est la règle du jeu : en art conceptuel, l’idée peut compter davantage que l’objet." },
      related: [
        ["l1", "Duchamp choisit un objet ; Kosuth lui ajoute deux façons de le désigner."],
        ["l7", "Warhol peint un emballage sans exposer la boîte. Kosuth place l’objet juste à côté de son image."]
      ],
      cards: [
        { t: "qcm", q: "La chaise change de salle. Que faut-il refaire ?", options: ["La définition", "La photographie", "La chaise en bois"], a: 1, e: "La photographie montre la chaise à l’endroit où elle est exposée." },
        { t: "match", q: "Retrouve les trois façons de dire « chaise »", pairs: [["Objet", "On s’y assied"], ["Image", "On y voit la chaise"], ["Définition", "On y lit le sens du mot"]], e: "La chose, son apparence et sa signification ne se confondent pas." },
        { t: "tf", q: "Pour Kosuth, la prouesse consiste à sculpter trois sièges identiques.", a: false, e: "La relation entre les trois éléments constitue l’œuvre." },
        { t: "qcm", q: "Quelle autre proposition suit une logique conceptuelle ?", options: ["Exécuter une même consigne dans chaque musée", "Choisir le bois le plus rare", "Polir le siège jusqu’à le rendre brillant"], a: 0, e: "Une consigne peut survivre au remplacement des objets." }
      ] },
    { id: "l10", title: "Le vide entre les formes", hook: {
        work: "Untitled (Stack)", artist: "Donald Judd", year: 1967, illustration: "u4",
        description: "Des volumes métalliques identiques avancent vers toi depuis le mur. Ils forment une colonne, sans se toucher. La lumière glisse sur les arêtes et l’ombre se répète.",
        source: "https://en.wikipedia.org/wiki/Donald_Judd",
        reveal: "Entre deux volumes, Judd laisse un vide aussi haut qu’un volume. De face, tu vois un rythme. De côté, tu découvres la profondeur des éléments fabriqués en atelier industriel. Dans cette œuvre minimaliste, ta position et le mur du musée comptent autant que le métal." },
      related: [
        ["l3", "Chez Malevitch, le blanc entoure le carré ; chez Judd, le vide traverse la sculpture."],
        ["l9", "Kosuth joue avec le sens d’un mot ; Judd t’invite à mesurer un espace avec ton corps."]
      ],
      cards: [
        { t: "qcm", q: "Un volume fait 20 cm de haut. Quel intervalle garder selon la règle de Judd ?", options: ["10 cm", "20 cm", "40 cm"], a: 1, e: "Le vide et le plein ont la même hauteur." },
        { t: "tf", q: "Se déplacer sur le côté change la perception de cette œuvre.", a: true, e: "On découvre la profondeur des volumes et les ombres portées." },
        { t: "match", q: "Associe chaque artiste à sa démarche", pairs: [["Judd", "Répéter des volumes"], ["Kosuth", "Comparer objet, mot et image"], ["Pollock", "Projeter de la peinture"]], e: "Espace, langage, geste : trois points de départ différents." },
        { t: "order", q: "Du carré à la colonne : remonte le fil", items: [["Carré noir", "1915"], ["One and Three Chairs", "1965"], ["Untitled (Stack)", "1967"]], e: "La géométrie passe du tableau à l’espace de la salle." }
      ] }
  ] },
  { id: "u5", title: "Corps, performance, land art", years: "1960–1980", color: "#06d6a0", lessons: [
    { id: "l11", title: "Et si le public décidait ?", hook: {
        work: "Cut Piece", artist: "Yoko Ono", year: 1964,
        description: "Une artiste assise sur scène reste immobile. Une paire de ciseaux repose devant elle. Dans la salle, une personne se lève, puis une autre.",
        source: "https://en.wikipedia.org/wiki/Cut_Piece",
        reveal: "À Kyoto, Yoko Ono invite les spectateurs à découper, un par un, un petit morceau de son vêtement. Certains hésitent. D’autres vont plus loin. Dans cette performance, les décisions du public rendent visible la vulnérabilité de l’artiste. Qu’aurais-tu fait à leur place ?" },
      related: [
        ["l2", "Sur scène, Ball fait entendre sa voix. Ono, silencieuse, laisse le public décider de la suite."],
        ["l6", "Chez Ono comme chez Tinguely, une transformation irréversible se déroule sous les yeux du public."]
      ],
      cards: [
        { t: "qcm", q: "Qui décide de la taille des morceaux découpés ?", options: ["Le régisseur", "Chaque participant", "Un jury"], a: 1, e: "L’invitation précise « un petit morceau », mais chacun interprète la consigne." },
        { t: "tf", q: "Même si personne ne se levait, cette attente ferait partie de la performance.", a: true, e: "Refuser de participer est aussi une réponse à l’invitation." },
        { t: "qcm", q: "Que manque-t-il à un morceau de tissu exposé seul ?", options: ["La couleur du vêtement", "La texture du tissu", "La tension de la rencontre"], a: 2, e: "Le fragment conserve une trace, pas l’expérience partagée dans le temps." },
        { t: "order", q: "Trois événements à replacer dans le temps", items: [["Hugo Ball à Zurich", "1916"], ["La machine de Tinguely", "1960"], ["Cut Piece", "1964"]], e: "La performance d’Ono précède de peu la chaise de Kosuth." }
      ] },
    { id: "l12", title: "Une spirale dans le sel", hook: {
        work: "Spiral Jetty", artist: "Robert Smithson", year: 1970, illustration: "u5",
        description: "Depuis la rive, un chemin de pierres noires avance dans une eau rosée. Vu du ciel, il s’enroule sur lui-même. Une croûte blanche recouvre certaines pierres.",
        source: "https://en.wikipedia.org/wiki/Spiral_Jetty",
        reveal: "Smithson déplace de la terre et du basalte pour tracer une spirale dans le Grand Lac Salé, en Utah. Le niveau de l’eau peut la faire disparaître et le sel cristallise sur les roches. Dans le land art, le paysage est à la fois le matériau et le lieu de l’œuvre." },
      related: [
        ["l10", "Judd compose avec le mur de la salle ; Smithson compose avec une rive et un lac."],
        ["l15", "Deux parcours à l’air libre : une spirale minérale et un chemin de tissu temporaire."]
      ],
      cards: [
        { t: "qcm", q: "Pourquoi la spirale peut-elle devenir invisible ?", options: ["On la démonte chaque hiver", "Le niveau du lac monte", "Le basalte fond au soleil"], a: 1, e: "L’œuvre a passé des années sous l’eau du Grand Lac Salé." },
        { t: "match", q: "Qui transforme la spirale ?", pairs: [["Smithson", "Dispose les roches"], ["Sel", "Forme une croûte blanche"], ["Lac", "Recouvre le chemin"]], e: "La forme initiale résulte d’un geste humain ; le site prend ensuite le relais." },
        { t: "tf", q: "Transporter les pierres à l’identique dans une galerie conserverait toute l’expérience.", a: false, e: "La marche sur la rive, les variations de l’eau et le sel appartiennent au lieu." },
        { t: "qcm", q: "Quelle proposition relève le plus directement du land art ?", options: ["Dessiner un lac de mémoire", "Modeler un relief avec la terre du site", "Imprimer une carte postale"], a: 1, e: "Ici, on agit directement sur le paysage, au lieu de le représenter." }
      ] }
  ] },
  { id: "u6", title: "Années 80–2000", years: "1980–2000", color: "#ef476f", lessons: [
    { id: "l13", title: "Le reflet des noms", hook: {
        work: "Vietnam Veterans Memorial (The Wall)", artist: "Maya Lin", year: 1982, illustration: "u6",
        description: "Deux murs de granit noir forment un V dans la pelouse. À mesure que tu descends, les murs grandissent. Parmi des milliers de noms gravés apparaît ton reflet.",
        source: "https://en.wikipedia.org/wiki/Vietnam_Veterans_Memorial",
        reveal: "À Washington, Maya Lin creuse le sol au lieu de dresser une statue héroïque. Les noms des militaires américains morts ou disparus pendant la guerre du Vietnam suivent la chronologie des pertes. Le granit poli rapproche dans une même image les visiteurs et les absents." },
      related: [
        ["l10", "Une géométrie simple peut produire un effet très différent : rythme chez Judd, recueillement chez Lin."],
        ["l12", "Dans les deux œuvres, il faut marcher pour comprendre le dessin inscrit dans le sol."]
      ],
      cards: [
        { t: "qcm", q: "Qu’est-ce qui place ton image parmi les noms ?", options: ["Une projection vidéo", "Le granit poli", "Une photo gravée"], a: 1, e: "La pierre réfléchit la lumière comme un miroir sombre." },
        { t: "tf", q: "Sur le mur, les noms suivent principalement l’ordre alphabétique.", a: false, e: "La succession chronologique rappelle la durée de la guerre." },
        { t: "qcm", q: "Comment le visiteur découvre-t-il la hauteur du monument ?", options: ["En descendant le long du mur", "En gravissant une tour", "En s’éloignant de la ville"], a: 0, e: "Le chemin descend sous le niveau de la pelouse, puis remonte." },
        { t: "order", q: "De la scène au mémorial", items: [["Cut Piece", "1964"], ["Spiral Jetty", "1970"], ["Le mur de Maya Lin", "1982"]], e: "Le corps intervient tour à tour sur scène, dans le paysage et dans la mémoire collective." }
      ] },
    { id: "l14", title: "Face à un prédateur immobile", hook: {
        work: "The Physical Impossibility of Death in the Mind of Someone Living", artist: "Damien Hirst", year: 1991,
        description: "Derrière les parois transparentes d’une grande cuve, un requin-tigre semble nager droit devant lui. Sa gueule est entrouverte. Pourtant, rien ne bouge.",
        source: "https://en.wikipedia.org/wiki/The_Physical_Impossibility_of_Death_in_the_Mind_of_Someone_Living",
        reveal: "Hirst expose un véritable requin mort, conservé dans du formol. Son corps paraît encore menaçant. Le titre évoque la difficulté, pour une personne vivante, d’imaginer la mort. Lorsque le spécimen se dégrade, il est remplacé en 2006. Est-ce encore la même œuvre ?" },
      related: [
        ["l9", "La chaise ou le requin peuvent être remplacés. Qu’est-ce qui garantit alors l’identité de l’œuvre ?"],
        ["l6", "Tinguely programme la destruction ; Hirst tente de suspendre la décomposition."]
      ],
      cards: [
        { t: "tf", q: "Le requin de Hirst est un moulage très réaliste.", a: false, e: "Le corps d’un animal réel est au centre de l’installation." },
        { t: "qcm", q: "Quelle contradiction donne sa force à la rencontre ?", options: ["Un animal mort paraît menaçant", "Une image plate paraît en relief", "Une machine semble silencieuse"], a: 0, e: "Le danger ressenti résiste à ce que l’on sait du spécimen." },
        { t: "qcm", q: "Pourquoi le requin a-t-il été remplacé ?", options: ["Pour changer la couleur de la cuve", "Parce que son corps se dégradait", "Parce que le musée voulait un animal vivant"], a: 1, e: "La conservation du spécimen avait ses limites." },
        { t: "match", q: "Associe la matière à l’artiste", pairs: [["Hirst", "Formol"], ["Lin", "Granit poli"], ["Smithson", "Basalte"]], e: "La matière fait partie du sens de chaque œuvre." }
      ] }
  ] },
  { id: "u7", title: "Aujourd’hui", years: "Depuis 2000", color: "#118ab2", lessons: [
    { id: "l15", title: "Seize jours de couleur", hook: {
        work: "The Gates", artist: "Christo et Jeanne-Claude", year: 2005, illustration: "u7",
        description: "Des portiques couleur safran suivent les chemins d’un parc en hiver. Au-dessus des passants, des pans de tissu se gonflent et retombent au gré du vent.",
        source: "https://en.wikipedia.org/wiki/The_Gates",
        reveal: "À New York, Christo et Jeanne-Claude installent 7 503 portiques dans Central Park pour seize jours. De loin, ils dessinent une ligne entre les arbres. Dessous, les promeneurs traversent une succession de rideaux en mouvement. Le démontage est prévu dès le départ." },
      related: [
        ["l12", "Smithson laisse sa spirale évoluer ; Christo et Jeanne-Claude fixent une date de disparition."],
        ["l5", "Rothko te rapproche de la couleur. Avec The Gates, tu marches littéralement dessous."]
      ],
      cards: [
        { t: "qcm", q: "Qu’est-ce qui détermine le tracé des portiques ?", options: ["Les chemins de Central Park", "Le plan du métro", "Les limites de Manhattan"], a: 0, e: "La répétition rend visible le dessin des allées." },
        { t: "tf", q: "Le démontage au bout de seize jours était un échec imprévu.", a: false, e: "La durée limitée faisait partie du projet." },
        { t: "qcm", q: "Qu’est-ce qui anime les pans de tissu ?", options: ["Des moteurs", "Les courants du lac", "Le vent"], a: 2, e: "La météo transforme l’installation pendant la promenade." },
        { t: "match", q: "Dans quel lieu marcherais-tu ?", pairs: [["The Gates", "Central Park"], ["Spiral Jetty", "Grand Lac Salé"], ["Le mur de Maya Lin", "Washington"]], e: "Ces trois parcours sont indissociables de leur site." }
      ] },
    { id: "l16", title: "Cent millions de différences", hook: {
        work: "Sunflower Seeds", artist: "Ai Weiwei", year: 2010,
        description: "Un tapis gris s’étend dans une immense halle. De près, tu distingues une multitude de petites graines de tournesol striées de noir et de blanc.",
        source: "https://en.wikipedia.org/wiki/Sunflower_Seeds_(artwork)",
        reveal: "À la Tate Modern de Londres, Ai Weiwei rassemble environ cent millions de graines en porcelaine. À Jingdezhen, en Chine, des artisans les ont façonnées et peintes à la main. Ce qui ressemble à un produit industriel vu de loin porte, de près, des millions de gestes individuels." },
      related: [
        ["l7", "Warhol fait varier une étiquette ; ici, les variations viennent de la main des artisans."],
        ["l10", "Judd fait fabriquer des modules industriels. Ai Weiwei crée l’illusion d’une série industrielle par le travail manuel."]
      ],
      cards: [
        { t: "qcm", q: "De quoi les graines sont-elles faites ?", options: ["De graines séchées", "De plastique recyclé", "De porcelaine"], a: 2, e: "L’illusion repose sur la finesse du travail de la porcelaine." },
        { t: "tf", q: "Chaque graine a reçu ses motifs à la main.", a: true, e: "Le travail collectif des artisans de Jingdezhen se découvre dans les détails." },
        { t: "match", q: "Trois séries, trois procédés", pairs: [["Ai Weiwei", "Peinture artisanale"], ["Warhol", "Variétés de soupe"], ["Judd", "Volumes espacés"]], e: "Répéter peut révéler une différence ou imposer un rythme." },
        { t: "order", q: "Finale : traverse un siècle d’art", items: [["Fountain", "1917"], ["One and Three Chairs", "1965"], ["The Gates", "2005"], ["Sunflower Seeds", "2010"]], e: "De l’objet choisi à la multitude fabriquée, la question du geste de l’artiste reste ouverte." }
      ] }
  ] }
];
