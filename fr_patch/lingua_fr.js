  var FR = {
    /* pièces et lumières d'exemple */
    "Salotto": "Salon", "Ingresso": "Entrée", "Corridoio": "Couloir", "Cucina": "Cuisine", "Balcone": "Balcon", "Camera": "Chambre", "Cameretta": "Chambre enfant",
    "Bagno piccolo": "Petite salle de bain", "Bagno doccia": "Salle d'eau", "Lavanderia": "Buanderie", "Sgabuzzino": "Cellier",
    "Zona giorno": "Espace de vie", "Zona notte": "Espace nuit", "Bagni": "Salles de bain", "Servizi": "Annexes", "Stanza": "Pièce",
    "Porta ingresso": "Porte d'entrée", "Balcone salotto": "Balcon salon", "Balcone cucina": "Balcon cuisine", "Finestra cameretta": "Fenêtre chambre enfant",
    "Balcone camera": "Balcon chambre", "Finestra bagno": "Fenêtre salle de bain", "Finestra lavanderia": "Fenêtre buanderie", "Serratura": "Serrure",
    "Aperta": "Ouverte", "Chiusa": "Fermée", "Aperto": "Ouvert", "Chiuso": "Fermé", "Sbloccata": "Déverrouillée", "Bloccata": "Verrouillée",
    /* bibliothèque d'images */
    "Luci": "Lumières", "Scene": "Scènes", "Sensori": "Capteurs", "Allarme": "Alarme", "Clima": "Climat",
    "Bagno 1": "Salle de bain 1", "Doccia": "Douche", "Notte": "Nuit", "Esco": "Départ", "Movimento": "Mouvement", "Porta": "Porte", "Finestra": "Fenêtre",
    "Cancello": "Portail", "Off": "Off", "Fuori": "Absent", "Scattato": "Déclenchée",
    /* 3.10.0 · tarifs à tranches ou capteur de prix */
    "lun-ven 8-19": "lun-ven 8h-19h", "lun-ven 7-8 e 19-23, sabato 7-23": "lun-ven 7h-8h et 19h-23h, samedi 7h-23h", "lun-sab 23-7, domenica e festivi": "lun-sam 23h-7h, dimanches et jours fériés",
    "lun-ven 19-8, sabato, domenica e festivi": "lun-ven 19h-8h, samedis, dimanches et jours fériés",
    "Fino alle {t}": "Jusqu'à {t}", "Fino a domani alle {t}": "Jusqu'à demain à {t}", "Fino a {d} alle {t}": "Jusqu'à {d} à {t}", "{u}, poi {f} a {p}": "{u}, puis {f} à {p}",
    "Adesso {f}: {p}": "Actuellement {f} : {p}", "Adesso {p}": "Actuellement {p}", "in corso": "en cours", "Prezzo non disponibile": "Prix indisponible", "Prezzo letto da {n}": "Prix lu depuis {n}",
    "{n} non risponde: aspetto il prossimo prezzo": "{n} ne répond pas : en attente du prochain prix", "Prezzo dell'energia (esempio)": "Prix de l'énergie (exemple)",
    "Consumi per fascia": "Consommation par tranche", "Mese": "Mois", "Anno": "Année",
    "Per dividere i consumi per fascia serve il contatore dei kWh della casa (Stanze e dispositivi → Energia): Home Assistant ne registra una lettura ogni ora.": "Pour répartir la consommation par tranche, il faut le compteur global en kWh (Pièces et appareils → Énergie) : Home Assistant enregistre un relevé chaque heure.",
    "La tariffa (unica, a fasce F1, F2 e F3 o da un sensore) si imposta nella pagina Energia, toccando il prezzo.": "Le tarif (unique, par tranches F1, F2 et F3 ou depuis un capteur) se règle dans la page Énergie en touchant le prix.",
    "Tipo di tariffa": "Type de tarif", "Tariffa unica": "Tarif unique", "un prezzo solo": "un seul prix", "Due fasce": "Deux tranches", "F1 e F23": "F1 et F23", "Tre fasce": "Trois tranches", "F1, F2 e F3": "F1, F2 et F3",
    "Da un sensore": "Depuis un capteur", "prezzo variabile": "prix variable", "Ho una tariffa a fasce o variabile": "J'ai un tarif à tranches ou variable",
    "Prezzo di un kWh in {f}": "Prix d'un kWh en {f}",
    "Scrivi quanto ti costa in tutto un kWh in ogni fascia: il prezzo dell'energia in bolletta più trasporto, oneri e imposte. Le ore delle fasce le fissa l'ARERA e sono uguali per tutti i contratti.": "Indiquez le coût total d'un kWh par tranche : prix de l'énergie, acheminement, charges et taxes compris. Les horaires F1, F2 et F3 sont fixés par l'ARERA.",
    "Scegli il sensore che dice quanto costa un kWh adesso: i costi lo seguono ora per ora.": "Choisissez le capteur indiquant le prix actuel du kWh : les coûts le suivent heure par heure.",
    "Non trovo sensori con un prezzo al kWh. Servono in €/kWh, centesimi/kWh o €/MWh, come quelli delle integrazioni con i prezzi dell'energia.": "Aucun capteur de prix au kWh trouvé. Il doit être en €/kWh, centimes/kWh ou €/MWh.",
    "Per le ore passate vale il prezzo registrato da Home Assistant. Dove non c'è, il costo è una stima (≈) con il prezzo di adesso.": "Les heures passées utilisent le prix enregistré par Home Assistant. En son absence, le coût est estimé (≈) au prix actuel.",
    "Scegli il sensore del prezzo": "Choisissez le capteur de prix", "Scrivi un prezzo per ogni fascia, tra {a} e {b}": "Saisissez un prix pour chaque tranche, entre {a} et {b}",
    "Tariffa salvata in Home Assistant": "Tarif enregistré dans Home Assistant", "Viene salvata in Home Assistant: vale su tutti i tuoi dispositivi.": "Enregistré dans Home Assistant : valable sur tous vos appareils.",
    "Resta salvata su questo dispositivo.": "Reste enregistré sur cet appareil.",
    "La tariffa è salvata in Home Assistant: per cambiarla serve un utente amministratore.": "Le tarif est enregistré dans Home Assistant : un compte administrateur est requis pour le modifier.",
    "La tariffa è scritta nella configurazione della scheda: si cambia lì.": "Le tarif est défini dans la configuration de la carte : modifiez-le à cet endroit.",
    /* 3.10.0 · multi-capteurs humidité jardin */
    "sensori in %, anche più di uno per zona": "capteurs en %, plusieurs possibles par zone", "Vicino casa": "Près de la maison", "In fondo": "Au fond",
    "Ogni zona è un'elettrovalvola (interruttore o valvola di Home Assistant) con, se vuoi, uno o più sensori di umidità del terreno. Le zone senza elettrovalvola né sensore non compaiono. Il nome della zona è quello dell'elettrovalvola.": "Chaque zone est une électrovanne (interrupteur ou vanne Home Assistant) avec un ou plusieurs capteurs d'humidité du sol. Les zones vides sont masquées.",
    /* 3.10.0 · détecteurs fumée, gaz et monoxyde */
    "Fumo": "Fumée", "Gas": "Gaz", "Monossido": "Monoxyde", "Fumo e gas": "Fumée et gaz", "Simula fumo": "Simuler fumée", "Ho visto": "Vu", "ok": "ok",
    "Nessun fumo": "Aucune fumée", "Nessuna fuga di gas": "Aucune fuite de gaz", "Nessun monossido": "Aucun monoxyde",
    "Fumo rilevato": "Fumée détectée", "Gas rilevato": "Gaz détecté", "Monossido rilevato": "Monoxyde détecté", "Allarme fumo e gas": "Alarme fumée et gaz",
    "Controlla subito. Se c'è un incendio, esci e chiama i soccorsi.": "Vérifiez immédiatement. En cas d'incendie, sortez et appelez les secours.",
    "Non accendere luci né fiamme: apri le finestre, esci e chiama i soccorsi.": "N'allumez ni lumière ni flamme : ouvrez les fenêtres, sortez et appelez les secours.",
    "Esci subito all'aria aperta e chiama i soccorsi: il monossido non si vede e non ha odore.": "Sortez immédiatement à l'air libre et appelez les secours : le monoxyde est invisible et inodore.",
    "Controlla subito. In caso di pericolo esci e chiama i soccorsi.": "Vérifiez immédiatement. En cas de danger, sortez et appelez les secours.",
    "poi non ha più risposto": "puis n'a plus répondu", "Il rilevatore non risponde: controllalo": "Le détecteur ne répond pas : vérifiez-le", "Nessun rilevatore risponde: controllali": "Aucun détecteur ne répond : vérifiez-les",
    "in allarme": "en alarme", "Nessun allarme": "Aucune alarme",
    "{n} rilevatore non risponde": "{n} détecteur ne répond pas", "{n} rilevatori non rispondono": "{n} détecteurs ne répondent pas",
    "rilevatori di fumo, gas e monossido: se uno scatta, la plancia avvisa in ogni pagina": "détecteurs de fumée, gaz et monoxyde : en cas d'alerte, le tableau de bord prévient sur chaque page",
    "{n} rilevatore di fumo o gas": "{n} détecteur de fumée ou gaz", "{n} rilevatori di fumo o gas": "{n} détecteurs de fumée ou gaz",
    "I rilevatori di fumo, gas e monossido si scelgono nella scheda Stanze, dentro la loro stanza.": "Les détecteurs de fumée, gaz et monoxyde se choisissent dans l'onglet Pièces, dans leur pièce respective.",
    "Sensori senza tipo": "Capteurs sans type",
    "Non dicono a Home Assistant che cosa sono (capita con quelli fatti con ESP32). Se uno è il tuo, sceglilo lo stesso.": "Ils n'indiquent pas leur type à Home Assistant (fréquent avec les capteurs ESP32). Si l'un d'eux est le vôtre, sélectionnez-le quand même.",
    /* scènes */
    "Buongiorno": "Bonjour", "Cucina, corridoio, bagno": "Cuisine, couloir, salle de bain", "Buongiorno! Cucina, corridoio e bagno accesi.": "Bonjour ! Cuisine, couloir et salle de bain allumés.",
    "Cinema": "Cinéma", "Solo il salotto": "Salon uniquement", "Scena Cinema: solo il salotto resta acceso.": "Scène Cinéma : seul le salon reste allumé.",
    "Cena": "Dîner", "Cucina e salotto": "Cuisine et salon", "Scena Cena: cucina e salotto accesi.": "Scène Dîner : cuisine et salon allumés.",
    "Buonanotte": "Bonne nuit", "Spegne tutto · allarme notte": "Tout éteindre · alarme nuit", "Buonanotte! Luci spente, allarme in modalità notte.": "Bonne nuit ! Lumières éteintes, alarme en mode nuit.",
    "Esco di casa": "Je sors", "Spegne tutto · allarme fuori": "Tout éteindre · alarme absent", "Casa chiusa: luci spente, allarme inserito.": "Maison fermée : lumières éteintes, alarme activée.",
    "Spegne tutte le luci": "Éteint toutes les lumières", "Luci spente.": "Lumières éteintes.", "Scena {n}: luci impostate.": "Scène {n} : lumières réglées.", "Scena {n} avviata.": "Scène {n} lancée.",
    "Scena {n}": "Scène {n}", "Scena {n}: invio i comandi…": "Scène {n} : envoi des commandes…",
    "{n} luce non ha risposto": "{n} lumière n'a pas répondu", "{n} luci non hanno risposto": "{n} lumières n'ont pas répondu", "luci come previsto": "lumières conformes",
    "{n} non raggiungibile": "{n} injoignable", "{n} non raggiungibili": "{n} injoignables",
    /* alarme */
    "Disattivato": "Désactivée", "Casa libera. Scegli una modalità per armare l'allarme.": "Maison libre. Choisissez un mode pour armer l'alarme.",
    "Allarme off": "Alarme off", "Armato · Notte": "Armée · Nuit", "Porte e finestre sorvegliate. Il movimento interno viene ignorato.": "Portes et fenêtres surveillées. Les mouvements intérieurs sont ignorés.",
    "Allarme notte": "Alarme nuit", "Armato · Fuori casa": "Armée · Absent", "Tutta la casa è sorvegliata, compreso il movimento interno.": "Toute la maison est surveillée, mouvements intérieurs compris.",
    "Allarme fuori casa": "Alarme absent", "Si sta armando…": "Armement en cours…", "L'allarme si inserirà tra pochi secondi.": "L'alarme va s'activer dans quelques secondes.",
    "Allarme in inserimento": "Alarme en armement", "ALLARME ATTIVO": "ALARME DÉCLENCHÉE", "L'allarme è scattato. Controlla le telecamere.": "L'alarme s'est déclenchée. Vérifiez les caméras.",
    "allarme: serve il codice": "alarme : code requis", "allarme non trovato": "alarme introuvable", "Centrale allarme non trovata": "Centrale d'alarme introuvable",
    "Allarme: la centrale non ha eseguito il comando (codice errato o non disponibile)": "Alarme : la centrale n'a pas exécuté la commande (code erroné ou indisponible)",
    "Serve il codice per: {m}": "Code requis pour : {m}", "Invio: {m}…": "Envoi : {m}…", "Allarme attivo!": "Alarme déclenchée !",
    /* lumières et capteurs */
    "Non riuscito: {e}": "Échec : {e}", "errore di Home Assistant": "erreur Home Assistant",
    "Movimento {n}": "Mouvement {n}", "Luce {n}": "Lumière {n}", "Spenta": "Éteinte", "Accesa": "Allumée", "Accesa · {p}%": "Allumée · {p}%",
    "{n}: dispositivo non disponibile": "{n} : appareil indisponible", "{n}: non risponde, non so se il comando è arrivato": "{n} : ne répond pas, impossible de savoir si la commande est arrivée",
    "{n}: il comando non ha avuto effetto": "{n} : la commande n'a eu aucun effet",
    "Nessun movimento": "Aucun mouvement", "Non disponibile": "Indisponible", "Movimento!": "Mouvement !", "Movimento: {n}": "Mouvement : {n}", "Casa tranquilla": "Maison calme",
    "{n} luce accesa": "{n} lumière allumée", "{n} luci accese": "{n} lumières allumées", "Nessuna luce accesa": "Aucune lumière allumée", "Tutte le luci spente": "Toutes les lumières éteintes",
    "{n} non risponde": "{n} ne répond pas", "{n} non rispondono": "{n} ne répondent pas",
    "{n} sensore offline": "{n} capteur hors ligne", "{n} sensori offline": "{n} capteurs hors ligne", "Nessuna aperta": "Aucun ouvert", "Tutto chiuso": "Tout est fermé",
    "{n} apertura attiva": "{n} ouvrant ouvert", "{n} aperture attive": "{n} ouvrants ouverts",
    "adesso": "à l'instant", "{n} s fa": "il y a {n} s", "{n} min fa": "il y a {n} min", "{n} h fa": "il y a {n} h", "{n} g fa": "il y a {n} j", "mai": "jamais",
    "Luci accese": "Lumières allumées", "Tocca una luce per spegnerla": "Touchez une lumière pour l'éteindre", "Tutte le luci sono spente": "Toutes les lumières sont éteintes", "Spegni tutte": "Tout éteindre", "Spegni {n}": "Éteindre {n}", "{n}: spenta": "{n} : éteinte",
    "Allarme: {s}": "Alarme : {s}", "Sensori di movimento": "Capteurs de mouvement", "Nessun movimento adesso": "Aucun mouvement actuellement", "Movimento in {n} stanza": "Mouvement dans {n} pièce", "Movimento in {n} stanze": "Mouvement dans {n} pièces",
    "Movimento adesso": "Mouvement en cours", "Ultimo movimento {t}": "Dernier mouvement {t}", "Apri Sicurezza": "Ouvrir Sécurité", "Nessun movimento registrato": "Aucun mouvement enregistré", "Ultimo movimento: {n}": "Dernier mouvement : {n}",
    "Nessuna luce trovata: controlla le entità nella configurazione": "Aucune lumière trouvée : vérifiez les entités dans la configuration",
    "Spengo {n} luci…": "Extinction de {n} lumières…", "{n} luce è ancora accesa": "{n} lumière est encore allumée", "{n} luci sono ancora accese": "{n} lumières sont encore allumées",
    "{n} luce non risponde: non so se sia spenta": "{n} lumière ne répond pas : impossible de savoir si elle est éteinte", "{n} luci non rispondono: non so se siano spente": "{n} lumières ne répondent pas : impossible de savoir si elles sont éteintes",
    "n.d.": "n.d.", "Sensore di temperatura non disponibile": "Capteur de température indisponible", "Sensori di movimento offline": "Capteurs de mouvement hors ligne",
    "Nessun sensore di movimento risponde": "Aucun capteur de mouvement ne répond", "Nessun movimento recente": "Aucun mouvement récent",
    /* monde, heure, effets */
    "Mondo: {n}": "Monde : {n}", "Buon pomeriggio": "Bon après-midi", "Buonasera": "Bonsoir", "Ora reale ripristinata": "Heure réelle rétablie",
    "Nessuno": "Aucun", "Meteo reale": "Météo réelle", "Gli effetti seguono il meteo reale": "Les effets suivent la météo réelle",
    "Pioggia, neve, temporale e nebbia seguono il meteo di Home Assistant": "Pluie, neige, orage et brouillard suivent la météo de Home Assistant",
    "Scegli un'entità meteo per seguire il meteo reale": "Choisissez une entité météo pour suivre la météo réelle", "Il mondo cambierà ogni 30 secondi": "Le monde changera toutes les 30 secondes",
    "Casetta": "Maisonnette", "Sole, luna, nuvole e la tua casetta con le finestre che si accendono": "Soleil, lune, nuages et votre maison dont les fenêtres s'allument",
    "Città": "Ville", "Grattacieli con finestre che si accendono, auto, aereo e insegne al neon": "Gratte-ciel illuminés, voitures, avion et enseignes néon",
    "Montagna": "Montagne", "Cime innevate, funivia, baita, aurora boreale e neve che cade": "Sommets enneigés, téléphérique, chalet, aurores boréales et neige",
    "Mare e faro": "Mer et phare", "Onde che scorrono, barca a vela, gabbiani, delfino e un faro che gira": "Vagues, voilier, mouettes, dauphin et phare tournant",
    "Foresta magica": "Forêt magique", "Raggi di sole di giorno, lucciole, funghi luminosi e un gufo di notte": "Rayons de soleil le jour, lucioles, champignons lumineux et hibou la nuit",
    "Spazio": "Espace", "Nebulose, pianeta con anelli, astronauta che fluttua, stelle cadenti, satellite e UFO": "Nébuleuses, planète à anneaux, astronaute, étoiles filantes, satellite et OVNI",
    "Giappone": "Japon", "Monte Fuji, torii, pagoda, ciliegio con petali che cadono e lanterne": "Mont Fuji, torii, pagode, cerisier en fleurs et lanternes",
    "Cyberpunk": "Cyberpunk", "Metropoli al neon sotto la pioggia: insegne che sfarfallano, auto volanti, ologramma": "Métropole néon sous la pluie : enseignes, voitures volantes et hologramme",
    "Natale": "Noël", "Casa innevata con luci colorate, albero, pupazzo di neve e la slitta di Babbo Natale": "Maison enneigée, guirlandes, sapin, bonhomme de neige et traîneau",
    "Oceano": "Océan", "Sott'acqua: banchi di pesci, meduse luminose, balena, sottomarino, alghe e bolle": "Sous l'eau : bancs de poissons, méduses lumineuses, baleine, sous-marin et bulles",
    "Pioggia": "Pluie", "Temporale": "Orage", "Neve": "Neige", "Nebbia": "Brouillard", "Foglie d'autunno": "Feuilles d'automne", "Petali": "Pétales", "Lucciole": "Lucioles",
    "Stelle cadenti": "Étoiles filantes", "Fuochi d'artificio": "Feux d'artifice", "Bolle": "Bulles", "Coriandoli": "Confettis",
    /* éditeur d'images */
    "Immagine troppo grande: non riesco a salvarla": "Image trop lourde : impossible de l'enregistrer",
    "Modifica immagine": "Modifier l'image", "Un'immagine da spento (PNG) e una da acceso (meglio una GIF animata)": "Une image éteinte (PNG) et une image allumée (idéalement un GIF animé)",
    "L'immagine mostrata per questo stato": "L'image affichée pour cet état", "Clic o trascina un file": "Cliquez ou glissez un fichier", "Spento": "Éteint", "Acceso": "Allumé", "Immagine": "Image",
    "Scegli un file immagine (PNG, JPG, GIF, WebP)": "Choisissez un fichier image (PNG, JPG, GIF, WebP)", "File troppo pesante (massimo 3 MB)": "Fichier trop volumineux (3 Mo max)",
    "Immagine aggiornata": "Image mise à jour", "Immagine «{n}» applicata": "Image « {n} » appliquée", "Immagine originale ripristinata": "Image d'origine rétablie",
    /* caméras */
    "oggi": "aujourd'hui", "Immagine caricata alle {t}": "Image chargée à {t}", "Telecamera offline": "Caméra hors ligne",
    "HA non la raggiunge in questo momento": "Home Assistant ne peut pas la joindre pour le moment", "Anteprima non disponibile": "Aperçu indisponible", "tocca per aprire la telecamera": "touchez pour ouvrir la caméra",
    "Diretta non disponibile": "Direct indisponible", "Stop": "Stop", "Diretta": "Direct", "Aggiorna anteprima": "Actualiser l'aperçu", "Apri": "Ouvrir",
    /* climat */
    "Auto": "Auto", "Freddo": "Froid", "Deumidifica": "Déshumidifier", "Ventola": "Ventilation", "Caldo": "Chaud", "Raffrescamento": "Refroidissement", "Riscaldamento": "Chauffage",
    "Deumidificazione": "Déshumidification", "Solo ventola": "Ventilation seule", "Automatico": "Automatique", "Aria salone": "Climatiseur", "in pausa": "en veille", "In casa {t} °C": "Intérieur {t} °C",
    "Il climatizzatore non risponde: controlla la sua integrazione in Home Assistant.": "Le climatiseur ne répond pas : vérifiez son intégration dans Home Assistant.",
    "Acceso ma in pausa: in casa ci sono {c}° e hai impostato {t}°. Abbassa la temperatura per far partire il raffrescamento.": "Allumé mais en veille : il fait {c}° à l'intérieur pour {t}° demandés. Baissez la consigne pour lancer le refroidissement.",
    "Acceso ma in pausa: in casa ci sono {c}° e hai impostato {t}°. Alza la temperatura per far partire il riscaldamento.": "Allumé mais en veille : il fait {c}° à l'intérieur pour {t}° demandés. Montez la consigne pour lancer le chauffage.",
    "Clima: {m}": "Climat : {m}", "a {t}° (in casa {c}°)": "à {t}° (intérieur {c}°)", "Clima: comando «{m}» a {t}° inviato": "Climat : commande « {m} » à {t}° envoyée",
    "Clima: comando «{m}» inviato": "Climat : commande « {m} » envoyée", "Climatizzatore non raggiungibile: nessun comando inviato": "Climatiseur injoignable : aucune commande envoyée",
    /* énergie */
    "in tempo reale": "en temps réel", "aggiornata ora": "mise à jour à l'instant", "aggiornata {n} s fa": "mise à jour il y a {n} s",
    "Lavatrice": "Lave-linge", "Asciugatrice": "Sèche-linge", "Lavastoviglie": "Lave-vaisselle", "Forno": "Four", "Multipresa": "Multiprise", "Frigorifero": "Réfrigérateur",
    "Dato non disponibile": "Donnée indisponible", "Solo consumo di fondo": "Bruit de fond uniquement", "Consumo basso": "Consommation faible", "Consumo nella norma": "Consommation normale",
    "Consumo alto": "Consommation élevée", "Attenzione: vicino al limite": "Attention : proche de la limite",
    "Misura generale della casa · limite di avviso {l}": "Compteur général · seuil d'alerte {l}", "Tocca per cambiare la tariffa": "Touchez pour modifier le tarif",
    "Costa adesso": "Coût actuel", "Fondo": "Veille", "Media 3 h": "Moy. 3 h", "Tensione": "Tension",
    "Tariffa {p}": "Tarif {p}", "Tariffa non impostata": "Tarif non défini", "Tariffa di esempio {p}": "Tarif d'exemple {p}",
    "Salvata in Home Assistant · ogni costo è kWh × tariffa": "Enregistré dans Home Assistant · chaque coût = kWh × tarif",
    "Salvata su questo dispositivo · ogni costo è kWh × tariffa": "Enregistré sur cet appareil · chaque coût = kWh × tarif",
    "I costi arrivano dai tuoi sensori (≈ {p}). Imposta la tariffa della bolletta per i costi reali": "Les coûts proviennent de vos capteurs (≈ {p}). Saisissez le tarif de votre facture pour les coûts réels",
    "Imposta il prezzo della tua bolletta per vedere i costi reali": "Saisissez le prix de votre facture pour voir les coûts réels", "Modifica": "Modifier", "Imposta": "Définir",
    "Oggi": "Aujourd'hui", "Ieri": "Hier", "Questo mese": "Ce mois-ci", "Stima fine mese ≈ {n} kWh": "Estimation fin de mois ≈ {n} kWh", "Mese scorso": "Mois dernier", "Quest'anno": "Cette année",
    "Altro (luci, standby…)": "Autre (lumières, veille…)", "Nessun elettrodomestico acceso": "Aucun appareil en marche", "{n} kWh oggi": "{n} kWh aujourd'hui",
    "Costo reale:": "Coût réel :", "Usa questo": "Utiliser", "I sensori che avevi già calcolano i costi a circa": "Vos capteurs existants calculent les coûts à environ",
    "Anteprima: la tariffa resta salvata solo in questo browser.": "Aperçu : le tarif est enregistré uniquement dans ce navigateur.",
    "Viene salvata in Home Assistant ({id}): vale su tutti i tuoi dispositivi.": "Enregistré dans Home Assistant ({id}) : valable sur tous vos appareils.",
    "Al primo salvataggio creo in Home Assistant l'helper {id} (serve un utente amministratore); altrimenti resta su questo dispositivo.": "Au premier enregistrement, l'entrée {id} est créée dans Home Assistant (compte administrateur requis) ; sinon elle reste sur cet appareil.",
    "Inserisci un prezzo tra {a} e {b}": "Saisissez un prix entre {a} et {b}", "Tariffa salvata: {p}": "Tarif enregistré : {p}", "Tariffa salvata su questo dispositivo": "Tarif enregistré sur cet appareil",
    "Tariffa salvata in Home Assistant: {p}": "Tarif enregistré dans Home Assistant : {p}", "serve un utente amministratore per salvarla in HA": "un compte administrateur est requis pour l'enregistrer dans HA",
    "non sono riuscito a scriverla in HA": "impossible de l'enregistrer dans HA", "Picco": "Pic", "alle": "à", "Media": "Moyenne", "Linea tratteggiata = consumo di fondo": "Pointillés = consommation de veille",
    "Costo giornaliero": "Coût journalier", "Consumo giornaliero": "Consommation journalière", "Storico non disponibile": "Historique indisponible", "Totale": "Total", "Media al giorno": "Moyenne par jour",
    "Calcolato con {p}": "Calculé à {p}", "Aurora Glass v3 · collegata a Home Assistant": "Aurora Glass v3 · connecté à Home Assistant",
    /* textes fixes de la page */
    "Stile": "Style", "Cambia tema chiaro/scuro": "Basculer thème clair/sombre", "Modalità modifica: tocca un pulsante per cambiargli immagine o GIF": "Mode édition : touchez un bouton pour changer son image ou GIF",
    "Fine": "Terminé", "Tocca scene e luci": "Touchez scènes et lumières", "Cambia mondo, effetti e ora": "Changer le monde, les effets et l'heure", "Modifica le immagini": "Modifier les images",
    "Simula intrusione": "Simuler une intrusion", "Casa": "Maison", "Lunedì 12 ottobre": "Lundi 12 octobre", "Buonasera, Alex": "Bonsoir, Alex", "Esterno": "Extérieur",
    "Apri i consumi": "Ouvrir l'énergie", "Consumo": "Puissance", "Aggiornamento in tempo reale": "Mise à jour en temps réel", "Scene rapide": "Scènes rapides", "un tocco, tutta la casa": "un geste, toute la maison",
    "Luci e stanze": "Lumières et pièces", "tocca l'immagine per accendere": "touchez l'image pour allumer", "tocca per accendere, tieni premuto per la luminosità": "touchez pour allumer, appui long pour la luminosité", "In casa 23 °C": "Intérieur 23 °C", "Temperatura desiderata": "Température souhaitée",
    "Abbassa": "Baisser", "Alza": "Monter", "Modalità": "Mode", "Alette verticali": "Volets verticaux", "Alette orizzontali": "Volets horizontaux", "Preset": "Préréglage",
    "Sicurezza": "Sécurité", "ALLARME — movimento rilevato in Ingresso": "ALARME — mouvement détecté dans l'Entrée", "Disattiva": "Désarmer", "Centrale allarme": "Centrale d'alarme",
    "Casa libera.": "Maison libre.", "Modalità allarme": "Mode d'alarme", "Fuori casa": "Absent", "Porte, finestre e cancello": "Portes, fenêtres et portail", "LIVE": "DIRECT",
    "Giardino": "Jardin", "Energia": "Énergie", "Potenza adesso": "Puissance actuelle", "Misura generale della casa": "Compteur général", "Andamento": "Évolution", "Periodo": "Période",
    "3 ore": "3 heures", "24 ore": "24 heures", "7 giorni": "7 jours", "Imposta la tariffa dell'energia": "Définir le tarif de l'énergie", "Tariffa": "Tarif", "ultimi 14 giorni": "14 derniers jours",
    "Unità": "Unité", "kWh": "kWh", "Elettrodomestici": "Appareils", "consumo adesso e oggi": "puissance actuelle et aujourd'hui",
    "Aurora Glass v3 · anteprima: non riflette dati reali di un impianto.": "Aurora Glass v3 · aperçu : ne reflète pas de données réelles.",
    "Navigazione": "Navigation", "Spegni tutto": "Tout éteindre", "Personalizza lo stile": "Personnaliser le style", "Chiudi": "Fermer", "Mondo": "Monde",
    "10 paesaggi animati, tutti con alba, giorno, tramonto e notte": "10 paysages animés, avec aube, jour, crépuscule et nuit",
    "Ora del giorno": "Heure du jour", "simula cielo e colori": "simuler le ciel et les couleurs", "Simula l'ora del giorno": "Simuler l'heure du jour", "Usa l'ora reale": "Utiliser l'heure réelle",
    "Meteo ed effetti": "Météo et effets", "si sovrappongono a qualsiasi mondo": "se superposent à n'importe quel monde", "Anche sullo sfondo della pagina": "Aussi en arrière-plan de la page",
    "Particelle dietro a tutte le card": "Particules derrière toutes les cartes", "Effetto su tutta la pagina": "Effet sur toute la page", "Sorpresa": "Surprise",
    "Cambia mondo ogni 30 secondi": "Changer de monde toutes les 30 secondes", "Una playlist di paesaggi": "Une playlist de paysages", "Cambia mondo automaticamente": "Changer de monde automatiquement",
    "Pulsanti": "Boutons", "Immagini e GIF": "Images et GIF", "Compatti": "Compacts", "Modifica le immagini dei pulsanti": "Modifier les images des boutons", "Ripristina tutto": "Tout réinitialiser",
    "Libreria": "Bibliothèque", "Puoi anche trascinare un file (PNG, JPG, GIF animata, WebP) sopra un riquadro. Le immagini scelte restano salvate in questo browser.": "Vous pouvez aussi glisser un fichier (PNG, JPG, GIF animé, WebP) sur un cadre. Les images choisies restent enregistrées dans ce navigateur.",
    "Ripristina originale": "Rétablir l'original", "Fatto": "Terminé", "Inserisci il codice": "Saisissez le code", "Codice allarme": "Code alarme", "Annulla": "Annuler", "Conferma": "Confirmer",
    "Costo dell'energia": "Coût de l'énergie", "Quanto paghi un kWh in bolletta": "Combien payez-vous le kWh sur votre facture", "Diminuisci": "Diminuer", "Prezzo in euro per kWh": "Prix par kWh",
    "€ / kWh": "€ / kWh", "Aumenta": "Augmenter", "Non lo so: calcolalo dalla bolletta": "Je ne sais pas : calculer depuis la facture", "Totale da pagare": "Total à payer", "es. 84,50": "ex. 84,50",
    "kWh consumati": "kWh consommés", "es. 210": "ex. 210",
    "Dividere il totale per i kWh include anche quota fissa, trasporto e imposte: è il costo reale di ogni kWh che consumi.": "Diviser le total par les kWh inclut abonnement, acheminement et taxes : c'est le coût réel de chaque kWh consommé.",
    "Salva tariffa": "Enregistrer le tarif",
    /* climat multi & infrarouge */
    "Climatizzatori": "Climatiseurs", "infrarossi": "infrarouge", "{n} climatizzatori": "{n} climatiseurs", "Ultimo comando: {m}": "Dernière commande : {m}",
    "ultimo comando": "dernière commande", "{n}: {t} °C": "{n} : {t} °C",
    "Comandato a infrarossi: Home Assistant ricorda l'ultimo comando inviato, ma non sa se il climatizzatore è davvero acceso. Se lo spegni col telecomando, qui lo stato resta quello di prima.": "Piloté par infrarouge : Home Assistant mémorise la dernière commande envoyée, mais ne sait pas si l'appareil est réellement allumé. Si vous l'éteignez à la télécommande, l'état affiché reste inchangé.",
    /* pièces et appareils */
    "Stanze e dispositivi": "Pièces et appareils", "Cosa mostra la plancia: vale su tutti i tablet e i telefoni": "Contenu du tableau de bord : s'applique à tous les téléphones et tablettes",
    "stanze, luci, sensori, clima ed energia": "pièces, lumières, capteurs, climat et énergie", "Sezioni": "Sections", "Salva": "Enregistrer", "Scegli": "Choisir",
    "Cerca per nome, stanza o entità": "Rechercher par nom, pièce ou entité", "Stanze": "Pièces", "Porte e finestre": "Portes et fenêtres", "Temperatura": "Température",
    "anche i relè e le prese che accendono una lampada": "y compris les relais et prises qui commandent une lampe", "anche le serrature": "y compris les serrures",
    "non trovata": "introuvable", "non disponibile": "indisponible", "acceso": "allumé", "spento": "éteint", "aperta": "ouverte", "chiusa": "fermée", "bloccata": "verrouillée",
    "sbloccata": "déverrouillée", "disattivato": "désarmée", "pronta": "en veille",
    "Sembra un elettrodomestico o una presa, non una luce": "Ressemble à un appareil ou une prise, pas à une lumière", "Togli {n}": "Retirer {n}", "Aggiungi": "Ajouter",
    "questa parte della plancia non compare": "cette partie du tableau de bord est masquée", "Cambia": "Changer", "Togli": "Retirer",
    "infrarossi: stato presunto": "infrarouge : état supposé", "si apre con questo": "affiché en premier", "Sposta su": "Monter", "Sposta giù": "Descendre",
    "Nessuno: questa parte della plancia non compare": "Aucun : cette partie du tableau de bord est masquée", "{n} luce": "{n} lumière", "{n} luci": "{n} lumières",
    "{n} sensore di movimento": "{n} capteur de mouvement", "{n} sensori di movimento": "{n} capteurs de mouvement", "{n} porta o finestra": "{n} porte ou fenêtre",
    "{n} porte e finestre": "{n} portes et fenêtres", "temperatura": "température",
    "Tocca una stanza per cambiare nome, immagine, luci e sensori. L'ordine qui è l'ordine nella plancia.": "Touchez une pièce pour modifier son nom, son image, ses lumières et capteurs. L'ordre ici correspond à celui du tableau de bord.",
    "Senza nome": "Sans nom", "da controllare": "à vérifier", "Elimina la stanza": "Supprimer la pièce", "Nome": "Nom", "area di Home Assistant: {n}": "pièce Home Assistant : {n}",
    "{n}: sembrano elettrodomestici o prese, non luci. Se è così toglili con la ×: compariranno tra gli elettrodomestici se aggiungi il loro sensore di potenza in Energia.": "{n} : ressemblent à des appareils ou prises, pas à des lumières. Retirez-les avec × : ils apparaîtront dans les appareils une fois leur capteur de puissance ajouté dans Énergie.",
    "Aggiungi una stanza": "Ajouter une pièce", "Con due o più climatizzatori nella plancia compare una riga per passare dall'uno all'altro.": "Avec deux climatiseurs ou plus, une barre permet de passer de l'un à l'autre.",
    "Aggiungi un climatizzatore": "Ajouter un climatiseur",
    "Quelli a infrarossi (SwitchBot, Broadlink…) non dicono a Home Assistant se sono accesi: la plancia mostra l’ultimo comando inviato. Se lo stesso climatizzatore ha anche un’integrazione vera (Panasonic, Daikin, LG…), scegli quella.": "Les modèles infrarouges (SwitchBot, Broadlink…) ne renvoient pas leur état réel à Home Assistant. Si l'appareil dispose aussi d'une vraie intégration (Panasonic, Daikin, LG…), choisissez celle-ci.",
    "Potenza di tutta la casa": "Puissance globale de la maison", "in W, attiva la vista Energia": "en W, active la vue Énergie", "Contatore di tutta la casa": "Compteur global de la maison",
    "in kWh, per oggi, mese, anno e storico": "en kWh, pour le jour, le mois, l'année et l'historique", "il sensore di potenza di ognuno: presa smart o relè": "le capteur de puissance de chacun : prise connectée ou relais",
    "Meteo": "Météo", "temperatura esterna in alto": "température extérieure en haut", "Telecamere": "Caméras",
    "Cosa accende ogni scena: tutte le altre luci della plancia si spengono. Puoi scegliere anche una scena o uno script di Home Assistant. Una scena vuota non compare.": "Ce que chaque scène allume : toutes les autres lumières s'éteignent. Vous pouvez aussi choisir une scène ou un script Home Assistant. Une scène vide est masquée.",
    "Buonanotte inserisce l'allarme notte": "Bonne nuit active l'alarme nuit", "Esco di casa inserisce l'allarme fuori casa": "Je sors active l'alarme absent",
    "Tocca ancora per eliminare": "Touchez encore pour supprimer", "Tocca ancora il cestino per eliminare «{n}»": "Touchez encore la corbeille pour supprimer « {n} »", "Nuova stanza": "Nouvelle pièce",
    "Tocca per aggiungere o togliere, poi Fatto": "Touchez pour ajouter ou retirer, puis Terminé", "Tocca quello giusto": "Touchez le bon élément", "già in {n}": "déjà dans {n}",
    "Ce ne sono altre: scrivi qualcosa per cercarle": "Il y en a d'autres : tapez pour rechercher", "Nessuna entità trovata": "Aucune entité trouvée",
    "Se esiste ma non compare, potrebbe essere disattivata: attivala in Impostazioni → Dispositivi e servizi → Entità.": "Si elle existe mais n'apparaît pas, elle est peut-être désactivée : activez-la dans Paramètres → Appareils et services → Entités.",
    "I sensori di System Monitor (CPU, memoria, temperatura, disco) nascono disattivati: per sceglierli qui attivali prima in Impostazioni → Dispositivi e servizi → System Monitor → entità.": "Les capteurs System Monitor (CPU, mémoire, température, disque) sont désactivés par défaut : activez-les d'abord dans Paramètres → Appareils et services → System Monitor.",
    "{n} scelta": "{n} sélectionné", "{n} scelte": "{n} sélectionnés",
    "Scarta le modifiche?": "Ignorer les modifications ?", "Hai modifiche non salvate: tocca di nuovo per scartarle": "Modifications non enregistrées : touchez encore pour les ignorer",
    "Dai un nome a ogni stanza": "Donnez un nom à chaque pièce", "Salvato: la plancia si aggiorna su tutti i dispositivi": "Enregistré : le tableau de bord se met à jour sur tous les appareils",
    "Non salvato: {e}": "Non enregistré : {e}", "Non riesco a leggere la configurazione: {e}": "Impossible de lire la configuration : {e}", "Stanze e dispositivi salvati": "Pièces et appareils enregistrés",
    "{n}: sembra un elettrodomestico o una presa, non una luce. Se è così toglilo con la ×: comparirà tra gli elettrodomestici se aggiungi il suo sensore di potenza in Energia.": "{n} : ressemble à un appareil ou une prise, pas à une lumière. Retirez-le avec × : il apparaîtra dans les appareils une fois son capteur de puissance ajouté dans Énergie.",
    "freddo": "froid", "caldo": "chaud", "deumidifica": "déshumidifier", "ventola": "ventilation", "automatico": "auto",
    "Guida e installazione": "Guide et installation", "Guida completa e installazione": "Guide complet et installation",
    /* robot, jardin, météo, serveur */
    "Taglia": "Tondre", "Taglia l'erba": "Tonte en cours", "In attesa": "En attente", "Robot di casa": "Robots de la maison", "Zona {n}: elettrovalvola": "Zone {n} : électrovanne", "Zona {n}: umidità terreno": "Zone {n} : humidité du sol", "sensore in %": "capteur en %", "es. irrigazione prato": "ex. arrosage pelouse",
    "Aggiungi tutti i robot che hai: aspirapolvere, lavapavimenti e tagliaerba. Con più di uno nella plancia compare una riga per passare dall'uno all'altro.": "Ajoutez tous vos robots : aspirateur, laveur et tondeuse. Avec plusieurs robots, une barre permet de basculer de l'un à l'autre.",
    "Robot Aspirapolvere": "Robot aspirateur", "In pulizia": "Nettoyage en cours", "In carica": "En charge", "In pausa": "En pause", "Alla base": "Sur sa base", "Ritorno alla base": "Retour à la base", "Pulisci": "Nettoyer", "Base": "Base", "Robot": "Robot",
    "Giardino & Irrigazione": "Jardin & Arrosage", "Zone smart": "Zones connectées", "Umidità suolo": "Humidité du sol", "Inattivo": "Inactif", "Irrigazione attiva": "Arrosage actif",
    "Stazione Meteo": "Station Météo", "Vento": "Vent", "Pioggia oggi": "Pluie aujourd'hui", "Indice UV": "Indice UV", "Pressione": "Pression", "Fulmini": "Foudre", "{n} colpi": "{n} impacts", "Ultimo fulmine a {d} km": "Dernier impact à {d} km", "Nessun fulmine recente": "Aucun impact récent",
    "Infrastruttura & Gruppo di Continuità": "Serveur & Onduleur (UPS)", "Server": "Serveur", "UPS": "Onduleur", "Alimentazione da rete": "Sur secteur", "Alimentazione a batteria": "Sur batterie", "Autonomia": "Autonomie", "Carico": "Charge",
    "Sanificazione": "Entretien", "Sanificazione consigliata": "Entretien recommandé", "{n} kWh questo mese": "{n} kWh ce mois-ci", "Sanificazione: {c}/{l}": "Entretien : {c}/{l}", "Cicli completati: {n}": "Cycles terminés : {n}",
    "Luce": "Lumière", "Sirena": "Sirène", "Icone MDI": "Icônes MDI", "Cronotermostato": "Thermostat", "Termostato": "Thermostat",
    /* 3.8.2 */
    "Scena personalizzata": "Scène personnalisée", "Stile clima: {s}": "Style climat : {s}", "Modello robot impostato: {m}": "Modèle robot défini : {m}", "Batteria": "Batterie",
    "Rientro alla base": "Retour à la base", "Errore": "Erreur", "Rete Online": "Secteur OK", "Su Batteria!": "Sur batterie !", "Tocca per azzerare il contatore": "Touchez pour remettre le compteur à zéro",
    "ripristinato": "réinitialisé", "Server & UPS": "Serveur & UPS", "Tipo / Modello di Robot": "Type / Modèle de robot", "es. vacuum.roborock_saros_10r": "ex. vacuum.roborock_saros_10r",
    "Sensore Vento": "Capteur de vent", "velocità vento km/h": "vitesse du vent km/h", "Sensore Pioggia": "Capteur de pluie", "pioggia mm o mm/h": "pluie mm ou mm/h", "indice raggi ultravioletti": "indice ultraviolet",
    "Pressione atmosferica": "Pression atmosphérique", "pressione in hPa": "pression en hPa", "Distanza fulmini": "Distance des éclairs", "km dal temporale": "km de l'orage", "Scariche fulmini": "Impacts de foudre", "numero colpi rilevati": "nombre d'impacts détectés",
    "Monitoraggio hardware del server Home Assistant (Mini PC) e del gruppo di continuità (UPS tramite NUT).": "Suivi matériel du serveur Home Assistant (Mini PC) et de l'onduleur (UPS via NUT).",
    "Server Home Assistant (Mini PC)": "Serveur Home Assistant (Mini PC)", "Utilizzo CPU": "Utilisation CPU", "percentuale %": "pourcentage %", "Memoria RAM": "Mémoire RAM", "Temperatura CPU": "Température CPU", "gradi °C": "degrés °C",
    "Utilizzo Disco": "Utilisation disque", "Gruppo di Continuità (UPS NUT)": "Onduleur (UPS NUT)", "Livello Batteria UPS": "Batterie onduleur", "Carico UPS": "Charge onduleur", "percentuale % o W": "pourcentage % ou W",
    "Autonomia Residua": "Autonomie restante", "minuti rimanenti": "minutes restantes", "Stato Linea UPS": "État ligne onduleur", "Online / Su batteria": "En ligne / Sur batterie", "Volt V": "Volts V",
    "Stile Clima & Riscaldamento": "Style Climat & Chauffage", "Modello Robot": "Modèle de robot", "Tagliaerba": "Tondeuse", "Pausa": "Pause", "Domani": "Demain", "Previsione meteo del giorno…": "Prévision météo du jour…",
    "Apri dettagli stazione meteo": "Ouvrir les détails de la station météo", "Comandi robot": "Commandes du robot", "Avvia o riprendi pulizia": "Démarrer ou reprendre le nettoyage", "Metti in pausa": "Mettre en pause", "Torna alla base di ricarica": "Retourner à la base de charge", "Carico W": "Charge W",
    /* 3.8.2 · alarme et autres centrales */
    "Armato · In casa": "Armée · Présent", "Porte e finestre sorvegliate mentre sei in casa.": "Portes et fenêtres surveillées pendant votre présence.", "Allarme in casa": "Alarme présent",
    "Armato · Vacanza": "Armée · Vacances", "Tutta la casa è sorvegliata finché sei via.": "Toute la maison est surveillée pendant votre absence.", "Allarme vacanza": "Alarme vacances",
    "Armato · Personalizzato": "Armée · Personnalisée", "Armato con le zone escluse che hai scelto.": "Armée avec les zones exclues choisies.", "Allarme personalizzato": "Alarme personnalisée",
    "In casa": "Présent", "Vacanza": "Vacances", "Standby": "Veille", "Telecamere giardino": "Caméras jardin", "Modalità telecamere e altre centrali": "Modes caméras et autres centrales",
    "i tasti seguono le modalità che la centrale sa fare: In casa, Notte, Fuori casa": "les boutons suivent les modes gérés par la centrale : Présent, Nuit, Absent",
    "es. Arlo, Blink: Fuori casa, In casa, Standby": "ex. Arlo, Blink : Absent, Présent, Veille",
    /* 3.8.2 · caméras */
    "Faretto": "Projecteur", "Faretto acceso": "Projecteur allumé", "Faretto spento": "Projecteur éteint", "Foto": "Photo", "Salva una foto": "Enregistrer une photo", "Batteria {p}": "Batterie {p}",
    "Tocca ancora Sirena per farla suonare": "Touchez encore Sirène pour la déclencher", "Nessuna immagine da salvare": "Aucune image à enregistrer", "Foto scaricata": "Photo téléchargée", "Scatto la foto…": "Prise de photo…",
    "Foto salvata in Media › aurora_glass": "Photo enregistrée dans Média › aurora_glass", "Foto salvata in Media › {f}": "Photo enregistrée dans Média › {f}", "Foto non salvata ({e}): la scarico dall'anteprima": "Photo non enregistrée ({e}) : téléchargement de l'aperçu",
    "Faretto, sirena e batteria di ogni telecamera vengono trovati da soli tra le entità dello stesso dispositivo. Il tasto Foto salva l'immagine in Media › aurora_glass.": "Projecteur, sirène et batterie de chaque caméra sont détectés automatiquement sur le même appareil. Le bouton Photo enregistre l'image dans Média › aurora_glass.",
    /* 3.8.2 · arrosage */
    "Zona": "Zone", "Zona Prato": "Zone Pelouse", "Zona Siepe": "Zone Haie", "Irriga": "Arroser", "Ferma l'irrigazione": "Arrêter l'arrosage", "In irrigazione": "Arrosage en cours", "In irrigazione · {t}": "Arrosage · {t}",
    /* 3.9.0 · volets et stores */
    "Tapparella salotto": "Volet salon", "Tenda camera": "Rideau chambre", "Si apre…": "Ouverture…", "Si chiude…": "Fermeture…",
    "Aperta · {p}%": "Ouvert · {p}%", "Aperto · {p}%": "Ouvert · {p}%", "Posizione di {n}": "Position de {n}",
    "Apri {n}": "Ouvrir {n}", "Ferma {n}": "Arrêter {n}", "Chiudi {n}": "Fermer {n}", "Ferma": "Arrêter",
    "Tapparelle e tende": "Volets et stores", "anche persiane, tende da sole e gruppi di tapparelle": "volets roulants, BSO, rideaux, stores et groupes de volets",
    "{n} tapparella": "{n} volet", "{n} tapparelle": "{n} volets",
    "Chiusura in corso: Home Assistant riprova finché la valvola non si chiude": "Fermeture en cours : Home Assistant réessaie jusqu'à fermeture de la vanne",
    "Non disponibile · da chiudere": "Indisponible · à fermer", "Chiusura in corso…": "Fermeture en cours…",
    "Irrigazione spenta": "Arrosage arrêté", "Durata": "Durée", "{n} min": "{n} min", "Durata dell'irrigazione in minuti": "Durée d'arrosage en minutes", "Umidità terreno": "Humidité du sol",
    "Irrigazione avviata: si ferma alle {t}": "Arrosage lancé : arrêt à {t}", "Irrigazione avviata: si ferma da sola alle {t}": "Arrosage lancé : arrêt automatique à {t}",
    "Irrigazione avviata: si ferma alle {t} se la plancia resta aperta": "Arrosage lancé : arrêt à {t} si le tableau de bord reste ouvert",
    "Nella plancia ogni zona ha un cursore con la durata: Home Assistant chiude l'elettrovalvola da solo allo scadere, anche con la plancia chiusa.": "Chaque zone dispose d'un curseur de durée : Home Assistant ferme l'électrovanne automatiquement à la fin, même tableau de bord fermé.",
    /* 3.8.2 · météo et station météo */
    "Temperatura esterna": "Température extérieure", "Umidità esterna": "Humidité extérieure", "Temperatura interna": "Température intérieure", "Umidità interna": "Humidité intérieure",
    "Raffica": "Rafale", "raffica massima km/h": "rafale max km/h", "colpi": "impacts", "All'esterno": "À l'extérieur", "Dentro casa": "À l'intérieur", "tocca un valore per lo storico": "touchez une valeur pour l'historique", "dati di esempio": "données d'exemple",
    "Apri i dati della stazione meteo": "Ouvrir la station météo", "Apri il meteo": "Ouvrir la météo", "Pomeriggio con nubi sparse e schiarite. Vento moderato e clima mite.": "Après-midi partiellement nuageux avec éclaircies. Vent modéré et temps doux.",
    "previsioni di oggi e domani e temperatura esterna in alto": "prévisions d'aujourd'hui et demain et température extérieure en haut", "Frase del meteo (AI)": "Résumé météo (IA)",
    "sensore, input_text o text con la frase da mostrare": "capteur, input_text ou text contenant la phrase à afficher", "Stazione Meteo (es. Ecowitt, Netatmo)": "Station Météo (ex. Ecowitt, Netatmo)",
    "si apre toccando la temperatura in alto": "s'ouvre en touchant la température en haut", "se c'è, sostituisce quella del servizio meteo": "si renseigné, remplace celle du service météo", "es. la console della stazione": "ex. la console de la station",
    /* 3.8.2 · batteries */
    "Batterie": "Batteries", "dalla più scarica": "du plus faible au plus chargé", "Mostra tutte": "Tout afficher", "Mostra tutte ({n})": "Tout afficher ({n})", "Mostra meno": "Afficher moins", "Scarica": "Faible", "OK": "OK",
    "{n} da cambiare": "{n} à remplacer", "{n} da cambiare o ricaricare": "{n} à remplacer ou recharger", "{n} dispositivi, dalla più scarica": "{n} appareils, du plus faible au plus chargé",
    "Sensore porta ingresso": "Capteur porte d'entrée", "Telecamera giardino": "Caméra jardin", "Sensore movimento": "Capteur de mouvement", "Termometro camera": "Thermomètre chambre", "Telecomando": "Télécommande",
    /* 3.8.2 · couleurs et effets */
    "Colori ed effetti": "Couleurs et effets", "Colori ed effetti di {n}": "Couleurs et effets de {n}", "Colore": "Couleur", "Scegli un altro colore": "Choisir une autre couleur", "Bianco": "Blanc",
    "Luminosità": "Luminosité", "Effetti": "Effets", "Altre impostazioni": "Plus de réglages", "Calda": "Chaud", "Naturale": "Neutre", "Fredda": "Froid",
    "Spenta: scegli un colore per accenderla": "Éteinte : choisissez une couleur pour l'allumer", "Colore impostato": "Couleur appliquée", "Bianco {n}": "Blanc : {n}", "Luminosità {p}%": "Luminosité {p}%", "Effetto: {n}": "Effet : {n}"
  };
  var DICT = { en: EN, fr: FR };

  function pick(lang) {
    var l = String(lang || "").toLowerCase();
    if (!l || l === "auto") l = (document.documentElement.lang || navigator.language || "it").toLowerCase();
    if (l.indexOf("it") === 0) return "it";
    if (l.indexOf("fr") === 0) return "fr";
    return "en";
  }

  g.AuroraI18n = {
    pick: pick,
    dict: DICT,
    make: function (lang) {
      var code = pick(lang), D = DICT[code] || null;
      function T(s, v) {
        var r = D && D[s] !== undefined ? D[s] : s;
        if (v) r = r.replace(/\{(\w+)\}/g, function (m, k) { return v[k] !== undefined && v[k] !== null ? v[k] : m; });
        return r;
      }
      T.lang = code;
      T.loc = code === "it" ? "it-IT" : code === "fr" ? "fr-FR" : "en-GB";
      T.dom = function (root) {
        if (!D) return;
        var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n, list = [];
        while ((n = w.nextNode())) list.push(n);
        list.forEach(function (t) {
          var p = t.parentNode && t.parentNode.nodeName;
          if (p === "STYLE" || p === "SCRIPT") return;
          var raw = t.nodeValue, key = raw.replace(/\s+/g, " ").trim();
          if (key && D[key] !== undefined) t.nodeValue = raw.replace(raw.trim(), D[key]);
        });
        var all = root.querySelectorAll ? root.querySelectorAll("[aria-label],[title],[placeholder]") : [];
        Array.prototype.forEach.call(all, function (e) {
          ["aria-label", "title", "placeholder"].forEach(function (a) { var v = e.getAttribute(a); if (v && D[v] !== undefined) e.setAttribute(a, D[v]); });
        });
      };
      return T;
    }
  };
})(window);
