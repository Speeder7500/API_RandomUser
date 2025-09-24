// Définition du endpoint
let endpoint = "https://randomuser.me/api/?results=10";


//  Fetch des datas

fetch(endpoint)
    .then(
        // Fonction de callback anonyme
        function (response) {
            if (response.status == 200) {
                // interpréter le contenu (on sait que c'est du json)
                response.json()
                    .then(
                        //Une fois que la transformation en json est terminée
                        function (datas) {
                            //Récupération du tableau des utilisateurs
                            let users = datas.results;

                            //Chercher l'élement HTML dont l'id est userLines
                            let tabUsers = document.getElementById('userLines');
                            users.forEach(
                                function (user) {
                                    //Ajouter une ligne au tableau HTML
                                    tabUsers.appendChild(userLines(user));
                                }
                            );

                        });
            }
            else {
                console.log('Mauvais status de réponse');
            }
        }

    );
/**
 * Fonction qui génére une ligne du tableau
 * 
 * @param {user} dataUser 
 * @returns 
 */
function userLines(dataUser) {
    //definition des variables
    let id = dataUser.login.username;
    let titre = dataUser.name.title;
    let nom = (dataUser.name.first).toUpperCase();
    let prenom = dataUser.name.last;
    let image = dataUser.picture.medium;
    let genre = dataUser.gender;
    let ville = dataUser.location.city;

    //Création des elements html
    //Balise tr
    let generatedUserLine = document.createElement('tr');
    // id
    let tdId = document.createElement('td');
    // nom
    let tdName = document.createElement('td');
    // img
    let tdImg = document.createElement('td');
    let img = document.createElement('img');
    // Genre
    let tdGenre = document.createElement('td');
    let tdGenreIcon = document.createElement('img');
    //ville
    let tdVille = document.createElement('td');
    //Pays
    let tdPays = document.createElement('td');
    let imgPays = document.createElement('img');

    // Colonne ID
    tdId.innerText = `${id}`;

    // Colonne nom
    tdName.innerText = `${titre} ${nom} ${prenom}`;

    // Colonne img
    img.src = image;
    tdImg.appendChild(img);

    //Colonne genre

    /**
     * Gestion de l'icone en fonction du genre
     */
    switch (`${genre}`) {
        case "female":
            tdGenreIcon.src = "assests/img/female.png";
            tdGenre.appendChild(tdGenreIcon);
            break;
        case "male":
            tdGenreIcon.src = "assests/img/male.png";
            tdGenre.appendChild(tdGenreIcon);
            break;
        default:
            tdGenre.innerText = `${genre}`;
    }
    tdGenre.appendChild(tdGenreIcon);

    //Colonne pays
    imgPays.src = `https://flagcdn.com/256x192/${dataUser.nat.toLowerCase()}.png`;
    tdPays.appendChild(imgPays);

    //Colonne ville
    tdVille.innerText = `${ville}`;

    // Filiation
    generatedUserLine.appendChild(tdId);
    generatedUserLine.appendChild(tdGenre);
    generatedUserLine.appendChild(tdName);
    generatedUserLine.appendChild(tdImg);
    generatedUserLine.appendChild(tdVille);
    generatedUserLine.appendChild(tdPays);

    // renvoi de la ligne générée
    return generatedUserLine;
}
