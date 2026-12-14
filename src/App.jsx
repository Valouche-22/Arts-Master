import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import {
  X,
  Check,
  ArrowRight,
  RotateCcw,
  Sparkles,
  BookOpen,
  Eye,
  EyeOff,
  CheckCircle2,
  XCircle,
  Lightbulb,
  ChevronDown,
  ChevronUp,
  MessageCircle,
  Send,
  Loader2,
  HelpCircle,
  PenTool,
  Timer,
  RefreshCw,
  Key,
  Wifi,
  Share2,
  Download,
  Copy,
  ShieldCheck,
  Smartphone,
  Map,
  GraduationCap,
  Trash2,
  LayoutGrid,
  Play,
  Pause,
  Music,
  Repeat
} from 'lucide-react';

// ============================================================================
// 1. RÉFÉRENTIEL RIGOREUX DES 10 NATURES (TERMINOLOGIE MODERNE)
// ============================================================================

// ============================================================================
// LexiMaître — Données lexique (morphologie lexicale)
// Même schémas que GrammaMaître. Contenu fidèle au cours de Marie Camara
// (ISFEC Bretagne) et aux fiches 16 et 41.
// ============================================================================

// ============================================================================
// ArtiMaître — Données arts (arts plastiques, histoire des arts, musique)
// Mêmes schémas que GrammaMaître/LexiMaître. Parcours courts (~20 min),
// essentiels pour l'évaluation du 15 décembre 2026 (Hida /10, AP /15, Musique /15).
// Contenu fidèle aux cours ISFEC Bretagne et aux Digipads d'arts plastiques.
// ============================================================================
// ArtiMaître — Données arts (arts plastiques, histoire des arts, musique)
// Mêmes schémas que GrammaMaître/LexiMaître. Parcours courts (~20 min),
// essentiels pour l'évaluation du 15 décembre 2026 (Hida /10, AP /15, Musique /15).
// Contenu fidèle aux cours ISFEC Bretagne et aux Digipads d'arts plastiques.
// ============================================================================
// ArtiMaître — Données arts (arts plastiques, histoire des arts, musique)
// Mêmes schémas que GrammaMaître/LexiMaître. Parcours courts (~20 min),
// essentiels pour l'évaluation du 15 décembre 2026 (Hida /10, AP /15, Musique /15).
// Contenu fidèle aux cours ISFEC Bretagne et aux Digipads d'arts plastiques.
// ============================================================================
// ArtiMaître — Données arts (arts plastiques, histoire des arts, musique)
// Mêmes schémas que GrammaMaître/LexiMaître. Parcours courts (~20 min),
// essentiels pour l'évaluation du 15 décembre 2026 (Hida /10, AP /15, Musique /15).
// Contenu fidèle aux cours ISFEC Bretagne et aux Digipads d'arts plastiques.
// ============================================================================
// ArtiMaître — Données arts (arts plastiques, histoire des arts, musique)
// Mêmes schémas que GrammaMaître/LexiMaître. Parcours courts (~20 min),
// essentiels pour l'évaluation du 15 décembre 2026 (Hida /10, AP /15, Musique /15).
// Contenu fidèle aux cours ISFEC Bretagne et aux Digipads d'arts plastiques.
// ============================================================================
// ArtiMaître — Données arts (arts plastiques, histoire des arts, musique)
// Mêmes schémas que GrammaMaître/LexiMaître. Parcours courts (~20 min),
// essentiels pour l'évaluation du 15 décembre 2026 (Hida /10, AP /15, Musique /15).
// Contenu fidèle aux cours ISFEC Bretagne et aux Digipads d'arts plastiques.
// ============================================================================
// ArtiMaître — Données arts (arts plastiques, histoire des arts, musique)
// Mêmes schémas que GrammaMaître/LexiMaître. Parcours courts (~20 min),
// essentiels pour l'évaluation du 15 décembre 2026 (Hida /10, AP /15, Musique /15).
// Contenu fidèle aux cours ISFEC Bretagne et aux Digipads d'arts plastiques.
// ============================================================================
// ArtiMaître — Données arts (arts plastiques, histoire des arts, musique)
// Mêmes schémas que GrammaMaître/LexiMaître. Parcours courts (~20 min),
// essentiels pour l'évaluation du 15 décembre 2026 (Hida /10, AP /15, Musique /15).
// Contenu fidèle aux cours ISFEC Bretagne et aux Digipads d'arts plastiques.
// ============================================================================

const NATURES_SHEETS = [
  {
    "id": "ap_notions",
    "name": "Les 9 notions fondamentales",
    "shortName": "Notions",
    "category": "variable",
    "summary": "Espace, lumière, couleur, matière, support, corps, temps, outil, forme : le vocabulaire pour analyser une œuvre.",
    "pitfalls": "Ne récite pas seulement la liste : à l'évaluation, il faut reconnaître le champ lexical de chaque notion dans un document (Laura Soto, Eva Jospin, Paolo Uccello, production d'élève).",
        "cours": "Un vocabulaire pour analyser. Les arts plastiques rendent visible et tactile une intention en transformant la matière. Neuf notions fondamentales structurent leur vocabulaire : espace, lumière, couleur, matière, support, corps, temps, outil et forme, chacune avec son champ lexical.\n\nEspace et lumière. L'espace concerne organisation des éléments, taille, profondeur, cadrage, premier plan, arrière-plan et perspective ; on distingue espace de représentation, dans l'image, et espace de présentation, où l'œuvre est montrée. La lumière se décrit par clair-obscur, ombres, ombre portée et transparence, comme la forêt de nuit de La chasse de nuit de Paolo Uccello, vers 1470, lumière faible et ombres marquées.\n\nCouleur et matière. La couleur se lit dans nuances, gamme chromatique et dégradés, comme les verts et marrons d'une forêt. La matière concerne matériaux, texture, matérialité et relief : dans La Forêt d'Eva Jospin, 2012, carton découpé et bois en monochrome brun, elle devient le sujet.\n\nSupport, outil, forme, corps, temps. Le support reçoit la production (toile, bois, carnet, plaque de gel), l'outil est l'instrument du geste (pinceau, crayon, ciseau). La forme se décrit par contour, aplat, silhouette, ouverte ou fermée. Le corps renvoie au geste et à l'échelle, le temps à la durée, saison, météo et caractère éphémère, comme les feuilles de platane d'Andy Goldsworthy.\n\nÀ retenir. Reconnais le champ lexical de chaque notion dans un document (carnet de Laura Soto, carton d'Eva Jospin, tempera d'Uccello, production d'élève) et justifie avec les mots précis.",
"items": [
      {
        "title": "Espace / Lumière",
        "desc": "Organisation, profondeur, cadrage / clair-obscur, ombre, transparence",
        "words": "premier plan, arrière-plan, perspective, ombre portée",
        "example": "Uccello : la forêt de nuit, lumière faible et ombres"
      },
      {
        "title": "Couleur / Matière",
        "desc": "Nuances, gamme chromatique / texture, matérialité, relief",
        "words": "dégradé, nuances de verts, carton découpé, tempera",
        "example": "Eva Jospin : matière carton et bois, monochrome brun"
      },
      {
        "title": "Support / Outil",
        "desc": "Surface qui reçoit / instrument du geste",
        "words": "toile, bois, carnet, plaque de gel ; pinceau, crayon, ciseau",
        "example": "Laura Soto : carnet comme support d'expérimentation"
      },
      {
        "title": "Forme / Corps / Temps",
        "desc": "Contour, aplat, silhouette / geste, échelle / durée, éphémère, saison",
        "words": "forme ouverte/fermée, empreinte, installation in situ",
        "example": "Goldsworthy : feuilles de platane, œuvre éphémère"
      }
    ]
  },
  {
    "id": "ap_demarche",
    "name": "La démarche de création réflexive",
    "shortName": "Démarche",
    "category": "variable",
    "summary": "Projection → fabrication/création → recul → ajustement/évolution → restitution : créer en réfléchissant à ce qui se fait.",
    "pitfalls": "L'erreur et l'inattendu font partie de la démarche : on ajuste, on ne recommence pas forcément à zéro.",
        "cours": "Créer en réfléchissant. Une pratique artistique réflexive n'applique pas un plan tout fait : l'artiste projette une intention, se confronte à la matière, prend du recul, puis ajuste sa production avant de la présenter. Deux formulations complémentaires disent cette logique de projet : projection, création, ajustement, restitution ; projeter, fabriquer, prendre du recul, évoluer.\n\nProjeter puis fabriquer. La projection pose une première intention, par exemple par des croquis schématiques annotés, avant de passer à la fabrication proprement dite. La fabrication, ou création, confronte à la matière, ses procédés, gestes et outils : le carton d'Eva Jospin résiste, se découpe et s'assemble, et cette confrontation fait avancer l'œuvre, parfois autrement que prévu.\n\nRecul et évolution. Le recul est une pause réflexive : s'éloigner, observer, analyser ce qui se fait, verbaliser ce qui fonctionne ou non. La phase évolutive, l'ajustement, change de direction, affine ou continue. L'erreur et l'inattendu font partie de la démarche : on ajuste sans recommencer à zéro, et laisser la parole à l'erreur du manuel ouvre des pistes nouvelles.\n\nRestituer. La restitution présente la production, par exemple exposée avec sa légende. Exemple vécu : transformer un dessin d'observation du carnet, image plate en deux dimensions, en volume agrandi en scotch kraft et papier journal.\n\nÀ retenir. Projection, fabrication au contact de la matière, recul, ajustement, restitution : réfléchir en créant, faire de l'erreur une ressource, dans les deux formulations du cours.",
"items": [
      {
        "title": "Projection",
        "desc": "Projeter une première intention, croquis schématiques",
        "words": "intention, croquis, projet",
        "example": "Dessiner l'idée avant de fabriquer"
      },
      {
        "title": "Fabrication / Création",
        "desc": "Se confronter à la réalité de la matière",
        "words": "matière, procédé, geste, outil",
        "example": "Le carton d'Eva Jospin résiste, se découpe, s'assemble"
      },
      {
        "title": "Recul",
        "desc": "Pause pour observer et analyser ce qui se fait",
        "words": "observer, analyser, verbaliser",
        "example": "S'éloigner, regarder, dire ce qui fonctionne"
      },
      {
        "title": "Ajustement / Restitution",
        "desc": "Changer de direction, affiner, puis présenter",
        "words": "ajuster, affiner, exposer, légender",
        "example": "Présenter l'œuvre avec sa légende"
      }
    ]
  },
  {
    "id": "ap_carnet",
    "name": "Le carnet de croquis",
    "shortName": "Carnet",
    "category": "variable",
    "summary": "Observer et dessiner, puis explorer et expérimenter : le carnet comme lieu de recherche, entre forêt et classe.",
    "pitfalls": "Dessin d'imagination ≠ dessin d'observation : l'un puise dans les souvenirs, l'autre fait des allers-retours constants entre le paysage et la page.",
        "cours": "Observer et dessiner. Le carnet de croquis relie l'extérieur, la forêt, et la classe. Sa première fonction est d'observer et de dessiner : le dessin d'observation aide à comprendre le monde et éduque regard et main, comme le carnet de voyage en Afrique du Nord d'Eugène Delacroix, en 1832.\n\nExplorer et expérimenter. Sa deuxième fonction est d'explorer et d'expérimenter formes, couleurs et matières en diversifiant procédés et outils. Empreinte, collage, frottage et dégradé y ont leur place, comme dans le Carnet de matières de Laura Soto, expérimentation sur les matières assemblées.\n\nDessin d'imagination. En classe, sans modèle visuel direct, il puise dans souvenirs, connaissances et émotions. Le regard y est idéalisé, presque parfait : arbres bien rangés, sapins aux épines coiffées. Formes figuratives, nettes et fermées, détachées du fond, lignes continues, tracé fin et sûr.\n\nDessin d'observation. En immersion dans la forêt, les pieds dans la rosée, debout, dans le froid, il cherche une image réaliste, la forêt telle qu'elle apparaît, non telle qu'on la voudrait, par des allers-retours constants entre carnet et paysage. Formes souvent ouvertes, lignes fines, discontinues, hachurées, sinueuses, nuances de gris selon la pression du crayon : un trait qui cherche.\n\nÀ retenir. Observer et dessiner, explorer et expérimenter. Imagination sans modèle, formes fermées ; observation d'après nature, trait hésitant. Grande marge d'erreur, mais apprentissage du regard.",
"items": [
      {
        "title": "Observer et dessiner",
        "desc": "Dessin d'observation, éducation du regard et de la main",
        "words": "croquis, trait qui cherche, formes ouvertes",
        "example": "Delacroix, carnet de voyage en Afrique du Nord, 1832"
      },
      {
        "title": "Explorer et expérimenter",
        "desc": "Matières, couleurs, formes, procédés variés",
        "words": "empreinte, collage, frottage, dégradé",
        "example": "Laura Soto, Carnet de matières"
      },
      {
        "title": "Dessin d'imagination",
        "desc": "Sans modèle direct, forêt idéalisée",
        "words": "souvenirs, formes fermées, lignes nettes",
        "example": "Arbres bien rangés, sapins coiffés"
      },
      {
        "title": "Dessin d'observation",
        "desc": "D'après nature, tentative réaliste, marge d'erreur",
        "words": "allers-retours, lignes discontinues, nuances de gris",
        "example": "Pieds dans la rosée, carnet en forêt"
      }
    ]
  },
  {
    "id": "ap_landart",
    "name": "Land Art et sortir du carnet",
    "shortName": "Land Art",
    "category": "invariable",
    "summary": "Créer in situ, avec les matériaux de la nature, du dessin au volume : Smithson, Goldsworthy.",
    "pitfalls": "Le Land Art n'est pas seulement « de l'art dans la nature » : l'œuvre est produite dans le lieu, avec ses matériaux, souvent éphémère.",
        "cours": "Sortir du carnet. Après le carnet, la pratique sort du cadre de la feuille vers d'autres espaces, dans une logique de projet. Dessiner avec la matière, c'est créer dans la forêt, avec la forêt, uniquement avec les matériaux et outils de l'environnement naturel : le sol devient page blanche, une souche socle, partie intégrante de la production.\n\nDéfinition du Land Art. Le Land Art est une pratique artistique in situ, produite dans le lieu même, avec ses matériaux naturels, le paysage servant de support. Ce n'est pas de l'art simplement placé dans la nature : l'œuvre naît du lieu et de ses conditions, souvent éphémère, vouée à se transformer avec temps, météo et saisons.\n\nSmithson et Goldsworthy. Robert Smithson réalise Spiral Jetty en 1970, dans l'Utah : spirale monumentale avançant dans le lac, le paysage devient la matière de l'œuvre. Andy Goldsworthy, à une tout autre échelle, borde les racines d'un platane de feuilles de platane en dégradé de couleurs, en 2013, dans le Hampshire : œuvre fragile et éphémère.\n\nDu dessin au volume. Sortir du carnet, c'est aussi passer du bi-dimensionnel au tri-dimensionnel, du dessin au volume, en se confrontant à la matérialité des matériaux et à leur logique de mise en forme, dans un projet réflexif, de la projection à la restitution, en laissant la parole à l'erreur et à l'inattendu du manuel.\n\nÀ retenir. Pratique in situ, matériaux naturels, paysage comme support, souvent éphémère. Smithson, 1970, monumental ; Goldsworthy, 2013, délicat.",
"items": [
      {
        "title": "Définition",
        "desc": "Pratique artistique in situ, matériaux naturels, paysage comme support",
        "words": "in situ, éphémère, matériaux naturels, paysage",
        "example": "Feuilles de platane bordant les racines d'un platane"
      },
      {
        "title": "Robert Smithson",
        "desc": "Spiral Jetty, 1970, Utah",
        "words": "spirale, lac, échelle monumentale",
        "example": "Spiral Jetty, 1970"
      },
      {
        "title": "Andy Goldsworthy",
        "desc": "Feuilles de platane, 2013, Hampshire",
        "words": "feuilles, racines, dégradé de couleurs, éphémère",
        "example": "Sycamore leaves edging the roots of a sycamore tree, 2013"
      },
      {
        "title": "Du dessin au volume",
        "desc": "Passer du bi-dimensionnel au tri-dimensionnel",
        "words": "volume, installation, matérialité, erreur, inattendu",
        "example": "Manipuler, assembler, laisser parler l'erreur"
      }
    ]
  },
  {
    "id": "ap_cycles",
    "name": "Les arts plastiques à l'école, cycles 1 à 3",
    "shortName": "Cycles",
    "category": "invariable",
    "summary": "Faire, parler, ouvrir : une progression de l'exploration sensible à la posture réflexive.",
    "pitfalls": "Cycle 1 : pas de recherche de maîtrise technique. La verbalisation devient centrale au cycle 2, la rencontre avec les œuvres s'articule pleinement au cycle 3.",
        "cours": "Faire, parler, ouvrir. Trois axes s'articulent à chaque cycle. Faire : entrer dans une démarche de création en expérimentant des procédés de mise en forme. Parler : mettre des mots sur ses émotions et intentions, dans sa démarche et celle des autres. Ouvrir : découvrir différentes pratiques artistiques et leurs modes de présentation au public.\n\nCycle 1 : explorer. À l'école maternelle, l'entrée se fait par l'exploration sensible et l'expression personnelle, sans recherche de maîtrise technique : explorer la trace avec les mains ou des outils non conventionnels sur des supports variés, expérimenter la matière en frottant, tapotant, étalant ou pressant la peinture, modeler une matière malléable en formes libres, sans consigne de résultat.\n\nCycle 2 : choisir et verbaliser. En CP, CE1 et CE2, premiers choix plastiques intentionnels et verbalisation centrale. Une consigne simple, produire des traces variées avec peu d'outils ou de couleurs, amène l'élève à choisir ; un projet plastique court relève d'une démarche de projet naissante. L'élève décrit sa production et celle des autres : gestes, couleurs, formes, outils.\n\nCycle 3 : approfondir et rencontrer. En CM1, CM2 et sixième, pratique plastique, verbalisation et rencontre avec les œuvres s'articulent pleinement. L'élève conçoit une production répondant à une intention claire (transformer, représenter, détourner, organiser l'espace), mène un projet plus long avec recherche, essais et choix, puis analyse sa production et celle de ses pairs en justifiant ses choix.\n\nÀ retenir. Exploration sensible, puis choix et verbalisation, puis approfondissement et rencontre des œuvres.",
"items": [
      {
        "title": "Trois axes",
        "desc": "Faire, parler, ouvrir",
        "words": "produire, verbaliser, découvrir des œuvres",
        "example": "Articuler les trois axes à chaque cycle"
      },
      {
        "title": "Cycle 1",
        "desc": "Exploration sensible, expression personnelle",
        "words": "trace, matière, geste, supports variés",
        "example": "Peindre avec les mains, modeler sans consigne de résultat"
      },
      {
        "title": "Cycle 2",
        "desc": "Premiers choix plastiques intentionnels, verbalisation centrale",
        "words": "choix, contrainte simple, décrire sa production",
        "example": "Produire des traces variées avec peu d'outils ou de couleurs"
      },
      {
        "title": "Cycle 3",
        "desc": "Approfondissement pratique et réflexion, rencontre avec les œuvres",
        "words": "intention, projet long, analyser, justifier",
        "example": "Transformer, représenter, détourner, organiser l'espace"
      }
    ]
  },
  {
    "id": "ap_legende",
    "name": "Légender une œuvre",
    "shortName": "Légende",
    "category": "invariable",
    "summary": "Artiste, titre en italique, date, critères techniques, dimensions, lieu de conservation.",
    "pitfalls": "Le cartel n'est pas la légende : le cartel est l'objet matériel (plaque, étiquette) qui porte la légende à côté de l'œuvre.",
        "cours": "Des règles précises. Les légendes obéissent à des règles précises et l'ordre des indications ne doit pas être modifié. Ne confonds pas légende et cartel, l'objet matériel (plaque, étiquette, cartouche, inscription murale) qui porte la légende, à côté de l'œuvre.\n\nArtiste, titre, date. D'abord le prénom suivi du nom de l'artiste, ou Anonyme s'il est inconnu. Ensuite le titre, toujours en italique et débutant par une majuscule ; sans titre, on inscrit généralement Sans titre. Puis la date : une année, un intervalle si la production a duré plus d'un an, ou vers 1470 si elle est approximative.\n\nCritères techniques et dimensions. Suivent les critères techniques, souvent en trois composantes : le médium, matériaux de l'élaboration (tempera, acrylique) ; le support, matériau sur lequel repose l'œuvre (papier, toile, panneau de bois) ; la technique, méthode définie par des matériaux et outils particuliers, Techniques mixtes si plusieurs sont employées. Les dimensions s'indiquent hauteur, largeur, profondeur, suivi de l'unité.\n\nLieu et présentation. La légende se termine par le lieu de conservation et la ville, ou le lieu où l'œuvre est visible, les indications séparées par des virgules et suivies d'un point : Eva Jospin, La Forêt, 2012, carton et bois, 250 x 360 cm, Musée de la chasse et de la nature, Paris ; Paolo Uccello, La chasse de nuit, vers 1470, tempera sur bois, 65 x 165 cm, Ashmolean Museum, Oxford.\n\nÀ retenir. Artiste, titre en italique, date, critères techniques, dimensions, lieu. Légende : le texte ; cartel : l'objet qui la porte.",
"items": [
      {
        "title": "Ordre de la légende",
        "desc": "Artiste → titre → date → technique → dimensions → lieu",
        "words": "virgules, point final, titre en italique",
        "example": "Eva Jospin, La Forêt, 2012, carton et bois, 250 x 360 cm, Paris"
      },
      {
        "title": "Critères techniques",
        "desc": "Médium, support, technique",
        "words": "tempera sur bois, carton et bois, techniques mixtes",
        "example": "Paolo Uccello, La chasse de nuit, vers 1470, tempera sur bois"
      },
      {
        "title": "Dimensions",
        "desc": "Hauteur x largeur x profondeur, avec unité",
        "words": "65 x 165 cm, 250 x 360 cm",
        "example": "La chasse de nuit : 65 x 165 cm, Ashmolean Museum, Oxford"
      },
      {
        "title": "Sans titre / Anonyme",
        "desc": "Conventions quand l'information manque",
        "words": "Sans titre, Anonyme, vers 1470",
        "example": "Date approximative : « vers 1470 »"
      }
    ]
  }
];

const CLASSIC_PITFALLS_MEMO = [
  {
    "word": "plastikos",
    "caseA": "Grec : « qui concerne l'art de modeler », donner une forme à une matière malléable",
    "caseB": "Pas « plastique » au sens du matériau synthétique"
  },
  {
    "word": "dessin d'imagination / d'observation",
    "caseA": "Imagination : sans modèle, forêt idéalisée, formes fermées et nettes",
    "caseB": "Observation : allers-retours paysage/page, formes ouvertes, trait qui cherche"
  },
  {
    "word": "Land Art",
    "caseA": "Œuvre in situ, matériaux naturels, souvent éphémère (Goldsworthy)",
    "caseB": "Pas une simple image de nature accrochée en galerie"
  },
  {
    "word": "cartel / légende",
    "caseA": "Cartel : objet matériel à côté de l'œuvre",
    "caseB": "Légende : texte rédigé selon des règles précises"
  },
  {
    "word": "cycle 1 / cycle 3",
    "caseA": "C1 : exploration sensible, sans maîtrise technique visée",
    "caseB": "C3 : intention, projet, analyse, rencontre avec les œuvres"
  },
  {
    "word": "faire / parler / ouvrir",
    "caseA": "Faire : produire ; Parler : verbaliser émotions et intentions",
    "caseB": "Ouvrir : découvrir pratiques, structures de diffusion, présentation"
  },
  {
    "word": "erreur / inattendu",
    "caseA": "Ressource de la démarche : on ajuste après le recul",
    "caseB": "Pas un échec à effacer systématiquement"
  },
  {
    "word": "bi-dimensionnel / tri-dimensionnel",
    "caseA": "2D : dessin, peinture sur support plan",
    "caseB": "3D : volume, installation, sculpture, espace occupé"
  }
];

const STEPS_DATA = [
  {
    "id": 1,
    "title": "Les arts plastiques, c'est quoi ?",
    "subtitle": "Définition, pratiques et thème du semestre",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 1",
        "title": "Rendre visible une intention",
        "body": "Les arts plastiques rendent une intention visible : on transforme une matière pour montrer une idée, une émotion ou un concept.\n\n• Intention : l'idée, l'émotion ou le concept à rendre visible et tactile.\n• Transformation : on agit sur une matière pour lui donner une forme.\n• Plastikos (grec) : l'art de modeler, donner une forme à une matière malléable.\n• Thème du semestre : « L'art et la nature : la forêt ».\n\nÀ retenir : intention + matière transformée = intention rendue visible et tactile.",
        "tip": "Une intention, une matière, une transformation."
      },
      {
        "type": "qcm",
        "natureId": "ap_notions",
        "prompt": "Plastikos, en grec ancien, signifie...",
        "options": [
          "Le matériau synthétique",
          "Qui concerne l'art de modeler",
          "La peinture sur toile"
        ],
        "answer": 1,
        "hint": "Pense au modelage.",
        "explanationRight": "Exact ! Donner une forme à une matière malléable.",
        "explanationWrong": "Pas le plastique industriel : plastikos renvoie au modelage.",
        "testTip": "plastikos = modeler."
      },
      {
        "type": "qcm",
        "natureId": "ap_notions",
        "prompt": "Le thème du semestre est...",
        "options": [
          "L'art et la ville",
          "L'art et la nature : la forêt",
          "L'art et le corps"
        ],
        "answer": 1,
        "hint": "Carnet, Land Art...",
        "explanationRight": "Exact ! Tout le semestre tourne autour de la forêt.",
        "explanationWrong": "Carnet en forêt, Land Art : le thème est la forêt.",
        "testTip": "Semestre = forêt."
      },
      {
        "type": "clickword",
        "natureId": "ap_notions",
        "prompt": "Clique sur la pratique qui occupe l'espace réel en trois dimensions :",
        "tokens": [
          "Dessin",
          "Installation",
          "Photographie",
          "Peinture"
        ],
        "correctIndex": 1,
        "hint": "Cherche celle qui occupe l'espace.",
        "explanationRight": "Bien vu ! L'installation occupe l'espace réel.",
        "explanationWrong": "Dessin, peinture, photo : image sur support plan. L'installation occupe l'espace.",
        "testTip": "Installation = espace occupé."
      },
      {
        "type": "qcm",
        "natureId": "ap_notions",
        "prompt": "Laquelle est une pratique des arts plastiques ?",
        "options": [
          "La sculpture",
          "Le calcul mental",
          "La conjugaison"
        ],
        "answer": 0,
        "hint": "On transforme une matière.",
        "explanationRight": "Exact ! Sculpture, comme dessin, peinture, collage, assemblage.",
        "explanationWrong": "Seule la sculpture transforme une matière pour rendre une intention visible.",
        "testTip": "Sculpture = pratique."
      },
      {
        "type": "duel",
        "natureId": "ap_notions",
        "word": "intention",
        "sentenceA": "L'élève copie un modèle sans rien changer, pour s'entraîner au geste.",
        "sentenceB": "L'élève transforme des feuilles ramassées pour évoquer un nid.",
        "prompt": "Dans quelle phrase une intention est-elle rendue visible par transformation ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 1,
        "hint": "Cherche l'idée rendue visible.",
        "explanationRight": "Exact ! Une intention (le nid) rendue visible en transformant la matière.",
        "explanationWrong": "Copier sans transformer ne rend pas une intention personnelle visible.",
        "testTip": "Intention + transformation."
      },
      {
        "type": "axes",
        "natureId": "ap_notions",
        "sentence": "Dessin au crayon ; installation de branches dans la cour",
        "prompt": "Classe chaque pratique :",
        "axes": [
          {
            "label": "Dessin au crayon",
            "options": [
              "Sur support plan",
              "Dans l'espace réel"
            ],
            "answer": 0
          },
          {
            "label": "Installation de branches",
            "options": [
              "Sur support plan",
              "Dans l'espace réel"
            ],
            "answer": 1
          }
        ],
        "hint": "Plan contre espace.",
        "explanationRight": "Parfait ! Le dessin est sur un support plan, l'installation occupe l'espace.",
        "explanationWrong": "Dessin = plan ; installation = espace réel.",
        "testTip": "Plan / espace."
      },
      {
        "type": "ardoise",
        "natureId": "ap_notions",
        "title": "Ardoise — Définition",
        "prompt": "Écris de mémoire, en 3 points : 1) la définition des arts plastiques ; 2) le sens de plastikos ; 3) le thème du semestre.",
        "checklist": [
          "1) Pratiques qui rendent visible et tactile une intention (idée, émotion, concept) par transformation",
          "2) Plastikos : art de modeler, donner une forme à une matière malléable",
          "3) Thème : « L'art et la nature : la forêt »"
        ],
        "tip": "Page blanche : écris d'abord, vérifie ensuite. Indice : une intention, une matière, une transformation."
      }
    ]
  },
  {
    "id": 2,
    "title": "Les 9 notions fondamentales",
    "subtitle": "Le vocabulaire pour analyser une œuvre",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 2",
        "title": "9 notions à reconnaître",
        "body": "Neuf notions forment le vocabulaire pour analyser une œuvre : chacune se reconnaît à son champ lexical.\n\n• Espace, lumière, couleur\n• Matière, support, corps\n• Temps, outil, forme\n\n• Forme → ligne, contour, cadre.\n• Matière → texture, relief. Ex. : le carton et le bois de La Forêt d'Eva Jospin.\n• Couleur → nuances, dégradé.\n\nÀ retenir : à l'évaluation, reconnais la notion grâce à ses mots, dans le document.",
        "tip": "À l'évaluation, reconnais-les dans un document."
      },
      {
        "type": "qcm",
        "natureId": "ap_notions",
        "prompt": "Laquelle n'est PAS une des 9 notions ?",
        "options": [
          "La matière",
          "Le support",
          "La perspective"
        ],
        "answer": 2,
        "hint": "Elle relève d'une notion plus large.",
        "explanationRight": "Exact ! La perspective relève de l'espace.",
        "explanationWrong": "Les 9 notions ne contiennent pas la perspective, qui relève de l'espace.",
        "testTip": "9 notions, pas une de plus."
      },
      {
        "type": "qcm",
        "natureId": "ap_notions",
        "prompt": "« Carton et bois » dans La Forêt d'Eva Jospin, c'est la notion de...",
        "options": [
          "Matière",
          "Corps",
          "Temps"
        ],
        "answer": 0,
        "hint": "De quoi l'œuvre est-elle faite ?",
        "explanationRight": "Exact ! Les matériaux, leur texture, font l'effet de forêt.",
        "explanationWrong": "Carton et bois sont les matériaux : notion de matière.",
        "testTip": "Carton/bois = matière.",
        "image": "eva-jospin.jpg",
        "imageAlt": "La Forêt d'Eva Jospin, carton et bois"
      },
      {
        "type": "clickword",
        "natureId": "ap_notions",
        "prompt": "Clique sur le mot du champ lexical de la FORME :",
        "tokens": [
          "Nuance",
          "Contour",
          "Texture",
          "Ombre"
        ],
        "correctIndex": 1,
        "hint": "Forme : ligne, cadre...",
        "explanationRight": "Bien vu ! Contour, ligne, aplat, cadre : c'est la forme.",
        "explanationWrong": "Nuance = couleur, texture = matière, ombre = lumière. Contour = forme.",
        "testTip": "Contour = forme."
      },
      {
        "type": "axes",
        "natureId": "ap_notions",
        "sentence": "Feuilles de platane bordant des racines, œuvre éphémère en forêt",
        "prompt": "Quelles notions sont en jeu ?",
        "axes": [
          {
            "label": "« Éphémère » renvoie à...",
            "options": [
              "Le temps",
              "L'outil"
            ],
            "answer": 0
          },
          {
            "label": "« Feuilles de platane » renvoie à...",
            "options": [
              "Le support",
              "La matière"
            ],
            "answer": 1
          }
        ],
        "hint": "Durée contre matériau.",
        "explanationRight": "Parfait ! Éphémère = temps, feuilles = matière.",
        "explanationWrong": "Éphémère parle de durée (temps), les feuilles sont le matériau (matière).",
        "testTip": "Temps / matière."
      },
      {
        "type": "qcm",
        "natureId": "ap_notions",
        "prompt": "La toile, le bois ou le carnet qui reçoit l'œuvre, c'est...",
        "options": [
          "L'outil",
          "Le support",
          "La forme"
        ],
        "answer": 1,
        "hint": "Surface qui reçoit.",
        "explanationRight": "Exact ! Le support est la surface qui reçoit l'œuvre.",
        "explanationWrong": "L'outil est l'instrument du geste ; la surface qui reçoit est le support.",
        "testTip": "Support = surface."
      },
      {
        "type": "duel",
        "natureId": "ap_notions",
        "word": "lumière",
        "sentenceA": "La forêt de nuit d'Uccello joue sur l'ombre et la lumière faible.",
        "sentenceB": "Les feuilles d'automne offrent un dégradé de verts et de marrons.",
        "prompt": "Dans quelle phrase la notion de LUMIÈRE est-elle centrale ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Ombre contre dégradé.",
        "explanationRight": "Exact ! Ombre et lumière faible : notion de lumière.",
        "explanationWrong": "Le dégradé de verts et marrons relève de la couleur.",
        "testTip": "Ombre = lumière."
      },
      {
        "type": "ardoise",
        "natureId": "ap_notions",
        "title": "Ardoise — Les 9 notions",
        "prompt": "Écris de mémoire, en 3 points : 1) les 9 notions ; 2) deux mots du champ lexical de la forme ; 3) deux mots du champ lexical de la matière.",
        "checklist": [
          "1) Espace, lumière, couleur, matière, support, corps, temps, outil, forme",
          "2) Forme : deux mots parmi ligne, contour, cadre",
          "3) Matière : texture, relief"
        ],
        "tip": "Page blanche : écris d'abord, vérifie ensuite. Indice : regroupe les 9 notions par trois."
      }
    ]
  },
  {
    "id": 3,
    "title": "La démarche de création réflexive",
    "subtitle": "Projeter, fabriquer, prendre du recul, ajuster",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 3",
        "title": "Créer en réfléchissant",
        "body": "Créer, c'est réfléchir en faisant : la démarche avance par phases qui peuvent se répéter.\n\n• 1. Projection : première intention, croquis schématiques.\n• 2. Fabrication : confrontation à la matière.\n• 3. Recul : pause, observer, analyser.\n• 4. Phase évolutive : changer de direction, affiner.\n\nLa même démarche, dite en logique de projet :\nProjection → Création → Ajustement(s) → Restitution.\n\nÀ retenir : l'erreur et l'inattendu sont des ressources ; on ajuste, sans recommencer à zéro.",
        "tip": "L'erreur et l'inattendu sont des ressources."
      },
      {
        "type": "qcm",
        "natureId": "ap_demarche",
        "prompt": "La première phase de la démarche réflexive est...",
        "options": [
          "La fabrication",
          "La projection",
          "La restitution"
        ],
        "answer": 1,
        "hint": "Avant de fabriquer, on...",
        "explanationRight": "Exact ! Projeter une première intention.",
        "explanationWrong": "On commence par projeter, puis fabriquer, recul, ajuster.",
        "testTip": "Projection d'abord."
      },
      {
        "type": "qcm",
        "natureId": "ap_demarche",
        "prompt": "La phase de recul consiste à...",
        "options": [
          "Exposer l'œuvre finie",
          "Observer et analyser ce qui se fait",
          "Choisir les matériaux"
        ],
        "answer": 1,
        "hint": "Recul = distance.",
        "explanationRight": "Exact ! Observer, analyser, puis ajuster ou continuer.",
        "explanationWrong": "Le recul est un temps d'observation au cœur de la création.",
        "testTip": "Recul = observer/analyser."
      },
      {
        "type": "clickword",
        "natureId": "ap_demarche",
        "prompt": "Clique sur ce qui relève de la PROJECTION :",
        "tokens": [
          "Croquis schématique de l'idée",
          "Exposition de l'œuvre",
          "Pause d'observation"
        ],
        "correctIndex": 0,
        "hint": "Avant la matière.",
        "explanationRight": "Bien vu ! Le croquis schématique projette l'intention.",
        "explanationWrong": "Exposer = restitution, pause = recul. Le croquis = projection.",
        "testTip": "Croquis = projection."
      },
      {
        "type": "qcm",
        "natureId": "ap_demarche",
        "prompt": "Dans la logique de projet, après la création vient...",
        "options": [
          "La projection",
          "L'ajustement",
          "Le choix du thème"
        ],
        "answer": 1,
        "hint": "Projection → Création → ...",
        "explanationRight": "Exact ! Projection → Création → Ajustement(s) → Restitution.",
        "explanationWrong": "L'ordre du cours : projection, création, ajustement, restitution.",
        "testTip": "Après création : ajustement."
      },
      {
        "type": "duel",
        "natureId": "ap_demarche",
        "word": "ajustement",
        "sentenceA": "Le carton se déchire : l'élève recommence tout à zéro, à l'identique.",
        "sentenceB": "Le carton se déchire : l'élève en fait une ouverture de lumière dans sa forêt.",
        "prompt": "Dans quelle phrase l'erreur devient-elle une ressource ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 1,
        "hint": "L'inattendu guide la suite.",
        "explanationRight": "Exact ! L'erreur est intégrée : c'est la phase évolutive, l'ajustement.",
        "explanationWrong": "Recommencer à l'identique ignore l'inattendu au lieu de s'en servir.",
        "testTip": "Erreur = ressource."
      },
      {
        "type": "axes",
        "natureId": "ap_demarche",
        "sentence": "Dessiner l'idée ; présenter l'œuvre avec sa légende",
        "prompt": "Place chaque moment :",
        "axes": [
          {
            "label": "Dessiner l'idée",
            "options": [
              "Projection",
              "Restitution"
            ],
            "answer": 0
          },
          {
            "label": "Présenter l'œuvre",
            "options": [
              "Projection",
              "Restitution"
            ],
            "answer": 1
          }
        ],
        "hint": "Début contre fin.",
        "explanationRight": "Parfait ! Projection au départ, restitution à la fin.",
        "explanationWrong": "Dessiner l'idée = projection ; présenter = restitution.",
        "testTip": "Projection / restitution."
      },
      {
        "type": "ardoise",
        "natureId": "ap_demarche",
        "title": "Ardoise — Démarche",
        "prompt": "Écris de mémoire, en 3 points : 1) les 4 phases de la démarche réflexive, dans l'ordre ; 2) la logique de projet, en 4 mots ; 3) ce qu'on fait de l'erreur et de l'inattendu.",
        "checklist": [
          "1) Projection, fabrication, recul, phase évolutive",
          "2) Projection → Création → Ajustement(s) → Restitution",
          "3) Erreur et inattendu : des ressources, on ajuste sans recommencer à zéro"
        ],
        "tip": "Page blanche : écris d'abord, vérifie ensuite. Indice : projeter, fabriquer, reculer, ajuster."
      }
    ]
  },
  {
    "id": 4,
    "title": "Les arts plastiques à l'école",
    "subtitle": "Faire, parler, ouvrir, du cycle 1 au cycle 3",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 4",
        "title": "Trois axes, trois cycles",
        "body": "À l'école, les arts plastiques tiennent en trois axes, qui évoluent du cycle 1 au cycle 3.\n\n• Faire : produire.\n• Parler : verbaliser.\n• Ouvrir : découvrir des œuvres et des lieux.\n\n• Cycle 1 : exploration sensible, sans maîtrise technique.\n• Cycle 2 : premiers choix intentionnels ; verbalisation centrale.\n• Cycle 3 : approfondissement, rencontre avec les œuvres.\n\nÀ retenir : C1 explorer, C2 choisir et verbaliser, C3 approfondir.",
        "tip": "La verbalisation devient centrale au cycle 2."
      },
      {
        "type": "qcm",
        "natureId": "ap_cycles",
        "prompt": "Au cycle 1, l'entrée dans la pratique se fait par...",
        "options": [
          "La maîtrise technique",
          "L'exploration sensible",
          "La copie d'un modèle parfait"
        ],
        "answer": 1,
        "hint": "Maternelle : sentir d'abord.",
        "explanationRight": "Exact ! Exploration sensible et expression personnelle.",
        "explanationWrong": "C1 : pas de maîtrise technique recherchée, on explore.",
        "testTip": "C1 = exploration sensible."
      },
      {
        "type": "qcm",
        "natureId": "ap_cycles",
        "prompt": "La verbalisation devient centrale au...",
        "options": [
          "Cycle 1",
          "Cycle 2",
          "Cycle 3"
        ],
        "answer": 1,
        "hint": "Premiers choix intentionnels.",
        "explanationRight": "Exact ! Au C2, choix intentionnels et verbalisation centrale.",
        "explanationWrong": "C1 explore, C2 verbalise au centre, C3 approfondit.",
        "testTip": "C2 = verbalisation centrale."
      },
      {
        "type": "duel",
        "natureId": "ap_cycles",
        "word": "verbalisation",
        "sentenceA": "En maternelle, les enfants disent : « j'ai appuyé fort », « ça coule ».",
        "sentenceB": "Au cycle 2, l'élève explique ses choix et ses intentions à la classe.",
        "prompt": "Dans quelle phrase la verbalisation a-t-elle une place CENTRALE ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 1,
        "hint": "Cherche le cycle 2.",
        "explanationRight": "Exact ! Au cycle 2, la verbalisation est centrale.",
        "explanationWrong": "En C1 on met des mots simples ; la place centrale, c'est le C2.",
        "testTip": "C2 = verbalisation centrale."
      },
      {
        "type": "clickword",
        "natureId": "ap_cycles",
        "prompt": "Clique sur l'axe qui consiste à découvrir des œuvres et des lieux :",
        "tokens": [
          "Faire",
          "Parler",
          "Ouvrir"
        ],
        "correctIndex": 2,
        "hint": "Faire, parler, ...",
        "explanationRight": "Bien vu ! Ouvrir : découvrir œuvres et lieux.",
        "explanationWrong": "Faire = produire, parler = verbaliser, ouvrir = découvrir.",
        "testTip": "Ouvrir = découvrir."
      },
      {
        "type": "axes",
        "natureId": "ap_cycles",
        "sentence": "Peindre avec les mains sans consigne de résultat ; projet long justifié devant des œuvres",
        "prompt": "Place chaque situation :",
        "axes": [
          {
            "label": "Peindre avec les mains",
            "options": [
              "Cycle 1",
              "Cycle 3"
            ],
            "answer": 0
          },
          {
            "label": "Projet long justifié",
            "options": [
              "Cycle 1",
              "Cycle 3"
            ],
            "answer": 1
          }
        ],
        "hint": "Explorer contre approfondir.",
        "explanationRight": "Parfait ! Exploration sensible en C1, approfondissement en C3.",
        "explanationWrong": "Mains et matière sans résultat visé = C1 ; projet justifié = C3.",
        "testTip": "C1 explore, C3 approfondit."
      },
      {
        "type": "qcm",
        "natureId": "ap_cycles",
        "prompt": "Au cycle 3, on articule surtout...",
        "options": [
          "Trace et geste seulement",
          "Pratique, réflexion et rencontre avec les œuvres",
          "Copie exacte de modèles"
        ],
        "answer": 1,
        "hint": "Approfondissement.",
        "explanationRight": "Exact ! Pratique, verbalisation et rencontre avec les œuvres.",
        "explanationWrong": "Le C3 approfondit et rencontre les œuvres, il ne copie pas.",
        "testTip": "C3 = approfondir + œuvres."
      },
      {
        "type": "ardoise",
        "natureId": "ap_cycles",
        "title": "Ardoise — Cycles",
        "prompt": "Écris de mémoire, en 4 points : 1) les trois axes, avec leur sens en un mot ; 2) le mot-clé du cycle 1 ; 3) les mots-clés du cycle 2 ; 4) les mots-clés du cycle 3.",
        "checklist": [
          "1) Faire (produire), parler (verbaliser), ouvrir (découvrir œuvres et lieux)",
          "2) Cycle 1 : exploration sensible, sans maîtrise technique",
          "3) Cycle 2 : premiers choix intentionnels, verbalisation centrale",
          "4) Cycle 3 : approfondissement, rencontre avec les œuvres"
        ],
        "tip": "Page blanche : écris d'abord, vérifie ensuite. Indice : explorer, choisir, approfondir."
      }
    ]
  },
  {
    "id": 5,
    "title": "Le carnet de croquis",
    "subtitle": "Observer, dessiner, explorer, expérimenter",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 5",
        "title": "Le carnet, lieu de recherche",
        "body": "Le carnet de croquis est un lieu de recherche : on y observe, on y essaie, on garde les essais.\n\n• Observer et dessiner : allers-retours entre le paysage et la page.\n  → Delacroix, carnet de voyage en Afrique du Nord, 1832.\n• Explorer et expérimenter : matières, couleurs, procédés.\n  → Laura Soto, Carnet de matières.\n\n• Dessin d'imagination : souvenirs, formes fermées.\n• Dessin d'observation : d'après nature, avec une grande marge d'erreur.\n\nÀ retenir : imagination ≠ observation ; le carnet sert aux deux usages, observer et expérimenter.",
        "tip": "Le carnet garde les essais, pas seulement les réussites."
      },
      {
        "type": "qcm",
        "natureId": "ap_carnet",
        "prompt": "Le dessin d'observation se caractérise par...",
        "options": [
          "Des formes fermées, de mémoire",
          "Des allers-retours entre paysage et page",
          "Un modèle copié au tableau"
        ],
        "answer": 1,
        "hint": "Regarder, dessiner, regarder...",
        "explanationRight": "Exact ! Allers-retours constants entre le paysage et la page.",
        "explanationWrong": "De mémoire et formes fermées, c'est l'imagination.",
        "testTip": "Observation = allers-retours."
      },
      {
        "type": "qcm",
        "natureId": "ap_carnet",
        "prompt": "Laura Soto est citée pour...",
        "options": [
          "Son Carnet de matières",
          "Ses portraits du Fayoum",
          "Son opéra"
        ],
        "answer": 0,
        "hint": "Explorer les matières.",
        "explanationRight": "Exact ! Le Carnet de matières, exploration des matières.",
        "explanationWrong": "Laura Soto : Carnet de matières, dans le carnet de croquis.",
        "testTip": "Laura Soto = matières.",
        "image": "laura-soto.jpg",
        "imageAlt": "Carnet de matières de Laura Soto"
      },
      {
        "type": "clickword",
        "natureId": "ap_carnet",
        "prompt": "Clique sur le procédé d'exploration des matières :",
        "tokens": [
          "Frottage d'une écorce",
          "Copie d'un modèle",
          "Récitation d'une liste"
        ],
        "correctIndex": 0,
        "hint": "Matière contre modèle.",
        "explanationRight": "Bien vu ! Frottage, empreinte, collage : on explore la matière.",
        "explanationWrong": "Copier et réciter n'explorent pas la matière.",
        "testTip": "Frottage = explorer."
      },
      {
        "type": "qcm",
        "natureId": "ap_carnet",
        "prompt": "Delacroix est la référence pour...",
        "options": [
          "Le carnet de voyage, 1832",
          "Le Land Art, 1970",
          "La sérigraphie"
        ],
        "answer": 0,
        "hint": "Afrique du Nord.",
        "explanationRight": "Exact ! Carnet de voyage en Afrique du Nord, 1832.",
        "explanationWrong": "Delacroix : carnet de voyage, dessin d'observation.",
        "testTip": "Delacroix = carnet 1832."
      },
      {
        "type": "duel",
        "natureId": "ap_carnet",
        "word": "observation",
        "sentenceA": "Des sapins bien rangés, coiffés, dessinés de mémoire.",
        "sentenceB": "Des lignes discontinues, des nuances de gris, pieds dans la rosée.",
        "prompt": "Dans quelle phrase s'agit-il d'un dessin d'OBSERVATION ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 1,
        "hint": "D'après nature.",
        "explanationRight": "Exact ! D'après nature, marge d'erreur, nuances observées.",
        "explanationWrong": "Sapins de mémoire, formes fermées : c'est l'imagination.",
        "testTip": "Observation = d'après nature."
      },
      {
        "type": "qcm",
        "natureId": "ap_carnet",
        "prompt": "Nuances de verts et de marrons, mélanges : quelle notion ?",
        "options": [
          "La couleur",
          "Le corps",
          "Le temps"
        ],
        "answer": 0,
        "hint": "Gamme chromatique.",
        "explanationRight": "Exact ! Nuances et dégradés relèvent de la couleur.",
        "explanationWrong": "Verts et marrons en nuances : c'est la couleur.",
        "testTip": "Nuances = couleur."
      },
      {
        "type": "ardoise",
        "natureId": "ap_carnet",
        "title": "Ardoise — Carnet",
        "prompt": "Écris de mémoire, en 3 points : 1) le premier usage du carnet, avec son exemple ; 2) le second usage, avec son exemple ; 3) la différence entre dessin d'imagination et dessin d'observation, en une phrase.",
        "checklist": [
          "1) Observer et dessiner : Delacroix, carnet de voyage en Afrique du Nord, 1832",
          "2) Explorer et expérimenter : Laura Soto, Carnet de matières",
          "3) Imagination = souvenirs et formes fermées ; observation = d'après nature, marge d'erreur"
        ],
        "tip": "Page blanche : écris d'abord, vérifie ensuite. Indice : Delacroix observe, Laura Soto expérimente."
      }
    ]
  },
  {
    "id": 6,
    "title": "Sortir du carnet : Land Art et légende",
    "subtitle": "In situ, volume, et légender une œuvre",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 6",
        "title": "Land Art, volume et légende",
        "body": "Sortir du carnet, c'est créer dans le paysage même, puis savoir présenter l'œuvre avec sa légende.\n\n• Land Art : pratique in situ, produite dans le lieu, avec des matériaux naturels.\n• Le paysage devient le support ; l'œuvre est souvent éphémère.\n• Ex. : Smithson, Spiral Jetty, 1970.\n• Ex. : Goldsworthy, feuilles de platane, 2013.\n• Du dessin au volume : passer du bi-dimensionnel (2D) au tri-dimensionnel (3D).\n\n• Légende, dans l'ordre : artiste, titre en italique, date, critères techniques, dimensions, lieu de conservation, ville.\n\nÀ retenir : Land Art = in situ + matériaux naturels ; légende complète et dans l'ordre.",
        "tip": "In situ : produit dans le lieu, avec ses matériaux."
      },
      {
        "type": "qcm",
        "natureId": "ap_landart",
        "prompt": "La définition du Land Art à retenir est...",
        "options": [
          "De l'art exposé dans un musée",
          "Une pratique in situ, avec des matériaux naturels",
          "De la peinture de paysage en atelier"
        ],
        "answer": 1,
        "hint": "Dans le lieu.",
        "explanationRight": "Exact ! In situ, matériaux naturels, paysage comme support.",
        "explanationWrong": "Le Land Art se produit dans le lieu, pas en atelier ni au musée.",
        "testTip": "Land Art = in situ."
      },
      {
        "type": "qcm",
        "natureId": "ap_landart",
        "prompt": "Spiral Jetty (1970) est une œuvre de...",
        "options": [
          "Andy Goldsworthy",
          "Robert Smithson",
          "Eva Jospin"
        ],
        "answer": 1,
        "hint": "Spirale dans un lac.",
        "explanationRight": "Exact ! Robert Smithson, Spiral Jetty, 1970.",
        "explanationWrong": "Goldsworthy : feuilles de platane, 2013. Smithson : Spiral Jetty.",
        "testTip": "Smithson = Spiral Jetty.",
        "image": "smithson.jpg",
        "imageAlt": "Spiral Jetty de Robert Smithson"
      },
      {
        "type": "qcm",
        "natureId": "ap_landart",
        "prompt": "Goldsworthy, en 2013, borde les racines d'un platane avec...",
        "options": [
          "Des feuilles de platane",
          "Du carton découpé",
          "De la tempera"
        ],
        "answer": 0,
        "hint": "Matériaux du lieu.",
        "explanationRight": "Exact ! Des feuilles de platane, œuvre éphémère.",
        "explanationWrong": "Carton = Eva Jospin, tempera = Uccello. Goldsworthy : feuilles.",
        "testTip": "Goldsworthy = feuilles.",
        "image": "goldsworthy.jpg",
        "imageAlt": "Feuilles de platane d'Andy Goldsworthy"
      },
      {
        "type": "axes",
        "natureId": "ap_legende",
        "sentence": "Eva Jospin, La Forêt, 2012, carton et bois, 250 x 360 cm, Paris",
        "prompt": "Analyse cette légende :",
        "axes": [
          {
            "label": "« Carton et bois » indique...",
            "options": [
              "Les critères techniques",
              "Les dimensions"
            ],
            "answer": 0
          },
          {
            "label": "« 250 x 360 cm » indique...",
            "options": [
              "La date",
              "Les dimensions"
            ],
            "answer": 1
          }
        ],
        "hint": "Matériaux contre mesures.",
        "explanationRight": "Parfait ! Critères techniques puis dimensions.",
        "explanationWrong": "Carton et bois = technique ; 250 x 360 cm = dimensions.",
        "testTip": "Technique puis dimensions.",
        "image": "eva-jospin.jpg",
        "imageAlt": "La Forêt d'Eva Jospin"
      },
      {
        "type": "qcm",
        "natureId": "ap_legende",
        "prompt": "Dans une légende, le titre de l'œuvre doit être...",
        "options": [
          "En majuscules",
          "En italique",
          "Entre guillemets"
        ],
        "answer": 1,
        "hint": "Convention d'écriture.",
        "explanationRight": "Exact ! Le titre s'écrit en italique.",
        "explanationWrong": "Titre en italique, après le nom de l'artiste.",
        "testTip": "Titre = italique."
      },
      {
        "type": "qcm",
        "natureId": "ap_legende",
        "prompt": "La chasse de nuit de Paolo Uccello est réalisée...",
        "options": [
          "En tempera sur bois, vers 1470",
          "En carton et bois, 2012",
          "En sérigraphie, 1967"
        ],
        "answer": 0,
        "hint": "Forêt de nuit ancienne.",
        "explanationRight": "Exact ! Tempera sur bois, vers 1470, 65 x 165 cm, Oxford.",
        "explanationWrong": "Carton 2012 = Eva Jospin. Uccello : tempera sur bois, vers 1470.",
        "testTip": "Uccello = tempera sur bois.",
        "image": "uccello.jpg",
        "imageAlt": "La chasse de nuit de Paolo Uccello"
      },
      {
        "type": "ardoise",
        "natureId": "ap_legende",
        "title": "Ardoise — Légende et Land Art",
        "prompt": "Écris de mémoire, en 3 points : 1) la définition du Land Art, en une phrase ; 2) les deux exemples vus, avec leurs dates ; 3) les éléments d'une légende, dans l'ordre.",
        "checklist": [
          "1) Land Art : pratique in situ, matériaux naturels, paysage comme support, souvent éphémère",
          "2) Smithson, Spiral Jetty, 1970 ; Goldsworthy, feuilles de platane, 2013",
          "3) Artiste, titre en italique, date, critères techniques, dimensions, lieu de conservation, ville"
        ],
        "tip": "Page blanche : écris d'abord, vérifie ensuite. Indice : in situ d'abord, la légende ensuite."
      }
    ]
  }
];

const EXAM_BANK_L2 = [
  {
    "natureId": "ap_notions",
    "sentence": "Une forêt en carton découpé et assemblé, 250 x 360 cm.",
    "target": "carton découpé",
    "prompt": "Le carton découpé et assemblé relève de quelle notion fondamentale ?",
    "options": [
      "Notion de couleur",
      "Notion de matière",
      "Notion de corps",
      "Notion de temps"
    ],
    "answer": 1,
    "hint": "De quoi est-ce fait ?",
    "expRight": "La matière : texture et matérialité du carton.",
    "expWrong": "Le carton relève de la matière.",
    "testTip": "Matériau = matière."
  },
  {
    "natureId": "ap_notions",
    "sentence": "Nuances de verts et de marrons qui se superposent.",
    "target": "Nuances",
    "prompt": "Ces nuances de verts et de marrons relèvent de quelle notion ?",
    "options": [
      "Forme",
      "Couleur",
      "Support",
      "Outil"
    ],
    "answer": 1,
    "hint": "Chromatique.",
    "expRight": "Lexique de la couleur.",
    "expWrong": "Nuances et dégradés = couleur.",
    "testTip": "Nuances = couleur."
  },
  {
    "natureId": "ap_demarche",
    "sentence": "Elle dessine d'abord des croquis schématiques de son intention.",
    "target": "croquis schématiques",
    "prompt": "Dessiner des croquis schématiques de son intention correspond à quelle phase de la démarche ?",
    "options": [
      "Fabrication",
      "Projection",
      "Recul",
      "Restitution"
    ],
    "answer": 1,
    "hint": "Première phase.",
    "expRight": "Phase de projection.",
    "expWrong": "Projeter l'intention vient en premier.",
    "testTip": "Croquis d'intention = projection."
  },
  {
    "natureId": "ap_demarche",
    "sentence": "Il s'éloigne, observe et analyse ce qui est en train de se faire.",
    "target": "observe et analyse",
    "prompt": "S'éloigner pour observer et analyser son travail en cours correspond à quelle phase ?",
    "options": [
      "Projection",
      "Fabrication",
      "Recul",
      "Restitution"
    ],
    "answer": 2,
    "hint": "Pause d'observation.",
    "expRight": "Phase de recul.",
    "expWrong": "Observer/analyser = recul.",
    "testTip": "Recul = pause analyse."
  },
  {
    "natureId": "ap_cycles",
    "sentence": "En maternelle, peindre avec les mains sur de grands supports, sans maîtrise technique visée.",
    "target": "maternelle",
    "prompt": "Peindre avec les mains en maternelle, sans maîtrise technique visée, relève de quel cycle ?",
    "options": [
      "Cycle 1",
      "Cycle 2",
      "Cycle 3",
      "Collège"
    ],
    "answer": 0,
    "hint": "Exploration sensible.",
    "expRight": "Cycle 1 : exploration sensible et expression personnelle.",
    "expWrong": "C'est la définition du cycle 1.",
    "testTip": "C1 = explorer."
  },
  {
    "natureId": "ap_cycles",
    "sentence": "Premiers choix plastiques intentionnels, verbalisation centrale.",
    "target": "verbalisation centrale",
    "prompt": "Premiers choix intentionnels et verbalisation centrale : de quel cycle s'agit-il ?",
    "options": [
      "Cycle 1",
      "Cycle 2",
      "Cycle 3",
      "Lycée"
    ],
    "answer": 1,
    "hint": "CP-CE2.",
    "expRight": "Cycle 2.",
    "expWrong": "La verbalisation centrale caractérise le C2.",
    "testTip": "C2 = verbaliser."
  },
  {
    "natureId": "ap_carnet",
    "sentence": "Allers-retours constants entre le paysage et la page du carnet.",
    "target": "Allers-retours",
    "prompt": "Ces allers-retours entre paysage et page relèvent de quel type de dessin ?",
    "options": [
      "Dessin d'imagination",
      "Dessin d'observation",
      "Land Art",
      "Installation"
    ],
    "answer": 1,
    "hint": "Regarder sans cesse.",
    "expRight": "Dessin d'observation.",
    "expWrong": "C'est la démarche d'observation.",
    "testTip": "Allers-retours = observer."
  },
  {
    "natureId": "ap_carnet",
    "sentence": "Dans le module « Explorer et expérimenter », le Carnet de matières est l'œuvre de...",
    "target": "matières",
    "prompt": "Qui est l'artiste du Carnet de matières ?",
    "image": "laura-soto.jpg",
    "imageAlt": "Carnet de matières de Laura Soto",
    "options": [
      "Smithson",
      "Laura Soto",
      "Uccello",
      "Delacroix"
    ],
    "answer": 1,
    "hint": "Explorer les matières.",
    "expRight": "Laura Soto illustre l'exploration des matières dans le carnet.",
    "expWrong": "Soto = Carnet de matières.",
    "testTip": "Soto = matières."
  },
  {
    "natureId": "ap_landart",
    "sentence": "Feuilles de platane disposées autour des racines, œuvre éphémère.",
    "target": "éphémère",
    "prompt": "Des feuilles disposées autour de racines, œuvre éphémère : de quelle pratique s'agit-il ?",
    "image": "goldsworthy.jpg",
    "imageAlt": "Feuilles de platane d'Andy Goldsworthy autour de racines",
    "options": [
      "Peinture de paysage",
      "Land Art",
      "Nature morte",
      "Portrait"
    ],
    "answer": 1,
    "hint": "In situ, matériaux naturels.",
    "expRight": "Land Art, Andy Goldsworthy, 2013.",
    "expWrong": "In situ + naturel + éphémère = Land Art.",
    "testTip": "Land Art."
  },
  {
    "natureId": "ap_landart",
    "sentence": "Spiral Jetty, 1970, Utah.",
    "target": "Spiral Jetty",
    "prompt": "Qui est l'artiste de Spiral Jetty ?",
    "image": "smithson.jpg",
    "imageAlt": "Spiral Jetty",
    "options": [
      "Goldsworthy",
      "Smithson",
      "Jospin",
      "Uccello"
    ],
    "answer": 1,
    "hint": "Spirale monumentale.",
    "expRight": "Robert Smithson.",
    "expWrong": "Spiral Jetty est de Smithson.",
    "testTip": "Smithson."
  },
  {
    "natureId": "ap_legende",
    "sentence": "Paolo Uccello, La chasse de nuit, vers 1470, tempera sur bois, 65 x 165 cm, Oxford.",
    "target": "tempera sur bois",
    "prompt": "Dans cette légende, « tempera sur bois » correspond à quelle rubrique ?",
    "image": "uccello.jpg",
    "imageAlt": "La chasse de nuit de Paolo Uccello",
    "options": [
      "Dimensions",
      "Critères techniques",
      "Lieu de conservation",
      "Date"
    ],
    "answer": 1,
    "hint": "Médium et support.",
    "expRight": "Critères techniques : médium tempera, support bois.",
    "expWrong": "Tempera sur bois = technique.",
    "testTip": "Technique."
  },
  {
    "natureId": "ap_legende",
    "sentence": "Le cartel est...",
    "target": "cartel",
    "prompt": "Qu'est-ce qu'un cartel ?",
    "options": [
      "Le texte de la légende",
      "L'objet matériel qui porte la légende",
      "Le titre en italique",
      "Le lieu de conservation"
    ],
    "answer": 1,
    "hint": "Plaque ou étiquette.",
    "expRight": "Le cartel est l'objet matériel à côté de l'œuvre.",
    "expWrong": "Cartel ≠ légende.",
    "testTip": "Cartel = objet."
  },
  {
    "natureId": "ap_notions",
    "sentence": "Plastikos signifie...",
    "target": "Plastikos",
    "prompt": "Que signifie plastikos ?",
    "options": [
      "Peinture",
      "Art de modeler",
      "Photographie",
      "Musique"
    ],
    "answer": 1,
    "hint": "Grec ancien.",
    "expRight": "Qui concerne l'art de modeler.",
    "expWrong": "Plastikos = modeler.",
    "testTip": "Modeler."
  },
  {
    "natureId": "ap_demarche",
    "sentence": "Faire, parler, ouvrir sont...",
    "target": "Faire, parler, ouvrir",
    "prompt": "Faire, parler, ouvrir : que sont ces trois verbes dans le cours ?",
    "options": [
      "Les phases de création",
      "Les axes de transmission",
      "Les cycles",
      "Les notions"
    ],
    "answer": 1,
    "hint": "Transmettre.",
    "expRight": "Les trois axes de transmission des arts plastiques.",
    "expWrong": "Faire/parler/ouvrir = transmettre.",
    "testTip": "Transmettre."
  },
  {
    "natureId": "ap_cycles",
    "sentence": "Approfondissement de la pratique et de la réflexion, rencontre avec les œuvres.",
    "target": "rencontre avec les œuvres",
    "prompt": "Approfondissement et rencontre avec les œuvres : de quel cycle s'agit-il ?",
    "options": [
      "Cycle 1",
      "Cycle 2",
      "Cycle 3",
      "Maternelle"
    ],
    "answer": 2,
    "hint": "CM1-CM2-6e.",
    "expRight": "Cycle 3.",
    "expWrong": "C'est la progression du cycle 3.",
    "testTip": "C3 = approfondir."
  },
  {
    "natureId": "ap_landart",
    "sentence": "Passer du bi-dimensionnel au tri-dimensionnel, c'est...",
    "target": "tri-dimensionnel",
    "prompt": "Passer du bi-dimensionnel au tri-dimensionnel, c'est passer à quoi ?",
    "options": [
      "Dessiner",
      "Passer au volume",
      "Légender",
      "Observer"
    ],
    "answer": 1,
    "hint": "2D → 3D.",
    "expRight": "Du dessin au volume.",
    "expWrong": "Volume = 3D.",
    "testTip": "Volume."
  }
];

const EXAM_BANK_L2_S2 = [
  {
    "natureId": "ap_notions",
    "sentence": "Ligne, aplat, contour, cadre relèvent de la notion de...",
    "target": "contour",
    "prompt": "Ligne, aplat, contour, cadre relèvent de quelle notion ?",
    "options": [
      "Couleur",
      "Forme",
      "Matière",
      "Temps"
    ],
    "answer": 1,
    "hint": "Lexique du cours.",
    "expRight": "Notion de forme.",
    "expWrong": "Contour = forme.",
    "testTip": "Forme."
  },
  {
    "natureId": "ap_demarche",
    "sentence": "Après le recul, elle change de direction et affine son travail.",
    "target": "change de direction",
    "prompt": "Changer de direction après le recul correspond à quelle phase ?",
    "options": [
      "Projection",
      "Phase évolutive",
      "Restitution",
      "Observation"
    ],
    "answer": 1,
    "hint": "Ajuster.",
    "expRight": "Phase évolutive : ajuster, affiner, continuer.",
    "expWrong": "Changer de direction = phase évolutive.",
    "testTip": "Évolutive."
  },
  {
    "natureId": "ap_carnet",
    "sentence": "Forêt idéalisée, arbres bien rangés, formes fermées et nettes, sans modèle.",
    "target": "sans modèle",
    "prompt": "Une forêt idéalisée dessinée sans modèle relève de quel type de dessin ?",
    "options": [
      "Dessin d'observation",
      "Dessin d'imagination",
      "Land Art",
      "Volume"
    ],
    "answer": 1,
    "hint": "Souvenirs et émotions.",
    "expRight": "Dessin d'imagination.",
    "expWrong": "Sans modèle direct = imagination.",
    "testTip": "Imagination."
  },
  {
    "natureId": "ap_carnet",
    "sentence": "Delacroix, carnet de voyage en Afrique du Nord, 1832.",
    "target": "carnet de voyage",
    "prompt": "Le carnet de voyage de Delacroix illustre quelle pratique ?",
    "options": [
      "Land Art",
      "Observer et dessiner",
      "Sculpture carton",
      "Performance"
    ],
    "answer": 1,
    "hint": "Référence du carnet.",
    "expRight": "Observer et dessiner.",
    "expWrong": "Delacroix illustre le carnet d'observation.",
    "testTip": "Delacroix."
  },
  {
    "natureId": "ap_landart",
    "sentence": "Andy Goldsworthy, feuilles de platane, 2013, Hampshire.",
    "target": "feuilles de platane",
    "prompt": "Les feuilles de platane de Goldsworthy relèvent de quelle pratique ?",
    "image": "goldsworthy.jpg",
    "imageAlt": "Feuilles de platane d'Andy Goldsworthy",
    "options": [
      "Spiral Jetty",
      "Land Art",
      "Tempera sur bois",
      "Carnet de matières"
    ],
    "answer": 1,
    "hint": "Matériaux naturels in situ.",
    "expRight": "Land Art.",
    "expWrong": "Goldsworthy = Land Art éphémère.",
    "testTip": "Goldsworthy."
  },
  {
    "natureId": "ap_legende",
    "sentence": "Dans une légende, après l'artiste vient...",
    "target": "légende",
    "prompt": "Dans une légende d'œuvre, qu'est-ce qui vient juste après le nom de l'artiste ?",
    "options": [
      "Les dimensions",
      "Le titre en italique",
      "Le lieu",
      "La technique"
    ],
    "answer": 1,
    "hint": "Ordre du cours.",
    "expRight": "Artiste, titre, date, technique, dimensions, lieu.",
    "expWrong": "Le titre suit l'artiste.",
    "testTip": "Ordre légende."
  },
  {
    "natureId": "ap_legende",
    "sentence": "Eva Jospin, La Forêt, 2012. Le lieu de conservation est...",
    "target": "La Forêt",
    "prompt": "Où La Forêt d'Eva Jospin est-elle conservée ?",
    "image": "eva-jospin.jpg",
    "imageAlt": "La Forêt d'Eva Jospin",
    "options": [
      "Ashmolean Museum, Oxford",
      "Musée de la chasse et de la nature, Paris",
      "Utah",
      "Hampshire"
    ],
    "answer": 1,
    "hint": "Carton et bois, Paris.",
    "expRight": "Musée de la chasse et de la nature, Paris.",
    "expWrong": "Oxford = Uccello.",
    "testTip": "Jospin = Paris."
  },
  {
    "natureId": "ap_notions",
    "sentence": "Le thème du semestre est...",
    "target": "thème",
    "prompt": "Quel est le thème du semestre en arts plastiques ?",
    "options": [
      "La ville",
      "L'art et la nature : la forêt",
      "Le portrait",
      "La mer"
    ],
    "answer": 1,
    "hint": "Tout le semestre.",
    "expRight": "L'art et la nature : la forêt.",
    "expWrong": "Thème = forêt.",
    "testTip": "Forêt."
  },
  {
    "natureId": "ap_cycles",
    "sentence": "Modeler une matière malléable sans consigne de résultat, en maternelle.",
    "target": "sans consigne de résultat",
    "prompt": "Modeler sans consigne de résultat en maternelle relève de quel cycle ?",
    "options": [
      "Cycle 3",
      "Cycle 1",
      "Cycle 2",
      "Évaluation"
    ],
    "answer": 1,
    "hint": "Exploration libre.",
    "expRight": "Cycle 1.",
    "expWrong": "Sans résultat visé = C1.",
    "testTip": "C1."
  },
  {
    "natureId": "ap_demarche",
    "sentence": "Projection → Création → Ajustement → Restitution : c'est...",
    "target": "Restitution",
    "prompt": "Projection, création, ajustement, restitution : qu'est-ce que cette suite décrit ?",
    "options": [
      "Les 9 notions",
      "La logique de projet artistique",
      "Les cycles",
      "Le Land Art"
    ],
    "answer": 1,
    "hint": "Du dessin au volume.",
    "expRight": "Logique de projet du cours.",
    "expWrong": "Projet artistique.",
    "testTip": "Projet."
  },
  {
    "natureId": "ap_carnet",
    "sentence": "Empreinte négative, forme évidée, empreinte positive : on explore...",
    "target": "empreinte",
    "prompt": "Empreintes négative et positive : qu'explore-t-on ici ?",
    "options": [
      "Les formes",
      "Les époques",
      "Les tessitures",
      "Les domaines"
    ],
    "answer": 0,
    "hint": "Pleine/évidée.",
    "expRight": "Explorer les formes dans le carnet.",
    "expWrong": "Empreintes = formes.",
    "testTip": "Formes."
  },
  {
    "natureId": "ap_notions",
    "sentence": "Installation et performance sont des pratiques qui...",
    "target": "Installation",
    "prompt": "Installation et performance : qu'ont ces pratiques en commun ?",
    "options": [
      "Restent sur papier",
      "Occupent un espace ou se déroulent en public",
      "Sont toujours éphémères",
      "Relèvent de la musique"
    ],
    "answer": 1,
    "hint": "Espace réel.",
    "expRight": "Œuvres tridimensionnelles ou actions en public.",
    "expWrong": "Installation = espace occupé.",
    "testTip": "Espace."
  }
];

const PHRASES_SHEETS = [
  {
    "id": "hida_periodes",
    "name": "Les 5 périodes",
    "shortName": "Périodes",
    "category": "type",
    "summary": "Préhistoire et Antiquité gallo-romaine, Moyen Âge, Temps modernes, XIXe, XXe et XXIe siècles.",
    "pitfalls": "La liste d'œuvres de 2008 organise 6 domaines x 5 périodes, mais elle n'est pas exhaustive : on peut choisir des œuvres hors liste.",
        "cours": "Cinq périodes pour se repérer. Depuis 2008, l'histoire des arts à l'école organise les repères en cinq périodes, qui structurent la frise chronologique de la classe. La liste d'œuvres de 2008 croise six domaines et cinq périodes, sans être exhaustive : on peut choisir hors liste.\n\nPréhistoire et Antiquité gallo-romaine. De la Préhistoire, avant l'écriture, à l'Antiquité gallo-romaine : Gaulois, romanisation, christianisation. La grotte Chauvet, vieille de 36 000 ans, et Lascaux, dont la scène du puits date d'environ 22 000 ans, sont les repères des grottes ornées. Les portraits du Fayoum, du premier au troisième siècle, en Égypte romaine, sont des visages peints à l'encaustique, à échelle réelle.\n\nMoyen Âge et Temps modernes. Moyen Âge, de 476 à 1492 : royaume de France, Église, croisades, guerre de Cent Ans ; la nef et le tympan de Sainte-Marie-Madeleine de Vézelay, de 1120 à 1140, illustrent l'art roman. Temps modernes, de 1492 à 1789 : Découvertes, Renaissance, Louis XIV, Lumières ; La Joconde de Léonard de Vinci, de 1503 à 1506, en est l'œuvre repère, humanisme, perspective, sfumato.\n\nXIXe, XXe et XXIe siècles. XIXe siècle : révolutions, industrie, démocratie ; La gare Saint-Lazare de Claude Monet, en 1877, répond par la touche picturale impressionniste, après le romantisme de Géricault et Delacroix. XXe et XXIe siècles : guerres mondiales, consommation, construction européenne ; la Peinture de Jackson Pollock, en 1948, dripping, illustre l'abstraction.\n\nÀ retenir. Une œuvre, un terme par période : Chauvet, grotte ornée ; Vézelay, art roman ; Joconde, sfumato ; Monet, touche ; Pollock, dripping.",
"items": [
      {
        "title": "Préhistoire / Antiquité gallo-romaine",
        "desc": "Avant l'écriture ; Gaulois, romanisation, christianisation",
        "words": "Chauvet 36 000 ans BP, Lascaux, portraits du Fayoum (Égypte romaine)",
        "example": "Grotte Chauvet ; Ebih-Il (Mésopotamie, vers 2400-2250 av. J.-C.), autre repère antique du cours"
      },
      {
        "title": "Moyen Âge (476-1492)",
        "desc": "Royaume de France, Église, croisades, guerre de Cent Ans",
        "words": "art roman, Vézelay 1120-1140",
        "example": "Nef et tympan de Sainte-Marie-Madeleine de Vézelay"
      },
      {
        "title": "Temps modernes (1492-1789)",
        "desc": "Découvertes, Renaissance, Louis XIV, Lumières",
        "words": "humanisme, perspective, sfumato, classicisme, baroque",
        "example": "Léonard de Vinci, La Joconde, 1503-1506"
      },
      {
        "title": "XIXe puis XXe-XXIe",
        "desc": "Révolutions, industrie, démocratie ; guerres mondiales, consommation, Europe",
        "words": "romantisme, impressionnisme, abstraction, dripping",
        "example": "Monet, La gare Saint-Lazare, 1877 ; Pollock, 1948"
      }
    ]
  },
  {
    "id": "hida_domaines",
    "name": "Les 6 domaines",
    "shortName": "Domaines",
    "category": "type",
    "summary": "Espace, langage, quotidien, son, spectacle vivant, visuel : l'histoire des arts depuis 2008 à l'école.",
    "pitfalls": "Ne réduis pas l'histoire des arts à la peinture : architecture, littérature, musique, danse, cinéma en font partie.",
        "cours": "L'histoire des arts depuis 2008. Enseignement interdisciplinaire, l'histoire des arts à l'école s'organise depuis 2008 en six domaines et cinq périodes. Elle ne se réduit pas à la peinture : diversité des techniques, domaines, esthétiques, cultures, géographies, périodes et contextes. Sur la frise de classe, œuvres, événements et vocabulaire se croisent.\n\nEspace, langage et quotidien. Les arts de l'espace regroupent architecture et jardins, comme le MUCEM de Rudi Ricciotti, en 2013, architecture contemporaine. Les arts du langage regroupent littérature, récit et poésie, du roman au poème. Les arts du quotidien regroupent objets d'art, mobilier et bijoux, jusqu'au design. Bâtiments, textes et objets sont des œuvres à part entière.\n\nSon et spectacle vivant. Les arts du son regroupent musique instrumentale et vocale. Les arts du spectacle vivant regroupent théâtre, danse et cirque, comme Le Sacre du printemps de Pina Bausch, en 1975, repère de la danse contemporaine. L'œuvre peut être éphémère, jouée devant un public dans un temps donné, et non un objet conservé.\n\nArts du visuel. Les arts du visuel regroupent arts plastiques, cinéma, photographie et arts numériques, de la peinture de Claude Monet à la sculpture d'Alberto Giacometti, photographié dans son atelier en 1957, jusqu'au cinéma de Gus Van Sant avec Gerry, en 2002. Une période peut s'aborder par peinture, photographie ou film.\n\nÀ retenir. Espace, langage, quotidien, son, spectacle vivant, visuel. MUCEM, 2013 ; Sacre du printemps, 1975. Jamais la seule peinture.",
"items": [
      {
        "title": "Arts de l'espace",
        "desc": "Architecture et jardins",
        "words": "MUCEM de Ricciotti, 2013",
        "example": "Architecture contemporaine"
      },
      {
        "title": "Arts du langage / du quotidien",
        "desc": "Littérature, récit, poésie / objets d'art, mobilier, bijoux",
        "words": "roman, poésie, design",
        "example": "Domaines à croiser sur la frise"
      },
      {
        "title": "Arts du son / du spectacle vivant",
        "desc": "Musique instrumentale et vocale / théâtre, danse, cirque",
        "words": "Pina Bausch, Le Sacre du printemps, 1975",
        "example": "Danse contemporaine"
      },
      {
        "title": "Arts du visuel",
        "desc": "Arts plastiques, cinéma, photographie, arts numériques",
        "words": "Monet, Giacometti, Gus Van Sant, Gerry, 2002",
        "example": "Diversité des médias"
      }
    ]
  },
  {
    "id": "hida_courants",
    "name": "Courants et contexte",
    "shortName": "Courants",
    "category": "type",
    "summary": "Renaissance, maniérisme, baroque, classicisme, rococo, romantisme, réalisme, impressionnisme, abstraction.",
    "pitfalls": "Classicisme (ordre, raison, perfection, Louis XIV) contre baroque (exubérance) ; romantisme en opposition au classicisme.",
        "cours": "La Renaissance. Portée par l'humanisme et le retour à l'Antiquité, elle organise l'espace du tableau par la perspective, géométrique et atmosphérique, autour d'une ligne d'horizon et d'un point de vue, tandis que le sfumato adoucit les contours. La Joconde de Léonard de Vinci, de 1503 à 1506, concentre ces recherches.\n\nManiérisme, baroque, classicisme. Dès 1520, le maniérisme présente compositions désordonnées, figures allongées, comme chez El Greco, et aspect irréaliste. Au XVIIe siècle, le baroque s'écarte aussi de la rigueur de la Renaissance : formes exubérantes, clair-obscur. En réaction, le classicisme, introduit en Italie fin XVIe siècle par Annibal Carrache, s'épanouit en France sous Louis XIV : ordre, raison, perfection (Poussin, Le Brun, Racine, Molière ; Les Bergers d'Arcadie, de 1637 à 1638). Le rococo, au XVIIIe siècle, est exubérant.\n\nRomantisme et XIXe siècle. Le romantisme s'oppose au classicisme : sentiment, intimité, spiritualité et couleur, au lieu de l'ordre et de la raison. Paysage et peinture d'histoire en sont les thématiques, avec le sublime chez Caspar David Friedrich, Le Radeau de la Méduse de Théodore Géricault, de 1818 à 1819, et La Liberté guidant le peuple d'Eugène Delacroix, en 1830. Réalisme, impressionnisme et symbolisme suivent, jusqu'à la touche de Monet.\n\nXXe siècle et abstraction. L'art non figuratif s'impose : abstraction, expressionnisme abstrait, art concret, constructivisme. Gestuelle, dripping, all-over, processus, corps, performance : le geste compte autant que le résultat, comme dans la Peinture de Pollock, en 1948, argent sur noir, blanc, jaune et rouge.\n\nÀ retenir. Classicisme : ordre, raison. Baroque, rococo : exubérance. Romantisme : sentiment, sublime. Abstraction : dripping.",
"items": [
      {
        "title": "Renaissance",
        "desc": "Humanisme, perspective géométrique et atmosphérique, sfumato",
        "words": "portrait, paysage, genres picturaux",
        "example": "La Joconde, 1503-1506"
      },
      {
        "title": "Classicisme",
        "desc": "Italie fin XVIe (Carrache), France sous Louis XIV ; ordre, raison, perfection",
        "words": "Poussin, Le Brun, Racine, Molière",
        "example": "Poussin, Les Bergers d'Arcadie, 1637-1638"
      },
      {
        "title": "Romantisme",
        "desc": "XIXe, sentiment, sublime, opposition au classicisme",
        "words": "Géricault, Delacroix, Friedrich",
        "example": "Delacroix, La Liberté guidant le peuple, 1830"
      },
      {
        "title": "XXe siècle",
        "desc": "Abstraction, expressionnisme abstrait, dripping, all-over, performance",
        "words": "Pollock, gestuelle, processus, corps",
        "example": "Pollock, Peinture, 1948"
      }
    ]
  },
  {
    "id": "hida_oeuvres",
    "name": "Œuvres et artistes du cours",
    "shortName": "Œuvres",
    "category": "forme",
    "summary": "Cattelan, Matisse, Monet, Chauvet, Vézelay, Vinci, Poussin, Friedrich, Géricault, Delacroix, Pollock, Warhol, Probst.",
    "pitfalls": "Associe chaque œuvre à sa période et à un terme de lexique : c'est exactement le travail demandé entre les deux cours.",
        "cours": "Des grottes ornées au Moyen Âge. La grotte Chauvet, vieille de 36 000 ans, et Lascaux, scène du puits d'environ 22 000 ans, sont des grottes ornées de la Préhistoire. Les portraits du Fayoum, du premier au troisième siècle, en Égypte romaine, peints à l'encaustique, accompagnaient les momies. Ebih-Il date de vers 2400 avant Jésus-Christ ; Vézelay, de 1120 à 1140, illustre l'art roman.\n\nRenaissance et classicisme. La Joconde de Léonard de Vinci, de 1503 à 1506, œuvre repère de la Renaissance : portrait, paysage, perspective, sfumato. Les Bergers d'Arcadie de Nicolas Poussin, de 1637 à 1638, relèvent du classicisme : ordre, raison, perfection. En 1667, l'Académie établit la hiérarchie des genres : peinture d'histoire, portrait, scène de genre, paysage, nature morte.\n\nLe XIXe siècle. Le Voyageur contemplant une mer de nuages de Friedrich, de 1817 à 1818, incarne le sublime romantique. Le Radeau de la Méduse de Théodore Géricault, de 1818 à 1819, est pionnier du romantisme ; La Liberté guidant le peuple de Delacroix, datée du 28 juillet 1830, fait de la Liberté une allégorie. La gare Saint-Lazare de Monet, en 1877, montre la touche impressionniste.\n\nXXe et XXIe siècles. Matisse, La Gerbe et L'Escargot, 1953, papiers découpés ; Pollock, Peinture, 1948, dripping ; Warhol, Marilyn, 1967, sérigraphie ; Claude Cahun, autoportrait dès 1927 ; Cattelan, Félix, 2001 ; Barbara Probst, Munich, 2018 ; Pina Bausch, Le Sacre du printemps, 1975 ; Ricciotti, MUCEM, 2013.\n\nÀ retenir. Chauvet, grotte ornée ; Fayoum, encaustique ; Vézelay, art roman ; Vinci, sfumato ; Poussin, classicisme ; Delacroix, allégorie ; Monet, touche ; Pollock, dripping ; Warhol, sérigraphie.",
"items": [
      {
        "title": "Préhistoire à Moyen Âge",
        "desc": "Chauvet, Lascaux, Fayoum, Vézelay",
        "words": "grotte ornée, encaustique, art roman",
        "example": "Portraits du Fayoum, Ier-IIIe siècle, échelle 1"
      },
      {
        "title": "Renaissance au classicisme",
        "desc": "Vinci, Poussin",
        "words": "sfumato, hiérarchie des genres (1667)",
        "example": "Peinture d'histoire > portrait > scène de genre > paysage > nature morte"
      },
      {
        "title": "XIXe siècle",
        "desc": "Friedrich, Géricault, Delacroix, Monet",
        "words": "sublime, allégorie, touche picturale",
        "example": "Le Radeau de la Méduse, 1818-1819"
      },
      {
        "title": "XXe-XXIe",
        "desc": "Matisse, Pollock, Warhol, Cattelan, Probst, Cahun",
        "words": "papiers découpés, dripping, sérigraphie, photographie",
        "example": "Matisse, La Gerbe et L'Escargot, 1953"
      }
    ]
  },
  {
    "id": "hida_rencontre",
    "name": "Rencontre avec les œuvres",
    "shortName": "Rencontre",
    "category": "forme",
    "summary": "Décrire (formel et iconographique), référencer, s'informer, interpréter, juger : la lecture d'œuvre en 5 temps.",
    "pitfalls": "L'interprétation ne doit pas arriver d'emblée : elle découle de la description, des références et des informations.",
        "cours": "Trois piliers. L'histoire des arts repose sur la fréquentation des œuvres et des artistes (expositions, musées, cinéma, spectacle vivant, lectures), la pratique artistique et l'acquisition de connaissances. Objectif : créer les conditions de l'expérience esthétique. La lecture d'œuvre suit une méthodologie en cinq temps.\n\nDécrire. Premier temps, fondamental : décrire ce que l'on perçoit, éléments formels et iconographiques distingués. La description formelle nomme médias, supports et techniques (peinture, sculpture, dessin, photographie, installation, film, performance), puis composition, échelle, format, matière, texture, lumière, couleurs, nuances. La description iconographique nomme ce que les formes représentent. Du général au particulier, en contextualisant la rencontre (reproduction, musée, extérieur), comme pour quelqu'un qui ne peut pas voir.\n\nRéférences et informations. Le deuxième temps dit ce que l'œuvre évoque : références artistiques, scientifiques, historiques, d'actualité ou personnelles. Le troisième apporte artiste, date, titre, biographie et contexte social, culturel, géographique, historique, artistique ou politique, sans encore interpréter.\n\nInterpréter et juger. Le quatrième temps, l'interprétation, dit ce que l'on interprète et imagine ; elle ne vient pas d'emblée, elle découle des éléments précédents, déductive et argumentée, même si elle reste subjective et imaginative. Le cinquième, l'avis critique, jusqu'au jugement de goût, découle aussi de tout ce qui précède. Émotion et raison, perception sensible et pensée critique s'y articulent.\n\nÀ retenir. Trois piliers, cinq temps : décrire, référencer, informer, interpréter, juger, dans cet ordre.",
"items": [
      {
        "title": "3 piliers",
        "desc": "Fréquentation des œuvres, pratique artistique, acquisition de connaissances",
        "words": "expositions, musées, cinéma, spectacle vivant",
        "example": "Créer les conditions de l'expérience esthétique"
      },
      {
        "title": "Décrire",
        "desc": "Éléments formels et iconographiques, du général au particulier",
        "words": "médias, supports, techniques, composition, échelle, matière, lumière, couleurs",
        "example": "Décrire comme à quelqu'un qui ne peut pas voir"
      },
      {
        "title": "Références et informations",
        "desc": "Ce que cela évoque ; artiste, date, titre, contexte",
        "words": "social, culturel, géographique, historique, politique",
        "example": "Contextualiser la rencontre : reproduction, musée, extérieur"
      },
      {
        "title": "Interpréter et juger",
        "desc": "Interprétation déductive et argumentée, puis avis critique",
        "words": "émotion et raison, jugement de goût",
        "example": "Le sensible : percevoir par les sens, esthétique"
      }
    ]
  },
  {
    "id": "hida_vocabulaire",
    "name": "Vocabulaire de l'histoire des arts",
    "shortName": "Vocabulaire",
    "category": "forme",
    "summary": "Esthétique, sensible, sfumato, perspective, allégorie, sublime, touche, composition pyramidale, dripping, all-over.",
    "pitfalls": "Allégorie = personnification d'une idée abstraite avec des attributs symboliques (La Liberté de Delacroix).",
        "cours": "Esthétique et sensible. Esthétique vient du grec aisthètikos, qui a la faculté de sentir, sensible, perceptible : percevoir par les sens. C'est la partie de la philosophie qui étudie la sensibilité artistique et définit le beau. Le sensible articule émotion et raison : donner un sens, c'est donner une direction.\n\nLe lexique de la Renaissance. La perspective organise l'espace représenté, avec ligne d'horizon et point de vue ; elle est géométrique ou atmosphérique. Le sfumato, modelé vaporeux fondant contours et transitions, caractérise La Joconde de Léonard de Vinci, de 1503 à 1506. L'humanisme place l'homme au centre, en dialogue avec l'Antiquité ; les genres picturaux classent les sujets, du portrait au paysage. L'art figuratif représente des formes reconnaissables, l'abstrait s'en écarte.\n\nLe lexique du XIXe siècle. L'allégorie personnifie une idée abstraite : un personnage aux attributs symboliques et signes distinctifs qui l'identifient, comme la Liberté de Delacroix en 1830. Le sublime désigne ce qui dépasse et impressionne, comme le paysage de Friedrich. La touche picturale est la trace visible du pinceau, essentielle chez Monet ; la composition pyramidale organise les figures en pyramide.\n\nLe lexique du XXe siècle. L'abstraction, art non figuratif, renonce au réel reconnaissable : expressionnisme abstrait, art concret, constructivisme. Le dripping laisse goutter et projeter la peinture, le all-over couvre toute la surface sans centre privilégié, comme chez Jackson Pollock en 1948. Gestuelle, processus, corps et performance font du geste une part de l'œuvre.\n\nÀ retenir. Définis avec une œuvre : esthétique, sens ; sfumato, Vinci ; allégorie, sublime, touche, Delacroix, Friedrich, Monet ; dripping, Pollock.",
"items": [
      {
        "title": "Esthétique / sensible",
        "desc": "Du grec aisthètikos : percevoir par les sens ; étude du beau",
        "words": "émotion et raison, perception sensorielle",
        "example": "Donner un sens, une direction"
      },
      {
        "title": "Renaissance",
        "desc": "Perspective, sfumato, humanisme, genres picturaux",
        "words": "ligne d'horizon, point de vue, représentation",
        "example": "Figuratif contre abstrait"
      },
      {
        "title": "XIXe",
        "desc": "Allégorie, sublime, touche picturale, composition pyramidale",
        "words": "projection, identification",
        "example": "Delacroix, Friedrich"
      },
      {
        "title": "XXe",
        "desc": "Abstraction, dripping, all-over, gestuelle, processus, performance",
        "words": "non figuratif, art concret, constructivisme",
        "example": "Pollock"
      }
    ]
  }
];

const PHRASES_PITFALLS_MEMO = [
  {
    "word": "6 domaines / 5 périodes",
    "caseA": "6 domaines : espace, langage, quotidien, son, spectacle vivant, visuel",
    "caseB": "5 périodes : préhistoire-antiquité, Moyen Âge, Temps modernes, XIXe, XXe-XXIe"
  },
  {
    "word": "formel / iconographique",
    "caseA": "Formel : médias, composition, matière, lumière, couleurs",
    "caseB": "Iconographique : éléments reconnus et nommés (un homme, un arbre...)"
  },
  {
    "word": "classicisme / baroque",
    "caseA": "Classicisme : ordre, raison, perfection, Louis XIV, Poussin",
    "caseB": "Baroque : exubérance des formes, écart avec la rigueur"
  },
  {
    "word": "romantisme / classicisme",
    "caseA": "Romantisme : sentiment, sublime, intimité, couleur (Baudelaire)",
    "caseB": "En opposition au classicisme des XVIIe-XVIIIe siècles"
  },
  {
    "word": "interpréter / décrire",
    "caseA": "Décrire d'abord : ce que je perçois, factuel",
    "caseB": "Interpréter ensuite : déductif, argumenté, jamais d'emblée"
  },
  {
    "word": "liste de 2008",
    "caseA": "Repères 6 domaines x 5 périodes, liste d'exemples",
    "caseB": "Non exhaustive : liberté de choisir hors liste"
  }
];

const PHRASES_STEPS_DATA = [
  {
    "id": 1,
    "title": "Les 6 domaines",
    "subtitle": "L'histoire des arts à l'école depuis 2008",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 1",
        "title": "Pas que de la peinture",
        "body": "Depuis 2008, l'histoire des arts couvre 6 domaines, pas seulement la peinture.\n\n• Arts de l'espace, arts du langage\n• Arts du quotidien, arts du son\n• Arts du spectacle vivant, arts du visuel\n\n• La liste d'œuvres croise ces 6 domaines avec 5 périodes.\n• Cette liste n'est pas exhaustive.\n\nÀ retenir : 6 domaines × 5 périodes, et une liste non exhaustive.",
        "tip": "Architecture, littérature, musique, danse, cinéma : tout compte."
      },
      {
        "type": "qcm",
        "natureId": "hida_domaines",
        "prompt": "Combien de domaines depuis 2008 ?",
        "options": [
          "4",
          "5",
          "6"
        ],
        "answer": 2,
        "hint": "Espace, langage, quotidien...",
        "explanationRight": "Exact ! 6 domaines.",
        "explanationWrong": "6 domaines, 5 périodes : ne confonds pas les deux nombres.",
        "testTip": "6 domaines."
      },
      {
        "type": "qcm",
        "natureId": "hida_domaines",
        "prompt": "Le MUCEM de Ricciotti (2013) relève des arts...",
        "options": [
          "De l'espace",
          "Du son",
          "Du langage"
        ],
        "answer": 0,
        "hint": "Architecture.",
        "explanationRight": "Exact ! Architecture : arts de l'espace.",
        "explanationWrong": "Un bâtiment relève des arts de l'espace.",
        "testTip": "MUCEM = espace."
      },
      {
        "type": "clickword",
        "natureId": "hida_domaines",
        "prompt": "Clique sur le domaine du spectacle vivant :",
        "tokens": [
          "Théâtre et danse",
          "Mobilier et bijoux",
          "Roman et poésie"
        ],
        "correctIndex": 0,
        "hint": "Scène vivante.",
        "explanationRight": "Bien vu ! Théâtre, danse, cirque : spectacle vivant.",
        "explanationWrong": "Mobilier = quotidien, roman = langage.",
        "testTip": "Spectacle vivant = scène."
      },
      {
        "type": "axes",
        "natureId": "hida_domaines",
        "sentence": "Un roman ; une photographie",
        "prompt": "Place chaque œuvre dans son domaine :",
        "axes": [
          {
            "label": "Un roman",
            "options": [
              "Arts du langage",
              "Arts du visuel"
            ],
            "answer": 0
          },
          {
            "label": "Une photographie",
            "options": [
              "Arts du langage",
              "Arts du visuel"
            ],
            "answer": 1
          }
        ],
        "hint": "Texte contre image.",
        "explanationRight": "Parfait ! Roman = langage, photographie = visuel.",
        "explanationWrong": "Le roman relève du langage, la photo du visuel.",
        "testTip": "Langage / visuel."
      },
      {
        "type": "qcm",
        "natureId": "hida_domaines",
        "prompt": "Mobilier, bijoux, objets d'art : ce sont les arts...",
        "options": [
          "Du quotidien",
          "Du son",
          "De l'espace"
        ],
        "answer": 0,
        "hint": "Objets de tous les jours.",
        "explanationRight": "Exact ! Arts du quotidien.",
        "explanationWrong": "Objets, mobilier, bijoux : arts du quotidien.",
        "testTip": "Quotidien = objets."
      },
      {
        "type": "duel",
        "natureId": "hida_domaines",
        "word": "domaine",
        "sentenceA": "On n'étudie que des peintures célèbres en histoire des arts.",
        "sentenceB": "On croise architecture, musique, danse et cinéma sur la frise.",
        "prompt": "Dans quelle phrase l'histoire des arts est-elle bien comprise ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 1,
        "hint": "Diversité des domaines.",
        "explanationRight": "Exact ! 6 domaines, pas seulement la peinture.",
        "explanationWrong": "Réduire à la peinture oublie 5 domaines.",
        "testTip": "6 domaines croisés."
      },
      {
        "type": "ardoise",
        "natureId": "hida_domaines",
        "title": "Ardoise — 6 domaines",
        "prompt": "Écris de mémoire, en 3 points : 1) les 6 domaines de l'histoire des arts ; 2) le domaine du MUCEM, 2013 ; 3) le domaine du mobilier et des bijoux.",
        "checklist": [
          "1) Arts de l'espace, du langage, du quotidien, du son, du spectacle vivant, du visuel",
          "2) MUCEM : arts de l'espace",
          "3) Mobilier, bijoux : arts du quotidien"
        ],
        "tip": "Page blanche : écris d'abord, vérifie ensuite. Indice : 6 domaines depuis 2008."
      }
    ]
  },
  {
    "id": 2,
    "title": "Les 5 périodes",
    "subtitle": "Les grands repères chronologiques",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 2",
        "title": "Les 5 périodes, dans l'ordre",
        "body": "Cinq périodes, dans l'ordre, servent de repères pour situer une œuvre.\n\n• 1. Préhistoire et Antiquité gallo-romaine\n• 2. Moyen Âge : 476-1492\n• 3. Temps modernes : 1492-1789\n• 4. XIXe siècle\n• 5. XXe et XXIe siècles\n\nÀ retenir : 1492 ouvre les Temps modernes, 1789 les ferme.",
        "tip": "1492 et 1789 : les deux bornes des Temps modernes."
      },
      {
        "type": "qcm",
        "natureId": "hida_periodes",
        "prompt": "La grotte Chauvet (36 000 ans BP) relève de...",
        "options": [
          "La Préhistoire",
          "Le Moyen Âge",
          "Les Temps modernes"
        ],
        "answer": 0,
        "hint": "Avant l'écriture.",
        "explanationRight": "Exact ! Préhistoire, grotte ornée.",
        "explanationWrong": "36 000 ans : bien avant le Moyen Âge.",
        "testTip": "Chauvet = Préhistoire.",
        "image": "chauvet.jpg",
        "imageAlt": "Peintures de la grotte Chauvet"
      },
      {
        "type": "qcm",
        "natureId": "hida_periodes",
        "prompt": "Vézelay, basilique romane (1120-1140), relève du...",
        "options": [
          "XIXe siècle",
          "Moyen Âge",
          "XXe siècle"
        ],
        "answer": 1,
        "hint": "Art roman.",
        "explanationRight": "Exact ! Moyen Âge, art roman.",
        "explanationWrong": "1120-1140 : Moyen Âge roman.",
        "testTip": "Vézelay = Moyen Âge.",
        "image": "vezelay.jpg",
        "imageAlt": "Basilique de Vézelay"
      },
      {
        "type": "axes",
        "natureId": "hida_periodes",
        "sentence": "Monet, La gare Saint-Lazare, 1877 ; La Joconde, 1503-1506",
        "prompt": "Place chaque œuvre dans sa période :",
        "axes": [
          {
            "label": "La gare Saint-Lazare, 1877",
            "options": [
              "XIXe siècle",
              "Temps modernes"
            ],
            "answer": 0
          },
          {
            "label": "La Joconde, 1503-1506",
            "options": [
              "XIXe siècle",
              "Temps modernes"
            ],
            "answer": 1
          }
        ],
        "hint": "1877 contre 1503.",
        "explanationRight": "Parfait ! Monet au XIXe, Vinci aux Temps modernes.",
        "explanationWrong": "1877 = XIXe ; 1503 = Temps modernes.",
        "testTip": "Dates = périodes."
      },
      {
        "type": "qcm",
        "natureId": "hida_periodes",
        "prompt": "Les Temps modernes vont de...",
        "options": [
          "476 à 1492",
          "1492 à 1789",
          "1789 à 1900"
        ],
        "answer": 1,
        "hint": "Découvertes aux Lumières.",
        "explanationRight": "Exact ! 1492-1789.",
        "explanationWrong": "476-1492 = Moyen Âge. Temps modernes : 1492-1789.",
        "testTip": "1492-1789."
      },
      {
        "type": "clickword",
        "natureId": "hida_periodes",
        "prompt": "Clique sur l'œuvre de l'Antiquité :",
        "tokens": [
          "Portraits du Fayoum",
          "La Gerbe de Matisse",
          "Marilyn de Warhol"
        ],
        "correctIndex": 0,
        "hint": "Égypte romaine.",
        "explanationRight": "Bien vu ! Fayoum, Ier-IIIe siècle, encaustique.",
        "explanationWrong": "Matisse et Warhol sont au XXe siècle.",
        "testTip": "Fayoum = Antiquité.",
        "image": "fayoum.jpg",
        "imageAlt": "Portrait du Fayoum"
      },
      {
        "type": "qcm",
        "natureId": "hida_oeuvres",
        "prompt": "Les portraits du Fayoum sont peints...",
        "options": [
          "À l'encaustique, échelle 1",
          "En sérigraphie",
          "En papiers découpés"
        ],
        "answer": 0,
        "hint": "Cire pigmentée.",
        "explanationRight": "Exact ! Encaustique, à échelle 1.",
        "explanationWrong": "Sérigraphie = Warhol, papiers découpés = Matisse.",
        "testTip": "Fayoum = encaustique."
      },
      {
        "type": "ardoise",
        "natureId": "hida_periodes",
        "title": "Ardoise — 5 périodes",
        "prompt": "Écris de mémoire, en 3 points : 1) les 5 périodes, dans l'ordre ; 2) les bornes du Moyen Âge ; 3) les bornes des Temps modernes.",
        "checklist": [
          "1) Préhistoire et Antiquité gallo-romaine, Moyen Âge, Temps modernes, XIXe siècle, XXe et XXIe siècles",
          "2) Moyen Âge : 476-1492",
          "3) Temps modernes : 1492-1789"
        ],
        "tip": "Page blanche : écris d'abord, vérifie ensuite. Indice : 1492 et 1789 bornent les Temps modernes."
      }
    ]
  },
  {
    "id": 3,
    "title": "Renaissance et classicisme",
    "subtitle": "Humanisme, perspective, ordre et raison",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 3",
        "title": "Renaissance, puis classicisme",
        "body": "Deux moments des Temps modernes : la Renaissance explore, le classicisme ordonne.\n\n• Renaissance : humanisme, perspective, sfumato.\n• Ex. : La Joconde, 1503-1506.\n\n• Classicisme : ordre, raison, perfection, sous Louis XIV.\n• Ex. : Poussin, Les Bergers d'Arcadie, 1637-1638.\n\n• Hiérarchie des genres (1667), du plus noble au moins noble :\n  histoire > portrait > scène de genre > paysage > nature morte.\n\nÀ retenir : Renaissance = humanisme et perspective ; classicisme = ordre et raison.",
        "tip": "Classicisme : ordre et raison, contre l'exubérance baroque."
      },
      {
        "type": "qcm",
        "natureId": "hida_courants",
        "prompt": "Le sfumato est associé à...",
        "options": [
          "Léonard de Vinci",
          "Claude Monet",
          "Andy Warhol"
        ],
        "answer": 0,
        "hint": "Contours fondus.",
        "explanationRight": "Exact ! Le sfumato de Vinci, dans La Joconde.",
        "explanationWrong": "Monet : touche impressionniste. Warhol : sérigraphie.",
        "testTip": "Sfumato = Vinci.",
        "image": "joconde.jpg",
        "imageAlt": "La Joconde de Léonard de Vinci"
      },
      {
        "type": "qcm",
        "natureId": "hida_courants",
        "prompt": "Le classicisme français s'épanouit sous...",
        "options": [
          "Louis XIV",
          "Napoléon",
          "La Ve République"
        ],
        "answer": 0,
        "hint": "Grand siècle.",
        "explanationRight": "Exact ! Sous Louis XIV, ordre, raison, perfection.",
        "explanationWrong": "Le classicisme français est celui du règne de Louis XIV.",
        "testTip": "Classicisme = Louis XIV."
      },
      {
        "type": "duel",
        "natureId": "hida_courants",
        "word": "classicisme",
        "sentenceA": "Composition ordonnée, raison, perfection des formes chez Poussin.",
        "sentenceB": "Exubérance, mouvement et profusion décorative.",
        "prompt": "Dans quelle phrase reconnaît-on le CLASSICISME ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Ordre contre exubérance.",
        "explanationRight": "Exact ! Ordre, raison, perfection : classicisme.",
        "explanationWrong": "L'exubérance relève du baroque, pas du classicisme.",
        "testTip": "Classicisme = ordre.",
        "image": "poussin.jpg",
        "imageAlt": "Les Bergers d'Arcadie de Poussin"
      },
      {
        "type": "qcm",
        "natureId": "hida_vocabulaire",
        "prompt": "La perspective géométrique sert à...",
        "options": [
          "Créer la profondeur sur une surface plane",
          "Découper du papier coloré",
          "Projeter de la peinture au sol"
        ],
        "answer": 0,
        "hint": "Ligne d'horizon, point de vue.",
        "explanationRight": "Exact ! Représenter la profondeur sur le plan.",
        "explanationWrong": "Papiers découpés = Matisse, projection au sol = Pollock.",
        "testTip": "Perspective = profondeur."
      },
      {
        "type": "axes",
        "natureId": "hida_courants",
        "sentence": "La Joconde, 1503-1506 ; Les Bergers d'Arcadie, 1637-1638",
        "prompt": "Associe chaque œuvre à son courant :",
        "axes": [
          {
            "label": "La Joconde",
            "options": [
              "Renaissance",
              "Classicisme"
            ],
            "answer": 0
          },
          {
            "label": "Les Bergers d'Arcadie",
            "options": [
              "Renaissance",
              "Classicisme"
            ],
            "answer": 1
          }
        ],
        "hint": "XVIe contre XVIIe.",
        "explanationRight": "Parfait ! Vinci Renaissance, Poussin classicisme.",
        "explanationWrong": "1503 = Renaissance ; 1637 = classicisme.",
        "testTip": "Vinci / Poussin."
      },
      {
        "type": "qcm",
        "natureId": "hida_oeuvres",
        "prompt": "Dans la hiérarchie des genres (1667), le genre le plus noble est...",
        "options": [
          "La nature morte",
          "La peinture d'histoire",
          "Le paysage"
        ],
        "answer": 1,
        "hint": "Le plus haut placé.",
        "explanationRight": "Exact ! Histoire > portrait > scène de genre > paysage > nature morte.",
        "explanationWrong": "La nature morte est en bas de la hiérarchie de 1667.",
        "testTip": "Histoire en tête."
      },
      {
        "type": "ardoise",
        "natureId": "hida_courants",
        "title": "Ardoise — Renaissance, classicisme",
        "prompt": "Écris de mémoire, en 3 points : 1) deux mots-clés de la Renaissance, avec une œuvre et sa date ; 2) deux mots-clés du classicisme, avec une œuvre et sa date ; 3) l'année de la hiérarchie des genres et le genre le plus noble.",
        "checklist": [
          "1) Renaissance : deux mots parmi humanisme, perspective, sfumato ; La Joconde, 1503-1506",
          "2) Classicisme : deux mots parmi ordre, raison, perfection (sous Louis XIV) ; Poussin, Les Bergers d'Arcadie, 1637-1638",
          "3) Hiérarchie des genres : 1667 ; genre le plus noble, la peinture d'histoire"
        ],
        "tip": "Page blanche : écris d'abord, vérifie ensuite. Indice : explorer d'un côté, ordonner de l'autre."
      }
    ]
  },
  {
    "id": 4,
    "title": "Le XIXe siècle",
    "subtitle": "Romantisme, allégorie, impressionnisme",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 4",
        "title": "Sentiment et lumière",
        "body": "Au XIXe siècle, le sentiment romantique puis la lumière impressionniste changent la peinture.\n\n• Romantisme : sentiment, sublime, opposition au classicisme.\n• Géricault, Le Radeau de la Méduse, 1818-1819.\n• Delacroix, La Liberté guidant le peuple, 1830 : une allégorie, c'est-à-dire personnifier une idée abstraite.\n\n• Impressionnisme : touche picturale, lumière.\n• Monet, La gare Saint-Lazare, 1877.\n\nÀ retenir : romantisme = sentiment et sublime ; impressionnisme = touche et lumière.",
        "tip": "Allégorie : personnifier une idée abstraite."
      },
      {
        "type": "qcm",
        "natureId": "hida_courants",
        "prompt": "La Liberté guidant le peuple (1830) est une...",
        "options": [
          "Allégorie",
          "Nature morte",
          "Sérigraphie"
        ],
        "answer": 0,
        "hint": "Idée personnifiée.",
        "explanationRight": "Exact ! La Liberté personnifiée, avec ses attributs symboliques.",
        "explanationWrong": "Ni nature morte ni sérigraphie : c'est une allégorie romantique.",
        "testTip": "Liberté = allégorie.",
        "image": "delacroix-liberte.jpg",
        "imageAlt": "La Liberté guidant le peuple de Delacroix"
      },
      {
        "type": "qcm",
        "natureId": "hida_courants",
        "prompt": "Le Radeau de la Méduse (1818-1819) est présenté dans le cours comme pionnier du...",
        "options": [
          "Classicisme",
          "Romantisme",
          "Pop art"
        ],
        "answer": 1,
        "hint": "Géricault, sentiment.",
        "explanationRight": "Exact ! Pionnier du romantisme selon le cours.",
        "explanationWrong": "1818, sentiment et drame : romantisme, pas classicisme.",
        "testTip": "Radeau = romantisme.",
        "image": "radeau-meduse.jpg",
        "imageAlt": "Le Radeau de la Méduse de Géricault"
      },
      {
        "type": "qcm",
        "natureId": "hida_vocabulaire",
        "prompt": "L'allégorie est...",
        "options": [
          "La personnification d'une idée abstraite",
          "Une technique de gravure",
          "Un format de tableau"
        ],
        "answer": 0,
        "hint": "Attributs symboliques.",
        "explanationRight": "Exact ! Une idée abstraite personnifiée, comme la Liberté.",
        "explanationWrong": "L'allégorie personnifie une idée, ce n'est pas une technique.",
        "testTip": "Allégorie = idée personnifiée."
      },
      {
        "type": "clickword",
        "natureId": "hida_oeuvres",
        "prompt": "Clique sur l'œuvre impressionniste :",
        "tokens": [
          "La gare Saint-Lazare, Monet",
          "La Joconde, Vinci",
          "Marilyn, Warhol"
        ],
        "correctIndex": 0,
        "hint": "Touche et lumière, 1877.",
        "explanationRight": "Bien vu ! Monet, 1877, touche impressionniste.",
        "explanationWrong": "Vinci = Renaissance, Warhol = pop art.",
        "testTip": "Monet = impressionnisme.",
        "image": "monet-gare.jpg",
        "imageAlt": "La gare Saint-Lazare de Monet"
      },
      {
        "type": "duel",
        "natureId": "hida_courants",
        "word": "romantisme",
        "sentenceA": "Ordre, raison et perfection sous Louis XIV.",
        "sentenceB": "Sentiment, sublime et drame chez Géricault et Delacroix.",
        "prompt": "Dans quelle phrase reconnaît-on le ROMANTISME ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 1,
        "hint": "Contre le classicisme.",
        "explanationRight": "Exact ! Sentiment et sublime : romantisme.",
        "explanationWrong": "Ordre et raison sous Louis XIV : c'est le classicisme.",
        "testTip": "Romantisme = sentiment."
      },
      {
        "type": "qcm",
        "natureId": "hida_oeuvres",
        "prompt": "Friedrich est associé dans le cours au...",
        "options": [
          "Sublime romantique",
          "Dripping",
          "Sfumato"
        ],
        "answer": 0,
        "hint": "Paysage et sentiment.",
        "explanationRight": "Exact ! Le sublime, au cœur du romantisme.",
        "explanationWrong": "Dripping = Pollock, sfumato = Vinci.",
        "testTip": "Friedrich = sublime.",
        "image": "friedrich.jpg",
        "imageAlt": "Paysage de Friedrich"
      },
      {
        "type": "ardoise",
        "natureId": "hida_courants",
        "title": "Ardoise — XIXe siècle",
        "prompt": "Écris de mémoire, en 3 points : 1) l'œuvre de Géricault et son mot-clé ; 2) l'œuvre de Delacroix et ce qu'elle illustre ; 3) l'œuvre de Monet et ses deux mots-clés.",
        "checklist": [
          "1) Géricault, Le Radeau de la Méduse, 1818-1819 : romantisme, sentiment et sublime",
          "2) Delacroix, La Liberté guidant le peuple, 1830 : une allégorie",
          "3) Monet, La gare Saint-Lazare, 1877 : impressionnisme, touche picturale et lumière"
        ],
        "tip": "Page blanche : écris d'abord, vérifie ensuite. Indice : deux romantiques, puis un impressionniste."
      }
    ]
  },
  {
    "id": 5,
    "title": "Le XXe siècle",
    "subtitle": "Abstraction, dripping, pop art, photographie",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 5",
        "title": "Geste, processus, image",
        "body": "Quatre repères du XXe siècle : papiers découpés, dripping, pop art, photographie.\n\n• Matisse, La Gerbe et L'Escargot, 1953 : papiers découpés.\n• Pollock : dripping, all-over, gestuelle, processus.\n• Warhol, Marilyn, 1967 : sérigraphie, pop art.\n• Photographie : Cahun, Probst, Ruff.\n\n• Abstrait : non figuratif, sans représentation reconnaissable.\n\nÀ retenir : un artiste, une technique — Matisse et le découpage, Pollock et le dripping, Warhol et la sérigraphie.",
        "tip": "Abstrait : non figuratif, sans représentation reconnaissable."
      },
      {
        "type": "qcm",
        "natureId": "hida_oeuvres",
        "prompt": "La Gerbe et L'Escargot (1953) sont de...",
        "options": [
          "Matisse",
          "Monet",
          "Poussin"
        ],
        "answer": 0,
        "hint": "Papiers découpés.",
        "explanationRight": "Exact ! Matisse, papiers découpés, 1953.",
        "explanationWrong": "Monet et Poussin sont bien avant 1953.",
        "testTip": "Matisse = papiers découpés.",
        "image": "matisse.jpg",
        "imageAlt": "La Gerbe de Matisse"
      },
      {
        "type": "qcm",
        "natureId": "hida_oeuvres",
        "prompt": "Le dripping et le all-over caractérisent...",
        "options": [
          "Pollock",
          "Vinci",
          "Delacroix"
        ],
        "answer": 0,
        "hint": "Peinture projetée au sol.",
        "explanationRight": "Exact ! Pollock, expressionnisme abstrait.",
        "explanationWrong": "Vinci : sfumato. Delacroix : romantisme.",
        "testTip": "Pollock = dripping.",
        "image": "pollock.jpg",
        "imageAlt": "Peinture de Pollock"
      },
      {
        "type": "axes",
        "natureId": "hida_oeuvres",
        "sentence": "Warhol, Marilyn, 1967 ; Matisse, La Gerbe, 1953",
        "prompt": "Associe chaque œuvre à sa technique :",
        "axes": [
          {
            "label": "Marilyn, 1967",
            "options": [
              "Sérigraphie",
              "Papiers découpés"
            ],
            "answer": 0
          },
          {
            "label": "La Gerbe, 1953",
            "options": [
              "Sérigraphie",
              "Papiers découpés"
            ],
            "answer": 1
          }
        ],
        "hint": "Pop art contre découpage.",
        "explanationRight": "Parfait ! Sérigraphie chez Warhol, papiers découpés chez Matisse.",
        "explanationWrong": "Marilyn = sérigraphie ; La Gerbe = papiers découpés.",
        "testTip": "Warhol / Matisse.",
        "image": "warhol.jpg",
        "imageAlt": "Marilyn de Warhol"
      },
      {
        "type": "qcm",
        "natureId": "hida_vocabulaire",
        "prompt": "Une œuvre abstraite est...",
        "options": [
          "Non figurative",
          "Peinte à l'encaustique",
          "Toujours en noir et blanc"
        ],
        "answer": 0,
        "hint": "Sans figure reconnaissable.",
        "explanationRight": "Exact ! Abstrait : non figuratif.",
        "explanationWrong": "L'encaustique est une technique antique, sans lien avec l'abstraction.",
        "testTip": "Abstrait = non figuratif."
      },
      {
        "type": "clickword",
        "natureId": "hida_oeuvres",
        "prompt": "Clique sur l'artiste photographe du cours :",
        "tokens": [
          "Barbara Probst",
          "Claude Monet",
          "Nicolas Poussin"
        ],
        "correctIndex": 0,
        "hint": "Exposure, 2018.",
        "explanationRight": "Bien vu ! Probst, photographie contemporaine.",
        "explanationWrong": "Monet et Poussin sont peintres, bien avant la photographie du cours.",
        "testTip": "Probst = photographie."
      },
      {
        "type": "duel",
        "natureId": "hida_vocabulaire",
        "word": "abstraction",
        "sentenceA": "Un paysage reconnaissable, avec horizon et arbres.",
        "sentenceB": "Des coulures de peinture sur toute la toile, sans figure.",
        "prompt": "Dans quelle phrase l'œuvre est-elle ABSTRAITE ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 1,
        "hint": "Non figuratif.",
        "explanationRight": "Exact ! Coulures sans figure : abstraction, all-over.",
        "explanationWrong": "Un paysage reconnaissable est figuratif.",
        "testTip": "Abstrait = sans figure."
      },
      {
        "type": "ardoise",
        "natureId": "hida_oeuvres",
        "title": "Ardoise — XXe siècle",
        "prompt": "Écris de mémoire, en 4 points : 1) la technique de Matisse, avec une œuvre ; 2) les mots-clés de Pollock ; 3) la technique de Warhol, avec une œuvre ; 4) un photographe vu dans l'étape.",
        "checklist": [
          "1) Matisse : papiers découpés, La Gerbe et L'Escargot, 1953",
          "2) Pollock : dripping, all-over, gestuelle, processus",
          "3) Warhol : sérigraphie, pop art, Marilyn, 1967",
          "4) Photographie : un nom parmi Cahun, Probst, Ruff"
        ],
        "tip": "Page blanche : écris d'abord, vérifie ensuite. Indice : un artiste, une technique."
      }
    ]
  },
  {
    "id": 6,
    "title": "Rencontrer et lire une œuvre",
    "subtitle": "Décrire, référencer, s'informer, interpréter, juger",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 6",
        "title": "La lecture en 5 temps",
        "body": "Rencontrer une œuvre suit un ordre : on décrit d'abord, on interprète ensuite.\n\nLes 3 piliers :\n• fréquentation des œuvres\n• pratique artistique\n• acquisition de connaissances\n\nLa lecture d'œuvre, en 5 temps :\n• 1. Décrire (formel et iconographique)\n• 2. Référencer\n• 3. S'informer\n• 4. Interpréter\n• 5. Juger\n\n• Esthétique : du grec aisthètikos, percevoir par les sens.\n\nÀ retenir : décrire avant d'interpréter, et juger en dernier.",
        "tip": "L'interprétation vient après la description, jamais d'emblée."
      },
      {
        "type": "qcm",
        "natureId": "hida_rencontre",
        "prompt": "La première étape de la lecture d'œuvre est...",
        "options": [
          "Juger",
          "Décrire",
          "Interpréter"
        ],
        "answer": 1,
        "hint": "D'abord regarder.",
        "explanationRight": "Exact ! Décrire, du général au particulier.",
        "explanationWrong": "Interpréter et juger viennent après la description.",
        "testTip": "Décrire d'abord."
      },
      {
        "type": "qcm",
        "natureId": "hida_rencontre",
        "prompt": "Les 3 piliers sont...",
        "options": [
          "Fréquentation, pratique, connaissances",
          "Copie, récitation, examen",
          "Visite, achat, exposition"
        ],
        "answer": 0,
        "hint": "Rencontrer, faire, savoir.",
        "explanationRight": "Exact ! Fréquentation des œuvres, pratique, connaissances.",
        "explanationWrong": "Les piliers : fréquenter, pratiquer, acquérir des connaissances.",
        "testTip": "3 piliers."
      },
      {
        "type": "axes",
        "natureId": "hida_rencontre",
        "sentence": "Nommer le format et l'échelle ; nommer les personnages reconnus",
        "prompt": "Classe chaque description :",
        "axes": [
          {
            "label": "Format et échelle",
            "options": [
              "Formelle",
              "Iconographique"
            ],
            "answer": 0
          },
          {
            "label": "Personnages reconnus",
            "options": [
              "Formelle",
              "Iconographique"
            ],
            "answer": 1
          }
        ],
        "hint": "Formes contre éléments identifiés.",
        "explanationRight": "Parfait ! Formel = médias, format, échelle ; iconographique = éléments reconnus.",
        "explanationWrong": "Ne confonds pas formel et iconographique.",
        "testTip": "Formel / iconographique."
      },
      {
        "type": "qcm",
        "natureId": "hida_vocabulaire",
        "prompt": "« Esthétique » vient d'un mot grec qui signifie...",
        "options": [
          "Percevoir par les sens",
          "Dessiner en perspective",
          "Exposer au musée"
        ],
        "answer": 0,
        "hint": "Aisthètikos.",
        "explanationRight": "Exact ! Percevoir par les sens, étude du beau.",
        "explanationWrong": "Esthétique : perception par les sens.",
        "testTip": "Esthétique = percevoir."
      },
      {
        "type": "duel",
        "natureId": "hida_rencontre",
        "word": "interprétation",
        "sentenceA": "« J'aime, c'est beau », dit d'emblée sans regarder.",
        "sentenceB": "Après description et informations, l'élève propose une lecture argumentée.",
        "prompt": "Dans quelle phrase l'interprétation est-elle bien menée ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 1,
        "hint": "Déductive et argumentée.",
        "explanationRight": "Exact ! L'interprétation découle de la description et des informations.",
        "explanationWrong": "Un avis d'emblée n'est pas une interprétation argumentée.",
        "testTip": "Interpréter après décrire."
      },
      {
        "type": "qcm",
        "natureId": "hida_rencontre",
        "prompt": "Le jugement, dernier temps, est...",
        "options": [
          "Un avis critique argumenté",
          "La première impression",
          "Le titre de l'œuvre"
        ],
        "answer": 0,
        "hint": "Émotion et raison.",
        "explanationRight": "Exact ! Un avis critique, après tout le parcours de lecture.",
        "explanationWrong": "Le jugement conclut, il ne commence pas la lecture.",
        "testTip": "Juger en dernier."
      },
      {
        "type": "ardoise",
        "natureId": "hida_rencontre",
        "title": "Ardoise — Lecture d'œuvre",
        "prompt": "Écris de mémoire, en 3 points : 1) les 5 temps de la lecture d'œuvre, dans l'ordre ; 2) les 3 piliers ; 3) le sens du mot esthétique.",
        "checklist": [
          "1) Décrire, référencer, s'informer, interpréter, juger",
          "2) Fréquentation des œuvres, pratique artistique, acquisition de connaissances",
          "3) Esthétique : du grec aisthètikos, percevoir par les sens"
        ],
        "tip": "Page blanche : écris d'abord, vérifie ensuite. Indice : décrire d'abord, juger en dernier."
      }
    ]
  }
];

const PHRASES_EXAM_BANK_L2 = [
  {
    "natureId": "hida_domaines",
    "sentence": "Architecture et jardins relèvent des arts...",
    "target": "Architecture",
    "prompt": "Architecture et jardins relèvent de quel domaine artistique ?",
    "options": [
      "Du son",
      "De l'espace",
      "Du langage",
      "Du quotidien"
    ],
    "answer": 1,
    "hint": "Bâtiments.",
    "expRight": "Arts de l'espace.",
    "expWrong": "Architecture = espace.",
    "testTip": "Espace."
  },
  {
    "natureId": "hida_periodes",
    "sentence": "Moyen Âge : quelles dates dans le cours ?",
    "target": "Moyen Âge",
    "prompt": "Quelles sont les dates du Moyen Âge dans le cours ?",
    "options": [
      "1492-1789",
      "476-1492",
      "1789-1914",
      "36 000 ans BP"
    ],
    "answer": 1,
    "hint": "Chute de Rome à Découvertes.",
    "expRight": "476-1492.",
    "expWrong": "Moyen Âge = 476-1492.",
    "testTip": "476-1492."
  },
  {
    "natureId": "hida_courants",
    "sentence": "Ordre, raison, quête de perfection, Louis XIV : c'est...",
    "target": "Louis XIV",
    "prompt": "Ordre, raison, perfection sous Louis XIV : quel courant ?",
    "image": "poussin.jpg",
    "imageAlt": "Les Bergers d'Arcadie de Poussin",
    "options": [
      "Le baroque",
      "Le classicisme",
      "Le romantisme",
      "L'impressionnisme"
    ],
    "answer": 1,
    "hint": "Poussin, Racine.",
    "expRight": "Le classicisme.",
    "expWrong": "Classicisme.",
    "testTip": "Classicisme."
  },
  {
    "natureId": "hida_courants",
    "sentence": "Figures allongées, compositions désordonnées, El Greco, dès 1520 : c'est...",
    "target": "El Greco",
    "prompt": "Figures allongées et compositions désordonnées chez El Greco : quel courant ?",
    "options": [
      "Le maniérisme",
      "Le néo-classicisme",
      "Le réalisme",
      "L'abstraction"
    ],
    "answer": 0,
    "hint": "Fin de la Renaissance.",
    "expRight": "Le maniérisme.",
    "expWrong": "Maniérisme.",
    "testTip": "Maniérisme."
  },
  {
    "natureId": "hida_oeuvres",
    "sentence": "La Joconde, 1503-1506, est l'œuvre de...",
    "target": "La Joconde",
    "prompt": "Qui a peint La Joconde ?",
    "image": "joconde.jpg",
    "imageAlt": "La Joconde",
    "options": [
      "Poussin",
      "Léonard de Vinci",
      "Delacroix",
      "Matisse"
    ],
    "answer": 1,
    "hint": "Renaissance, sfumato.",
    "expRight": "Léonard de Vinci.",
    "expWrong": "Vinci.",
    "testTip": "Vinci."
  },
  {
    "natureId": "hida_oeuvres",
    "sentence": "Les Bergers d'Arcadie, 1637-1638, sont de...",
    "target": "Bergers d'Arcadie",
    "prompt": "Qui a peint Les Bergers d'Arcadie ?",
    "image": "poussin.jpg",
    "imageAlt": "Les Bergers d'Arcadie",
    "options": [
      "Nicolas Poussin",
      "Monet",
      "Pollock",
      "Warhol"
    ],
    "answer": 0,
    "hint": "Classicisme français.",
    "expRight": "Nicolas Poussin.",
    "expWrong": "Poussin.",
    "testTip": "Poussin."
  },
  {
    "natureId": "hida_vocabulaire",
    "sentence": "Le sfumato relève du vocabulaire de...",
    "target": "sfumato",
    "prompt": "Le sfumato relève du vocabulaire de quelle période ?",
    "image": "joconde.jpg",
    "imageAlt": "La Joconde, exemple de sfumato",
    "options": [
      "La Renaissance",
      "Le Land Art",
      "La musique",
      "La danse"
    ],
    "answer": 0,
    "hint": "Vinci.",
    "expRight": "Renaissance.",
    "expWrong": "Sfumato = Renaissance.",
    "testTip": "Renaissance."
  },
  {
    "natureId": "hida_rencontre",
    "sentence": "Décrire les médias, la composition, la matière et la lumière, c'est la description...",
    "target": "composition",
    "prompt": "Décrire médias, composition, matière et lumière : quel type de description ?",
    "options": [
      "Iconographique",
      "Formelle",
      "Critique",
      "Historique"
    ],
    "answer": 1,
    "hint": "Formes et techniques.",
    "expRight": "Description formelle.",
    "expWrong": "Formel.",
    "testTip": "Formel."
  },
  {
    "natureId": "hida_periodes",
    "sentence": "La Renaissance, Louis XIV et les Lumières appartiennent aux...",
    "target": "Renaissance",
    "prompt": "Renaissance, Louis XIV et Lumières appartiennent à quelle période ?",
    "options": [
      "Temps modernes",
      "Moyen Âge",
      "XIXe siècle",
      "XXe siècle"
    ],
    "answer": 0,
    "hint": "1492-1789.",
    "expRight": "Temps modernes.",
    "expWrong": "Temps modernes.",
    "testTip": "1492-1789."
  },
  {
    "natureId": "hida_courants",
    "sentence": "Réalisme, naturalisme, impressionnisme, symbolisme sont des courants du...",
    "target": "impressionnisme",
    "prompt": "Réalisme, impressionnisme, symbolisme sont des courants de quel siècle ?",
    "options": [
      "XVIIe siècle",
      "XIXe siècle",
      "Moyen Âge",
      "XXIe siècle"
    ],
    "answer": 1,
    "hint": "Lexique du cours 2.",
    "expRight": "XIXe siècle.",
    "expWrong": "XIXe.",
    "testTip": "XIXe."
  },
  {
    "natureId": "hida_oeuvres",
    "sentence": "Marilyn, 1967, sérigraphie, est une œuvre de...",
    "target": "Marilyn",
    "prompt": "Qui est l'artiste de Marilyn en sérigraphie ?",
    "image": "warhol.jpg",
    "imageAlt": "Marilyn en sérigraphie",
    "options": [
      "Matisse",
      "Andy Warhol",
      "Cattelan",
      "Probst"
    ],
    "answer": 1,
    "hint": "Pop art.",
    "expRight": "Andy Warhol.",
    "expWrong": "Warhol.",
    "testTip": "Warhol."
  },
  {
    "natureId": "hida_domaines",
    "sentence": "Théâtre, danse et cirque relèvent des arts...",
    "target": "danse",
    "prompt": "Théâtre, danse et cirque relèvent de quel domaine ?",
    "options": [
      "Du visuel",
      "Du spectacle vivant",
      "De l'espace",
      "Du quotidien"
    ],
    "answer": 1,
    "hint": "Pina Bausch.",
    "expRight": "Spectacle vivant.",
    "expWrong": "Spectacle vivant.",
    "testTip": "Spectacle."
  },
  {
    "natureId": "hida_vocabulaire",
    "sentence": "Dripping et all-over relèvent du vocabulaire du...",
    "target": "Dripping",
    "prompt": "Dripping et all-over relèvent du vocabulaire de quel siècle ?",
    "image": "pollock.jpg",
    "imageAlt": "Peinture en dripping de Pollock",
    "options": [
      "XIXe siècle",
      "XXe siècle",
      "Moyen Âge",
      "Classicisme"
    ],
    "answer": 1,
    "hint": "Pollock.",
    "expRight": "XXe siècle, expressionnisme abstrait.",
    "expWrong": "XXe.",
    "testTip": "Pollock."
  },
  {
    "natureId": "hida_rencontre",
    "sentence": "Fréquentation des œuvres, pratique artistique, acquisition de connaissances : ce sont...",
    "target": "Fréquentation",
    "prompt": "Fréquentation des œuvres, pratique et connaissances : comment le cours les nomme-t-il ?",
    "options": [
      "Les 6 domaines",
      "Les 3 piliers",
      "Les 5 périodes",
      "Les genres picturaux"
    ],
    "answer": 1,
    "hint": "Piliers du cours.",
    "expRight": "Les 3 piliers de l'enseignement.",
    "expWrong": "3 piliers.",
    "testTip": "Piliers."
  },
  {
    "natureId": "hida_periodes",
    "sentence": "Lascaux, scène du puits, 22 000 BP, relève de...",
    "target": "Lascaux",
    "prompt": "Lascaux relève de quelle période ?",
    "image": "lascaux.jpg",
    "imageAlt": "Peinture de la grotte de Lascaux",
    "options": [
      "L'Antiquité gallo-romaine",
      "La Préhistoire",
      "Le Moyen Âge",
      "La Renaissance"
    ],
    "answer": 1,
    "hint": "Grotte ornée magdalénienne.",
    "expRight": "Préhistoire.",
    "expWrong": "Préhistoire.",
    "testTip": "Lascaux."
  },
  {
    "natureId": "hida_courants",
    "sentence": "Retour à la simplicité, au calme, à l'épure, références à l'Antiquité, deuxième moitié du XVIIIe : c'est...",
    "target": "épure",
    "prompt": "Retour à la simplicité et références à l'Antiquité au XVIIIe : quel courant ?",
    "options": [
      "Le rococo",
      "Le néo-classicisme",
      "Le romantisme",
      "Le maniérisme"
    ],
    "answer": 1,
    "hint": "Contre les exubérances du rococo.",
    "expRight": "Le néo-classicisme.",
    "expWrong": "Néo-classicisme.",
    "testTip": "Néo-classique."
  }
];

const PHRASES_EXAM_BANK_L2_S2 = [
  {
    "natureId": "hida_domaines",
    "sentence": "Objets d'art, mobilier et bijoux relèvent des arts...",
    "target": "mobilier",
    "prompt": "Objets d'art, mobilier et bijoux relèvent de quel domaine ?",
    "options": [
      "Du quotidien",
      "Du son",
      "De l'espace",
      "Du langage"
    ],
    "answer": 0,
    "hint": "Objets.",
    "expRight": "Arts du quotidien.",
    "expWrong": "Quotidien.",
    "testTip": "Quotidien."
  },
  {
    "natureId": "hida_periodes",
    "sentence": "Croisades, rôle de l'Église, guerre de Cent Ans : quelle période ?",
    "target": "Croisades",
    "prompt": "Croisades, Église, guerre de Cent Ans : quelle période ?",
    "options": [
      "Temps modernes",
      "Moyen Âge",
      "XIXe siècle",
      "Préhistoire"
    ],
    "answer": 1,
    "hint": "476-1492.",
    "expRight": "Moyen Âge.",
    "expWrong": "Moyen Âge.",
    "testTip": "Moyen Âge."
  },
  {
    "natureId": "hida_courants",
    "sentence": "La hiérarchie des genres en peinture date de...",
    "target": "hiérarchie des genres",
    "prompt": "De quand date la hiérarchie des genres en peinture ?",
    "options": [
      "1503",
      "1667",
      "1830",
      "1948"
    ],
    "answer": 1,
    "hint": "Académie royale.",
    "expRight": "1667.",
    "expWrong": "1667.",
    "testTip": "1667."
  },
  {
    "natureId": "hida_oeuvres",
    "sentence": "La gare Saint-Lazare, 1877, est une œuvre de...",
    "target": "gare Saint-Lazare",
    "prompt": "Qui a peint La gare Saint-Lazare ?",
    "image": "monet-gare.jpg",
    "imageAlt": "La gare Saint-Lazare de Monet",
    "options": [
      "Delacroix",
      "Claude Monet",
      "Friedrich",
      "Matisse"
    ],
    "answer": 1,
    "hint": "Impressionnisme.",
    "expRight": "Claude Monet.",
    "expWrong": "Monet.",
    "testTip": "Monet."
  },
  {
    "natureId": "hida_vocabulaire",
    "sentence": "Personnification d'une idée abstraite avec attributs symboliques : c'est...",
    "target": "attributs symboliques",
    "prompt": "Personnifier une idée abstraite avec des attributs symboliques, c'est quoi ?",
    "options": [
      "Le sfumato",
      "L'allégorie",
      "Le dripping",
      "La perspective"
    ],
    "answer": 1,
    "hint": "La Liberté de Delacroix.",
    "expRight": "L'allégorie.",
    "expWrong": "Allégorie.",
    "testTip": "Allégorie."
  },
  {
    "natureId": "hida_rencontre",
    "sentence": "Dire ce que l'œuvre m'évoque, à quoi elle me fait penser, c'est le temps des...",
    "target": "évoque",
    "prompt": "Dire ce que l'œuvre évoque, c'est quel temps de la lecture d'œuvre ?",
    "options": [
      "Informations",
      "Références",
      "Dimensions",
      "Domaines"
    ],
    "answer": 1,
    "hint": "Après la description.",
    "expRight": "Les références.",
    "expWrong": "Références.",
    "testTip": "Références."
  },
  {
    "natureId": "hida_periodes",
    "sentence": "Premier Empire, expansion industrielle et urbaine, installation de la démocratie et de la République : quel siècle, selon les repères du cours ?",
    "target": "expansion industrielle",
    "prompt": "Premier Empire et expansion industrielle : quel siècle selon le cours ?",
    "options": [
      "XVIIe",
      "XIXe",
      "XXe",
      "Moyen Âge"
    ],
    "answer": 1,
    "hint": "Repères du cours.",
    "expRight": "XIXe siècle.",
    "expWrong": "XIXe.",
    "testTip": "XIXe."
  },
  {
    "natureId": "hida_courants",
    "sentence": "« Le romantisme est dans la manière de sentir » : cette définition est de...",
    "target": "manière de sentir",
    "prompt": "Qui a défini le romantisme comme une manière de sentir ?",
    "options": [
      "Boileau",
      "Baudelaire",
      "Poussin",
      "Gombrich"
    ],
    "answer": 1,
    "hint": "Curiosités esthétiques, 1846.",
    "expRight": "Charles Baudelaire.",
    "expWrong": "Baudelaire.",
    "testTip": "Baudelaire."
  },
  {
    "natureId": "hida_oeuvres",
    "sentence": "Félix, 2001, est une œuvre de...",
    "target": "Félix",
    "prompt": "Qui est l'artiste de Félix ?",
    "options": [
      "Maurizio Cattelan",
      "Andy Warhol",
      "Henri Matisse",
      "Barbara Probst"
    ],
    "answer": 0,
    "hint": "Page de titre du cours.",
    "expRight": "Maurizio Cattelan.",
    "expWrong": "Cattelan.",
    "testTip": "Cattelan."
  },
  {
    "natureId": "hida_domaines",
    "sentence": "Cinéma, photographie et arts numériques relèvent des arts...",
    "target": "photographie",
    "prompt": "Cinéma, photographie et arts numériques relèvent de quel domaine ?",
    "options": [
      "Du visuel",
      "Du son",
      "Du langage",
      "De l'espace"
    ],
    "answer": 0,
    "hint": "Images.",
    "expRight": "Arts du visuel.",
    "expWrong": "Visuel.",
    "testTip": "Visuel."
  },
  {
    "natureId": "hida_vocabulaire",
    "sentence": "Percevoir par les sens, émotion et raison : c'est le...",
    "target": "percevoir par les sens",
    "prompt": "Percevoir par les sens, émotion et raison : de quoi parle le cours ?",
    "options": [
      "Dripping",
      "Sensible / esthétique",
      "Sfumato",
      "All-over"
    ],
    "answer": 1,
    "hint": "Aisthètikos.",
    "expRight": "Le sensible, l'esthétique.",
    "expWrong": "Esthétique.",
    "testTip": "Sensible."
  },
  {
    "natureId": "hida_rencontre",
    "sentence": "La liste d'œuvres de 2008 est...",
    "target": "liste d'œuvres",
    "prompt": "Quel est le statut de la liste d'œuvres de 2008 ?",
    "options": [
      "Exhaustive et obligatoire",
      "Un repère non exhaustif, on peut choisir hors liste",
      "Réservée au lycée",
      "Limitée à la peinture"
    ],
    "answer": 1,
    "hint": "Attention du cours.",
    "expRight": "Non exhaustive : liberté de choix.",
    "expWrong": "Non exhaustive.",
    "testTip": "Repères."
  },
  {
    "natureId": "hida_oeuvres",
    "sentence": "Voyageur contemplant une mer de nuages, 1817-1818.",
    "target": "Voyageur",
    "prompt": "Qui a peint ce Voyageur contemplant une mer de nuages ?",
    "image": "friedrich.jpg",
    "imageAlt": "Voyageur contemplant une mer de nuages de Friedrich",
    "options": [
      "Delacroix",
      "Friedrich",
      "Géricault",
      "Monet"
    ],
    "answer": 1,
    "hint": "Romantisme allemand, sublime.",
    "expRight": "Caspar David Friedrich, 1817-1818.",
    "expWrong": "Friedrich.",
    "testTip": "Friedrich = mer de nuages."
  },
  {
    "natureId": "hida_oeuvres",
    "sentence": "Les Nymphéas, 1917.",
    "target": "Nymphéas",
    "prompt": "Qui a peint Les Nymphéas ?",
    "image": "monet-nympheas.jpg",
    "imageAlt": "Les Nymphéas de Monet",
    "options": [
      "Matisse",
      "Pollock",
      "Monet",
      "Warhol"
    ],
    "answer": 2,
    "hint": "Impressionnisme, lumière sur l'eau.",
    "expRight": "Claude Monet, Les Nymphéas, 1917.",
    "expWrong": "Monet.",
    "testTip": "Nymphéas = Monet."
  }
];


const MUSIQUE_SHEETS = [
  {
    "id": "mu_definitions",
    "name": "Les 5 définitions à connaître",
    "shortName": "Définitions",
    "category": "variable",
    "summary": "Thème, timbre, intervalle, tessiture, opéra : définitions exactes attendues à l'évaluation.",
    "pitfalls": "Timbre = ce qui caractérise le son d'un instrument ou d'une voix ; ne le confonds pas avec la hauteur (tessiture) ni avec l'écart entre notes (intervalle).",
        "cours": "Thème et timbre. Le thème est la mélodie que l'on entend le plus, comme un refrain joué par un ou plusieurs instruments : dans Danse Macabre de Camille Saint-Saëns, le thème des squelettes s'oppose à la valse des fantômes. Le timbre caractérise le son d'un instrument ou d'une voix, doux, rauque ou brillant.\n\nIntervalle. L'intervalle est l'écart entre deux notes. Dans Danse Macabre, le violon solo, qui représente la mort, entre sur un intervalle dissonant, une quinte diminuée, la et mi bémol superposés : tension et étrangeté identifient la mort.\n\nTessiture. La tessiture est l'étendue des notes qu'une voix peut chanter, du grave à l'aigu en passant par le médium ; elle situe la voix de chaque chanteur : soprano, voix féminine aiguë ; ténor, voix masculine aiguë ; baryton, voix masculine moyenne. Ne confonds pas tessiture (étendue utilisable), timbre (couleur du son) et intervalle (écart entre deux notes).\n\nOpéra. L'opéra est une œuvre chantée mise en scène, où l'histoire est racontée par le chant ; son texte est le livret, un morceau pour un personnage un air, pour deux voix un duo. La Flûte Enchantée de Mozart, créée à Vienne le 30 septembre 1791, avec l'air de la Reine de la nuit et le duo de Papageno et Papagena, est plus précisément un singspiel, opéra populaire de langue allemande alternant scènes chantées et parlées.\n\nÀ retenir. Thème, timbre, intervalle, tessiture, opéra : cinq définitions, exemples Danse Macabre et La Flûte Enchantée.",
"items": [
      {
        "title": "Thème",
        "desc": "La mélodie que l'on entend le plus, comme un refrain joué par un ou plusieurs instruments",
        "words": "thème des squelettes, thème de la valse des fantômes",
        "example": "Danse Macabre : deux thèmes opposés"
      },
      {
        "title": "Timbre",
        "desc": "Ce qui caractérise le son d'un instrument ou d'une voix",
        "words": "doux, rauque, brillant ; familles d'instruments",
        "example": "Violon solo = la mort dans Danse Macabre"
      },
      {
        "title": "Intervalle",
        "desc": "Écart entre deux notes",
        "words": "quinte diminuée dissonante : la et mi bémol",
        "example": "L'entrée du violon de la mort"
      },
      {
        "title": "Tessiture / Opéra",
        "desc": "Étendue des notes qu'une voix peut chanter / œuvre chantée mise en scène",
        "words": "soprano, ténor, baryton ; air, duo, livret",
        "example": "La Flûte Enchantée, singspiel de Mozart"
      }
    ]
  },
  {
    "id": "mu_epoques",
    "name": "Les 7 époques de la musique",
    "shortName": "Époques",
    "category": "variable",
    "summary": "Moyen Âge, Renaissance, Baroque, Classique, Romantique, XXe siècle, XXIe siècle, dans l'ordre de la frise.",
    "pitfalls": "Attention aux dates de la frise : 476, 1453, 1600, 1750, 1800, 1900, 2000. Saint-Saëns (1874, 1886) est romantique, Mozart (1791) est classique.",
        "cours": "Une frise en sept époques. L'histoire de la musique se repère en sept époques, de la plus ancienne à la plus récente, dates repères dans l'ordre : 476, 1453, 1600, 1750, 1800, 1900 et 2000. Elle situe chaque compositeur et chaque œuvre écoutée dans son époque, ce qui aide à les classer.\n\nMoyen Âge et Renaissance. Moyen Âge, de 476 à 1453, puis Renaissance, de 1453 à 1600, selon la frise du cours : le chant y est central et la polyphonie naissante fait entendre plusieurs voix ensemble.\n\nBaroque et Classique. Baroque, de 1600 à 1750 : temps de l'opéra et de l'orchestre. Classique, de 1750 à 1800 : clarté et équilibre. Wolfgang Amadeus Mozart en relève : La Flûte Enchantée, créée à Vienne le 30 septembre 1791, précède juste le basculement de 1800, ce qui évite de le classer au siècle suivant.\n\nRomantique, XXe et XXIe siècles. Romantique, de 1800 à 1900 : sentiments, musique à programme qui raconte une histoire, orchestre de plus en plus coloré ; Camille Saint-Saëns, Danse Macabre en 1874 et Le Carnaval des animaux en 1886. XXe siècle, de 1900 à 2000 : diversité des esthétiques, jusqu'à la musique de film de Danny Elfman pour Bienvenue à Halloween, en 1994. XXIe siècle : depuis 2000.\n\nÀ retenir. Sept époques de 476 à aujourd'hui. Mozart, 1791, classique ; Saint-Saëns, 1874 et 1886, romantique.",
"items": [
      {
        "title": "Moyen Âge / Renaissance",
        "desc": "476-1453 / 1453-1600 selon la frise du cours",
        "words": "chant, polyphonie naissante",
        "example": "Repères de la frise élèves"
      },
      {
        "title": "Baroque / Classique",
        "desc": "1600-1750 / 1750-1800",
        "words": "opéra, orchestre ; clarté, équilibre",
        "example": "Mozart, La Flûte Enchantée, 1791 : classique"
      },
      {
        "title": "Romantique",
        "desc": "1800-1900",
        "words": "expression, programme, orchestre coloré",
        "example": "Saint-Saëns, Danse Macabre 1874, Carnaval 1886"
      },
      {
        "title": "XXe / XXIe siècle",
        "desc": "1900-2000 / depuis 2000",
        "words": "diversité des esthétiques",
        "example": "Danny Elfman, Bienvenue à Halloween, 1994"
      }
    ]
  },
  {
    "id": "mu_oeuvres",
    "name": "Œuvres et compositeurs écoutés",
    "shortName": "Œuvres",
    "category": "variable",
    "summary": "Danse Macabre et Carnaval des Animaux de Saint-Saëns, La Flûte Enchantée de Mozart.",
    "pitfalls": "Danse Macabre existe en version voix et piano (1872) puis grand orchestre (1874) ; Carnaval des animaux (1886) est pour orchestre et piano.",
        "cours": "Danse Macabre. De Camille Saint-Saëns, d'abord pour voix et piano en 1872, puis pour grand orchestre en 1874, époque romantique. Le violon solo y représente la mort, son entrée marquée par un intervalle dissonant, une quinte diminuée, la et mi bémol superposés. Deux thèmes s'opposent : celui des squelettes, joué à tour de rôle par bois, cordes frottées et percussions, et la valse des fantômes, aux cordes frottées.\n\nLe Carnaval des animaux. Du même Saint-Saëns, en 1886, époque romantique, pour orchestre et piano, il travaille l'identification des familles d'instruments : dans Volières, la famille de l'instrument qui joue le thème et représente l'oiseau ; dans Fossiles, l'ordre du thème et des couplets, familles nommées. Le timbre permet de reconnaître l'animal.\n\nLa Flûte Enchantée. De Wolfgang Amadeus Mozart, créée à Vienne le 30 septembre 1791, époque classique, singspiel en deux actes, opéra populaire de langue allemande alternant scènes chantées et parlées. Tamino promet à la Reine de la nuit de délivrer Pamina, enlevée par Sarastro, et affronte des épreuves avec l'oiseleur Papageno. L'air de la Reine de la nuit, acte II, exprime vengeance et colère ; le duo de Papageno et Papagena fait bégayer de joie les deux oiseleurs.\n\nBienvenue à Halloween. De Danny Elfman pour L'Étrange Noël de monsieur Jack, en 1994, exemple de musique à texte : chant et paroles font comprendre l'histoire, les timbres de voix des personnages renforcent la compréhension, chaque créature ayant sa couleur de voix.\n\nÀ retenir. Saint-Saëns, romantique ; Mozart, classique, singspiel. Thèmes, timbres, intervalle, air, duo.",
"items": [
      {
        "title": "Danse Macabre",
        "desc": "Saint-Saëns, 1874 (grand orchestre), romantique",
        "words": "violon solo = mort, quinte diminuée, squelettes, valse des fantômes",
        "example": "Thèmes repris par bois, cordes frottées, percussions"
      },
      {
        "title": "Le Carnaval des animaux",
        "desc": "Saint-Saëns, 1886, romantique",
        "words": "Volières, Fossiles, thème et couplets",
        "example": "Familles d'instruments à identifier à l'écoute"
      },
      {
        "title": "La Flûte Enchantée",
        "desc": "Mozart, 1791, Vienne, classique",
        "words": "Tamino, Pamina, Papageno, Reine de la nuit, Sarastro",
        "example": "Air de la Reine de la nuit, duo Papageno-Papagena"
      },
      {
        "title": "Bienvenue à Halloween",
        "desc": "Danny Elfman, film L'Étrange Noël de M. Jack, 1994",
        "words": "timbres de voix des personnages, texte",
        "example": "Musique à texte qui raconte"
      }
    ]
  },
  {
    "id": "mu_opera",
    "name": "Opéra et singspiel",
    "shortName": "Opéra",
    "category": "invariable",
    "summary": "La Flûte Enchantée est un singspiel : opéra populaire allemand alternant scènes chantées et parlées.",
    "pitfalls": "Le genre demandé à l'évaluation : singspiel (opéra populaire de langue allemande, chanté et parlé), créé à Vienne le 30 septembre 1791.",
        "cours": "Le singspiel. La Flûte Enchantée de Wolfgang Amadeus Mozart est un singspiel en deux actes, créé à Vienne, en Autriche, le 30 septembre 1791 : opéra populaire de langue allemande alternant scènes chantées et parlées, les personnages parlant aussi, comme au théâtre, entre les morceaux chantés. C'est ce genre précis qui est demandé, non simplement opéra.\n\nLe livret. Le livret est le texte de l'opéra, l'histoire racontée par le chant et les scènes parlées. Tamino a promis à la Reine de la nuit de délivrer sa fille Pamina, dont il est tombé amoureux et qui a été enlevée par Sarastro ; dans le royaume de ce dernier, avec l'oiseleur Papageno, il affronte des épreuves et obtient la main de Pamina.\n\nAir et duo. Un air est chanté par un seul personnage, un duo par deux voix. Dans l'air de la Reine de la nuit, acte II, la mère de Pamina exprime vengeance et terrible colère : un couteau donné à sa fille, l'ordre de tuer Sarastro, la menace de la renier si elle désobéit. Le duo de Papageno et Papagena, acte II aussi, sur une musique très espiègle, fait bégayer de joie les deux oiseleurs.\n\nPapageno l'oiseleur. Papageno attrape les oiseaux et les vend, notamment à la Reine de la nuit, avant d'accompagner Tamino. Son nom vient de l'allemand Papagei, perroquet. Personnage populaire et comique, il est typique du singspiel.\n\nÀ retenir. Vienne, 30 septembre 1791 : un singspiel. Livret, air, duo ; Tamino, Pamina, Papageno, Reine de la nuit, Sarastro.",
"items": [
      {
        "title": "Singspiel",
        "desc": "Opéra populaire allemand, scènes chantées et parlées",
        "words": "deux actes, Vienne, 30 septembre 1791",
        "example": "La Flûte Enchantée de Mozart"
      },
      {
        "title": "Livret",
        "desc": "Le texte de l'opéra, l'histoire racontée",
        "words": "Tamino délivre Pamina, épreuves, Papageno l'oiseleur",
        "example": "Reine de la nuit contre Sarastro"
      },
      {
        "title": "Air / Duo",
        "desc": "Morceau chanté par un personnage / par deux voix",
        "words": "air de la Reine de la nuit (acte II), duo Papageno-Papagena",
        "example": "Colère et vengeance ; bégaiement de joie"
      },
      {
        "title": "Papageno",
        "desc": "Oiseauleur, de Papagei = perroquet",
        "words": "attrape les oiseaux pour la Reine de la nuit",
        "example": "Compagnon de Tamino"
      }
    ]
  },
  {
    "id": "mu_voix",
    "name": "Voix et tessitures",
    "shortName": "Voix",
    "category": "invariable",
    "summary": "Soprano, ténor, baryton : la tessiture situe la voix, le timbre la caractérise.",
    "pitfalls": "Tessiture = étendue utilisable de la voix ; timbre = couleur du son. Les deux notions sont demandées séparément.",
        "cours": "La tessiture. La tessiture est l'étendue des notes qu'une voix peut émettre et chanter, du grave à l'aigu en passant par le médium. Elle situe la voix de chaque chanteur et détermine ses rôles possibles. À ne pas confondre avec le timbre, couleur du son, qui distingue les voix à l'écoute.\n\nSoprano, ténor, baryton. On nomme les voix selon leur tessiture : soprano, voix féminine aiguë ; ténor, voix masculine aiguë ; baryton, voix masculine moyenne. Dans La Flûte Enchantée de Mozart, la Reine de la nuit illustre la soprano dans son air de colère, Tamino le ténor, Papageno, l'oiseleur compagnon du prince, le baryton. Le chant Nous sommes des chanteurs de rue cite ces trois voix.\n\nLe timbre de la voix. Le timbre caractérise le son d'une voix comme celui d'un instrument, doux, rauque ou brillant, et distingue les personnages. Dans Bienvenue à Halloween, de Danny Elfman pour L'Étrange Noël de monsieur Jack, en 1994, les timbres de voix renforcent la compréhension des paroles : chaque créature, sous le lit ou sous l'escalier, a sa couleur de voix reconnaissable, qui crée l'imaginaire.\n\nLe chant collectif. Chanter s'apprend aussi en pratiquant : maîtriser les techniques vocales d'un chant simple comme la tenue de sa partie en collectif, expérimenter des situations vocales diversifiées. Tenir sa partie, c'est continuer sa ligne pendant que les autres chantent la leur : écoute, justesse, attention au timbre de l'ensemble.\n\nÀ retenir. Tessiture : étendue des notes, elle situe la voix. Timbre : couleur du son. Deux notions demandées séparément.",
"items": [
      {
        "title": "Tessiture",
        "desc": "Étendue des notes qu'une voix peut émettre",
        "words": "grave, médium, aigu",
        "example": "Chaque chanteur a sa tessiture"
      },
      {
        "title": "Soprano / Ténor / Baryton",
        "desc": "Voix féminine aiguë / voix masculine aiguë / voix masculine moyenne",
        "words": "Reine de la nuit, Tamino, Papageno",
        "example": "Cités dans le chant des chanteurs de rue"
      },
      {
        "title": "Timbre de voix",
        "desc": "Couleur qui distingue les personnages",
        "words": "doux, rauque, brillant",
        "example": "Bienvenue à Halloween : timbres des personnages"
      },
      {
        "title": "Chant collectif",
        "desc": "Tenir sa partie, techniques vocales, situations diversifiées",
        "words": "chant simple, cadre collectif",
        "example": "Compétence travaillée en séance 1"
      }
    ]
  },
  {
    "id": "mu_ecoute",
    "name": "Comment la musique raconte une histoire",
    "shortName": "Écoute",
    "category": "invariable",
    "summary": "Problématique de la séance 1 : texte chanté, thèmes de personnages, timbres et intervalles créent l'imaginaire.",
    "pitfalls": "Musique à texte : les paroles racontent. Musique instrumentale : les thèmes représentent les personnages, les timbres créent les émotions.",
        "cours": "Comment la musique raconte-t-elle une histoire ? Cette problématique organise l'écoute, et la réponse distingue musique à texte et musique instrumentale. Thèmes, timbres et intervalles créent l'imaginaire et les émotions.\n\nLa musique à texte. Quand la musique fait entendre du chant, le texte fait comprendre l'histoire ou au moins les idées exprimées : les paroles racontent. Dans Bienvenue à Halloween, de Danny Elfman pour L'Étrange Noël de monsieur Jack, en 1994, les timbres de voix des personnages renforcent la compréhension des paroles.\n\nLa musique instrumentale et les thèmes. Sans paroles, le compositeur crée des thèmes représentant des personnages, répétés et transformés. Dans Danse Macabre de Camille Saint-Saëns, en 1874, le violon solo identifie la mort, avec un intervalle dissonant, une quinte diminuée, la et mi bémol superposés, source de tension et d'étrangeté. Le thème des squelettes, joué à tour de rôle par bois, cordes frottées et percussions, s'oppose à la valse des fantômes, aux cordes frottées.\n\nLes familles d'instruments. Bois, cordes frottées et percussions ont des timbres différents, contraste qui permet de suivre les personnages. Dans Le Carnaval des animaux, en 1886, Volières demande la famille de l'instrument qui joue le thème et représente l'oiseau, Fossiles l'ordre du thème et des couplets, familles nommées. Reconnaître un timbre, c'est reconnaître qui parle.\n\nÀ retenir. À texte : paroles et timbres. Instrumentale : thèmes, timbres des familles, intervalle dissonant. Mots-clés : thème, timbre, intervalle.",
"items": [
      {
        "title": "Musique à texte",
        "desc": "Le chant et les paroles font comprendre l'histoire",
        "words": "Bienvenue à Halloween, Danny Elfman",
        "example": "Timbres de voix renforcent les paroles"
      },
      {
        "title": "Musique instrumentale",
        "desc": "Thèmes associés aux personnages, répétés et transformés",
        "words": "squelettes contre valse des fantômes",
        "example": "Danse Macabre, Saint-Saëns"
      },
      {
        "title": "Familles d'instruments",
        "desc": "Bois, cordes frottées, percussions (et cuivres) : des timbres différents",
        "words": "thème repris à tour de rôle",
        "example": "Volières et Fossiles du Carnaval"
      },
      {
        "title": "Intervalle dissonant",
        "desc": "Quinte diminuée, la et mi bémol superposés",
        "words": "tension, étrangeté, mort",
        "example": "Entrée du violon solo dans Danse Macabre"
      }
    ]
  }
];

const MUSIQUE_PITFALLS_MEMO = [
  {
    "word": "timbre / tessiture",
    "caseA": "Timbre : couleur caractéristique du son (doux, rauque, brillant)",
    "caseB": "Tessiture : étendue des notes qu'une voix peut chanter"
  },
  {
    "word": "thème / intervalle",
    "caseA": "Thème : mélodie principale, comme un refrain instrumental",
    "caseB": "Intervalle : écart entre deux notes"
  },
  {
    "word": "Saint-Saëns / Mozart",
    "caseA": "Saint-Saëns : romantique, Danse Macabre 1874, Carnaval 1886",
    "caseB": "Mozart : classique, Flûte Enchantée 1791"
  },
  {
    "word": "singspiel / opéra",
    "caseA": "Singspiel : opéra populaire allemand, chanté et parlé",
    "caseB": "La Flûte Enchantée est un singspiel en deux actes"
  },
  {
    "word": "Danse Macabre 1872 / 1874",
    "caseA": "1872 : voix et piano",
    "caseB": "1874 : grand orchestre, version écoutée"
  },
  {
    "word": "époques",
    "caseA": "Ordre : Moyen Âge, Renaissance, Baroque, Classique, Romantique, XXe, XXIe",
    "caseB": "Ne pas placer le Romantique avant le Classique"
  }
];

const MUSIQUE_STEPS_DATA = [
  {
    "id": 1,
    "title": "Thème et timbre",
    "subtitle": "Deux définitions à connaître par cœur",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 1",
        "title": "Thème, timbre",
        "body": "Deux définitions à ne pas confondre : le thème est la mélodie, le timbre est la couleur du son.\n\n• THÈME : la mélodie que l'on entend le plus, comme un refrain, jouée par un ou plusieurs instruments.\n• TIMBRE : ce qui caractérise le son d'un instrument ou d'une voix.\n• Mots de timbre : doux, rauque, brillant.\n\nÀ retenir : thème = mélodie principale ; timbre = couleur du son.",
        "tip": "Thème = mélodie principale. Timbre = couleur du son."
      },
      {
        "type": "qcm",
        "natureId": "mu_definitions",
        "prompt": "Le thème, en musique, c'est...",
        "options": [
          "La mélodie que l'on entend le plus",
          "L'écart entre deux notes",
          "L'étendue d'une voix"
        ],
        "answer": 0,
        "hint": "Comme un refrain.",
        "explanationRight": "Exact ! La mélodie principale, qui revient.",
        "explanationWrong": "Écart = intervalle, étendue = tessiture. Thème = mélodie principale.",
        "testTip": "Thème = mélodie principale."
      },
      {
        "type": "qcm",
        "natureId": "mu_definitions",
        "prompt": "Le timbre, c'est...",
        "options": [
          "La vitesse du morceau",
          "Ce qui caractérise le son d'un instrument ou d'une voix",
          "Le titre de l'œuvre"
        ],
        "answer": 1,
        "hint": "Doux, rauque, brillant.",
        "explanationRight": "Exact ! La couleur caractéristique du son.",
        "explanationWrong": "Le timbre caractérise le son, ce n'est ni la vitesse ni le titre.",
        "testTip": "Timbre = couleur du son."
      },
      {
        "type": "clickword",
        "natureId": "mu_definitions",
        "prompt": "Clique sur un mot qui décrit un TIMBRE :",
        "tokens": [
          "Brillant",
          "Rapide",
          "Long"
        ],
        "correctIndex": 0,
        "hint": "Couleur du son.",
        "explanationRight": "Bien vu ! Brillant, doux, rauque : des timbres.",
        "explanationWrong": "Rapide = tempo, long = durée. Brillant = timbre.",
        "testTip": "Brillant = timbre."
      },
      {
        "type": "axes",
        "natureId": "mu_definitions",
        "sentence": "Le thème des squelettes revient aux bois ; le violon a un son rauque",
        "prompt": "Analyse :",
        "axes": [
          {
            "label": "La mélodie qui revient est...",
            "options": [
              "Un thème",
              "Un timbre"
            ],
            "answer": 0
          },
          {
            "label": "« Rauque » décrit...",
            "options": [
              "Un thème",
              "Un timbre"
            ],
            "answer": 1
          }
        ],
        "hint": "Mélodie contre couleur.",
        "explanationRight": "Parfait ! Thème pour la mélodie, timbre pour la couleur.",
        "explanationWrong": "Mélodie récurrente = thème ; rauque = timbre.",
        "testTip": "Thème / timbre."
      },
      {
        "type": "duel",
        "natureId": "mu_definitions",
        "word": "timbre",
        "sentenceA": "On reconnaît la trompette à la couleur de son son, même sans la voir.",
        "sentenceB": "La mélodie des squelettes revient plusieurs fois dans le morceau.",
        "prompt": "Dans quelle phrase parle-t-on du TIMBRE ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Reconnaître un son.",
        "explanationRight": "Exact ! La couleur qui permet de reconnaître l'instrument.",
        "explanationWrong": "La mélodie qui revient, c'est le thème.",
        "testTip": "Timbre = reconnaître."
      },
      {
        "type": "qcm",
        "natureId": "mu_oeuvres",
        "prompt": "Dans Danse Macabre, les deux thèmes opposés sont...",
        "options": [
          "Squelettes et valse des fantômes",
          "Air et duo",
          "Grave et aigu"
        ],
        "answer": 0,
        "hint": "Deux mélodies rivales.",
        "explanationRight": "Exact ! Thème des squelettes contre valse des fantômes.",
        "explanationWrong": "Air et duo relèvent de l'opéra. Ici : squelettes et fantômes.",
        "testTip": "Squelettes / fantômes."
      },
      {
        "type": "ardoise",
        "natureId": "mu_definitions",
        "title": "Ardoise — Thème, timbre",
        "prompt": "Écris de mémoire, en 2 points : 1) la définition du thème ; 2) la définition du timbre, avec un mot qui le décrit.",
        "checklist": [
          "1) Thème : la mélodie que l'on entend le plus, comme un refrain",
          "2) Timbre : ce qui caractérise le son d'un instrument ou d'une voix (ex. : doux, rauque, brillant)"
        ],
        "tip": "Page blanche : écris d'abord, vérifie ensuite. Indice : mélodie d'un côté, couleur du son de l'autre."
      }
    ]
  },
  {
    "id": 2,
    "title": "Intervalle, tessiture, opéra",
    "subtitle": "Les trois autres définitions",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 2",
        "title": "Intervalle, tessiture, opéra",
        "body": "Trois autres définitions : un écart, une étendue, une œuvre chantée.\n\n• INTERVALLE : écart entre deux notes.\n• Ex. : la quinte diminuée, dissonante, entre la et mi bémol.\n• TESSITURE : étendue des notes qu'une voix peut chanter.\n• OPÉRA : œuvre chantée mise en scène, avec livret, airs et duos.\n\nÀ retenir : tessiture = étendue de la voix ; timbre = couleur du son. Ne confonds pas.",
        "tip": "Tessiture = étendue. Timbre = couleur. Ne confonds pas."
      },
      {
        "type": "qcm",
        "natureId": "mu_definitions",
        "prompt": "L'intervalle, c'est...",
        "options": [
          "L'écart entre deux notes",
          "La couleur du son",
          "La mélodie principale"
        ],
        "answer": 0,
        "hint": "Distance entre notes.",
        "explanationRight": "Exact ! L'écart entre deux notes.",
        "explanationWrong": "Couleur = timbre, mélodie = thème. Intervalle = écart.",
        "testTip": "Intervalle = écart."
      },
      {
        "type": "qcm",
        "natureId": "mu_definitions",
        "prompt": "La tessiture d'une voix, c'est...",
        "options": [
          "Sa couleur",
          "L'étendue des notes qu'elle peut chanter",
          "Son volume"
        ],
        "answer": 1,
        "hint": "Grave, médium, aigu.",
        "explanationRight": "Exact ! L'étendue utilisable de la voix.",
        "explanationWrong": "La couleur, c'est le timbre. La tessiture, c'est l'étendue.",
        "testTip": "Tessiture = étendue."
      },
      {
        "type": "axes",
        "natureId": "mu_voix",
        "sentence": "La Reine de la nuit chante aigu et brillant ; Papageno chante en tessiture moyenne",
        "prompt": "Analyse :",
        "axes": [
          {
            "label": "« Brillant » décrit...",
            "options": [
              "Le timbre",
              "L'intervalle"
            ],
            "answer": 0
          },
          {
            "label": "La tessiture, c'est...",
            "options": [
              "L'étendue de la voix",
              "La couleur du son"
            ],
            "answer": 0
          }
        ],
        "hint": "Couleur contre étendue.",
        "explanationRight": "Parfait ! Brillant = timbre, tessiture = étendue.",
        "explanationWrong": "Brillant parle de couleur (timbre), tessiture d'étendue.",
        "testTip": "Timbre ≠ tessiture."
      },
      {
        "type": "clickword",
        "natureId": "mu_definitions",
        "prompt": "Clique sur la définition de l'OPÉRA :",
        "tokens": [
          "Œuvre chantée mise en scène",
          "Mélodie principale",
          "Écart entre deux notes"
        ],
        "correctIndex": 0,
        "hint": "Livret, airs, duos.",
        "explanationRight": "Bien vu ! Œuvre chantée et mise en scène.",
        "explanationWrong": "Mélodie = thème, écart = intervalle. Opéra = chanté et mis en scène.",
        "testTip": "Opéra = chanté, mis en scène."
      },
      {
        "type": "qcm",
        "natureId": "mu_voix",
        "prompt": "Une voix féminine aiguë est une voix de...",
        "options": [
          "Soprano",
          "Ténor",
          "Baryton"
        ],
        "answer": 0,
        "hint": "Reine de la nuit.",
        "explanationRight": "Exact ! Soprano : voix féminine aiguë.",
        "explanationWrong": "Ténor et baryton sont des voix masculines.",
        "testTip": "Soprano = aigu féminin."
      },
      {
        "type": "qcm",
        "natureId": "mu_voix",
        "prompt": "Papageno, voix masculine moyenne, est un...",
        "options": [
          "Ténor",
          "Baryton",
          "Soprano"
        ],
        "answer": 1,
        "hint": "Entre ténor et basse.",
        "explanationRight": "Exact ! Baryton : voix masculine moyenne.",
        "explanationWrong": "Soprano est féminin, ténor masculin aigu. Papageno : baryton.",
        "testTip": "Papageno = baryton."
      },
      {
        "type": "ardoise",
        "natureId": "mu_definitions",
        "title": "Ardoise — 5 définitions",
        "prompt": "Écris de mémoire, en 4 points : 1) rappel de l'étape 1, le thème et le timbre en quelques mots ; 2) la définition de l'intervalle, avec l'exemple vu ; 3) la définition de la tessiture ; 4) la définition de l'opéra.",
        "checklist": [
          "1) Thème : mélodie principale ; timbre : couleur du son",
          "2) Intervalle : écart entre deux notes ; ex. : quinte diminuée la-mi bémol, dissonante",
          "3) Tessiture : étendue des notes qu'une voix peut chanter",
          "4) Opéra : œuvre chantée mise en scène, avec livret, airs et duos"
        ],
        "tip": "Page blanche : écris d'abord, vérifie ensuite. Indice : tessiture = étendue, timbre = couleur."
      }
    ]
  },
  {
    "id": 3,
    "title": "Les 7 époques, première moitié",
    "subtitle": "Moyen Âge, Renaissance, Baroque",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 3",
        "title": "La frise commence",
        "body": "La frise compte 7 époques ; cette étape couvre les trois premières.\n\n• 1. Moyen Âge : 476-1453\n• 2. Renaissance : 1453-1600\n• 3. Baroque : 1600-1750\n\n• Repères de toute la frise : 476, 1453, 1600, 1750, 1800, 1900, 2000.\n\nÀ retenir : 476 → 1453 → 1600 → 1750, trois époques qui s'enchaînent.",
        "tip": "476, 1453, 1600, 1750 : les quatre premiers repères."
      },
      {
        "type": "qcm",
        "natureId": "mu_epoques",
        "prompt": "La première des 7 époques est...",
        "options": [
          "Le Moyen Âge",
          "Le Baroque",
          "Le Romantique"
        ],
        "answer": 0,
        "hint": "À partir de 476.",
        "explanationRight": "Exact ! Le Moyen Âge ouvre la frise.",
        "explanationWrong": "La frise commence au Moyen Âge, en 476.",
        "testTip": "Moyen Âge d'abord."
      },
      {
        "type": "qcm",
        "natureId": "mu_epoques",
        "prompt": "Combien d'époques à connaître ?",
        "options": [
          "5",
          "6",
          "7"
        ],
        "answer": 2,
        "hint": "La frise complète.",
        "explanationRight": "Exact ! 7 époques, dans l'ordre.",
        "explanationWrong": "7 époques : c'est le nombre demandé à l'évaluation.",
        "testTip": "7 époques."
      },
      {
        "type": "clickword",
        "natureId": "mu_epoques",
        "prompt": "Clique sur l'époque qui suit le Moyen Âge :",
        "tokens": [
          "Renaissance",
          "Classique",
          "XXe siècle"
        ],
        "correctIndex": 0,
        "hint": "Après 1453.",
        "explanationRight": "Bien vu ! Moyen Âge, puis Renaissance.",
        "explanationWrong": "Après le Moyen Âge vient la Renaissance, en 1453.",
        "testTip": "Après Moyen Âge : Renaissance."
      },
      {
        "type": "axes",
        "natureId": "mu_epoques",
        "sentence": "Une œuvre de 1200 ; une œuvre de 1550",
        "prompt": "Place chaque date :",
        "axes": [
          {
            "label": "1200",
            "options": [
              "Moyen Âge",
              "Baroque"
            ],
            "answer": 0
          },
          {
            "label": "1550",
            "options": [
              "Renaissance",
              "XXe siècle"
            ],
            "answer": 0
          }
        ],
        "hint": "476-1453, puis 1453-1600.",
        "explanationRight": "Parfait ! 1200 au Moyen Âge, 1550 à la Renaissance.",
        "explanationWrong": "1200 est avant 1453, 1550 entre 1453 et 1600.",
        "testTip": "Dates = époques."
      },
      {
        "type": "qcm",
        "natureId": "mu_epoques",
        "prompt": "Le Baroque, selon la frise, va de...",
        "options": [
          "1453 à 1600",
          "1600 à 1750",
          "1750 à 1800"
        ],
        "answer": 1,
        "hint": "Après la Renaissance.",
        "explanationRight": "Exact ! Baroque : 1600-1750.",
        "explanationWrong": "1453-1600 = Renaissance, 1750-1800 = Classique.",
        "testTip": "Baroque 1600-1750."
      },
      {
        "type": "duel",
        "natureId": "mu_epoques",
        "word": "époque",
        "sentenceA": "Une œuvre de 1700 appartient au Baroque.",
        "sentenceB": "Une œuvre de 1700 appartient au Moyen Âge.",
        "prompt": "Dans quelle phrase l'époque est-elle juste ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "1600-1750.",
        "explanationRight": "Exact ! 1700 est dans le Baroque.",
        "explanationWrong": "Le Moyen Âge se termine en 1453 selon la frise.",
        "testTip": "1700 = Baroque."
      },
      {
        "type": "ardoise",
        "natureId": "mu_epoques",
        "title": "Ardoise — Frise, début",
        "prompt": "Écris de mémoire, en 3 points : 1) la première époque de la frise, avec ses dates ; 2) la deuxième, avec ses dates ; 3) la troisième, avec ses dates.",
        "checklist": [
          "1) Moyen Âge : 476-1453",
          "2) Renaissance : 1453-1600",
          "3) Baroque : 1600-1750"
        ],
        "tip": "Page blanche : écris d'abord, vérifie ensuite. Indice : 476, 1453, 1600, 1750."
      }
    ]
  },
  {
    "id": 4,
    "title": "Les 7 époques, deuxième moitié",
    "subtitle": "Classique, Romantique, XXe, XXIe",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 4",
        "title": "La frise se termine",
        "body": "Suite et fin de la frise : quatre époques, de 1750 à aujourd'hui.\n\n• 4. Classique : 1750-1800. Ex. : Mozart, La Flûte Enchantée, 1791.\n• 5. Romantique : 1800-1900. Ex. : Saint-Saëns, 1874 et 1886.\n• 6. XXe siècle : 1900-2000. Ex. : Danny Elfman, 1994.\n• 7. XXIe siècle : depuis 2000.\n\nÀ retenir : les repères 1750, 1800, 1900, 2000 séparent ces quatre époques.",
        "tip": "1791 classique, 1874 romantique, 1994 XXe."
      },
      {
        "type": "qcm",
        "natureId": "mu_epoques",
        "prompt": "Quelle époque vient juste après le Baroque ?",
        "options": [
          "La Renaissance",
          "Le Classique",
          "Le Romantique"
        ],
        "answer": 1,
        "hint": "Après 1750.",
        "explanationRight": "Exact ! Baroque, puis Classique.",
        "explanationWrong": "Ordre : Renaissance, Baroque, Classique, Romantique.",
        "testTip": "Après Baroque : Classique."
      },
      {
        "type": "qcm",
        "natureId": "mu_epoques",
        "prompt": "La Flûte Enchantée (1791) appartient à l'époque...",
        "options": [
          "Baroque",
          "Classique",
          "Romantique"
        ],
        "answer": 1,
        "hint": "1750-1800.",
        "explanationRight": "Exact ! 1791 : époque classique.",
        "explanationWrong": "1791 est entre 1750 et 1800 : classique.",
        "testTip": "1791 = classique."
      },
      {
        "type": "axes",
        "natureId": "mu_epoques",
        "sentence": "Danse Macabre, 1874 ; Bienvenue à Halloween, 1994",
        "prompt": "Place chaque œuvre dans son époque :",
        "axes": [
          {
            "label": "1874",
            "options": [
              "Romantique",
              "Classique"
            ],
            "answer": 0
          },
          {
            "label": "1994",
            "options": [
              "XXe siècle",
              "Romantique"
            ],
            "answer": 0
          }
        ],
        "hint": "XIXe contre fin XXe.",
        "explanationRight": "Parfait ! Saint-Saëns romantique, Elfman au XXe.",
        "explanationWrong": "1874 = romantique, 1994 = XXe siècle.",
        "testTip": "Dates = époques."
      },
      {
        "type": "qcm",
        "natureId": "mu_epoques",
        "prompt": "Saint-Saëns (1874, 1886) est un compositeur...",
        "options": [
          "Classique",
          "Romantique",
          "Baroque"
        ],
        "answer": 1,
        "hint": "1800-1900.",
        "explanationRight": "Exact ! Époque romantique.",
        "explanationWrong": "1874 et 1886 sont au XIXe : romantique.",
        "testTip": "Saint-Saëns = romantique."
      },
      {
        "type": "clickword",
        "natureId": "mu_epoques",
        "prompt": "Clique sur la dernière des 7 époques :",
        "tokens": [
          "XXIe siècle",
          "Romantique",
          "Renaissance"
        ],
        "correctIndex": 0,
        "hint": "Depuis 2000.",
        "explanationRight": "Bien vu ! Le XXIe siècle ferme la frise.",
        "explanationWrong": "La frise se termine au XXIe siècle, depuis 2000.",
        "testTip": "Dernière : XXIe."
      },
      {
        "type": "qcm",
        "natureId": "mu_epoques",
        "prompt": "Le Romantique, selon la frise, va de...",
        "options": [
          "1750 à 1800",
          "1800 à 1900",
          "1900 à 2000"
        ],
        "answer": 1,
        "hint": "Tout le XIXe.",
        "explanationRight": "Exact ! Romantique : 1800-1900.",
        "explanationWrong": "1750-1800 = Classique, 1900-2000 = XXe.",
        "testTip": "Romantique 1800-1900."
      },
      {
        "type": "ardoise",
        "natureId": "mu_epoques",
        "title": "Ardoise — Frise complète",
        "prompt": "Écris de mémoire, en 3 points : 1) rappel, les trois premières époques de la frise ; 2) les quatre dernières époques, avec leurs dates ; 3) les 7 dates repères de la frise.",
        "checklist": [
          "1) Moyen Âge, Renaissance, Baroque",
          "2) Classique 1750-1800, Romantique 1800-1900, XXe siècle 1900-2000, XXIe siècle depuis 2000",
          "3) 476, 1453, 1600, 1750, 1800, 1900, 2000"
        ],
        "tip": "Page blanche : écris d'abord, vérifie ensuite. Indice : Mozart 1791, Saint-Saëns 1874, Elfman 1994."
      }
    ]
  },
  {
    "id": 5,
    "title": "Saint-Saëns : Danse Macabre et Carnaval",
    "subtitle": "Thèmes, timbres et familles d'instruments",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 5",
        "title": "Deux œuvres romantiques",
        "body": "Saint-Saëns, compositeur romantique : deux œuvres, et deux dates à ne pas confondre pour la première.\n\nDanse Macabre :\n• d'abord voix et piano, en 1872\n• puis version pour grand orchestre, en 1874\n• violon solo = la mort ; quinte diminuée la-mi bémol\n• thèmes : les squelettes, la valse des fantômes\n\nLe Carnaval des animaux, 1886 :\n• Volières, Fossiles, familles d'instruments\n\nÀ retenir : 1872 voix et piano, 1874 orchestre ; Carnaval des animaux en 1886.",
        "tip": "1872 puis 1874 pour Danse Macabre : le piège de date."
      },
      {
        "type": "qcm",
        "natureId": "mu_oeuvres",
        "prompt": "Danse Macabre et Le Carnaval des animaux sont de...",
        "options": [
          "Mozart",
          "Saint-Saëns",
          "Danny Elfman"
        ],
        "answer": 1,
        "hint": "Romantique français.",
        "explanationRight": "Exact ! Saint-Saëns, époque romantique.",
        "explanationWrong": "Mozart : Flûte Enchantée. Elfman : Halloween. Ici Saint-Saëns.",
        "testTip": "Saint-Saëns."
      },
      {
        "type": "qcm",
        "natureId": "mu_oeuvres",
        "prompt": "La version pour grand orchestre de Danse Macabre date de...",
        "options": [
          "1872",
          "1874",
          "1886"
        ],
        "answer": 1,
        "hint": "Après voix et piano.",
        "explanationRight": "Exact ! 1872 voix et piano, 1874 grand orchestre.",
        "explanationWrong": "1872 est la première version, 1886 le Carnaval.",
        "testTip": "1874 = orchestre."
      },
      {
        "type": "duel",
        "natureId": "mu_oeuvres",
        "word": "mort",
        "sentenceA": "Le violon solo entre sur la quinte diminuée la-mi bémol, dissonante.",
        "sentenceB": "Les bois reprennent joyeusement le thème des squelettes.",
        "prompt": "Dans quelle phrase le violon représente-t-il la mort ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Intervalle dissonant.",
        "explanationRight": "Exact ! Violon solo et quinte diminuée : la mort.",
        "explanationWrong": "La reprise aux bois est le thème des squelettes, pas la mort.",
        "testTip": "Violon solo = mort."
      },
      {
        "type": "qcm",
        "natureId": "mu_oeuvres",
        "prompt": "Dans Danse Macabre, le thème des squelettes est repris par...",
        "options": [
          "Bois, cordes frottées, percussions",
          "Une voix seule",
          "Le piano seul"
        ],
        "answer": 0,
        "hint": "Familles d'instruments.",
        "explanationRight": "Exact ! Le thème passe d'une famille à l'autre.",
        "explanationWrong": "Le thème circule entre bois, cordes frottées et percussions.",
        "testTip": "Thème qui circule."
      },
      {
        "type": "axes",
        "natureId": "mu_ecoute",
        "sentence": "Volières et Fossiles, dans Le Carnaval des animaux, 1886",
        "prompt": "Analyse :",
        "axes": [
          {
            "label": "Le Carnaval des animaux date de...",
            "options": [
              "1886",
              "1791"
            ],
            "answer": 0
          },
          {
            "label": "Son compositeur est...",
            "options": [
              "Saint-Saëns",
              "Mozart"
            ],
            "answer": 0
          }
        ],
        "hint": "Romantique, pas classique.",
        "explanationRight": "Parfait ! Saint-Saëns, 1886, romantique.",
        "explanationWrong": "1791 et Mozart, c'est La Flûte Enchantée.",
        "testTip": "Carnaval = Saint-Saëns 1886."
      },
      {
        "type": "qcm",
        "natureId": "mu_ecoute",
        "prompt": "La quinte diminuée la-mi bémol crée...",
        "options": [
          "Une tension dissonante",
          "Un thème joyeux",
          "Une tessiture aiguë"
        ],
        "answer": 0,
        "hint": "Étrangeté, mort.",
        "explanationRight": "Exact ! Intervalle dissonant, tension et étrangeté.",
        "explanationWrong": "La quinte diminuée crée la tension de l'entrée de la mort.",
        "testTip": "Dissonance = tension."
      },
      {
        "type": "ardoise",
        "natureId": "mu_oeuvres",
        "title": "Ardoise — Saint-Saëns",
        "prompt": "Écris de mémoire, en 3 points : 1) les deux versions de Danse Macabre, avec leurs dates ; 2) ce que représente le violon solo, et l'intervalle associé ; 3) la date du Carnaval des animaux et deux de ses éléments.",
        "checklist": [
          "1) Danse Macabre : voix et piano en 1872, grand orchestre en 1874",
          "2) Violon solo = la mort ; quinte diminuée la-mi bémol",
          "3) Le Carnaval des animaux, 1886 : deux éléments parmi Volières, Fossiles, familles d'instruments"
        ],
        "tip": "Page blanche : écris d'abord, vérifie ensuite. Indice : 1872 puis 1874, le piège de date."
      }
    ]
  },
  {
    "id": 6,
    "title": "Mozart, opéra et musique qui raconte",
    "subtitle": "Singspiel, personnages, problématique",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 6",
        "title": "Comment la musique raconte ?",
        "body": "La musique raconte de deux façons : par les paroles, ou par les thèmes des personnages.\n\n• Musique à texte : les paroles racontent. Ex. : Elfman, 1994.\n• Musique instrumentale : les thèmes représentent les personnages.\n\nLa Flûte Enchantée, de Mozart :\n• créée à Vienne le 30 septembre 1791\n• genre : singspiel, opéra populaire allemand alternant chanté et parlé\n• personnages : Tamino, Pamina, Papageno, Reine de la nuit, Sarastro\n\nÀ retenir : à texte = les paroles ; instrumentale = les thèmes ; Flûte Enchantée = singspiel, 1791.",
        "tip": "Singspiel : le genre demandé à l'évaluation."
      },
      {
        "type": "qcm",
        "natureId": "mu_opera",
        "prompt": "Le genre de La Flûte Enchantée est...",
        "options": [
          "Le singspiel",
          "La symphonie",
          "Le lied seul"
        ],
        "answer": 0,
        "hint": "Chanté et parlé.",
        "explanationRight": "Exact ! Singspiel, opéra populaire allemand.",
        "explanationWrong": "Chanté et parlé, en allemand : c'est un singspiel.",
        "testTip": "Flûte = singspiel."
      },
      {
        "type": "qcm",
        "natureId": "mu_opera",
        "prompt": "La Flûte Enchantée a été créée...",
        "options": [
          "À Vienne, en 1791",
          "À Paris, en 1874",
          "À Londres, en 1886"
        ],
        "answer": 0,
        "hint": "30 septembre 1791.",
        "explanationRight": "Exact ! Vienne, 30 septembre 1791, époque classique.",
        "explanationWrong": "1874 et 1886 sont les dates de Saint-Saëns.",
        "testTip": "Vienne 1791."
      },
      {
        "type": "qcm",
        "natureId": "mu_opera",
        "prompt": "Dans l'air de la Reine de la nuit (acte II), elle exprime...",
        "options": [
          "La colère et la vengeance",
          "La joie de Papageno",
          "Le sommeil"
        ],
        "answer": 0,
        "hint": "Air aigu et brillant.",
        "explanationRight": "Exact ! Colère et vengeance, air célèbre.",
        "explanationWrong": "La joie bégayante, c'est le duo Papageno-Papagena.",
        "testTip": "Reine de la nuit = vengeance."
      },
      {
        "type": "qcm",
        "natureId": "mu_opera",
        "prompt": "Papageno est...",
        "options": [
          "Un oiseleur, compagnon de Tamino",
          "Le roi de la nuit",
          "Un compositeur"
        ],
        "answer": 0,
        "hint": "Papagei = perroquet.",
        "explanationRight": "Exact ! Oiseleur, il attrape les oiseaux pour la Reine.",
        "explanationWrong": "Papageno accompagne Tamino, ce n'est ni roi ni compositeur.",
        "testTip": "Papageno = oiseleur."
      },
      {
        "type": "axes",
        "natureId": "mu_ecoute",
        "sentence": "Bienvenue à Halloween, Elfman, 1994 ; Danse Macabre, sans paroles",
        "prompt": "Comment chaque musique raconte-t-elle ?",
        "axes": [
          {
            "label": "Bienvenue à Halloween",
            "options": [
              "Par le texte chanté",
              "Par les thèmes instrumentaux"
            ],
            "answer": 0
          },
          {
            "label": "Danse Macabre",
            "options": [
              "Par le texte chanté",
              "Par les thèmes instrumentaux"
            ],
            "answer": 1
          }
        ],
        "hint": "Paroles contre thèmes.",
        "explanationRight": "Parfait ! Texte chanté chez Elfman, thèmes chez Saint-Saëns.",
        "explanationWrong": "Halloween raconte par les paroles, Danse Macabre par les thèmes.",
        "testTip": "Texte / thèmes."
      },
      {
        "type": "qcm",
        "natureId": "mu_ecoute",
        "prompt": "Dans la musique instrumentale, l'histoire est racontée par...",
        "options": [
          "Les thèmes associés aux personnages",
          "Les paroles du livret",
          "Le titre seulement"
        ],
        "answer": 0,
        "hint": "Squelettes, fantômes...",
        "explanationRight": "Exact ! Thèmes répétés et transformés, timbres des familles.",
        "explanationWrong": "Sans paroles, ce sont les thèmes qui représentent les personnages.",
        "testTip": "Thèmes = personnages."
      },
      {
        "type": "ardoise",
        "natureId": "mu_ecoute",
        "title": "Ardoise — Problématique",
        "prompt": "Écris de mémoire, en 3 points : 1) comment raconte la musique à texte, avec l'exemple vu ; 2) comment raconte la musique instrumentale, avec l'exemple vu ; 3) le genre, le lieu et la date de La Flûte Enchantée.",
        "checklist": [
          "1) Musique à texte : les paroles racontent ; ex. : Elfman, 1994",
          "2) Musique instrumentale : les thèmes représentent les personnages ; ex. : Saint-Saëns, Danse Macabre",
          "3) La Flûte Enchantée : singspiel, Vienne, 30 septembre 1791"
        ],
        "tip": "Page blanche : écris d'abord, vérifie ensuite. Indice : paroles d'un côté, thèmes de l'autre."
      }
    ]
  }
];

const MUSIQUE_EXAM_BANK_L2 = [
  {
    "natureId": "mu_definitions",
    "sentence": "La mélodie que l'on entend le plus, comme un refrain instrumental, c'est...",
    "target": "mélodie",
    "prompt": "La mélodie principale, comme un refrain instrumental, s'appelle comment ?",
    "options": [
      "Le timbre",
      "Le thème",
      "L'intervalle",
      "La tessiture"
    ],
    "answer": 1,
    "hint": "Refrain joué.",
    "expRight": "Le thème.",
    "expWrong": "Thème.",
    "testTip": "Thème."
  },
  {
    "natureId": "mu_definitions",
    "sentence": "Doux, rauque, brillant décrivent...",
    "target": "Doux, rauque, brillant",
    "prompt": "Doux, rauque, brillant décrivent quelle qualité du son ?",
    "options": [
      "Une tessiture",
      "Un timbre",
      "Un intervalle",
      "Un livret"
    ],
    "answer": 1,
    "hint": "Couleur du son.",
    "expRight": "Le timbre.",
    "expWrong": "Timbre.",
    "testTip": "Timbre."
  },
  {
    "natureId": "mu_definitions",
    "sentence": "L'écart entre deux notes s'appelle...",
    "target": "écart",
    "prompt": "Comment s'appelle l'écart entre deux notes ?",
    "options": [
      "Un thème",
      "Un intervalle",
      "Un timbre",
      "Un air"
    ],
    "answer": 1,
    "hint": "Entre deux notes.",
    "expRight": "Un intervalle.",
    "expWrong": "Intervalle.",
    "testTip": "Intervalle."
  },
  {
    "natureId": "mu_epoques",
    "sentence": "Ordre correct des époques :",
    "target": "époques",
    "prompt": "Quel est l'ordre chronologique correct des époques musicales ?",
    "options": [
      "Renaissance, Moyen Âge, Baroque, Classique",
      "Moyen Âge, Renaissance, Baroque, Classique, Romantique, XXe, XXIe",
      "Baroque, Renaissance, Romantique, Classique",
      "Classique, Baroque, Romantique, Renaissance"
    ],
    "answer": 1,
    "hint": "Frise du cours.",
    "expRight": "Moyen Âge → XXIe siècle.",
    "expWrong": "Ordre de la frise.",
    "testTip": "7 époques."
  },
  {
    "natureId": "mu_oeuvres",
    "sentence": "Danse Macabre (1874) est de...",
    "target": "Danse Macabre",
    "prompt": "Qui a composé Danse Macabre ?",
    "options": [
      "Mozart",
      "Saint-Saëns",
      "Elfman",
      "Bizet"
    ],
    "answer": 1,
    "hint": "Romantique.",
    "expRight": "Camille Saint-Saëns.",
    "expWrong": "Saint-Saëns.",
    "testTip": "Saint-Saëns."
  },
  {
    "natureId": "mu_oeuvres",
    "sentence": "Le Carnaval des animaux (1886) est de...",
    "target": "Carnaval des animaux",
    "prompt": "Qui a composé Le Carnaval des animaux ?",
    "options": [
      "Mozart",
      "Saint-Saëns",
      "Offenbach",
      "Wagner"
    ],
    "answer": 1,
    "hint": "Volières, Fossiles.",
    "expRight": "Camille Saint-Saëns.",
    "expWrong": "Saint-Saëns.",
    "testTip": "Saint-Saëns."
  },
  {
    "natureId": "mu_opera",
    "sentence": "La Flûte Enchantée est un...",
    "target": "Flûte Enchantée",
    "prompt": "La Flûte Enchantée relève de quel genre ?",
    "options": [
      "Ballet",
      "Singspiel",
      "Concerto",
      "Lied"
    ],
    "answer": 1,
    "hint": "Chanté et parlé, allemand.",
    "expRight": "Un singspiel.",
    "expWrong": "Singspiel.",
    "testTip": "Singspiel."
  },
  {
    "natureId": "mu_opera",
    "sentence": "La Flûte Enchantée a été créée à Vienne en...",
    "target": "Vienne",
    "prompt": "En quelle année La Flûte Enchantée a-t-elle été créée à Vienne ?",
    "options": [
      "1674",
      "1791",
      "1874",
      "1886"
    ],
    "answer": 1,
    "hint": "Mozart, classique.",
    "expRight": "1791.",
    "expWrong": "1791.",
    "testTip": "1791."
  },
  {
    "natureId": "mu_epoques",
    "sentence": "Saint-Saëns appartient à l'époque...",
    "target": "Saint-Saëns",
    "prompt": "Saint-Saëns appartient à quelle époque musicale ?",
    "options": [
      "Classique",
      "Romantique",
      "Baroque",
      "Renaissance"
    ],
    "answer": 1,
    "hint": "1874, 1886.",
    "expRight": "Romantique.",
    "expWrong": "Romantique.",
    "testTip": "Romantique."
  },
  {
    "natureId": "mu_epoques",
    "sentence": "Mozart appartient à l'époque...",
    "target": "Mozart",
    "prompt": "Mozart appartient à quelle époque musicale ?",
    "options": [
      "Romantique",
      "Classique",
      "Baroque",
      "XXe siècle"
    ],
    "answer": 1,
    "hint": "1791.",
    "expRight": "Classique.",
    "expWrong": "Classique.",
    "testTip": "Classique."
  },
  {
    "natureId": "mu_ecoute",
    "sentence": "Le violon solo de Danse Macabre représente...",
    "target": "violon solo",
    "prompt": "Que représente le violon solo dans Danse Macabre ?",
    "options": [
      "Pamina",
      "La mort",
      "Un oiseau",
      "Papageno"
    ],
    "answer": 1,
    "hint": "Quinte diminuée.",
    "expRight": "La mort.",
    "expWrong": "Mort.",
    "testTip": "Mort."
  },
  {
    "natureId": "mu_definitions",
    "sentence": "La quinte diminuée (la et mi bémol) est un intervalle...",
    "target": "quinte diminuée",
    "prompt": "La quinte diminuée est un intervalle de quel type ?",
    "options": [
      "Consonant et doux",
      "Dissonant",
      "Chanté",
      "Parlé"
    ],
    "answer": 1,
    "hint": "Tension.",
    "expRight": "Dissonant.",
    "expWrong": "Dissonant.",
    "testTip": "Dissonant."
  },
  {
    "natureId": "mu_voix",
    "sentence": "La tessiture est...",
    "target": "tessiture",
    "prompt": "Qu'est-ce que la tessiture d'une voix ?",
    "options": [
      "La couleur du son",
      "L'étendue des notes d'une voix",
      "Le texte chanté",
      "Un thème"
    ],
    "answer": 1,
    "hint": "Soprano, ténor...",
    "expRight": "L'étendue de la voix.",
    "expWrong": "Tessiture.",
    "testTip": "Tessiture."
  },
  {
    "natureId": "mu_opera",
    "sentence": "Tamino doit délivrer...",
    "target": "Tamino",
    "prompt": "Qui Tamino doit-il délivrer ?",
    "options": [
      "La Reine de la nuit",
      "Pamina",
      "Papagena",
      "Sarastro"
    ],
    "answer": 1,
    "hint": "Fille de la Reine de la nuit.",
    "expRight": "Pamina.",
    "expWrong": "Pamina.",
    "testTip": "Pamina."
  },
  {
    "natureId": "mu_oeuvres",
    "sentence": "Volières et Fossiles sont des pièces du...",
    "target": "Volières",
    "prompt": "Volières et Fossiles sont des pièces de quelle œuvre ?",
    "options": [
      "Carnaval des animaux",
      "Flûte Enchantée",
      "Danse Macabre version piano",
      "Halloween"
    ],
    "answer": 0,
    "hint": "Saint-Saëns, 1886.",
    "expRight": "Carnaval des animaux.",
    "expWrong": "Carnaval.",
    "testTip": "Carnaval."
  },
  {
    "natureId": "mu_ecoute",
    "sentence": "Bois, cordes frottées, percussions sont des...",
    "target": "Bois, cordes frottées, percussions",
    "prompt": "Bois, cordes frottées, percussions : que sont ces regroupements ?",
    "options": [
      "Tessitures",
      "Familles d'instruments",
      "Époques",
      "Genres"
    ],
    "answer": 1,
    "hint": "Timbres d'orchestre.",
    "expRight": "Familles d'instruments.",
    "expWrong": "Familles.",
    "testTip": "Familles."
  }
];

const MUSIQUE_EXAM_BANK_L2_S2 = [
  {
    "natureId": "mu_definitions",
    "sentence": "Un opéra est...",
    "target": "opéra",
    "prompt": "Qu'est-ce qu'un opéra ?",
    "options": [
      "Une mélodie principale",
      "Une œuvre chantée et mise en scène",
      "Un écart de notes",
      "Une famille d'instruments"
    ],
    "answer": 1,
    "hint": "Livret, airs, duos.",
    "expRight": "Œuvre chantée mise en scène.",
    "expWrong": "Opéra.",
    "testTip": "Opéra."
  },
  {
    "natureId": "mu_epoques",
    "sentence": "Après le Romantique vient...",
    "target": "Romantique",
    "prompt": "Quelle époque vient après le Romantique ?",
    "options": [
      "Le Classique",
      "Le XXe siècle",
      "La Renaissance",
      "Le Baroque"
    ],
    "answer": 1,
    "hint": "Frise.",
    "expRight": "XXe siècle.",
    "expWrong": "XXe.",
    "testTip": "XXe."
  },
  {
    "natureId": "mu_oeuvres",
    "sentence": "Danse Macabre, version voix et piano, date de...",
    "target": "voix et piano",
    "prompt": "De quand date la version voix et piano de Danse Macabre ?",
    "options": [
      "1872",
      "1874",
      "1886",
      "1791"
    ],
    "answer": 0,
    "hint": "Avant l'orchestre.",
    "expRight": "1872.",
    "expWrong": "1872.",
    "testTip": "1872."
  },
  {
    "natureId": "mu_opera",
    "sentence": "Papageno est un...",
    "target": "Papageno",
    "prompt": "Quel est le métier de Papageno ?",
    "options": [
      "Prince",
      "Oiseleur",
      "Roi",
      "Squelette"
    ],
    "answer": 1,
    "hint": "Papagei = perroquet.",
    "expRight": "Oiseleur.",
    "expWrong": "Oiseleur.",
    "testTip": "Oiseleur."
  },
  {
    "natureId": "mu_ecoute",
    "sentence": "Le thème des squelettes s'oppose à...",
    "target": "squelettes",
    "prompt": "À quoi le thème des squelettes s'oppose-t-il dans Danse Macabre ?",
    "options": [
      "L'air de la Reine de la nuit",
      "La valse des fantômes",
      "Volières",
      "Le duo Papageno"
    ],
    "answer": 1,
    "hint": "Deux thèmes de Danse Macabre.",
    "expRight": "La valse des fantômes.",
    "expWrong": "Valse des fantômes.",
    "testTip": "Fantômes."
  },
  {
    "natureId": "mu_voix",
    "sentence": "Soprano désigne une voix...",
    "target": "Soprano",
    "prompt": "Soprano désigne quel type de voix ?",
    "options": [
      "Masculine grave",
      "Féminine aiguë",
      "Masculine aiguë",
      "Parlée"
    ],
    "answer": 1,
    "hint": "Reine de la nuit.",
    "expRight": "Féminine aiguë.",
    "expWrong": "Soprano.",
    "testTip": "Soprano."
  },
  {
    "natureId": "mu_epoques",
    "sentence": "Bienvenue à Halloween (1994) appartient au...",
    "target": "1994",
    "prompt": "Bienvenue à Halloween (1994) appartient à quel siècle ?",
    "options": [
      "XIXe siècle",
      "XXe siècle",
      "XXIe siècle",
      "Classique"
    ],
    "answer": 1,
    "hint": "Danny Elfman.",
    "expRight": "XXe siècle.",
    "expWrong": "XXe.",
    "testTip": "XXe."
  },
  {
    "natureId": "mu_opera",
    "sentence": "Le singspiel alterne...",
    "target": "singspiel",
    "prompt": "Qu'est-ce que le singspiel alterne ?",
    "options": [
      "Danse et mime",
      "Scènes chantées et parlées",
      "Piano et orchestre",
      "Thème et couplets"
    ],
    "answer": 1,
    "hint": "Opéra populaire allemand.",
    "expRight": "Chanté et parlé.",
    "expWrong": "Singspiel.",
    "testTip": "Singspiel."
  },
  {
    "natureId": "mu_definitions",
    "sentence": "Reconnaître un violon d'une flûte à la couleur du son, c'est reconnaître...",
    "target": "couleur du son",
    "prompt": "Reconnaître un instrument à la couleur du son, c'est reconnaître quoi ?",
    "options": [
      "La tessiture",
      "Le timbre",
      "L'intervalle",
      "Le thème"
    ],
    "answer": 1,
    "hint": "Caractéristique du son.",
    "expRight": "Le timbre.",
    "expWrong": "Timbre.",
    "testTip": "Timbre."
  },
  {
    "natureId": "mu_oeuvres",
    "sentence": "L'air de la Reine de la nuit se situe à l'acte...",
    "target": "Reine de la nuit",
    "prompt": "À quel acte se situe l'air de la Reine de la nuit ?",
    "options": [
      "I",
      "II",
      "III",
      "IV"
    ],
    "answer": 1,
    "hint": "Vengeance contre Sarastro.",
    "expRight": "Acte II.",
    "expWrong": "Acte II.",
    "testTip": "Acte II."
  },
  {
    "natureId": "mu_ecoute",
    "sentence": "Musique à texte : l'histoire est comprise grâce...",
    "target": "Musique à texte",
    "prompt": "Dans une musique à texte, grâce à quoi comprend-on l'histoire ?",
    "options": [
      "Aux paroles chantées",
      "Aux seuls timbres",
      "À la frise",
      "Aux dimensions"
    ],
    "answer": 0,
    "hint": "Bienvenue à Halloween.",
    "expRight": "Aux paroles, renforcées par les timbres de voix.",
    "expWrong": "Texte.",
    "testTip": "Texte."
  },
  {
    "natureId": "mu_epoques",
    "sentence": "Le Baroque couvre, sur la frise du cours...",
    "target": "Baroque",
    "prompt": "Quelles dates le Baroque couvre-t-il sur la frise du cours ?",
    "options": [
      "476-1453",
      "1600-1750",
      "1750-1800",
      "1800-1900"
    ],
    "answer": 1,
    "hint": "Avant le Classique.",
    "expRight": "1600-1750.",
    "expWrong": "Baroque.",
    "testTip": "1600-1750."
  }
];

const ALL_SHEETS = [...NATURES_SHEETS, ...PHRASES_SHEETS, ...MUSIQUE_SHEETS];
const MUSIQUE_SHEET_IDS = new Set(MUSIQUE_SHEETS.map((s) => s.id));
const NATURES_SHEET_IDS = new Set(NATURES_SHEETS.map((s) => s.id));
const PHRASES_SHEET_IDS = new Set(PHRASES_SHEETS.map((s) => s.id));


// ============================================================================
// 5. UTILITAIRES, MARKDOWN PROPRE, PARSEUR [[QCM]] & GEMINI API
// ============================================================================

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}


// Mélange l'ordre des réponses d'une carte pour éviter tout motif prévisible
// (ex. alternance régulière dérivation/composition dans les classements).
function shuffleCard(card) {
  if (!card || typeof card !== 'object') return card;
  if (card.type === 'axes' && Array.isArray(card.axes)) {
    return {
      ...card,
      axes: shuffle(card.axes).map((ax) => {
        if (!Array.isArray(ax.options)) return ax;
        const order = shuffle(ax.options.map((_, i) => i));
        return { ...ax, options: order.map((i) => ax.options[i]), answer: order.indexOf(ax.answer) };
      })
    };
  }
  if (card.type === 'duel' && card.sentenceA && card.sentenceB) {
    if (Math.random() >= 0.5) return card;
    const swapAB = (s) => (typeof s === 'string'
      ? s.replace(/phrase A/g, 'phrase ').replace(/phrase B/g, 'phrase A').replace(/phrase /g, 'phrase B')
         .replace(/Phrase A/g, 'Phrase ').replace(/Phrase B/g, 'Phrase A').replace(/Phrase /g, 'Phrase B')
      : s);
    return {
      ...card,
      sentenceA: card.sentenceB,
      sentenceB: card.sentenceA,
      answer: card.answer === 0 ? 1 : 0,
      prompt: swapAB(card.prompt),
      hint: swapAB(card.hint),
      explanationRight: swapAB(card.explanationRight),
      explanationWrong: swapAB(card.explanationWrong),
      testTip: swapAB(card.testTip)
    };
  }
  if (Array.isArray(card.options) && typeof card.answer === 'number') {
    const order = shuffle(card.options.map((_, i) => i));
    return { ...card, options: order.map((i) => card.options[i]), answer: order.indexOf(card.answer) };
  }
  if (Array.isArray(card.options) && typeof card.correctIndex === 'number') {
    const order = shuffle(card.options.map((_, i) => i));
    return { ...card, options: order.map((i) => card.options[i]), correctIndex: order.indexOf(card.correctIndex) };
  }
  return card;
}

function QuestionImage({ image, imageAlt }) {
  if (!image) return null;
  return (
    <div className="flex justify-center">
      <img
        src={`${import.meta.env.BASE_URL}images/${image}`}
        alt={imageAlt || ''}
        loading="lazy"
        className="max-w-full max-h-72 sm:max-h-80 w-auto rounded-2xl border border-[#E7E5E0] object-contain"
      />
    </div>
  );
}

function renderHighlighted(sentence, target) {
  if (!target || !sentence) return sentence;
  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’‘]/g, "'");
  const sentenceNorm = norm(sentence);
  // Candidats : cible exacte, cible sans tirets de morphème (spir-, dé-, -ons), puis chaque mot de la cible
  const clean = target.replace(/^-+|-+$/g, '').trim();
  const candidates = [target, clean, ...clean.split(/\s+/)].filter((c) => c && c.length >= 2);
  for (const cand of candidates) {
    const idx = sentenceNorm.indexOf(norm(cand));
    if (idx === -1) continue;
    // Étendre aux lettres du mot entier quand la cible est un morphème interne (spir- dans Respirer)
    let start = idx;
    let end = idx + cand.length;
    if (cand !== target || target.includes('-')) {
      while (start > 0 && /[A-Za-zÀ-ÖØ-öø-ÿ'-]/.test(sentence[start - 1])) start--;
      while (end < sentence.length && /[A-Za-zÀ-ÖØ-öø-ÿ'-]/.test(sentence[end])) end++;
    }
    return (
      <>
        {sentence.slice(0, start)}
        <span className="inline-block px-2 py-0.5 mx-0.5 rounded-lg bg-indigo-100/90 text-indigo-950 font-semibold underline decoration-indigo-400 decoration-2 underline-offset-4">
          {sentence.slice(start, end)}
        </span>
        {sentence.slice(end)}
      </>
    );
  }
  return sentence;
}

function renderEqualHighlighted(sentence) {
  if (!sentence) return null;
  const parts = sentence.split(/(==[^=]+==)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('==') && part.endsWith('==')) {
      return (
        <span
          key={idx}
          className="inline-block px-1.5 py-0.5 mx-0.5 rounded-md bg-indigo-100 text-indigo-950 font-semibold"
        >
          {part.slice(2, -2)}
        </span>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

// Parseur Markdown React propre : aucun astérisque brut (* ou **) ne s'affiche jamais
function renderInlineMarkdown(text) {
  if (!text) return null;
  const tokenRegex = /(\*\*[^*]+\*\*|==[^=]+==|`[^`]+`|\*[^*\n]+\*)/g;
  const parts = text.split(tokenRegex);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return <strong key={idx} className="font-semibold text-[#1C1917]">{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('==') && part.endsWith('==') && part.length > 4) {
      return (
        <span key={idx} className="px-1.5 py-0.5 mx-0.5 rounded-md bg-indigo-100 text-indigo-950 font-semibold">
          {part.slice(2, -2)}
        </span>
      );
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code key={idx} className="px-1.5 py-0.5 rounded bg-stone-200/70 text-indigo-900 font-mono text-[11px]">
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return <em key={idx} className="italic">{part.slice(1, -1)}</em>;
    }
    // Nettoie tout astérisque isolé éventuel
    return <span key={idx}>{part.replace(/\*\*/g, '')}</span>;
  });
}


// Convertit la notation LaTeX éventuelle de l'IA ($\\rightarrow$, etc.) en symboles Unicode lisibles
function cleanLatexText(text) {
  if (!text || typeof text !== 'string') return text;
  const symbols = {
    rightarrow: '→', leftarrow: '←', leftrightarrow: '↔',
    Rightarrow: '⇒', Leftarrow: '⇐', Leftrightarrow: '⇔',
    to: '→', gets: '←', mapsto: '↦', longrightarrow: '⟶',
    times: '×', cdot: '·', div: '÷', pm: '±', mp: '∓',
    leq: '≤', le: '≤', geq: '≥', ge: '≥', neq: '≠', ne: '≠',
    approx: '≈', equiv: '≡', sim: '∼', propto: '∝',
    infty: '∞', partial: '∂', nabla: '∇', sqrt: '√',
    alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ε',
    theta: 'θ', lambda: 'λ', mu: 'μ', pi: 'π', sigma: 'σ', phi: 'φ', omega: 'ω',
    Delta: 'Δ', Sigma: 'Σ', Pi: 'Π', Omega: 'Ω',
    in: '∈', notin: '∉', subset: '⊂', supset: '⊃', cup: '∪', cap: '∩',
    forall: '∀', exists: '∃', emptyset: '∅',
    degree: '°', circ: '°', percent: '%', euro: '€',
    ldots: '…', cdots: '…', dots: '…',
    checkmark: '✓', times_: '✗'
  };
  let out = text;
  // \frac{a}{b} -> a/b ; \text{...}, \textbf{...}, \textit{...} -> contenu
  out = out.replace(/\\d?frac\{([^{}]*)\}\{([^{}]*)\}/g, '$1/$2');
  out = out.replace(/\\(?:text|textbf|textit|mathrm|mathbf|mathit|operatorname|boxed)\{([^{}]*)\}/g, '$1');
  // symboles connus
  out = out.replace(/\\([A-Za-z]+)/g, (m, name) => (name in symbols ? symbols[name] : m));
  // délimiteurs mathématiques
  out = out.replace(/\$\$([\s\S]*?)\$\$/g, '$1');
  out = out.replace(/\$([^$\n]*)\$/g, '$1');
  out = out.replace(/\\\(([\s\S]*?)\\\)/g, '$1');
  out = out.replace(/\\\[([\s\S]*?)\\\]/g, '$1');
  // exposants / indices simples : x^2 -> x², x_1 -> x₁ (chiffres uniquement)
  const sup = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
  const sub = { '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉' };
  out = out.replace(/\^\{?([0-9-]+)\}?/g, (m, d) => d.split('').map((c) => sup[c] || c).join(''));
  out = out.replace(/_\{?([0-9]+)\}?/g, (m, d) => d.split('').map((c) => sub[c] || c).join(''));
  // accolades restantes de regroupement LaTeX
  out = out.replace(/\\([{}%$#&_])/g, '$1');
  return out;
}

function MarkdownText({ text }) {
  if (!text) return null;
  text = cleanLatexText(text);
  text = text.split('\n').filter((l) => !/^\s*\|?[\s:|-]+\|\s*$/.test(l)).map((l) => l.trim().startsWith('|') ? l.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim()).filter(Boolean).join(' · ') : l).join('\n');
  const lines = text.split('\n');
  const elements = [];
  let listItems = [];
  let listType = null;

  const flushList = (keyPrefix) => {
    if (listItems.length === 0) return;
    if (listType === 'ol') {
      elements.push(
        <ol key={`ol_${keyPrefix}`} className="list-decimal list-inside space-y-1 my-1.5 pl-1">
          {listItems.map((item, i) => (
            <li key={i} className="leading-relaxed">{renderInlineMarkdown(item)}</li>
          ))}
        </ol>
      );
    } else {
      elements.push(
        <ul key={`ul_${keyPrefix}`} className="list-disc list-inside space-y-1 my-1.5 pl-1">
          {listItems.map((item, i) => (
            <li key={i} className="leading-relaxed">{renderInlineMarkdown(item)}</li>
          ))}
        </ul>
      );
    }
    listItems = [];
    listType = null;
  };

  lines.forEach((rawLine, idx) => {
    const line = rawLine.trim();
    if (!line) {
      flushList(idx);
      elements.push(<div key={`sp_${idx}`} className="h-1.5" />);
      return;
    }

    const headingMatch = line.match(/^#{1,3}\s+(.*)$/);
    if (headingMatch) {
      flushList(idx);
      elements.push(
        <div key={`h_${idx}`} className="font-bold text-[#1C1917] text-xs mt-1.5 mb-0.5">
          {renderInlineMarkdown(headingMatch[1])}
        </div>
      );
      return;
    }

    const ulMatch = line.match(/^[-•*]\s+(.*)$/);
    if (ulMatch) {
      if (listType === 'ol') flushList(idx);
      listType = 'ul';
      listItems.push(ulMatch[1]);
      return;
    }

    const olMatch = line.match(/^\d+[.)]\s+(.*)$/);
    if (olMatch) {
      if (listType === 'ul') flushList(idx);
      listType = 'ol';
      listItems.push(olMatch[1]);
      return;
    }

    flushList(idx);
    elements.push(
      <p key={`p_${idx}`} className="leading-relaxed">
        {renderInlineMarkdown(line)}
      </p>
    );
  });

  flushList('end');
  return <div className="space-y-1">{elements}</div>;
}

// Parseur de blocs [[QCM]] ... [[/QCM]] générés à la volée par Gemini
function parseAssistantResponse(rawText) {
  rawText = cleanLatexText(rawText || '');
  const segments = [];
  const regex = /\[\[QCM\]\]([\s\S]*?)\[\[\/QCM\]\]/g;
  let lastIndex = 0;
  let match;

  while ((match = regex.exec(rawText)) !== null) {
    const before = rawText.slice(lastIndex, match.index).trim();
    if (before) segments.push({ type: 'text', content: before });

    const block = match[1];
    const getField = (name) => {
      const m = block.match(new RegExp(`${name}\\s*:\\s*([\\s\\S]*?)(?=\\n(?:QUESTION|PHRASE|OPTIONS|REPONSE|NATURE|EXPLICATION)\\s*:|$)`, 'i'));
      return m ? m[1].trim() : '';
    };

    const question = getField('QUESTION');
    const phrase = getField('PHRASE');
    const optionsRaw = getField('OPTIONS');
    const reponseRaw = getField('REPONSE');
    const nature = getField('NATURE');
    const explication = getField('EXPLICATION');

    const options = optionsRaw
      .split('|')
      .map((s) => s.trim())
      .filter(Boolean);
    const correctIndex = parseInt(reponseRaw, 10);

    if (question && options.length >= 2 && !Number.isNaN(correctIndex) && correctIndex >= 0 && correctIndex < options.length) {
      segments.push({
        type: 'qcm',
        qcm: shuffleCard({ question, phrase, options, correctIndex, nature: nature || 'Général', explication })
      });
    } else {
      segments.push({ type: 'text', content: block.trim() });
    }
    lastIndex = regex.lastIndex;
  }

  const after = rawText.slice(lastIndex).trim();
  if (after) segments.push({ type: 'text', content: after });

  if (segments.length === 0) {
    segments.push({ type: 'text', content: rawText.trim() });
  }
  return segments;
}



function formatAxesSummary(axes, selection = null) {
  if (!Array.isArray(axes)) return '';
  const labels = [];
  axes.forEach((ax, idx) => {
    const chosenIdx = selection ? selection[idx] : ax.answer;
    if (chosenIdx === undefined) return;
    if (ax.optional && chosenIdx === 0) return;
    const val = ax.options?.[chosenIdx];
    if (val) labels.push(val);
  });
  return labels.length > 0 ? labels.join(' · ') : 'Aucune';
}


function mapNatureNameToId(name, topic = 'natures') {
  if (!name) return 'general';
  const n = name.toLowerCase();
  if (n.includes('tessiture') || n.includes('voix') || n.includes('lyrique')) return 'mu_voix';
  if (n.includes('opéra') || n.includes('opera') || n.includes('singspiel')) return 'mu_opera';
  if (n.includes('époque') || n.includes('epoque') || n.includes('frise') || n.includes('baroque') || n.includes('romantique') || n.includes('classique')) return 'mu_epoques';
  if (n.includes('danse macabre') || n.includes('carnaval') || n.includes('flûte') || n.includes('saint-saëns') || n.includes('mozart')) return 'mu_oeuvres';
  if (n.includes('thème') || n.includes('timbre') || n.includes('intervalle') || n.includes('définition')) return 'mu_definitions';
  if (n.includes('écoute') || n.includes('orchestre')) return 'mu_ecoute';
  if (n.includes('période') || n.includes('periode') || n.includes('préhistoire') || n.includes('antiquité') || n.includes('moyen âge') || n.includes('renaissance')) return 'hida_periodes';
  if (n.includes('domaine')) return 'hida_domaines';
  if (n.includes('courant') || n.includes('impressionnisme') || n.includes('cubisme') || n.includes('surréalisme')) return 'hida_courants';
  if (n.includes('rencontre') || n.includes('musée')) return 'hida_rencontre';
  if (n.includes('vocabulaire') || n.includes('lexique')) return 'hida_vocabulaire';
  if (n.includes('œuvre') || n.includes('oeuvre') || n.includes('artiste')) return topic === 'phrases' ? 'hida_oeuvres' : 'ap_legende';
  if (n.includes('land art') || n.includes('goldsworthy') || n.includes('smithson') || n.includes('volume')) return 'ap_landart';
  if (n.includes('carnet') || n.includes('croquis') || n.includes('observer') || n.includes('soto')) return 'ap_carnet';
  if (n.includes('démarche') || n.includes('demarche') || n.includes('projection') || n.includes('réflexive')) return 'ap_demarche';
  if (n.includes('cycle')) return 'ap_cycles';
  if (n.includes('légende') || n.includes('legende') || n.includes('jospin') || n.includes('uccello')) return 'ap_legende';
  if (n.includes('notion') || n.includes('espace') || n.includes('matière') || n.includes('couleur') || n.includes('support')) return 'ap_notions';
  return 'general';
}



const LEGACY_STORAGE_KEY = 'artsmaitre_zen_v3';
const STORAGE_KEY = 'artsmaitre_zen_v4';
const TOPIC_STORAGE_KEY = 'artsmaitre_topic_v1';

const API_KEY_STORAGE = 'grammamaitre_gemini_api_key_v1';
const P2P_PREFIX = 'grammamaitre-key-v1-';

function loadApiKey() {
  try {
    return localStorage.getItem(API_KEY_STORAGE) || '';
  } catch {
    return '';
  }
}

function saveApiKey(key) {
  try {
    if (key) localStorage.setItem(API_KEY_STORAGE, key.trim());
    else localStorage.removeItem(API_KEY_STORAGE);
  } catch {
    // ignore
  }
}

function generateP2PCode(length = 5) {
  // Alphabet sans caractères ambigus (0/O, 1/I/L)
  const chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  let out = '';
  const arr = new Uint32Array(length);
  if (typeof window !== 'undefined' && window.crypto?.getRandomValues) {
    window.crypto.getRandomValues(arr);
    for (let i = 0; i < length; i++) out += chars[arr[i] % chars.length];
  } else {
    for (let i = 0; i < length; i++) out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

function detectDeviceLabel() {
  if (typeof navigator === 'undefined') return 'Appareil inconnu';
  const ua = navigator.userAgent || '';
  if (/iPhone/i.test(ua)) return 'iPhone';
  if (/iPad/i.test(ua)) return 'iPad';
  if (/Android/i.test(ua)) return 'Mobile Android';
  if (/Macintosh|Mac OS/i.test(ua)) return 'Mac';
  if (/Windows/i.test(ua)) return 'PC Windows';
  if (/Linux/i.test(ua)) return 'Linux';
  return 'Appareil mobile / web';
}

let peerJsLoaderPromise = null;
function loadPeerJS() {
  if (typeof window === 'undefined') return Promise.reject(new Error('Navigateur requis'));
  if (window.Peer) return Promise.resolve(window.Peer);
  if (peerJsLoaderPromise) return peerJsLoaderPromise;

  const urls = [
    'https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js',
    'https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js'
  ];

  peerJsLoaderPromise = new Promise((resolve, reject) => {
    const tryLoad = (idx) => {
      if (idx >= urls.length) {
        peerJsLoaderPromise = null;
        reject(new Error('Impossible de charger le module P2P (vérifie ta connexion internet).'));
        return;
      }
      const script = document.createElement('script');
      script.src = urls[idx];
      script.async = true;
      script.onload = () => {
        if (window.Peer) resolve(window.Peer);
        else tryLoad(idx + 1);
      };
      script.onerror = () => tryLoad(idx + 1);
      document.head.appendChild(script);
    };
    tryLoad(0);
  });

  return peerJsLoaderPromise;
}

const PEER_CONFIG = {
  debug: 0,
  config: {
    iceServers: [
      { urls: 'stun:stun.l.google.com:19302' },
      { urls: 'stun:stun1.l.google.com:19302' },
      { urls: 'stun:stun2.l.google.com:19302' },
      { urls: 'stun:global.stun.twilio.com:3478' }
    ]
  }
};

// --- Double techno : Relais HTTPS/SSE chiffré de bout en bout (AES-GCM via Web Crypto) ---
async function deriveRelayContext(code) {
  const clean = code.trim().toUpperCase();
  const enc = new TextEncoder();
  let topicHash = '';
  let cryptoKey = null;

  if (typeof window !== 'undefined' && window.crypto?.subtle) {
    const hashBuf = await window.crypto.subtle.digest('SHA-256', enc.encode(`gm-relay-topic-v2-${clean}`));
    topicHash = Array.from(new Uint8Array(hashBuf))
      .slice(0, 12)
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
    const keyBuf = await window.crypto.subtle.digest('SHA-256', enc.encode(`gm-relay-aes-v2-${clean}`));
    cryptoKey = await window.crypto.subtle.importKey('raw', keyBuf, { name: 'AES-GCM' }, false, ['encrypt', 'decrypt']);
  } else {
    // Fallback simple si contexte non-HTTPS
    topicHash = `fallback-${clean.toLowerCase()}`;
  }

  return { topic: `gm-key-${topicHash}`, cryptoKey };
}

async function encryptRelayMessage(cryptoKey, payloadObj) {
  const json = JSON.stringify(payloadObj);
  if (!cryptoKey || !window.crypto?.subtle) {
    return `plain:${btoa(unescape(encodeURIComponent(json)))}`;
  }
  const iv = window.crypto.getRandomValues(new Uint8Array(12));
  const enc = new TextEncoder().encode(json);
  const cipherBuf = await window.crypto.subtle.encrypt({ name: 'AES-GCM', iv }, cryptoKey, enc);
  const combined = new Uint8Array(iv.length + cipherBuf.byteLength);
  combined.set(iv, 0);
  combined.set(new Uint8Array(cipherBuf), iv.length);
  let bin = '';
  for (let i = 0; i < combined.length; i++) bin += String.fromCharCode(combined[i]);
  return `aes:${btoa(bin)}`;
}

async function decryptRelayMessage(cryptoKey, rawStr) {
  if (!rawStr || typeof rawStr !== 'string') return null;
  try {
    if (rawStr.startsWith('plain:')) {
      return JSON.parse(decodeURIComponent(escape(atob(rawStr.slice(6)))));
    }
    if (rawStr.startsWith('aes:') && cryptoKey && window.crypto?.subtle) {
      const bin = atob(rawStr.slice(4));
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const iv = bytes.slice(0, 12);
      const data = bytes.slice(12);
      const plainBuf = await window.crypto.subtle.decrypt({ name: 'AES-GCM', iv }, cryptoKey, data);
      return JSON.parse(new TextDecoder().decode(plainBuf));
    }
  } catch {
    return null;
  }
  return null;
}

async function sendRelayMessage(topic, cryptoKey, payloadObj) {
  const body = await encryptRelayMessage(cryptoKey, payloadObj);
  const res = await fetch(`https://ntfy.sh/${topic}`, {
    method: 'POST',
    body
  });
  if (!res.ok) throw new Error(`Relay HTTP ${res.status}`);
}



const DEFAULT_TOPIC_PROGRESS = {
  completedSteps: [],
  bestExamL1: null,
  bestExamL2: null,
  stats: {},
  recentErrors: []
};

const DEFAULT_EVAL_META = {
  attempts: 0,
  bestScore: null,
  lastScore: null,
  seenSentences: []
};

const DEFAULT_ALL_PROGRESS = {
  natures: { ...DEFAULT_TOPIC_PROGRESS },
  phrases: { ...DEFAULT_TOPIC_PROGRESS },
  musique: { ...DEFAULT_TOPIC_PROGRESS },
  evaluations: {
    natures: { ...DEFAULT_EVAL_META },
    phrases: { ...DEFAULT_EVAL_META },
    musique: { ...DEFAULT_EVAL_META },
    general: { ...DEFAULT_EVAL_META }
  }
};

function normalizeTopicProgress(raw) {
  return { ...DEFAULT_TOPIC_PROGRESS, ...(raw || {}) };
}

function normalizeEvalMeta(raw, legacyBest = null, legacyHistory = []) {
  const base = { ...DEFAULT_EVAL_META, ...(raw || {}) };
  if (!Array.isArray(base.seenSentences)) base.seenSentences = [];
  if (base.bestScore === null && typeof legacyBest === 'number') {
    base.bestScore = legacyBest;
  }
  if (base.attempts === 0 && (typeof legacyBest === 'number' || (Array.isArray(legacyHistory) && legacyHistory.length > 0))) {
    base.attempts = Math.max(1, Array.isArray(legacyHistory) ? legacyHistory.length : 0);
  }
  return base;
}

function loadAllProgress() {
  try {
    const rawV4 = localStorage.getItem(STORAGE_KEY);
    if (rawV4) {
      const parsed = JSON.parse(rawV4);
      const nat = normalizeTopicProgress(parsed.natures);
      const phr = normalizeTopicProgress(parsed.phrases);
      const mus = normalizeTopicProgress(parsed.musique);
      const evals = parsed.evaluations || {};
      return {
        natures: nat,
        phrases: phr,
        musique: mus,
        evaluations: {
          natures: normalizeEvalMeta(evals.natures, parsed.natures?.bestExamL2, parsed.natures?.examHistory?.l2),
          phrases: normalizeEvalMeta(evals.phrases, parsed.phrases?.bestExamL2, parsed.phrases?.examHistory?.l2),
          musique: normalizeEvalMeta(evals.musique, parsed.musique?.bestExamL2, parsed.musique?.examHistory?.l2),
          general: normalizeEvalMeta(evals.general)
        }
      };
    }
    const rawV3 = localStorage.getItem(LEGACY_STORAGE_KEY);
    if (rawV3) {
      const old = JSON.parse(rawV3);
      return {
        natures: normalizeTopicProgress(old),
        phrases: normalizeTopicProgress(null),
        musique: normalizeTopicProgress(null),
        evaluations: {
          natures: normalizeEvalMeta(null, old?.bestExamL2),
          phrases: normalizeEvalMeta(null),
          musique: normalizeEvalMeta(null),
          general: normalizeEvalMeta(null)
        }
      };
    }
    return DEFAULT_ALL_PROGRESS;
  } catch {
    return DEFAULT_ALL_PROGRESS;
  }
}

function loadSavedTopic() {
  try {
    const saved = localStorage.getItem(TOPIC_STORAGE_KEY);
    return saved === 'phrases' || saved === 'musique' ? saved : 'natures';
  } catch {
    return 'natures';
  }
}

function buildLocalEvaluationQuestions(mode, attemptIndex = 0) {
  const banks = {
    natures: [EXAM_BANK_L2, EXAM_BANK_L2_S2],
    phrases: [PHRASES_EXAM_BANK_L2, PHRASES_EXAM_BANK_L2_S2],
    musique: [MUSIQUE_EXAM_BANK_L2, MUSIQUE_EXAM_BANK_L2_S2]
  };
  if (banks[mode]) {
    const [b1, b2] = banks[mode];
    if (attemptIndex === 0) return shuffle(b1).slice(0, 20);
    if (attemptIndex === 1) return shuffle(b2).slice(0, 20);
    return shuffle([...b2, ...b1]).slice(0, 20);
  }
  // mode === 'general' : arts plastiques + histoire des arts + musique mélangés
  const pick = (modeKey, n) => {
    const [b1, b2] = banks[modeKey];
    const pool = attemptIndex === 0 ? b1 : attemptIndex === 1 ? b2 : [...b2, ...b1];
    return shuffle(pool).slice(0, n);
  };
  return shuffle([...pick('natures', 7), ...pick('phrases', 6), ...pick('musique', 7)]);
}


async function callGroq(systemInstruction, messages, apiKey, maxTokens = 900) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 45000);
  let response;
  try {
    response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({
        model: 'openai/gpt-oss-120b',
        messages: [
          { role: 'system', content: systemInstruction + " N'utilise jamais de notation LaTeX : écris les symboles directement en Unicode (→, ←, ↔, ×, ≤, ≥)." },
          ...messages.map((m) => ({ role: m.role === 'assistant' ? 'assistant' : 'user', content: m.rawText || m.text || '' }))
        ],
        max_tokens: maxTokens,
        temperature: 0.4
      }),
      signal: controller.signal
    });
  } finally { clearTimeout(timer); }
  if (!response.ok) {
    throw new Error(response.status === 429 ? 'Quota IA gratuit atteint pour le moment, réessaie dans quelques minutes.' : 'Clé API refusée, vérifie ta clé.');
  }
  const data = await response.json();
  const text = data?.choices?.[0]?.message?.content?.trim();
  if (text) return text;
  throw new Error('Réponse vide');
}

async function callGeminiWithBackoff(systemInstruction, messages, apiKey) {
  const cleanKey = (apiKey || '').trim();
  if (!cleanKey) {
    throw new Error('NO_API_KEY');
  }
  if (cleanKey.startsWith('gsk_')) return callGroq(systemInstruction, messages, cleanKey);
  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.6-flash:generateContent?key=${encodeURIComponent(cleanKey)}`;

  const contents = messages.map((m) => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: m.rawText || m.text || '' }]
  }));

  const payload = {
    contents,
    generationConfig: { maxOutputTokens: 2048, temperature: 0.7 },
    systemInstruction: {
      parts: [{ text: systemInstruction + " N'utilise jamais de notation LaTeX (pas de $...$, pas de \\rightarrow) : écris les flèches et symboles directement en Unicode (→, ←, ↔, ×, ≤, ≥)." }]
    }
  };

  const delays = [1000, 2000, 4000];
  for (let attempt = 0; attempt <= delays.length; attempt++) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 45000);
      let response;
      try {
        response = await fetch(apiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
          signal: controller.signal
        });
      } finally { clearTimeout(timer); }
      if (!response.ok) {
        if ([400, 401, 403, 429].includes(response.status)) {
          throw new Error(response.status === 429 ? 'Quota IA gratuit atteint pour le moment, réessaie dans quelques minutes.' : 'Clé API refusée, vérifie ta clé.');
        }
        if (attempt < delays.length) {
          await new Promise((r) => setTimeout(r, delays[attempt]));
          continue;
        }
        throw new Error(`HTTP ${response.status}`);
      }
      const data = await response.json();
      const text = (data?.candidates?.[0]?.content?.parts || []).filter((part) => part.text && !part.thought).map((part) => part.text).join('\n').trim();
      if (text) return text;
      throw new Error('Réponse vide');
    } catch (err) {
      if (/Quota IA|Clé API refusée/.test(err.message || '')) throw err;
      if (attempt < delays.length) {
        await new Promise((r) => setTimeout(r, delays[attempt]));
      } else {
        throw err;
      }
    }
  }
}




async function generateAdaptiveExam({ mode, allProgress, evalMeta, apiKey, signal }) {
  const cleanKey = (apiKey || '').trim();
  if (!cleanKey) {
    throw new Error('NO_API_KEY');
  }

  const naturesStats = allProgress.natures?.stats || {};
  const phrasesStats = allProgress.phrases?.stats || {};
  const musiqueStats = allProgress.musique?.stats || {};
  const combinedStats =
    mode === 'natures'
      ? naturesStats
      : mode === 'phrases'
      ? phrasesStats
      : mode === 'musique'
      ? musiqueStats
      : { ...naturesStats, ...phrasesStats, ...musiqueStats };

  const combinedErrors =
    mode === 'natures'
      ? allProgress.natures?.recentErrors || []
      : mode === 'phrases'
      ? allProgress.phrases?.recentErrors || []
      : mode === 'musique'
      ? allProgress.musique?.recentErrors || []
      : [...(allProgress.natures?.recentErrors || []), ...(allProgress.phrases?.recentErrors || []), ...(allProgress.musique?.recentErrors || [])].slice(0, 10);

  const validSheets =
    mode === 'natures'
      ? NATURES_SHEETS
      : mode === 'phrases'
      ? PHRASES_SHEETS
      : mode === 'musique'
      ? MUSIQUE_SHEETS
      : ALL_SHEETS;
  const validNatureIds = validSheets.map((s) => s.id);

  const refScore = typeof evalMeta?.lastScore === 'number' ? evalMeta.lastScore : evalMeta?.bestScore;
  let adaptiveDirective = 'Niveau d\'évaluation complet et rigoureux (précision des notions et pièges classiques).';
  if (typeof refScore === 'number') {
    if (refScore < 12) {
      adaptiveDirective = `Dernier résultat de ${refScore}/20 : consolide les fondamentaux avec des phrases claires tout en gardant le niveau d'exigence de l'évaluation, en ciblant prioritairement les notions ratées.`;
    } else if (refScore < 17) {
      adaptiveDirective = `Dernier résultat de ${refScore}/20 : bon niveau intermédiaire — mélange un tiers de révision ciblée sur les erreurs récentes et deux tiers de pièges précis.`;
    } else {
      adaptiveDirective = `Dernier résultat de ${refScore}/20 : excellent niveau — augmente subtilement la richesse des phrases, les homonymes délicats et les cumuls avancés.`;
    }
  }

  const weakStats = Object.entries(combinedStats)
    .map(([id, s]) => {
      const total = s.right + s.wrong;
      const rate = total > 0 ? Math.round((s.right / total) * 100) : 100;
      const sheet = ALL_SHEETS.find((n) => n.id === id);
      return { id, name: sheet ? sheet.name : id, rate, wrong: s.wrong };
    })
    .filter((x) => x.wrong > 0 && validNatureIds.includes(x.id))
    .sort((a, b) => a.rate - b.rate)
    .slice(0, 5);

  const weakSummary = weakStats.length
    ? weakStats.map((w) => `${w.name} (${w.rate}% de réussite)`).join(', ')
    : 'Aucune lacune particulière détectée.';

  const recentErrorsSummary = combinedErrors
    .slice(0, 8)
    .map((e) => `- "${e.sentence}" (cible: ${e.target}) : répondu "${e.chosen}" au lieu de "${e.correct}"`)
    .join('\n') || 'Aucune erreur récente.';

  const avoidList = (evalMeta?.seenSentences || []).slice(-40).join(' | ');

  const naturesSpec = `ARTS PLASTIQUES (cours Marie Chatellier, ISFEC Bretagne, thème « L'art et la nature : la forêt ») :
- 9 notions fondamentales : ESPACE, LUMIÈRE, COULEUR, MATIÈRE, SUPPORT, CORPS, TEMPS, OUTIL, FORME.
- Définition : pratiques de création visuelle (plastikos = modelage) ; peinture, dessin, sculpture, collage, assemblage, photographie, vidéo, installation, performance, art numérique.
- Démarche de création réflexive : projection, fabrication, recul (pause réflexive), phase évolutive ; logique Projection → Création → Ajustement → Restitution.
- Cycles : C1 exploration sensible et expression personnelle ; C2 premiers choix plastiques intentionnels et verbalisation ; C3 approfondissement pratique/réflexion et rencontre avec les œuvres.
- Carnet de croquis : observer et dessiner (Delacroix), explorer et expérimenter matières et couleurs (Laura Soto, Carnet de matières).
- Sortir du carnet : Land Art (Smithson Spiral Jetty 1970, Goldsworthy 2013), productions in situ en matériaux naturels, du dessin au volume.
- Légende d'œuvre : artiste, titre en italique, date, critères techniques, dimensions, lieu de conservation. Eva Jospin, La Forêt, 2012, carton et bois, Musée de la chasse et de la nature, Paris. Paolo Uccello, La chasse de nuit, vers 1470, tempera sur bois, Ashmolean Museum, Oxford.
- Pour ces questions, "target" doit apparaître EXACTEMENT tel quel dans "sentence".`;

  const phrasesSpec = `HISTOIRE DES ARTS (2 cours de 2 h, évaluation QCM sans pièges : vocabulaire, courants, œuvres, artistes, contexte historique) :
- 5 grandes périodes et 6 domaines artistiques, liste d'exemples d'œuvres de référence.
- Courants artistiques, œuvres et artistes vus en cours, replacés dans leur contexte historique.
- Rencontre avec les œuvres : observer, décrire, analyser, interpréter ; vocabulaire précis de l'histoire des arts.
- Pour les questions histoire des arts, crée majoritairement des QCM (4 choix) ET 3 à 4 questions interactives de type "axes" !
- Format EXACT d'une question "axes" :
  "type": "axes", "axes": [
    {"label":"Période","options":["Renaissance","XIXe siècle"],"answer":0},
    {"label":"Domaine","options":["Arts du visuel","Arts du son"],"answer":0}
  ]
  (2 ou 3 axes binaires vérifiés 2 fois, options adaptées à l'œuvre analysée !).
- Pour les questions "axes", mets "target": "" et l'œuvre analysée dans "sentence".`;

  const musiqueSpec = `ÉDUCATION MUSICALE (cours ISFEC Bretagne) :
- Définitions : thème, timbre, intervalle, tessiture, opéra.
- Les 7 époques de l'histoire de la musique dans l'ordre, d'après la frise du cours.
- Œuvres : Danse Macabre et Carnaval des Animaux de Saint-Saëns, La Flûte Enchantée de Mozart (genre : singspiel, opéra en allemand avec dialogues parlés).
- Voix et tessitures (de la plus grave à la plus aiguë), chant lyrique, genres pour la voix : opéra, lied, cantate ; opéra depuis 1600, Opéra de Rennes construit en 1836.
- Pour les questions musique, crée majoritairement des QCM (4 choix) ET 3 à 4 questions interactives de type "axes" !
- Format EXACT d'une question "axes" :
  "type": "axes", "axes": [
    {"label":"Compositeur","options":["Saint-Saëns","Mozart"],"answer":0},
    {"label":"Époque","options":["Classique","Romantique"],"answer":1}
  ]
  (2 ou 3 axes binaires vérifiés 2 fois !).
- Pour les questions "axes", mets "target": "" et l'œuvre analysée dans "sentence".`;

  const modeRules =
    mode === 'natures'
      ? `SUJET DEMANDÉ : 20 questions QCM exclusivement sur LES ARTS PLASTIQUES.\n${naturesSpec}`
      : mode === 'phrases'
      ? `SUJET DEMANDÉ : 20 questions exclusivement sur L'HISTOIRE DES ARTS (dont 4 questions de type "axes" et 16 QCM).\n${phrasesSpec}`
      : mode === 'musique'
      ? `SUJET DEMANDÉ : 20 questions exclusivement sur L'ÉDUCATION MUSICALE (dont 4 questions de type "axes" et 16 QCM).\n${musiqueSpec}`
      : `SUJET DEMANDÉ : ÉVALUATION GÉNÉRALE MÉLANGÉE — 7 questions arts plastiques + 6 questions histoire des arts + 7 questions musique (dont 2 à 3 questions de type "axes").\n\n${naturesSpec}\n\n${phrasesSpec}\n\n${musiqueSpec}`;

  const systemInstruction = `Tu es un enseignant expert en didactique des enseignements artistiques (arts plastiques, histoire des arts, éducation musicale). Tu crées un sujet d'évaluation inédit de EXACTEMENT 20 questions en français.

${modeRules}

ADAPTATION AU PROFIL :
- Calibrage : ${adaptiveDirective}
- Points faibles à retravailler en priorité : ${weakSummary}
- Erreurs récentes :
${recentErrorsSummary}
- Phrases déjà vues à NE PAS réutiliser : ${avoidList || 'aucune'}

CONTRAINTES ABSOLUES DE FIABILITÉ :
0. QUESTIONS COURTES ET DU COURS UNIQUEMENT : énoncé bref (une phrase courte), options très courtes (1 à 4 mots, jamais de phrases complètes ni d'explications dans les options), uniquement les notions et exemples du cours décrits ci-dessus, rien qui n'y figure pas. L'élève doit pouvoir répondre d'un clic, sans long texte à lire.
1. Retourne UNIQUEMENT un tableau JSON valide de 20 objets (aucun texte avant ou après).
2. Pour un QCM classique, chaque objet contient :
   - "natureId" : une des valeurs exactes suivantes : ${validNatureIds.join(', ')}
   - "sentence" : phrase française naturelle, inédite et sans faute
   - "target" : mot ou groupe exact présent dans sentence ou "" (pour les questions axes)
   - "prompt" : consigne OBLIGATOIRE, explicite et courte, qui nomme l'élément visé et demande exactement ce que les options permettent de trancher (ex. si les options sont « pluriel fautif / pluriel correct », le prompt demande si le pluriel est correct). INTERDITS : les libellés génériques « quelle est la nature précise ou le groupe ? », « quelle est la bonne réponse ? » ou tout énoncé qui ne correspond pas aux options.
   - "options" : tableau de EXACTEMENT 4 choix TOUS DIFFÉRENTS les uns des autres (jamais deux options exactement identiques, jamais deux options qui disent la même chose avec d'autres mots ; des options proches mais réellement différentes restent possibles), courts et parallèles dans leur formulation, sans ambiguïté grammaticale, une seule réponse défendable. Pour une question d'orthographe ou de pluriel, propose 4 graphies différentes et demande laquelle est correcte, plutôt que des phrases « oui car… / non on devrait écrire… ». Évite les cas où deux graphies sont admises (rectifications de 1990, pluriels de composés discutés comme abat-jour/abat-jours) : choisis un exemple sans ambiguïté.
   - "answer" : entier 0, 1, 2 ou 3
   - "hint", "expRight", "expWrong", "testTip"
3. Pour une question "axes" (histoire des arts ou musique), chaque objet contient :
   - "type": "axes"
   - "natureId": "hida_oeuvres" ou "mu_oeuvres" selon la matière
   - "sentence", "target": "", "prompt", "axes" (2 ou 3 axes binaires d'analyse)
   - "hint", "expRight", "expWrong", "testTip"`;

  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.6-flash:generateContent?key=${encodeURIComponent(cleanKey)}`;
  const payload = {
    contents: [{ role: 'user', parts: [{ text: 'Génère maintenant le tableau JSON de 20 questions inédites.' }] }],
    systemInstruction: { parts: [{ text: systemInstruction + " N'utilise jamais de notation LaTeX (pas de $...$, pas de \\rightarrow) : écris les flèches et symboles directement en Unicode (→, ←, ↔, ×, ≤, ≥)." }] },
    generationConfig: {
      responseMimeType: 'application/json',
      temperature: 0.75
    }
  };

  let rawText = '';
  if (cleanKey.startsWith('gsk_')) {
    rawText = await callGroq(systemInstruction, [{ role: 'user', text: 'Génère maintenant le tableau JSON de 20 questions inédites.' }], cleanKey, 6000);
  } else {
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal
    });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const data = await response.json();
    rawText = (data?.candidates?.[0]?.content?.parts || []).filter((part) => part.text && !part.thought).map((part) => part.text).join('\n');
  }
  const cleaned = rawText.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();

  let parsed = JSON.parse(cleaned);
  if (!Array.isArray(parsed) && Array.isArray(parsed?.questions)) {
    parsed = parsed.questions;
  }
  if (!Array.isArray(parsed)) {
    throw new Error('Format de sujet invalide');
  }

  const validated = [];
  for (const item of parsed) {
    if (!item || typeof item !== 'object') continue;
    const sentence = String(item.sentence || '').trim();
    if (!sentence) continue;

    // Cas question interactive "axes" (4 couples d'opposés + Emphatique)
    if (item.type === 'axes' && Array.isArray(item.axes) && item.axes.length >= 2 && mode !== 'natures') {
      const cleanAxes = [];
      let allAxesValid = true;
      for (const ax of item.axes) {
        const opts = Array.isArray(ax?.options) ? ax.options.map((o) => String(o || '').trim()).filter(Boolean) : [];
        const ans = Number(ax?.answer);
        if (opts.length < 2 || opts.length > 3 || !Number.isInteger(ans) || ans < 0 || ans >= opts.length) {
          allAxesValid = false;
          break;
        }
        cleanAxes.push({
          label: String(ax.label || `Couple ${cleanAxes.length + 1}`).trim(),
          options: opts,
          answer: ans,
          optional: Boolean(ax.optional || opts[0]?.toLowerCase() === 'absente')
        });
      }
      if (allAxesValid && cleanAxes.length >= 2) {
        validated.push({
          type: 'axes',
          natureId: mode === 'musique' ? 'mu_oeuvres' : 'hida_oeuvres',
          sentence,
          target: '',
          prompt: String(item.prompt || 'Analyse sur chaque axe :').trim(),
          axes: cleanAxes,
          hint: String(item.hint || 'Décompose le mot en préfixe, radical et suffixe.').trim(),
          expRight: String(item.expRight || formatAxesSummary(cleanAxes)).trim(),
          expWrong: String(item.expWrong || 'Relis chaque axe de l\'analyse un par un.').trim(),
          testTip: String(item.testTip || 'Replacer l\'œuvre dans sa période et son domaine.').trim()
        });
      }
      continue;
    }

    const rawPrompt = String(item.prompt || '').trim();
    if (!rawPrompt || /nature précise|bonne réponse/i.test(rawPrompt)) continue;
    const options = Array.isArray(item.options) ? item.options.map((o) => String(o || '').trim()).filter(Boolean) : [];
    const answer = Number(item.answer);
    if (options.length !== 4 || !Number.isInteger(answer) || answer < 0 || answer > 3) continue;
    if (new Set(options.map((o) => o.toLowerCase().trim())).size !== 4) continue;

    let natureId = validNatureIds.includes(item.natureId) ? item.natureId : '';
    if (!natureId) {
      const guessTopic = mode === 'phrases' || mode === 'musique' ? mode : 'natures';
      const mapped = mapNatureNameToId(item.natureId || options[answer], guessTopic);
      natureId = validNatureIds.includes(mapped) ? mapped : validNatureIds[0];
    }

    const isPhraseQuestion = PHRASES_SHEET_IDS.has(natureId);
    let target = String(item.target || '').trim();
    if (isPhraseQuestion) {
      target = '';
    } else if (target && !sentence.toLowerCase().includes(target.toLowerCase())) {
      continue;
    }

    validated.push({
      natureId,
      sentence,
      target,
      prompt: String(
        item.prompt || 'Choisis la bonne réponse :'
      ).trim(),
      options,
      answer,
      hint: String(item.hint || 'Décompose le mot en préfixe, radical et suffixe.').trim(),
      expRight: String(item.expRight || `La bonne réponse est bien « ${options[answer]} ».`).trim(),
      expWrong: String(item.expWrong || 'Relis bien la question et les indices du cours.').trim(),
      testTip: String(item.testTip || 'Vérifie toujours avec la règle de la fiche liée.').trim()
    });
  }

  if (validated.length < 12) {
    throw new Error('Sujet incomplet');
  }

  if (validated.length < 20) {
    const fallbackPool = buildLocalEvaluationQuestions(mode, 1);
    const existingSentences = new Set(validated.map((q) => q.sentence.toLowerCase()));
    for (const fb of fallbackPool) {
      if (validated.length >= 20) break;
      if (!existingSentences.has(fb.sentence.toLowerCase())) {
        validated.push(fb);
        existingSentences.add(fb.sentence.toLowerCase());
      }
    }
  }

  return validated.slice(0, 20);
}


// ============================================================================
// 6. COMPOSANT PRINCIPAL
// ============================================================================

const EVAL_CATALOG = [
  {
    id: 'natures',
    title: 'Arts plastiques',
    subtitle: '9 notions, démarche réflexive, carnet de croquis, Land Art et légende d\'œuvre.'
  },
  {
    id: 'phrases',
    title: 'Histoire des arts',
    subtitle: 'Périodes, domaines, courants, œuvres, artistes et vocabulaire (QCM).'
  },
  {
    id: 'musique',
    title: 'Éducation musicale',
    subtitle: 'Définitions, 7 époques, œuvres et compositeurs, voix et opéra.'
  },
  {
    id: 'general',
    title: 'Évaluation générale',
    subtitle: 'Arts plastiques, histoire des arts et musique mélangés, comme le jour J.'
  }
];


const SONG_LYRICS = [
  { t: 14.96, text: 'Espace, lumière, couleur, matière,' },
  { t: 18.58, text: 'Support, corps, temps, outil, forme !' },
  { t: 22.70, text: 'Espace, lumière, couleur, matière,' },
  { t: 26.56, text: 'Support, corps, temps, outil, forme !' },
  { t: 30.60, text: 'Neuf notions pour créer,' },
  { t: 32.70, text: 'Neuf notions à répéter !' },
  { t: 38.50, text: 'Je projette, je fabrique,' },
  { t: 42.56, text: 'Je prends du recul, je fais évoluer.' },
  { t: 48.14, text: 'Projection, création,' },
  { t: 50.84, text: 'Ajustement, restitution.' },
  { t: 55.06, text: 'Observer, expérimenter,' },
  { t: 58.82, text: "Laisser l'imprévu me guider." },
  { t: 62.82, text: 'Espace, lumière, couleur, matière,' },
  { t: 65.92, text: 'Support, corps, temps, outil, forme !' },
  { t: 70.82, text: 'Espace, lumière, couleur, matière,' },
  { t: 73.96, text: 'Support, corps, temps, outil, forme !' },
  { t: 77.88, text: 'Neuf notions pour créer,' },
  { t: 79.90, text: 'Neuf notions à répéter !' },
  { t: 84.00, text: 'Land Art, dans la nature,' },
  { t: 90.64, text: 'In situ, œuvre éphémère.' },
  { t: 94.30, text: 'Prélever, déplacer, rassembler,' },
  { t: 97.66, text: 'Que des matériaux naturels.' },
  { t: 101.96, text: 'Goldsworthy, Smithson,' },
  { t: 106.00, text: 'La forêt devient création.' },
  { t: 108.96, text: 'Cycle un, explorer, ressentir,' },
  { t: 113.28, text: 'Cycle deux, choisir, verbaliser,' },
  { t: 119.96, text: 'Cycle trois, approfondir,' },
  { t: 121.98, text: 'Pratique, parole, œuvres à rencontrer.' },
  { t: 125.96, text: 'Carnet de croquis à la main,' },
  { t: 128.56, text: 'Observer, dessiner, imaginer.' },
  { t: 132.48, text: 'Artiste, titre, date,' },
  { t: 135.00, text: 'Technique, dimensions,' },
  { t: 137.56, text: 'Lieu de conservation, ville :' },
  { t: 141.00, text: "Voilà la légende de l'œuvre !" },
  { t: 143.20, text: 'Artiste, titre, date,' },
  { t: 145.56, text: 'Technique, dimensions,' },
  { t: 146.44, text: 'Lieu de conservation, ville :' },
  { t: 150.00, text: "Voilà la légende de l'œuvre !" },
  { t: 156.10, text: 'Espace, lumière, couleur, matière,' },
  { t: 159.42, text: 'Support, corps, temps, outil, forme !' },
  { t: 163.90, text: 'Espace, lumière, couleur, matière,' },
  { t: 167.32, text: 'Support, corps, temps, outil, forme !' },
  { t: 171.00, text: 'Neuf notions pour créer,' },
  { t: 174.00, text: 'Je les connais par cœur !' }];

function SongPlayer({ onClose }) {
  const audioRef = useRef(null);
  const lineRefs = useRef([]);
  const lyricsBoxRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [loop, setLoop] = useState(false);

  const activeIndex = useMemo(() => {
    let idx = -1;
    for (let i = 0; i < SONG_LYRICS.length; i++) {
      if (currentTime >= SONG_LYRICS[i].t) idx = i;
    }
    return idx;
  }, [currentTime]);

  useEffect(() => {
    const box = lyricsBoxRef.current;
    const el = lineRefs.current[activeIndex];
    if (!box) return;
    if (activeIndex < 0 || !el) {
      box.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = el.offsetTop - box.clientHeight / 2 + el.clientHeight / 2;
    box.scrollTo({ top: Math.max(0, target), behavior: 'smooth' });
  }, [activeIndex]);

  useEffect(() => {
    if (!('mediaSession' in navigator)) return;
    navigator.mediaSession.metadata = new MediaMetadata({
      title: 'Les neuf notions',
      artist: 'ArtsMaître',
      album: 'Arts plastiques'
    });
    navigator.mediaSession.setActionHandler('play', () => audioRef.current && audioRef.current.play());
    navigator.mediaSession.setActionHandler('pause', () => audioRef.current && audioRef.current.pause());
    navigator.mediaSession.setActionHandler('seekbackward', () => {
      const a = audioRef.current;
      if (a) a.currentTime = Math.max(0, a.currentTime - 10);
    });
    navigator.mediaSession.setActionHandler('seekforward', () => {
      const a = audioRef.current;
      if (a) a.currentTime = Math.min(a.duration || 0, a.currentTime + 10);
    });
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      if (audio.ended || (duration && audio.currentTime >= duration - 0.5)) {
        audio.currentTime = 0;
        setCurrentTime(0);
        if (lyricsBoxRef.current) lyricsBoxRef.current.scrollTo({ top: 0, behavior: 'smooth' });
      }
      audio.play();
    } else audio.pause();
  };

  const seekTo = (t) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = t;
    setCurrentTime(t);
    if (audio.paused) audio.play();
  };

  const formatTime = (s) => {
    if (!Number.isFinite(s)) return '0:00';
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return m + ':' + String(sec).padStart(2, '0');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-[#FAF9F6] text-[#1C1917]">
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-indigo-300/50 blur-3xl" />
      <div className="absolute top-1/3 -right-32 w-96 h-96 rounded-full bg-amber-200/60 blur-3xl" />
      <div className="absolute -bottom-32 left-1/4 w-96 h-96 rounded-full bg-emerald-200/50 blur-3xl" />
      <div className="relative h-full max-w-2xl mx-auto px-4 sm:px-5 py-5 flex flex-col">
        <div className="flex items-center justify-between">
          <div>
            <div className="font-bold text-lg tracking-tight">Les neuf notions</div>
            <div className="text-xs text-stone-500">Arts plastiques, à apprendre en chantant</div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/60 backdrop-blur-md border border-white/70 shadow-xs text-stone-500 hover:text-[#1C1917] transition"
            aria-label="Fermer le lecteur"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-5 flex-1 min-h-0 rounded-3xl bg-white/50 backdrop-blur-xl border border-white/70 shadow-lg shadow-stone-900/5 overflow-hidden">
          <div ref={lyricsBoxRef} className="relative h-full overflow-y-auto px-5 sm:px-8 py-10 space-y-4">
            {SONG_LYRICS.map((line, i) => (
              <button
                key={i}
                ref={(el) => { lineRefs.current[i] = el; }}
                onClick={() => seekTo(line.t)}
                className={`block w-full text-left text-xl sm:text-2xl font-bold leading-snug transition-all duration-500 ${
                  i === activeIndex
                    ? 'text-[#1C1917] scale-[1.02] origin-left'
                    : i < activeIndex
                    ? 'text-stone-400'
                    : 'text-stone-300'
                }`}
              >
                {line.text}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 rounded-3xl bg-white/60 backdrop-blur-xl border border-white/70 shadow-lg shadow-stone-900/5 px-5 py-4">
          <input
            type="range"
            min="0"
            max={duration || 0}
            step="0.1"
            value={currentTime}
            onChange={(e) => seekTo(Number(e.target.value))}
            className="w-full accent-indigo-600"
            aria-label="Position dans la chanson"
          />
          <div className="flex items-center justify-between mt-2">
            <span className="text-xs text-stone-500 tabular-nums">{formatTime(currentTime)}</span>
            <button
              onClick={() => setLoop((v) => !v)}
              className={`p-2.5 rounded-full transition ${loop ? 'bg-indigo-100 text-indigo-700' : 'text-stone-400 hover:text-[#1C1917]'}`}
              aria-label={loop ? 'Désactiver la lecture en boucle' : 'Activer la lecture en boucle'}
              title="Lecture en boucle"
            >
              <Repeat className="w-5 h-5" />
            </button>
            <a
              href={import.meta.env.BASE_URL + 'audio/les-neuf-notions.mp3'}
              download="les-neuf-notions.mp3"
              className="p-2.5 rounded-full text-stone-400 hover:text-[#1C1917] transition"
              aria-label="Télécharger la chanson en MP3"
              title="Télécharger le MP3"
            >
              <Download className="w-5 h-5" />
            </a>
            <button
              onClick={toggle}
              className="w-14 h-14 rounded-full bg-[#1C1917] text-white flex items-center justify-center shadow-md hover:scale-105 transition"
              aria-label={playing ? 'Pause' : 'Lecture'}
            >
              {playing ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-0.5" />}
            </button>
            <span className="text-xs text-stone-500 tabular-nums">{formatTime(duration)}</span>
          </div>
        </div>

        <audio
          ref={audioRef}
          src={import.meta.env.BASE_URL + 'audio/les-neuf-notions.mp3'}
          loop={loop}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => { setPlaying(false); setCurrentTime(0); if (audioRef.current) audioRef.current.currentTime = 0; if (lyricsBoxRef.current) lyricsBoxRef.current.scrollTo({ top: 0, behavior: 'smooth' }); }}
          onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
          onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        />
      </div>
    </div>
  );
}


const FRISE_DATA = {
  phrases: {
    title: 'Frise — Histoire des arts',
    periods: ['Préhistoire et Antiquité', 'Moyen Âge', 'Temps modernes', 'XIXe siècle', 'XXe siècle et aujourd’hui'],
    items: [
      { label: 'Grotte Chauvet', period: 0, detail: 'vers 36 000 ans avant le présent' },
      { label: 'Grotte de Lascaux', period: 0, detail: 'art pariétal paléolithique' },
      { label: 'Portraits du Fayoum', period: 0, detail: 'Égypte romaine, encaustique' },
      { label: 'Basilique de Vézelay', period: 1, detail: 'art roman' },
      { label: 'La Joconde, Léonard de Vinci', period: 2, detail: 'Renaissance, sfumato' },
      { label: 'Poussin, classicisme', period: 2, detail: 'siècle de Louis XIV' },
      { label: 'La Chasse de nuit, Uccello', period: 2, detail: 'vers 1470, perspective' },
      { label: 'Le Radeau de la Méduse, Géricault', period: 3, detail: 'pionnier du romantisme' },
      { label: 'La Liberté guidant le peuple, Delacroix', period: 3, detail: 'romantisme' },
      { label: 'Les Nymphéas, Monet', period: 3, detail: 'impressionnisme' },
      { label: 'La Gerbe, Matisse', period: 4, detail: '1953, papiers découpés' },
      { label: 'Pollock, dripping', period: 4, detail: 'expressionnisme abstrait' },
      { label: 'Marilyn, Warhol', period: 4, detail: 'pop art' },
      { label: 'La Forêt, Eva Jospin', period: 4, detail: '2012, carton et bois' },
    ],
  },
  musique: {
    title: 'Frise — Histoire de la musique',
    periods: ['Moyen Âge', 'Renaissance', 'Baroque', 'Classique', 'Romantique', 'Moderne', 'Contemporain'],
    items: [
      { label: 'Chant grégorien', period: 0, detail: 'monodie, avant 1453' },
      { label: 'Polyphonie vocale', period: 1, detail: '1453-1600' },
      { label: 'Naissance de l’opéra', period: 2, detail: 'vers 1600' },
      { label: 'La Flûte enchantée, Mozart', period: 3, detail: '1791, singspiel' },
      { label: 'Danse macabre, Saint-Saëns', period: 4, detail: '1874, romantique' },
      { label: 'Le Carnaval des animaux, Saint-Saëns', period: 4, detail: '1886' },
      { label: 'Musique atonale', period: 5, detail: '1900-2000, rupture tonale' },
      { label: 'Musiques d’aujourd’hui', period: 6, detail: 'depuis 2000' },
    ],
  },
};

function FriseGame({ topic, onClose }) {
  const data = FRISE_DATA[topic] || FRISE_DATA.phrases;
  const [queue, setQueue] = useState(() => [...data.items].sort(() => Math.random() - 0.5));
  const [placed, setPlaced] = useState([]);
  const [feedback, setFeedback] = useState(null);
  const [score, setScore] = useState(0);
  const current = queue[0];
  const choose = (period) => {
    if (!current || feedback) return;
    const ok = period === current.period;
    if (ok) setScore((s) => s + 1);
    setFeedback({ ok, item: current });
    setPlaced((prev) => [...prev, { ...current, ok }]);
  };
  const next = () => { setQueue((q) => q.slice(1)); setFeedback(null); };
  const restart = () => { setQueue([...data.items].sort(() => Math.random() - 0.5)); setPlaced([]); setFeedback(null); setScore(0); };
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1C1917] font-sans">
      <div className="max-w-2xl mx-auto px-4 sm:px-5 py-6 space-y-5">
        <div className="flex items-center justify-between">
          <h1 className="text-xl sm:text-2xl font-bold">{data.title}</h1>
          <button type="button" onClick={onClose} className="text-sm text-stone-500 hover:text-[#1C1917]">Fermer</button>
        </div>
        <p className="text-sm text-stone-500">Replace chaque élément dans sa période, de gauche à droite sur la frise. {placed.length} / {data.items.length} placés, score {score}.</p>
        <div className="flex gap-1">
          {data.periods.map((per, i) => (
            <div key={per} className="flex-1 text-center">
              <div className="h-2 rounded-full bg-indigo-200" style={{ opacity: 0.35 + (i / Math.max(1, data.periods.length - 1)) * 0.65 }} />
              <div className="mt-1 text-[10px] sm:text-xs font-medium text-stone-600 leading-tight">{per}</div>
            </div>
          ))}
        </div>
        {current ? (
          <div className="bg-white rounded-3xl border border-[#E7E5E0] p-5 space-y-4">
            <div className="text-lg sm:text-xl font-bold text-center">{current.label}</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {data.periods.map((per, i) => (
                <button key={per} type="button" disabled={Boolean(feedback)} onClick={() => choose(i)}
                  className={`px-4 py-3 rounded-2xl border text-sm font-medium transition ${feedback && i === current.period ? 'bg-emerald-50 border-emerald-300 text-emerald-900' : 'bg-[#FAF9F6] border-[#E7E5E0] hover:border-indigo-300'}`}>
                  {per}
                </button>
              ))}
            </div>
            {feedback && (
              <div className={`rounded-2xl px-4 py-3 text-sm ${feedback.ok ? 'bg-emerald-50 text-emerald-900' : 'bg-amber-50 text-amber-900'}`}>
                {feedback.ok ? 'Exact. ' : `Pas tout à fait : c’est ${data.periods[current.period]}. `}
                {current.label} : {current.detail}.
                <button type="button" onClick={next} className="ml-3 font-bold underline">Suivant</button>
              </div>
            )}
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-[#E7E5E0] p-5 space-y-3 text-center">
            <div className="text-lg font-bold">Frise terminée : {score} / {data.items.length}</div>
            <button type="button" onClick={restart} className="px-5 py-2.5 rounded-full bg-[#1C1917] text-white text-sm font-medium">Recommencer, ordre mélangé</button>
          </div>
        )}
        {placed.length > 0 && (
          <div className="space-y-1.5">
            {[...placed].sort((a, b) => a.period - b.period).map((it, i) => (
              <div key={i} className="flex items-center justify-between bg-white rounded-2xl border border-[#E7E5E0] px-4 py-2 text-sm">
                <span>{it.label}</span>
                <span className={it.ok ? 'text-emerald-700 font-medium' : 'text-amber-700 font-medium'}>{data.periods[it.period]}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const [topic, setTopic] = useState(loadSavedTopic); // 'natures' | 'phrases'
  const [tab, setTab] = useState('parcours'); // 'parcours' | 'fiches' | 'examen'
  const [allProgress, setAllProgress] = useState(loadAllProgress);
  const [activeStepId, setActiveStepId] = useState(null);
  const [examConfig, setExamConfig] = useState(null);
  const [examLoading, setExamLoading] = useState(null); // { mode, title, done } | null
  const [confirmReset, setConfirmReset] = useState(false);
  const [apiKey, setApiKey] = useState(loadApiKey);
  const [showKeyModal, setShowKeyModal] = useState(false);
  const [showSong, setShowSong] = useState(false);
  const [showFrise, setShowFrise] = useState(false);
  const examAbortRef = useRef(null);

  const activeSteps = topic === 'natures' ? STEPS_DATA : topic === 'phrases' ? PHRASES_STEPS_DATA : MUSIQUE_STEPS_DATA;
  const progress = allProgress[topic] || DEFAULT_TOPIC_PROGRESS;

  const handleSelectTopic = useCallback((nextTopic) => {
    setTopic(nextTopic);
    setConfirmReset(false);
    try {
      localStorage.setItem(TOPIC_STORAGE_KEY, nextTopic);
    } catch {
      // ignore
    }
  }, []);

  const handleUpdateApiKey = useCallback((newKey) => {
    const trimmed = (newKey || '').trim();
    setApiKey(trimmed);
    saveApiKey(trimmed);
  }, []);

  const [liveContext, setLiveContext] = useState({
    screen: 'Parcours (accueil)',
    exercise: null
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(allProgress));
    } catch {
      // ignore
    }
  }, [allProgress]);

  const recordResult = useCallback(
    (natureId, isCorrect, errorMeta = null) => {
      setAllProgress((prevAll) => {
        const targetTopic = NATURES_SHEET_IDS.has(natureId)
          ? 'natures'
          : PHRASES_SHEET_IDS.has(natureId)
          ? 'phrases'
          : MUSIQUE_SHEET_IDS.has(natureId)
          ? 'musique'
          : topic;
        const prev = prevAll[targetTopic] || DEFAULT_TOPIC_PROGRESS;
        const key = natureId || 'general';
        const current = prev.stats[key] || { right: 0, wrong: 0 };
        const updatedStats = {
          ...prev.stats,
          [key]: {
            right: current.right + (isCorrect ? 1 : 0),
            wrong: current.wrong + (isCorrect ? 0 : 1)
          }
        };
        let updatedErrors = prev.recentErrors;
        if (!isCorrect && errorMeta) {
          updatedErrors = [errorMeta, ...prev.recentErrors].slice(0, 10);
        }
        return {
          ...prevAll,
          [targetTopic]: { ...prev, stats: updatedStats, recentErrors: updatedErrors }
        };
      });
    },
    [topic]
  );

  const markStepDone = useCallback(
    (stepId) => {
      setAllProgress((prevAll) => {
        const prev = prevAll[topic] || DEFAULT_TOPIC_PROGRESS;
        return {
          ...prevAll,
          [topic]: {
            ...prev,
            completedSteps: prev.completedSteps.includes(stepId)
              ? prev.completedSteps
              : [...prev.completedSteps, stepId]
          }
        };
      });
    },
    [topic]
  );

  const saveEvaluationResult = useCallback((mode, score, questions) => {
    setAllProgress((prevAll) => {
      const prevMeta = prevAll.evaluations?.[mode] || { ...DEFAULT_EVAL_META };
      const newSentences = (questions || []).map((q) => q?.sentence).filter(Boolean);
      const mergedSeen = Array.from(new Set([...(prevMeta.seenSentences || []), ...newSentences])).slice(-60);
      const updatedMeta = {
        attempts: (prevMeta.attempts || 0) + 1,
        bestScore: prevMeta.bestScore === null ? score : Math.max(prevMeta.bestScore, score),
        lastScore: score,
        seenSentences: mergedSeen
      };

      const nextAll = {
        ...prevAll,
        evaluations: {
          ...prevAll.evaluations,
          [mode]: updatedMeta
        }
      };

      if (mode === 'natures' || mode === 'phrases' || mode === 'musique') {
        const tProg = prevAll[mode] || DEFAULT_TOPIC_PROGRESS;
        nextAll[mode] = {
          ...tProg,
          bestExamL2: tProg.bestExamL2 === null ? score : Math.max(tProg.bestExamL2, score)
        };
      }

      return nextAll;
    });
  }, []);

  const handleStartEvaluation = useCallback(
    async (mode) => {
      const meta = allProgress.evaluations?.[mode] || DEFAULT_EVAL_META;
      const item = EVAL_CATALOG.find((e) => e.id === mode) || EVAL_CATALOG[0];
      const attempts = meta.attempts || 0;

      // 1re fois : toujours le sujet fixe déjà prêt (fonctionne immédiatement sans clé API)
      if (attempts === 0) {
        const questions = buildLocalEvaluationQuestions(mode, 0);
        setExamConfig({
          mode,
          title: item.title,
          questions,
          isRetryErrors: false
        });
        return;
      }

      // 2e fois et suivantes : si clé API configurée, barre de chargement + création d'un nouveau sujet adapté
      if (apiKey) {
        if (examAbortRef.current) {
          try {
            examAbortRef.current.abort();
          } catch {
            // ignore
          }
        }
        const controller = new AbortController();
        examAbortRef.current = controller;

        setExamLoading({ mode, title: item.title, done: false });

        try {
          const generated = await generateAdaptiveExam({
            mode,
            allProgress,
            evalMeta: meta,
            apiKey,
            signal: controller.signal
          });

          if (controller.signal.aborted) return;
          setExamLoading({ mode, title: item.title, done: true });
          await new Promise((r) => setTimeout(r, 260));
          if (controller.signal.aborted) return;

          setExamLoading(null);
          setExamConfig({
            mode,
            title: item.title,
            questions: generated,
            isRetryErrors: false
          });
          return;
        } catch (err) {
          if (err?.name === 'AbortError') return;
          // Secours silencieux sur la 2e banque locale si erreur réseau/API
          setExamLoading(null);
        }
      }

      // Sans clé API (ou secours réseau) : lance une nouvelle série locale variée
      const fallbackQuestions = buildLocalEvaluationQuestions(mode, attempts);
      setExamConfig({
        mode,
        title: item.title,
        questions: fallbackQuestions,
        isRetryErrors: false
      });
    },
    [allProgress, apiKey]
  );

  const handleCancelExamLoading = useCallback(() => {
    if (examAbortRef.current) {
      try {
        examAbortRef.current.abort();
      } catch {
        // ignore
      }
    }
    setExamLoading(null);
  }, []);

  const handleReset = () => {
    setAllProgress((prevAll) => ({
      ...prevAll,
      [topic]: normalizeTopicProgress(null),
      evaluations: {
        ...prevAll.evaluations,
        [topic]: { ...DEFAULT_EVAL_META }
      }
    }));
    setConfirmReset(false);
  };

  useEffect(() => {
    if (activeStepId === null && examConfig === null && examLoading === null) {
      const topicLabel = topic === 'natures' ? 'Arts plastiques' : topic === 'phrases' ? 'Histoire des arts' : 'Éducation musicale';
      const labels = {
        parcours: `${topicLabel} — Parcours (${activeSteps.length} étapes)`,
        fiches: `${topicLabel} — Fiches de révision`,
        examen: 'Évaluations /20'
      };
      setLiveContext({ screen: labels[tab] || 'Accueil', exercise: null });
    }
  }, [tab, topic, activeStepId, examConfig, examLoading, activeSteps.length]);

  const nextStep = activeSteps.find((s) => !progress.completedSteps.includes(s.id)) || activeSteps[0];

  const assistantProgress = useMemo(() => {
    if (examConfig?.mode === 'general' || tab === 'examen') {
      return {
        ...progress,
        stats: { ...(allProgress.natures?.stats || {}), ...(allProgress.phrases?.stats || {}), ...(allProgress.musique?.stats || {}) },
        recentErrors: [
          ...(allProgress.natures?.recentErrors || []),
          ...(allProgress.phrases?.recentErrors || []),
          ...(allProgress.musique?.recentErrors || [])
        ].slice(0, 10)
      };
    }
    return progress;
  }, [allProgress, progress, examConfig, tab]);

  if (showSong) {
    return <SongPlayer onClose={() => setShowSong(false)} />;
  }

  if (showFrise) {
    return <FriseGame topic={topic} onClose={() => setShowFrise(false)} />;
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1C1917] font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {activeStepId !== null ? (
        <StepPlayer
          step={activeSteps.find((s) => s.id === activeStepId)}
          totalSteps={activeSteps.length}
          onClose={() => setActiveStepId(null)}
          onComplete={() => markStepDone(activeStepId)}
          onRecordResult={recordResult}
          onContextChange={setLiveContext}
          onNextStep={
            activeStepId < activeSteps.length
              ? () => setActiveStepId(activeStepId + 1)
              : () => {
                  setActiveStepId(null);
                  setTab('examen');
                }
          }
        />
      ) : examLoading !== null ? (
        <ExamLoadingScreen
          title={examLoading.title}
          done={examLoading.done}
          onCancel={handleCancelExamLoading}
        />
      ) : examConfig !== null ? (
        <ExamPlayer
          mode={examConfig.mode}
          examTitle={examConfig.title}
          initialQuestions={examConfig.questions}
          isRetryErrors={Boolean(examConfig.isRetryErrors)}
          onClose={() => setExamConfig(null)}
          onRecordResult={recordResult}
          onContextChange={setLiveContext}
          onFinish={(score) => {
            if (!examConfig.isRetryErrors) {
              saveEvaluationResult(examConfig.mode, score, examConfig.questions);
            }
          }}
          onRetryErrors={(wrongQs) =>
            setExamConfig({
              ...examConfig,
              questions: wrongQs,
              isRetryErrors: true
            })
          }
          onNewEvaluation={() => {
            const m = examConfig.mode;
            setExamConfig(null);
            handleStartEvaluation(m);
          }}
        />
      ) : (
        <>
          <header className="sticky top-0 z-20 bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#E7E5E0]">
            <div className="max-w-2xl mx-auto px-4 sm:px-5 h-14 sm:h-16 flex items-center justify-between gap-2">
              <button
                onClick={() => setTab('parcours')}
                className="font-bold text-base sm:text-lg tracking-tight text-[#1C1917] shrink-0"
              >
                ArtsMaître
              </button>

              <nav className="hidden sm:flex items-center gap-1">
                {[
                  { id: 'parcours', label: 'Parcours' },
                  { id: 'fiches', label: 'Fiches' },
                  { id: 'examen', label: 'Examen' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setTab(item.id)}
                    className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition shrink-0 ${
                      tab === item.id
                        ? 'bg-[#1C1917] text-white'
                        : 'text-stone-500 hover:text-[#1C1917] hover:bg-stone-200/60'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>

              <div className="flex items-center gap-0.5 shrink-0">
                <UpdateDot />
                <a
                  href="https://valouche-22.github.io/Les-Maitres/"
                  className="p-2 rounded-full text-stone-400 hover:text-[#1C1917] hover:bg-stone-200/60 transition"
                  title="Les Maîtres"
                  aria-label="Retour au menu des Maîtres"
                >
                  <LayoutGrid className="w-4 h-4" />
                </a>
                <button
                  onClick={() => setShowKeyModal(true)}
                  className="p-2 rounded-full text-stone-400 hover:text-[#1C1917] hover:bg-stone-200/60 transition"
                  title="Clé API"
                  aria-label="Paramètres clé API"
                >
                  <Key className="w-4 h-4" />
                </button>
              </div>
            </div>
          </header>

          <main className="max-w-2xl mx-auto px-4 sm:px-5 py-5 sm:py-8 pb-36 sm:pb-24 space-y-6">
            {/* SÉLECTEUR DE CHAPITRE (UNIQUEMENT SUR PARCOURS ET FICHES) */}
            {tab !== 'examen' && (
              <div className="grid grid-cols-3 gap-1.5 p-1.5 rounded-2xl bg-stone-200/60 border border-[#E7E5E0]">
                <button
                  type="button"
                  onClick={() => handleSelectTopic('natures')}
                  className={`px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition flex items-center justify-center gap-2 ${
                    topic === 'natures'
                      ? 'bg-white text-[#1C1917] shadow-xs'
                      : 'text-stone-500 hover:text-[#1C1917]'
                  }`}
                >
                  <span className="truncate">Arts plastiques</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full tabular-nums ${
                      topic === 'natures' ? 'bg-indigo-50 text-indigo-700' : 'bg-stone-200/80 text-stone-500'
                    }`}
                  >
                    {allProgress.natures.completedSteps.length}/{STEPS_DATA.length}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectTopic('phrases')}
                  className={`px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition flex items-center justify-center gap-2 ${
                    topic === 'phrases'
                      ? 'bg-white text-[#1C1917] shadow-xs'
                      : 'text-stone-500 hover:text-[#1C1917]'
                  }`}
                >
                  <span className="truncate">Histoire des arts</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full tabular-nums ${
                      topic === 'phrases' ? 'bg-indigo-50 text-indigo-700' : 'bg-stone-200/80 text-stone-500'
                    }`}
                  >
                    {allProgress.phrases.completedSteps.length}/{PHRASES_STEPS_DATA.length}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectTopic('musique')}
                  className={`px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition flex items-center justify-center gap-2 ${
                    topic === 'musique'
                      ? 'bg-white text-[#1C1917] shadow-xs'
                      : 'text-stone-500 hover:text-[#1C1917]'
                  }`}
                >
                  <span className="truncate">Musique</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full tabular-nums ${
                      topic === 'musique' ? 'bg-indigo-50 text-indigo-700' : 'bg-stone-200/80 text-stone-500'
                    }`}
                  >
                    {allProgress.musique.completedSteps.length}/{MUSIQUE_STEPS_DATA.length}
                  </span>
                </button>
              </div>
            )}

            {(topic === 'phrases' || topic === 'musique') && tab === 'parcours' && (
              <button
                type="button"
                onClick={() => setShowFrise(true)}
                className="flex items-center gap-2 text-xs font-medium text-stone-400 hover:text-[#1C1917] transition"
              >
                Replacer sur la frise chronologique
              </button>
            )}

            {topic === 'natures' && tab === 'parcours' && (
              <button
                type="button"
                onClick={() => setShowSong(true)}
                className="flex items-center gap-2 text-xs font-medium text-stone-400 hover:text-[#1C1917] transition"
              >
                <Music className="w-3.5 h-3.5" />
                Écouter la chanson des neuf notions
              </button>
            )}

            {tab === 'parcours' && (
              <div className="space-y-6 sm:space-y-8">
                <div className="space-y-3">
                  <div>
                    <h1 className="text-xl sm:text-2xl font-bold text-[#1C1917]">
                      {topic === 'natures' ? 'Parcours : Arts plastiques' : topic === 'phrases' ? 'Parcours : Histoire des arts' : 'Parcours : Éducation musicale'}
                    </h1>
                    <p className="text-xs sm:text-sm text-stone-500 mt-1">
                      {topic === 'natures'
                        ? '9 notions, démarche réflexive, carnet de croquis et Land Art — environ 20 minutes.'
                        : topic === 'phrases'
                        ? 'Périodes, domaines, courants, œuvres et vocabulaire — environ 20 minutes.'
                        : 'Définitions, 7 époques, œuvres, voix et opéra — environ 20 minutes.'}
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-sm text-stone-500">
                    <span>{progress.completedSteps.length} / {activeSteps.length} étapes terminées</span>
                    <span>{Math.round((progress.completedSteps.length / activeSteps.length) * 100)}%</span>
                  </div>
                  <div className="w-full h-2 bg-stone-200/80 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-indigo-600 rounded-full transition-all duration-500"
                      style={{ width: `${(progress.completedSteps.length / activeSteps.length) * 100}%` }}
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  {activeSteps.map((s) => {
                    const done = progress.completedSteps.includes(s.id);
                    const isCurrent = s.id === nextStep.id;
                    const exoCount = s.cards.filter((c) => c.type !== 'memo').length;
                    return (
                      <div
                        key={s.id}
                        className={`p-4 sm:p-5 rounded-3xl border transition duration-200 ${
                          isCurrent
                            ? 'bg-white border-indigo-200 shadow-xs'
                            : 'bg-white/80 border-[#E7E5E0] hover:bg-white'
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                          <div className="flex items-start gap-3 sm:gap-4 min-w-0">
                            <div
                              className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold shrink-0 mt-0.5 ${
                                done
                                  ? 'bg-emerald-100 text-emerald-700'
                                  : isCurrent
                                  ? 'bg-indigo-100 text-indigo-700'
                                  : 'bg-stone-100 text-stone-500'
                              }`}
                            >
                              {done ? <Check className="w-4 h-4" /> : s.id}
                            </div>
                            <div className="min-w-0">
                              <div className="font-semibold text-[#1C1917] text-sm sm:text-base">{s.title}</div>
                              <div className="text-xs text-stone-500 mt-0.5 leading-relaxed">
                                {s.subtitle} · {exoCount} exercices
                              </div>
                            </div>
                          </div>

                          <button
                            onClick={() => setActiveStepId(s.id)}
                            className={`w-full sm:w-auto px-4 py-2.5 sm:py-2 rounded-2xl text-xs font-semibold shrink-0 transition active:scale-[0.98] inline-flex items-center justify-center gap-1.5 ${
                              isCurrent
                                ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
                                : 'bg-stone-100 hover:bg-stone-200 text-stone-700'
                            }`}
                          >
                            {done ? 'Refaire' : isCurrent && progress.completedSteps.length > 0 ? 'Reprendre' : 'Commencer'}
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-4 text-center">
                  {!confirmReset ? (
                    <button
                      onClick={() => setConfirmReset(true)}
                      className="text-xs text-stone-400 hover:text-stone-600 transition py-2"
                    >
                      Réinitialiser ma progression ({topic === 'natures' ? 'Arts plastiques' : topic === 'phrases' ? 'Histoire des arts' : 'Musique'})
                    </button>
                  ) : (
                    <div className="inline-flex items-center gap-3 bg-white px-4 py-2.5 rounded-2xl border border-[#E7E5E0] text-xs">
                      <span className="text-stone-600">Remettre à zéro ce chapitre ?</span>
                      <button onClick={handleReset} className="font-semibold text-rose-600 hover:underline">
                        Oui
                      </button>
                      <button onClick={() => setConfirmReset(false)} className="text-stone-400 hover:text-stone-600">
                        Annuler
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {tab === 'fiches' && <SheetsView topic={topic} />}

            {tab === 'examen' && (
              <ExamIntroView
                evaluations={allProgress.evaluations}
                onStart={handleStartEvaluation}
              />
            )}
          </main>

          {/* BARRE DE NAVIGATION MOBILE FIXE EN BAS (3 ONGLETS) */}
          <nav
            className="sm:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#E7E5E0] px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
            aria-label="Navigation mobile"
          >
            <div className="grid grid-cols-3 gap-1 max-w-md mx-auto">
              {[
                { id: 'parcours', label: 'Parcours', Icon: Map },
                { id: 'fiches', label: 'Fiches', Icon: BookOpen },
                { id: 'examen', label: 'Examen', Icon: GraduationCap }
              ].map(({ id, label, Icon }) => {
                const active = tab === id;
                return (
                  <button
                    key={id}
                    onClick={() => setTab(id)}
                    className={`flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-2xl transition active:scale-95 ${
                      active ? 'text-indigo-600 bg-indigo-50/70 font-semibold' : 'text-stone-500'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-[11px] leading-tight">{label}</span>
                  </button>
                );
              })}
            </div>
          </nav>
        </>
      )}

      {/* MODAL CLÉ API & PARTAGE P2P */}
      {showKeyModal && (
        <ApiKeyP2PModal
          apiKey={apiKey}
          onSaveKey={handleUpdateApiKey}
          onClose={() => setShowKeyModal(false)}
        />
      )}

      {/* ASSISTANT DISCRET */}
      <FloatingAssistant
        topic={examConfig?.mode === 'phrases' || examConfig?.mode === 'musique' || examConfig?.mode === 'natures' ? examConfig.mode : topic}
        liveContext={liveContext}
        progress={assistantProgress}
        onRecordResult={recordResult}
        apiKey={apiKey}
        onOpenKeyModal={() => setShowKeyModal(true)}
      />
    </div>
  );
}


// ============================================================================
// 7. BLOC DE CORRECTION PÉDAGOGIQUE + FICHE INTÉGRÉE
// ============================================================================

function InlineSheetDrawer({ natureId }) {
  const [open, setOpen] = useState(false);
  const sheet = ALL_SHEETS.find((s) => s.id === natureId);
  if (!sheet) return null;

  const categoryLabels = {
    variable: 'Arts plastiques',
    invariable: 'Arts plastiques',
    type: 'Histoire des arts',
    forme: 'Histoire des arts'
  };

  return (
    <div className="pt-2 border-t border-black/5">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 hover:text-indigo-900 transition"
      >
        <BookOpen className="w-3.5 h-3.5" />
        {open ? 'Masquer la fiche liée' : `Voir la fiche liée (${sheet.name})`}
        {open ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
      </button>

      {open && (
        <div className="mt-3 p-4 rounded-2xl bg-white border border-[#E7E5E0] space-y-3 text-left">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              {categoryLabels[sheet.category] || 'Fiche'} — {sheet.name}
            </div>
            <p className="text-xs text-stone-600 mt-1">{sheet.summary}</p>
          </div>
          <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
            {sheet.items.map((it, idx) => (
              <div key={idx} className="p-2.5 rounded-xl bg-[#FAF9F6] border border-[#E7E5E0]/80 text-xs space-y-1">
                <div className="font-semibold text-[#1C1917]">
                  {it.title} <span className="font-normal text-stone-500">— {it.desc}</span>
                </div>
                <div className="font-mono text-[11px] text-stone-700">{it.words}</div>
                <div className="italic text-stone-500">Ex : {it.example}</div>
              </div>
            ))}
          </div>
          {sheet.pitfalls && (
            <div className="text-xs text-amber-900 bg-amber-50/80 border border-amber-200/70 p-2.5 rounded-xl">
              <strong>Piège à éviter :</strong> {sheet.pitfalls}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function FeedbackBlock({ isCorrect, correctLabel, explanationRight, explanationWrong, testTip, natureId, onContinue, continueLabel = 'Continuer (Entrée)' }) {
  return (
    <div
      className={`rounded-3xl p-5 border space-y-3.5 ${
        isCorrect ? 'bg-emerald-50/80 border-emerald-200' : 'bg-amber-50/80 border-amber-200'
      }`}
    >
      <div className="flex items-start gap-3">
        {isCorrect ? (
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
        ) : (
          <XCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
        )}
        <div className="text-sm space-y-1.5 flex-1">
          <div className={`font-bold ${isCorrect ? 'text-emerald-900' : 'text-amber-950'}`}>
            {isCorrect ? 'Bonne réponse ! Pourquoi tu as eu bon :' : `Pas tout à fait — Bonne réponse : ${correctLabel}`}
          </div>
          {isCorrect ? (
            <p className="text-stone-700 leading-relaxed">{explanationRight}</p>
          ) : (
            <div className="space-y-1.5 text-stone-700 leading-relaxed">
              <p>{explanationWrong}</p>
              <p className="text-stone-800"><strong>Pourquoi « {correctLabel} » :</strong> {explanationRight}</p>
            </div>
          )}
          {testTip && (
            <div className="text-xs font-medium text-stone-700 bg-white/80 px-3 py-2 rounded-xl border border-black/5">
              💡 <strong>Test infaillible :</strong> {testTip}
            </div>
          )}
        </div>
      </div>

      <InlineSheetDrawer natureId={natureId} />

      <button
        onClick={onContinue}
        className={`w-full py-3.5 sm:py-3 rounded-2xl font-semibold text-sm text-white transition active:scale-[0.98] ${
          isCorrect ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-[#1C1917] hover:bg-stone-800'
        }`}
      >
        {continueLabel === 'Continuer (Entrée)' ? (
          <>
            Continuer <span className="hidden sm:inline">(Entrée)</span>
          </>
        ) : (
          continueLabel
        )}
      </button>
    </div>
  );
}



// ============================================================================
// 8. LECTEUR D'ÉTAPE (MODE FOCUS + COUPLES D'OPPOSÉS + ARDOISE + BOUCLE ERREURS)
// ============================================================================

function StepPlayer({ step, totalSteps, onClose, onComplete, onRecordResult, onContextChange, onNextStep }) {
  const [queue, setQueue] = useState(() => step.cards.map((c, i) => ({ ...shuffleCard(c), _uid: `${step.id}_${i}`, _isRetry: false })));
  const [index, setIndex] = useState(0);
  const [finished, setFinished] = useState(false);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [axesSelection, setAxesSelection] = useState({});
  const [axesSubmitted, setAxesSubmitted] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [ardoiseRevealed, setArdoiseRevealed] = useState(false);
  const [ardoiseChecked, setArdoiseChecked] = useState({});
  const [ardoiseTimerOn, setArdoiseTimerOn] = useState(false);
  const [ardoiseSeconds, setArdoiseSeconds] = useState(0);
  const [firstTryCorrect, setFirstTryCorrect] = useState(0);
  const [seenIds, setSeenIds] = useState({});

  useEffect(() => {
    setQueue(step.cards.map((c, i) => ({ ...shuffleCard(c), _uid: `${step.id}_${i}`, _isRetry: false })));
    setIndex(0);
    setFinished(false);
    setSelectedOpt(null);
    setAxesSelection({});
    setAxesSubmitted(false);
    setShowHint(false);
    setArdoiseRevealed(false);
    setArdoiseChecked({});
    setArdoiseTimerOn(false);
    setArdoiseSeconds(0);
    setFirstTryCorrect(0);
    setSeenIds({});
  }, [step]);

  const card = queue[index];
  const interactiveTotal = useMemo(() => step.cards.filter((c) => c.type !== 'memo').length, [step.cards]);

  useEffect(() => {
    if (!ardoiseTimerOn || ardoiseRevealed || card?.type !== 'ardoise') return;
    const id = setInterval(() => setArdoiseSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [ardoiseTimerOn, ardoiseRevealed, card]);

  useEffect(() => {
    if (finished || !card) {
      onContextChange({ screen: `Étape ${step.id} terminée (${step.title})`, exercise: null });
      return;
    }
    if (card.type === 'memo') {
      onContextChange({ screen: `Étape ${step.id} : ${step.title} (Mémo)`, exercise: { type: 'memo', sentence: card.title || step.title, target: step.title, prompt: 'Mémo affiché à l\'écran', options: [], userChoice: null, correctAnswer: card.body || card.text || '' } });
      return;
    }
    if (card.type === 'ardoise') {
      onContextChange({
        screen: `Étape ${step.id} : ${step.title} (Exercice sur ardoise)`,
        exercise: { type: 'ardoise', sentence: card.prompt, target: card.title, prompt: card.prompt, options: card.checklist, userChoice: null, correctAnswer: card.checklist.join(' ; ') }
      });
      return;
    }
    if (card.type === 'axes') {
      const expectedStr = formatAxesSummary(card.axes);
      const userStr = axesSubmitted
        ? formatAxesSummary(card.axes, axesSelection)
        : null;
      onContextChange({
        screen: `Étape ${step.id} : ${step.title}`,
        exercise: {
          type: 'axes',
          sentence: card.sentence || '',
          target: '',
          prompt: card.prompt,
          options: card.axes.map((a) => a.options.join(' / ')),
          userChoice: userStr,
          correctAnswer: expectedStr,
          explanation: card.explanationRight
        }
      });
      return;
    }
    const correctIdx = card.type === 'clickword' ? card.correctIndex : card.answer;
    const optionsList = card.type === 'clickword' ? card.tokens : card.options;
    onContextChange({
      screen: `Étape ${step.id} : ${step.title}`,
      exercise: {
        type: card.type,
        sentence: card.type === 'duel' ? `A : ${card.sentenceA} | B : ${card.sentenceB}` : card.type === 'clickword' ? card.tokens.join(' ') : card.sentence || '',
        target: card.target || card.word || '',
        prompt: card.prompt,
        options: optionsList,
        userChoice: selectedOpt !== null ? optionsList[selectedOpt] : null,
        correctAnswer: optionsList[correctIdx],
        explanation: card.explanationRight
      }
    });
  }, [step, card, finished, selectedOpt, axesSubmitted, axesSelection, onContextChange]);

  const goNext = useCallback(
    (shouldRepeat = false) => {
      let nextQueue = queue;
      if (shouldRepeat && card) {
        nextQueue = [...queue, { ...card, _uid: `${card._uid}_r${queue.length}`, _isRetry: true }];
        setQueue(nextQueue);
      }
      if (index + 1 >= nextQueue.length) {
        setFinished(true);
        onComplete();
      } else {
        setIndex((i) => i + 1);
        setSelectedOpt(null);
        setAxesSelection({});
        setAxesSubmitted(false);
        setShowHint(false);
        setArdoiseRevealed(false);
        setArdoiseChecked({});
        setArdoiseTimerOn(false);
        setArdoiseSeconds(0);
      }
    },
    [queue, card, index, onComplete]
  );

  const handleArdoiseDecision = useCallback(
    (isMastered) => {
      if (!card) return;
      const baseId = card._uid.split('_r')[0];
      if (!seenIds[baseId]) {
        setSeenIds((prev) => ({ ...prev, [baseId]: true }));
        if (isMastered) setFirstTryCorrect((n) => n + 1);
      }
      onRecordResult(
        card.natureId,
        isMastered,
        !isMastered
          ? {
              sentence: card.prompt,
              target: card.title,
              chosen: 'À revoir sur ardoise',
              correct: card.checklist[0] || card.title,
              natureId: card.natureId
            }
          : null
      );
      goNext(!isMastered);
    },
    [card, seenIds, onRecordResult, goNext]
  );

  const handleAnswer = useCallback(
    (choiceIdx) => {
      if (selectedOpt !== null || !card) return;
      setSelectedOpt(choiceIdx);
      const correctIdx = card.type === 'clickword' ? card.correctIndex : card.answer;
      const isRight = choiceIdx === correctIdx;
      const optionsList = card.type === 'clickword' ? card.tokens : card.options;

      const baseId = card._uid.split('_r')[0];
      if (!seenIds[baseId]) {
        setSeenIds((prev) => ({ ...prev, [baseId]: true }));
        if (isRight) setFirstTryCorrect((n) => n + 1);
      }

      onRecordResult(
        card.natureId,
        isRight,
        !isRight
          ? {
              sentence: card.type === 'duel' ? `${card.sentenceA} / ${card.sentenceB}` : card.type === 'clickword' ? card.tokens.join(' ') : card.sentence || card.prompt,
              target: card.target || card.word || '',
              chosen: optionsList[choiceIdx],
              correct: optionsList[correctIdx],
              natureId: card.natureId
            }
          : null
      );
    },
    [selectedOpt, card, seenIds, onRecordResult]
  );

  const allAxesPicked =
    card?.type === 'axes' &&
    Array.isArray(card.axes) &&
    card.axes.every((_, idx) => axesSelection[idx] !== undefined);

  const axesAllRight =
    card?.type === 'axes' &&
    Array.isArray(card.axes) &&
    card.axes.every((ax, idx) => axesSelection[idx] === ax.answer);

  const handleSubmitAxes = useCallback(() => {
    if (!card || card.type !== 'axes' || axesSubmitted || !allAxesPicked) return;
    setAxesSubmitted(true);
    const isRight = card.axes.every((ax, idx) => axesSelection[idx] === ax.answer);

    const baseId = card._uid.split('_r')[0];
    if (!seenIds[baseId]) {
      setSeenIds((prev) => ({ ...prev, [baseId]: true }));
      if (isRight) setFirstTryCorrect((n) => n + 1);
    }

    onRecordResult(
      card.natureId,
      isRight,
      !isRight
        ? {
            sentence: card.sentence,
            target: card.prompt,
            chosen: formatAxesSummary(card.axes, axesSelection),
            correct: formatAxesSummary(card.axes),
            natureId: card.natureId
          }
        : null
    );
  }, [card, axesSubmitted, allAxesPicked, axesSelection, seenIds, onRecordResult]);

  useEffect(() => {
    if (finished || !card) return;
    const onKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (card.type === 'memo' && e.key === 'Enter') {
        e.preventDefault();
        goNext(false);
        return;
      }
      if (card.type === 'axes') {
        if (e.key.toLowerCase() === 'h' && !axesSubmitted && card.hint) {
          e.preventDefault();
          setShowHint((h) => !h);
          return;
        }
        if (e.key === 'Enter') {
          e.preventDefault();
          if (!axesSubmitted && allAxesPicked) handleSubmitAxes();
          else if (axesSubmitted) goNext(!axesAllRight);
        }
        return;
      }
      if (e.key.toLowerCase() === 'h' && selectedOpt === null && card.hint) {
        e.preventDefault();
        setShowHint((h) => !h);
        return;
      }
      if ((card.type === 'qcm' || card.type === 'duel') && selectedOpt === null && ['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (idx < card.options.length) handleAnswer(idx);
      } else if (selectedOpt !== null && e.key === 'Enter') {
        e.preventDefault();
        const correctIdx = card.type === 'clickword' ? card.correctIndex : card.answer;
        goNext(selectedOpt !== correctIdx);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [finished, card, selectedOpt, axesSubmitted, allAxesPicked, axesAllRight, goNext, handleAnswer, handleSubmitAxes]);

  const progressPct = finished ? 100 : Math.round((index / queue.length) * 100);
  const correctIdx =
    card && card.type !== 'memo' && card.type !== 'ardoise' && card.type !== 'axes'
      ? card.type === 'clickword' ? card.correctIndex : card.answer
      : -1;
  const optionsList =
    card && card.type !== 'memo' && card.type !== 'ardoise' && card.type !== 'axes'
      ? card.type === 'clickword' ? card.tokens : card.options
      : [];
  const formatTime = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex flex-col pb-20">
      <div className="max-w-2xl w-full mx-auto px-4 sm:px-5 pt-4 sm:pt-6 pb-3 sm:pb-4 flex items-center gap-3 sm:gap-4">
        <button onClick={onClose} className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-500 hover:text-[#1C1917] transition">
          <X className="w-4 h-4" /> Quitter
        </button>
        <div className="flex-1 h-2 bg-stone-200/80 rounded-full overflow-hidden">
          <div className="h-full bg-indigo-600 rounded-full transition-all duration-300" style={{ width: `${progressPct}%` }} />
        </div>
        <span className="text-xs font-medium text-stone-400 tabular-nums">
          {finished ? queue.length : index + 1}/{queue.length}
        </span>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 sm:px-5 py-4 sm:py-6">
        <div className="max-w-2xl w-full">
          {finished ? (
            <div className="bg-white rounded-3xl border border-[#E7E5E0] p-8 text-center space-y-6 shadow-xs">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                <Check className="w-7 h-7" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-[#1C1917]">Étape {step.id} terminée !</h2>
                <p className="text-sm text-stone-500 mt-1">
                  Réussi du premier coup : {firstTryCorrect} / {interactiveTotal}
                </p>
              </div>
              <div className="space-y-2.5 pt-2 max-w-sm mx-auto">
                <button
                  onClick={onNextStep}
                  className="w-full py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition inline-flex items-center justify-center gap-2"
                >
                  {step.id < totalSteps ? 'Étape suivante' : 'Passer à l\'Examen'}
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button onClick={onClose} className="w-full py-3 rounded-2xl text-stone-500 hover:bg-stone-100 text-sm font-medium transition">
                  Retour au parcours
                </button>
              </div>
            </div>
          ) : card.type === 'memo' ? (
            <div className="bg-white rounded-3xl border border-[#E7E5E0] p-7 sm:p-8 space-y-6 shadow-xs">
              <span className="inline-block px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold">
                {card.tag}
              </span>
              <h2 className="text-2xl font-bold text-[#1C1917]">{card.title}</h2>
              <p className="text-sm sm:text-base text-stone-700 whitespace-pre-line leading-relaxed">
                {card.body}
              </p>
              {card.tip && (
                <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200/70 flex gap-3 text-sm text-amber-900">
                  <Lightbulb className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <span>{card.tip}</span>
                </div>
              )}
              <button
                onClick={() => goNext(false)}
                className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold transition inline-flex items-center justify-center gap-2"
              >
                Commencer les exercices <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : card.type === 'ardoise' ? (
            <div className="space-y-4">
              {card._isRetry && (
                <div className="text-center text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200/80 py-1.5 px-3 rounded-full w-fit mx-auto">
                  On revoit cet exercice sur ardoise pour bien ancrer
                </div>
              )}
              <div className="bg-white rounded-3xl border border-[#E7E5E0] p-6 sm:p-8 space-y-6 shadow-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold">
                    <PenTool className="w-3.5 h-3.5" /> {card.title}
                  </span>

                  {!ardoiseRevealed && (
                    <button
                      type="button"
                      onClick={() => setArdoiseTimerOn((t) => !t)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border transition ${
                        ardoiseTimerOn
                          ? 'bg-stone-100 border-stone-300 text-[#1C1917]'
                          : 'bg-white border-[#E7E5E0] text-stone-400 hover:text-stone-600'
                      }`}
                    >
                      <Timer className="w-3.5 h-3.5" />
                      {ardoiseTimerOn ? formatTime(ardoiseSeconds) : 'Chrono'}
                    </button>
                  )}
                </div>

                <p className="text-base sm:text-lg font-medium text-[#1C1917] leading-relaxed whitespace-pre-line">{card.prompt}</p>

                {!ardoiseRevealed ? (
                  <button
                    onClick={() => setArdoiseRevealed(true)}
                    className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold text-sm transition active:scale-[0.98]"
                  >
                    J'ai écrit sur mon ardoise — Vérifier
                  </button>
                ) : (
                  <div className="space-y-4 pt-2 border-t border-[#E7E5E0]">
                    <div className="text-xs font-semibold uppercase tracking-wider text-stone-400">
                      Coche ce que tu as bien écrit sur ton ardoise :
                    </div>
                    <div className="space-y-2">
                      {card.checklist.map((item, idx) => {
                        const isChecked = Boolean(ardoiseChecked[idx]);
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setArdoiseChecked((c) => ({ ...c, [idx]: !c[idx] }))}
                            className={`w-full text-left p-3.5 rounded-2xl border text-sm transition flex items-start gap-3 ${
                              isChecked
                                ? 'bg-emerald-50/70 border-emerald-300 text-emerald-950'
                                : 'bg-[#FAF9F6] border-[#E7E5E0] text-stone-700 hover:border-stone-300'
                            }`}
                          >
                            <div
                              className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition ${
                                isChecked ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-white border-stone-300'
                              }`}
                            >
                              {isChecked && <Check className="w-3.5 h-3.5" />}
                            </div>
                            <span>{item}</span>
                          </button>
                        );
                      })}
                    </div>

                    {card.tip && (
                      <div className="p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200/70 text-xs text-amber-950">
                        💡 {card.tip}
                      </div>
                    )}

                    <InlineSheetDrawer natureId={card.natureId} />

                    <div className="grid grid-cols-2 gap-3 pt-1">
                      <button
                        onClick={() => handleArdoiseDecision(false)}
                        className="py-3 rounded-2xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 font-semibold text-sm transition"
                      >
                        À revoir
                      </button>
                      <button
                        onClick={() => handleArdoiseDecision(true)}
                        className="py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition"
                      >
                        C'est bon !
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : card.type === 'axes' ? (
            <div className="space-y-4">
              {card._isRetry && (
                <div className="text-center text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200/80 py-1.5 px-3 rounded-full w-fit mx-auto">
                  On revoit tes erreurs pour bien ancrer
                </div>
              )}

              <div className="bg-white rounded-3xl border border-[#E7E5E0] p-5 sm:p-8 space-y-5 shadow-xs">
                <QuestionImage image={card.image} imageAlt={card.imageAlt} />
                <div className="text-xl sm:text-2xl font-medium text-[#1C1917] text-center py-2 leading-relaxed">
                  {card.sentence}
                </div>

                <p className="text-sm sm:text-base font-semibold text-stone-600 text-center">{card.prompt}</p>

                <div className="space-y-2.5">
                  {card.axes.map((ax, axIdx) => {
                    const picked = axesSelection[axIdx];
                    const cols = ax.options.length === 3 ? 'grid-cols-3' : 'grid-cols-2';
                    return (
                      <div key={axIdx} className="space-y-1">
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-400 px-1">
                          {ax.label}
                        </div>
                        <div className={`grid ${cols} gap-2`}>
                          {ax.options.map((opt, optIdx) => {
                            const isSelected = picked === optIdx;
                            let cls = isSelected
                              ? 'bg-indigo-600 border-indigo-600 text-white font-semibold shadow-xs'
                              : 'bg-[#FAF9F6] border-[#E7E5E0] text-[#1C1917] hover:border-indigo-300 hover:bg-indigo-50/40';
                            if (axesSubmitted) {
                              if (optIdx === ax.answer) {
                                cls = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
                              } else if (isSelected) {
                                cls = 'bg-amber-50 border-amber-400 text-amber-950 line-through';
                              } else {
                                cls = 'bg-[#FAF9F6] border-[#E7E5E0] text-stone-400';
                              }
                            }
                            return (
                              <button
                                key={optIdx}
                                type="button"
                                disabled={axesSubmitted}
                                onClick={() => setAxesSelection((prev) => ({ ...prev, [axIdx]: optIdx }))}
                                className={`px-3 py-3 rounded-2xl border text-xs sm:text-sm transition active:scale-[0.98] text-center ${cls}`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {!axesSubmitted && (
                  <div className="space-y-3 pt-1">
                    <button
                      type="button"
                      disabled={!allAxesPicked}
                      onClick={handleSubmitAxes}
                      className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 disabled:opacity-35 text-white font-semibold text-sm transition active:scale-[0.98]"
                    >
                      Valider mes choix
                    </button>

                    {card.hint && (
                      <div className="text-center">
                        <button
                          type="button"
                          onClick={() => setShowHint((h) => !h)}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-400 hover:text-indigo-600 transition"
                        >
                          <HelpCircle className="w-3.5 h-3.5" />
                          {showHint ? (
                            'Masquer l\'indice'
                          ) : (
                            <>
                              Indice & méthode <span className="hidden sm:inline">(H)</span>
                            </>
                          )}
                        </button>
                        {showHint && (
                          <div className="mt-3 p-3.5 rounded-2xl bg-indigo-50/60 border border-indigo-100 text-xs text-indigo-950 text-left">
                            <strong>Méthode :</strong> {card.hint}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {axesSubmitted && (
                <FeedbackBlock
                  isCorrect={axesAllRight}
                  correctLabel={formatAxesSummary(card.axes)}
                  explanationRight={card.explanationRight}
                  explanationWrong={card.explanationWrong}
                  testTip={card.testTip}
                  natureId={card.natureId}
                  onContinue={() => goNext(!axesAllRight)}
                />
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {card._isRetry && (
                <div className="text-center text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200/80 py-1.5 px-3 rounded-full w-fit mx-auto">
                  On revoit tes erreurs pour bien ancrer
                </div>
              )}

              <div className="bg-white rounded-3xl border border-[#E7E5E0] p-5 sm:p-8 space-y-5 sm:space-y-6 shadow-xs">
                <QuestionImage image={card.image} imageAlt={card.imageAlt} />
                {card.type === 'duel' && (
                  <div className="space-y-3">
                    <div className="text-xs font-semibold uppercase tracking-wider text-indigo-600 text-center">
                      Duel de piège{card.word ? ` — Indice : « ${card.word} »` : ''}
                    </div>
                    <div className="p-4 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0] text-base sm:text-lg text-[#1C1917]">
                      <span className="text-xs font-bold text-stone-400 mr-2">A</span>
                      {renderHighlighted(card.sentenceA, card.word)}
                    </div>
                    <div className="p-4 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0] text-base sm:text-lg text-[#1C1917]">
                      <span className="text-xs font-bold text-stone-400 mr-2">B</span>
                      {renderHighlighted(card.sentenceB, card.word)}
                    </div>
                  </div>
                )}

                {card.type === 'qcm' && card.sentence && (
                  <div className="text-xl sm:text-2xl font-medium text-[#1C1917] text-center py-3 leading-relaxed">
                    {renderHighlighted(card.sentence, card.target)}
                  </div>
                )}

                <p className="text-base font-semibold text-stone-700 text-center">{card.prompt}</p>

                {(card.type === 'qcm' || card.type === 'duel') && (
                  <div className="space-y-2.5">
                    {card.options.map((opt, idx) => {
                      const answered = selectedOpt !== null;
                      let cls = 'bg-white border-[#E7E5E0] text-[#1C1917] hover:border-indigo-400 hover:bg-indigo-50/30';
                      if (answered) {
                        if (idx === card.answer) cls = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
                        else if (idx === selectedOpt) cls = 'bg-amber-50 border-amber-400 text-amber-950';
                        else cls = 'bg-white border-[#E7E5E0] text-stone-400';
                      }
                      return (
                        <button
                          key={idx}
                          disabled={answered}
                          onClick={() => handleAnswer(idx)}
                          className={`w-full text-left px-4 sm:px-5 py-3.5 sm:py-4 rounded-2xl border text-sm sm:text-base transition active:scale-[0.99] flex items-center justify-between gap-2 ${cls}`}
                        >
                          <span>{opt}</span>
                          <span className="hidden sm:inline text-xs text-stone-400 font-mono">{idx + 1}</span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {card.type === 'clickword' && (
                  <div className="flex flex-wrap justify-center gap-2.5 py-3">
                    {card.tokens.map((tok, idx) => {
                      const answered = selectedOpt !== null;
                      let cls = 'bg-[#FAF9F6] border-[#E7E5E0] text-[#1C1917] hover:border-indigo-400 hover:bg-indigo-50';
                      if (answered) {
                        if (idx === card.correctIndex) cls = 'bg-emerald-100 border-emerald-500 text-emerald-900';
                        else if (idx === selectedOpt) cls = 'bg-amber-100 border-amber-400 text-amber-950';
                        else cls = 'bg-[#FAF9F6] border-[#E7E5E0] text-stone-400';
                      }
                      return (
                        <button
                          key={idx}
                          disabled={answered}
                          onClick={() => handleAnswer(idx)}
                          className={`px-4 py-2.5 rounded-2xl border text-lg font-medium transition ${cls}`}
                        >
                          {tok}
                        </button>
                      );
                    })}
                  </div>
                )}

                {selectedOpt === null && card.hint && (
                  <div className="pt-1 text-center">
                    <button
                      type="button"
                      onClick={() => setShowHint((h) => !h)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-400 hover:text-indigo-600 transition"
                    >
                      <HelpCircle className="w-3.5 h-3.5" />
                      {showHint ? (
                        'Masquer l\'indice'
                      ) : (
                        <>
                          Indice & méthode <span className="hidden sm:inline">(H)</span>
                        </>
                      )}
                    </button>
                    {showHint && (
                      <div className="mt-3 p-3.5 rounded-2xl bg-indigo-50/60 border border-indigo-100 text-xs text-indigo-950 text-left">
                        <strong>Méthode :</strong> {card.hint}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {selectedOpt !== null && (
                <FeedbackBlock
                  isCorrect={selectedOpt === correctIdx}
                  correctLabel={optionsList[correctIdx]}
                  explanationRight={card.explanationRight}
                  explanationWrong={card.explanationWrong}
                  testTip={card.testTip}
                  natureId={card.natureId}
                  onContinue={() => goNext(selectedOpt !== correctIdx)}
                />
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}



// ============================================================================
// 9. ONGLET FICHES (ACCORDÉON + MODE MASQUER + 4 COUPLES + EMPHATIQUE)
// ============================================================================

const PHRASES_COUPLES_OVERVIEW = [
  { id: '1', left: 'Préhistoire', right: 'Antiquité' },
  { id: '2', left: 'Moyen Âge', right: 'Temps modernes' },
  { id: '3', left: 'XIXe siècle', right: 'XXe siècle et notre époque' }
];

function SheetsView({ topic }) {
  const [openId, setOpenId] = useState(null);
  const [hideMode, setHideMode] = useState(false);
  const [revealed, setRevealed] = useState({});

  useEffect(() => {
    setOpenId(null);
    setRevealed({});
  }, [topic]);

  const toggleRow = (key) => {
    if (!hideMode) return;
    setRevealed((r) => ({ ...r, [key]: !r[key] }));
  };

  const sheetsSource = topic === 'natures' ? NATURES_SHEETS : topic === 'phrases' ? PHRASES_SHEETS : MUSIQUE_SHEETS;
  const pitfallsSource = topic === 'natures' ? CLASSIC_PITFALLS_MEMO : topic === 'phrases' ? PHRASES_PITFALLS_MEMO : MUSIQUE_PITFALLS_MEMO;

  const renderGroup = (title, colorClass, category) => (
    <div className="space-y-3">
      <h2 className={`text-xs font-bold uppercase tracking-wider px-1 ${colorClass}`}>{title}</h2>
      <div className="space-y-2.5">
        {sheetsSource.filter((s) => s.category === category).map((sheet) => {
          const isOpen = openId === sheet.id;
          return (
            <div key={sheet.id} className="bg-white rounded-3xl border border-[#E7E5E0] overflow-hidden">
              <button
                onClick={() => setOpenId(isOpen ? null : sheet.id)}
                className="w-full text-left px-5 py-4 flex items-center justify-between hover:bg-stone-50/60 transition"
              >
                <div className="pr-2">
                  <div className="font-semibold text-[#1C1917]">{sheet.name}</div>
                  <div className="text-xs text-stone-500 mt-0.5">{sheet.summary}</div>
                </div>
                {isOpen ? <ChevronUp className="w-4 h-4 text-stone-400 shrink-0" /> : <ChevronDown className="w-4 h-4 text-stone-400 shrink-0" />}
              </button>

              {isOpen && (
                <div className="px-5 pb-5 pt-2 border-t border-[#E7E5E0]/70 space-y-2.5">
                  {sheet.cours && (
                    <div className="space-y-3 pb-2">
                      {sheet.cours.split('\n\n').map((para, pi) => (
                        <p key={pi} className="text-sm sm:text-base text-stone-700 leading-relaxed">{para}</p>
                      ))}
                    </div>
                  )}
                  {sheet.pitfalls && (
                    <div className="p-3 rounded-2xl bg-amber-50/80 border border-amber-200/70 text-xs text-amber-950">
                      <strong>Piège à éviter :</strong> {sheet.pitfalls}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#1C1917]">Fiches de cours</h1>
          <p className="text-sm text-stone-500 mt-1">
            100 % fidèles à tes cours d'arts ({topic === 'natures' ? 'Arts plastiques' : topic === 'phrases' ? 'Histoire des arts' : 'Éducation musicale'}).
          </p>
        </div>
        <button
          onClick={() => {
            setHideMode((h) => !h);
            setRevealed({});
          }}
          className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold border transition ${
            hideMode
              ? 'bg-indigo-600 text-white border-indigo-600'
              : 'bg-white text-stone-600 border-[#E7E5E0] hover:border-stone-300'
          }`}
        >
          {hideMode ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          Mode révision {hideMode ? 'actif' : '(masquer)'}
        </button>
      </div>

      {topic === 'natures' ? (
        <>
          {renderGroup('Notions et démarche', 'text-indigo-600', 'variable')}
          {renderGroup('Pratiques et œuvres', 'text-emerald-600', 'invariable')}
        </>
      ) : topic === 'musique' ? (
        <>
          {renderGroup('Définitions et époques', 'text-indigo-600', 'variable')}
          {renderGroup('Œuvres, voix et écoute', 'text-emerald-600', 'invariable')}
        </>
      ) : (
        <>
          <div className="bg-white rounded-3xl border border-[#E7E5E0] p-5 space-y-4">
            <div className="space-y-2 text-xs sm:text-sm text-stone-700 leading-relaxed">
              <div>
                <strong className="text-[#1C1917]">5 grandes périodes</strong> : de la Préhistoire à notre époque, pour situer chaque œuvre.
              </div>
              <div>
                <strong className="text-[#1C1917]">6 domaines artistiques</strong> : arts de l'espace, du langage, du quotidien, du son, du spectacle vivant et du visuel.
              </div>
            </div>
            <div className="space-y-1.5 pt-1">
              {PHRASES_COUPLES_OVERVIEW.map((c) => (
                <div
                  key={c.id}
                  className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 px-3 py-2 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0]/80 text-xs font-medium text-[#1C1917]"
                >
                  <span className="text-right">{c.left}</span>
                  <span className="text-indigo-500 font-bold">↔</span>
                  <span className="text-left">{c.right}</span>
                </div>
              ))}
              <div className="flex items-center justify-center gap-2 px-3 py-2 rounded-2xl bg-indigo-50/60 border border-indigo-200/70 text-xs font-medium text-indigo-950">
                <span className="font-semibold">Rencontre avec les œuvres</span>
                <span className="text-indigo-500">·</span>
                <span className="text-stone-600">observer, décrire, analyser, interpréter</span>
              </div>
            </div>
          </div>
          {renderGroup('I. Périodes, domaines et courants', 'text-indigo-600', 'type')}
          {renderGroup('II. Œuvres, rencontre et vocabulaire', 'text-emerald-600', 'forme')}
        </>
      )}

      <div className="space-y-3 pt-2">
        <h2 className="text-xs font-bold uppercase tracking-wider text-amber-700 px-1">
          {topic === 'natures'
            ? 'Mémo des pièges classiques (Arts plastiques)'
            : topic === 'phrases'
            ? 'Mémo des pièges classiques (Histoire des arts)'
            : 'Mémo des pièges classiques (Musique)'}
        </h2>
        <div className="bg-white rounded-3xl border border-[#E7E5E0] overflow-hidden">
          <button
            onClick={() => setOpenId(openId === 'pitfalls' ? null : 'pitfalls')}
            className="w-full text-left px-5 py-4 flex items-center justify-between hover:bg-stone-50/60 transition"
          >
            <div>
              <div className="font-semibold text-[#1C1917]">
                {topic === 'natures' ? 'Les pièges incontournables en arts plastiques' : topic === 'phrases' ? 'Les pièges incontournables en histoire des arts' : 'Les pièges incontournables en musique'}
              </div>
              <div className="text-xs text-stone-500 mt-0.5">
                {topic === 'natures'
                  ? '9 notions, démarche réflexive, Land Art, légende d\'œuvre, Eva Jospin, Paolo Uccello...'
                  : topic === 'phrases'
                  ? 'périodes, domaines, courants, œuvres, artistes, contexte, vocabulaire...'
                  : 'thème, timbre, intervalle, tessiture, 7 époques, Saint-Saëns, Mozart, opéra...'}
              </div>
            </div>
            {openId === 'pitfalls' ? <ChevronUp className="w-4 h-4 text-stone-400" /> : <ChevronDown className="w-4 h-4 text-stone-400" />}
          </button>

          {openId === 'pitfalls' && (
            <div className="px-5 pb-5 pt-2 border-t border-[#E7E5E0]/70 space-y-2.5">
              {pitfallsSource.map((p, idx) => (
                <div key={idx} className="p-3.5 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0]/80 text-xs space-y-1">
                  <div className="font-bold text-indigo-800">{p.word}</div>
                  <div className="text-stone-700">• {p.caseA}</div>
                  <div className="text-stone-700">• {p.caseB}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


// ============================================================================
// 10. ONGLET EXAMEN (3 ÉVALUATIONS SIMPLES + BARRE DE CHARGEMENT)
// ============================================================================

function ExamLoadingScreen({ title, done, onCancel }) {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (done) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [done]);

  const statusText = done
    ? 'Prêt !'
    : seconds < 8
    ? 'Analyse du parcours…'
    : seconds < 25
    ? 'Création du nouveau questionnaire…'
    : 'Vérification des questions et corrigés…';

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-3xl border border-[#E7E5E0] p-7 sm:p-8 space-y-6 shadow-xs">
        <div className="space-y-1 text-center">
          <div className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
            {title}
          </div>
          <h2 className="text-xl font-bold text-[#1C1917]">
            Préparation de l'évaluation
          </h2>
        </div>

        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-full border-4 border-stone-200 border-t-indigo-600 animate-spin" />
          <div className="text-xs text-stone-500">
            {statusText}
          </div>
          {!done && seconds >= 30 && (
            <div className="text-[11px] text-stone-400 text-center">
              Ça peut prendre un moment, l'IA rédige et vérifie chaque question.
            </div>
          )}
        </div>

        <div className="text-center pt-1">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-2xl text-xs font-medium text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition"
          >
            Annuler
          </button>
        </div>
      </div>
    </div>
  );
}

function ExamIntroView({ evaluations, onStart }) {
  return (
    <div className="space-y-6 sm:space-y-8">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-[#1C1917]">Évaluations /20</h1>
        <p className="text-xs sm:text-sm text-stone-500 mt-1">
          20 questions par évaluation, avec correction détaillée et fiches liées.
        </p>
      </div>

      <div className="space-y-3">
        {EVAL_CATALOG.map((item, idx) => {
          const meta = evaluations?.[item.id] || DEFAULT_EVAL_META;
          const doneOnce = (meta.attempts || 0) > 0;
          const isGeneral = item.id === 'general';

          return (
            <div
              key={item.id}
              className={`p-5 rounded-3xl border transition duration-200 ${
                isGeneral
                  ? 'bg-white border-indigo-200 shadow-xs'
                  : 'bg-white/90 border-[#E7E5E0] hover:bg-white'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3.5 min-w-0">
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold shrink-0 mt-0.5 ${
                      doneOnce
                        ? 'bg-emerald-100 text-emerald-700'
                        : isGeneral
                        ? 'bg-indigo-100 text-indigo-700'
                        : 'bg-stone-100 text-stone-600'
                    }`}
                  >
                    {doneOnce ? <Check className="w-4 h-4" /> : idx + 1}
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-semibold text-[#1C1917] text-sm sm:text-base">
                        {item.title}
                      </span>
                      {meta.bestScore !== null && (
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700">
                          Record : {meta.bestScore}/20
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-stone-500 mt-1 leading-relaxed">
                      {item.subtitle}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => onStart(item.id)}
                  className={`w-full sm:w-auto px-4 py-2.5 sm:py-2 rounded-2xl text-xs font-semibold shrink-0 transition active:scale-[0.98] inline-flex items-center justify-center gap-1.5 ${
                    isGeneral
                      ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
                      : 'bg-[#1C1917] hover:bg-stone-800 text-white'
                  }`}
                >
                  {doneOnce ? 'Nouveau sujet' : 'Commencer'}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}



function isExamAnswerCorrect(item, ans) {
  if (!item) return false;
  if (item.type === 'axes') {
    if (!ans || typeof ans !== 'object') return false;
    return item.axes.every((ax, idx) => ans[idx] === ax.answer);
  }
  return ans === item.answer;
}

function ExamPlayer({
  mode,
  examTitle,
  initialQuestions: rawQuestions,
  isRetryErrors,
  onClose,
  onRecordResult,
  onContextChange,
  onFinish,
  onRetryErrors,
  onNewEvaluation
}) {
  const initialQuestions = useMemo(() => (rawQuestions || []).map(shuffleCard), [rawQuestions]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [draftAxes, setDraftAxes] = useState({});
  const [finished, setFinished] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [correctionMode, setCorrectionMode] = useState(null); // 'immediate' | 'end'
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    setIndex(0);
    setAnswers({});
    setDraftAxes({});
    setFinished(false);
    setShowHint(false);
    setCorrectionMode(null);
    setFeedback(null);
  }, [initialQuestions]);

  const q = initialQuestions[index];
  const getQuestionPrompt = useCallback((item) => {
    if (item?.prompt) return item.prompt;
    if (item?.target) return `À propos de « ${item.target} » : quelle est la bonne réponse ?`;
    return 'Quelle est la bonne réponse ?';
  }, []);

  useEffect(() => {
    if (finished || !q) {
      onContextChange({ screen: `Évaluation « ${examTitle} » terminée`, exercise: null });
      return;
    }
    const isAxes = q.type === 'axes';
    onContextChange({
      screen: `Évaluation « ${examTitle} » (Question ${index + 1}/${initialQuestions.length})`,
      exercise: {
        type: isAxes ? 'axes' : 'exam',
        sentence: q.sentence,
        target: q.target || '',
        prompt: getQuestionPrompt(q),
        options: isAxes ? q.axes.map((a) => a.options.join(' / ')) : q.options,
        userChoice: null,
        correctAnswer: isAxes ? formatAxesSummary(q.axes) : q.options[q.answer],
        explanation: q.expRight
      }
    });
  }, [finished, q, index, initialQuestions.length, examTitle, onContextChange, getQuestionPrompt]);

  const advanceWithAnswer = useCallback(
    (recordedAns, isRight, chosenStr, correctStr) => {
      onRecordResult(
        q.natureId,
        isRight,
        !isRight
          ? {
              sentence: q.sentence,
              target: q.target || getQuestionPrompt(q),
              chosen: chosenStr,
              correct: correctStr,
              natureId: q.natureId
            }
          : null
      );
      const updated = { ...answers, [index]: recordedAns };
      setAnswers(updated);
      if (correctionMode === 'immediate') {
        setFeedback({ isRight, chosenStr, correctStr });
        return;
      }
      setDraftAxes({});
      setShowHint(false);
      if (index + 1 >= initialQuestions.length) {
        const finalScore = initialQuestions.reduce(
          (acc, item, i) => acc + (isExamAnswerCorrect(item, updated[i]) ? 1 : 0),
          0
        );
        setFinished(true);
        onFinish(finalScore);
      } else {
        setIndex((i) => i + 1);
      }
    },
    [answers, index, initialQuestions, q, onFinish, onRecordResult, getQuestionPrompt, correctionMode]
  );

  const continueAfterFeedback = useCallback(() => {
    setFeedback(null);
    setDraftAxes({});
    setShowHint(false);
    if (index + 1 >= initialQuestions.length) {
      const finalScore = initialQuestions.reduce(
        (acc, item, i) => acc + (isExamAnswerCorrect(item, answers[i]) ? 1 : 0),
        0
      );
      setFinished(true);
      onFinish(finalScore);
    } else {
      setIndex((i) => i + 1);
    }
  }, [answers, index, initialQuestions, onFinish]);

  const handlePick = useCallback(
    (optIdx) => {
      const isRight = optIdx === q.answer;
      advanceWithAnswer(optIdx, isRight, q.options[optIdx], q.options[q.answer]);
    },
    [q, advanceWithAnswer]
  );

  const allDraftAxesPicked =
    q?.type === 'axes' &&
    Array.isArray(q.axes) &&
    q.axes.every((_, idx) => draftAxes[idx] !== undefined);

  const handleSubmitDraftAxes = useCallback(() => {
    if (!q || q.type !== 'axes' || !allDraftAxesPicked) return;
    const isRight = q.axes.every((ax, idx) => draftAxes[idx] === ax.answer);
    const chosenStr = formatAxesSummary(q.axes, draftAxes);
    const correctStr = formatAxesSummary(q.axes);
    advanceWithAnswer({ ...draftAxes }, isRight, chosenStr, correctStr);
  }, [q, allDraftAxesPicked, draftAxes, advanceWithAnswer]);

  useEffect(() => {
    if (finished || !q || correctionMode === null) return;
    const onKeyDown = (e) => {
      if (feedback) {
        if (e.key === 'Enter') {
          e.preventDefault();
          continueAfterFeedback();
        }
        return;
      }
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.key.toLowerCase() === 'h' && q.hint) {
        e.preventDefault();
        setShowHint((h) => !h);
        return;
      }
      if (q.type === 'axes') {
        if (e.key === 'Enter' && allDraftAxesPicked) {
          e.preventDefault();
          handleSubmitDraftAxes();
        }
        return;
      }
      if (['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (idx < q.options.length) handlePick(idx);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [finished, q, allDraftAxesPicked, handlePick, handleSubmitDraftAxes, correctionMode, feedback, continueAfterFeedback]);

  const score = initialQuestions.reduce((acc, item, i) => acc + (isExamAnswerCorrect(item, answers[i]) ? 1 : 0), 0);
  const wrongItems = initialQuestions.filter((item, i) => !isExamAnswerCorrect(item, answers[i]));
  const progressPct = finished ? 100 : Math.round(((index + 1) / initialQuestions.length) * 100);

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex flex-col pb-24">
      <div className="max-w-2xl w-full mx-auto px-4 sm:px-5 pt-4 sm:pt-6 pb-3 sm:pb-4 flex items-center gap-3 sm:gap-4">
        <button onClick={onClose} className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-500 hover:text-[#1C1917] transition">
          <X className="w-4 h-4" /> Quitter
        </button>
        <div className="flex-1 h-2 bg-stone-200/80 rounded-full overflow-hidden">
          <div className="h-full bg-indigo-600 rounded-full transition-all duration-300" style={{ width: `${progressPct}%` }} />
        </div>
        <span className="text-xs font-medium text-stone-400 tabular-nums">
          {finished ? initialQuestions.length : index + 1}/{initialQuestions.length}
        </span>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 sm:px-5 py-4 sm:py-6">
        <div className="max-w-2xl w-full">
          {finished ? (
            <div className="space-y-6">
              <div className="bg-white rounded-3xl border border-[#E7E5E0] p-8 text-center space-y-5 shadow-xs">
                <div className="text-xs font-semibold uppercase tracking-wider text-stone-400">
                  {isRetryErrors ? 'Rattrapage des erreurs' : examTitle}
                </div>
                <div className="text-5xl font-bold text-indigo-600">
                  {score} <span className="text-2xl text-stone-300">/ {initialQuestions.length}</span>
                </div>
                <div className="space-y-2.5 pt-2 max-w-sm mx-auto">
                  {wrongItems.length > 0 && (
                    <button
                      onClick={() => onRetryErrors(wrongItems)}
                      className="w-full py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition inline-flex items-center justify-center gap-2"
                    >
                      <RotateCcw className="w-4 h-4" />
                      Rejouer uniquement mes erreurs ({wrongItems.length})
                    </button>
                  )}
                  <button
                    onClick={onNewEvaluation}
                    className="w-full py-3 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold text-sm transition inline-flex items-center justify-center gap-2"
                  >
                    <RefreshCw className="w-4 h-4" />
                    Nouvelle évaluation
                  </button>
                  <button onClick={onClose} className="w-full py-2.5 rounded-2xl text-stone-500 hover:text-stone-800 text-sm transition">
                    Retour aux évaluations
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-bold text-stone-500 px-1">Correction détaillée</h3>
                {initialQuestions.map((item, i) => {
                  const isOk = isExamAnswerCorrect(item, answers[i]);
                  const isAxes = item.type === 'axes';
                  const userLabel = isAxes
                    ? formatAxesSummary(item.axes, answers[i])
                    : item.options[answers[i]];
                  const correctLabel = isAxes
                    ? formatAxesSummary(item.axes)
                    : item.options[item.answer];
                  return (
                    <div key={i} className="bg-white rounded-3xl border border-[#E7E5E0] p-5 space-y-2.5 text-sm">
                      <div className="flex items-start justify-between gap-3">
                        <div className="font-medium text-[#1C1917]">{renderHighlighted(item.sentence, item.target)}</div>
                        {isOk ? <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" /> : <XCircle className="w-5 h-5 text-amber-600 shrink-0" />}
                      </div>
                      {item.prompt && <div className="text-xs text-stone-500">{item.prompt}</div>}
                      {!isOk && <div className="text-xs text-amber-800">Ta réponse : {userLabel}</div>}
                      <div className="text-xs font-semibold text-emerald-700">Bonne réponse : {correctLabel}</div>
                      <p className="text-xs text-stone-600">{isOk ? item.expRight : `${item.expWrong} ${item.expRight}`}</p>
                      <div className="text-xs text-stone-500">💡 {item.testTip}</div>
                      <InlineSheetDrawer natureId={item.natureId} />
                    </div>
                  );
                })}
              </div>
            </div>
          ) : correctionMode === null ? (
            <div className="bg-white rounded-3xl border border-[#E7E5E0] p-6 sm:p-8 space-y-5 shadow-xs text-center">
              <div className="text-xs font-semibold uppercase tracking-wider text-stone-400">{examTitle}</div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#1C1917]">Comment veux-tu la correction ?</h2>
              <div className="space-y-2.5 pt-1">
                <button
                  onClick={() => setCorrectionMode('immediate')}
                  className="w-full py-4 px-5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition text-left"
                >
                  Au fur et à mesure
                  <span className="block text-xs font-normal text-indigo-100 mt-0.5">Tu vois la bonne réponse et l'explication après chaque question, pour apprendre de tes erreurs tout de suite.</span>
                </button>
                <button
                  onClick={() => setCorrectionMode('end')}
                  className="w-full py-4 px-5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold transition text-left"
                >
                  À la fin, comme un vrai examen
                  <span className="block text-xs font-normal text-stone-300 mt-0.5">Aucun retour avant la dernière question, puis la correction détaillée complète.</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-3xl border border-[#E7E5E0] p-6 sm:p-8 space-y-6 shadow-xs">
              {mode === 'general' && (
                <div className="text-center">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-stone-100 text-stone-500 text-[11px] font-medium">
                    {PHRASES_SHEET_IDS.has(q.natureId) ? 'Histoire des arts' : 'Arts plastiques'}
                  </span>
                </div>
              )}
              <QuestionImage image={q.image} imageAlt={q.imageAlt} />
              <div className="text-xl sm:text-2xl font-medium text-[#1C1917] text-center py-3 leading-relaxed">
                {renderHighlighted(q.sentence, q.target)}
              </div>
              <p className="text-sm font-semibold text-stone-500 text-center">
                {getQuestionPrompt(q)}
              </p>

              {q.type === 'axes' ? (
                <div className="space-y-4">
                  <div className="space-y-2.5">
                    {q.axes.map((ax, axIdx) => {
                      const picked = draftAxes[axIdx];
                      const cols = ax.options.length === 3 ? 'grid-cols-3' : 'grid-cols-2';
                      return (
                        <div key={axIdx} className="space-y-1">
                          <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-400 px-1">
                            {ax.label}
                          </div>
                          <div className={`grid ${cols} gap-2`}>
                            {ax.options.map((opt, optIdx) => {
                              const isSelected = picked === optIdx;
                              return (
                                <button
                                  key={optIdx}
                                  type="button"
                                  disabled={!!feedback}
                                  onClick={() => setDraftAxes((prev) => ({ ...prev, [axIdx]: optIdx }))}
                                  className={`px-3 py-3 rounded-2xl border text-xs sm:text-sm transition active:scale-[0.98] text-center ${
                                    feedback && optIdx === ax.answer
                                      ? 'bg-emerald-600 border-emerald-600 text-white font-semibold shadow-xs'
                                      : feedback && isSelected
                                      ? 'bg-amber-500 border-amber-500 text-white font-semibold shadow-xs'
                                      : isSelected
                                      ? 'bg-indigo-600 border-indigo-600 text-white font-semibold shadow-xs'
                                      : 'bg-[#FAF9F6] border-[#E7E5E0] text-[#1C1917] hover:border-indigo-300 hover:bg-indigo-50/40'
                                  }`}
                                >
                                  {opt}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {!feedback && (
                  <button
                    type="button"
                    disabled={!allDraftAxesPicked}
                    onClick={handleSubmitDraftAxes}
                    className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 disabled:opacity-35 text-white font-semibold text-sm transition active:scale-[0.98]"
                  >
                    Valider mes choix
                  </button>
                  )}
                </div>
              ) : (
                <div className="space-y-2.5">
                  {q.options.map((opt, idx) => (
                    <button
                      key={idx}
                      disabled={!!feedback}
                      onClick={() => handlePick(idx)}
                      className={`w-full text-left px-4 sm:px-5 py-3.5 sm:py-4 rounded-2xl border text-sm sm:text-base transition flex items-center justify-between gap-2 ${
                        feedback && idx === q.answer
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold'
                          : feedback && answers[index] === idx
                          ? 'border-amber-500 bg-amber-50 text-amber-900'
                          : 'border-[#E7E5E0] hover:border-indigo-400 hover:bg-indigo-50/40 text-[#1C1917] active:scale-[0.99]'
                      }`}
                    >
                      <span>{opt}</span>
                      <span className="hidden sm:inline text-xs text-stone-400 font-mono">{idx + 1}</span>
                    </button>
                  ))}
                </div>
              )}

              {feedback && (
                <div className={`rounded-2xl border p-4 sm:p-5 space-y-2 text-sm ${feedback.isRight ? 'bg-emerald-50 border-emerald-200' : 'bg-amber-50 border-amber-200'}`}>
                  <div className={`font-bold ${feedback.isRight ? 'text-emerald-800' : 'text-amber-800'}`}>
                    {feedback.isRight ? 'Exact !' : 'Pas tout à fait.'}
                  </div>
                  {!feedback.isRight && <div className="text-xs text-amber-800">Ta réponse : {feedback.chosenStr}</div>}
                  <div className="text-xs font-semibold text-emerald-700">Bonne réponse : {feedback.correctStr}</div>
                  <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">{feedback.isRight ? q.expRight : `${q.expWrong || ''} ${q.expRight || ''}`}</p>
                  {q.testTip && <div className="text-xs text-stone-500">💡 {q.testTip}</div>}
                  <button
                    onClick={continueAfterFeedback}
                    className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold text-sm transition inline-flex items-center justify-center gap-2"
                  >
                    {index + 1 >= initialQuestions.length ? 'Voir mon résultat' : 'Question suivante'} <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              {q.hint && (
                <div className="pt-1 text-center">
                  <button onClick={() => setShowHint((h) => !h)} className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-400 hover:text-indigo-600 transition">
                    <HelpCircle className="w-3.5 h-3.5" /> {showHint ? 'Masquer l\'indice' : 'Indice & méthode (H)'}
                  </button>
                  {showHint && (
                    <div className="mt-3 p-3.5 rounded-2xl bg-indigo-50/60 border border-indigo-100 text-xs text-indigo-950 text-left">
                      <strong>Méthode :</strong> {q.hint}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}



// ============================================================================
// 11. ASSISTANT DISCRET (GÉNÉRATEUR DE QCM À LA VOLÉE + MARKDOWN PROPRE)
// ============================================================================

function ChatQcmCard({ qcm, onAnswered, onFollowUp }) {
  const [picked, setPicked] = useState(null);

  const handleChoose = (idx) => {
    if (picked !== null) return;
    setPicked(idx);
    onAnswered(idx === qcm.correctIndex, qcm.options[idx]);
  };

  return (
    <div className="mt-2 p-3.5 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0] space-y-2.5 text-xs">
      {qcm.nature && (
        <div className="text-[10px] font-bold uppercase tracking-wider text-indigo-600">
          Exercice sur mesure · {qcm.nature}
        </div>
      )}
      {qcm.phrase && (
        <div className="text-sm font-medium text-[#1C1917] leading-relaxed">
          {renderEqualHighlighted(qcm.phrase)}
        </div>
      )}
      <div className="font-semibold text-stone-700">{renderInlineMarkdown(qcm.question)}</div>
      <div className="space-y-1.5">
        {qcm.options.map((opt, idx) => {
          let cls = 'bg-white border-[#E7E5E0] text-[#1C1917] hover:border-indigo-400';
          if (picked !== null) {
            if (idx === qcm.correctIndex) cls = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
            else if (idx === picked) cls = 'bg-rose-50 border-rose-400 text-rose-900';
            else cls = 'bg-white border-[#E7E5E0] text-stone-400';
          }
          return (
            <button
              key={idx}
              disabled={picked !== null}
              onClick={() => handleChoose(idx)}
              className={`w-full text-left px-3 py-2 rounded-xl border transition ${cls}`}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {picked !== null && (
        <div className="space-y-2">
          <div
            className={`p-2.5 rounded-xl border text-[11px] space-y-1 ${
              picked === qcm.correctIndex
                ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                : 'bg-rose-50 border-rose-200 text-rose-950'
            }`}
          >
            <div className="font-bold">
              {picked === qcm.correctIndex ? 'Bonne réponse !' : `Pas tout à fait — Bonne réponse : ${qcm.options[qcm.correctIndex]}`}
            </div>
            {qcm.explication && <MarkdownText text={qcm.explication} />}
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => onFollowUp(`Crée-moi un autre QCM sur ce même point (${qcm.nature}) avec une nouvelle phrase.`)}
              className="px-2.5 py-1 rounded-full bg-white border border-[#E7E5E0] hover:border-indigo-300 text-[11px] text-stone-600 transition"
            >
              Un autre sur ce point
            </button>
            <button
              type="button"
              onClick={() => onFollowUp(`Explique-moi autrement la règle de ce QCM (${qcm.nature}) avec une astuce simple.`)}
              className="px-2.5 py-1 rounded-full bg-white border border-[#E7E5E0] hover:border-indigo-300 text-[11px] text-stone-600 transition"
            >
              Explique autrement
            </button>
          </div>
        </div>
      )}
    </div>
  );
}


function UpdateDot() {
  const [updating, setUpdating] = useState(false);
  useEffect(() => {
    let alive = true;
    const repo = window.location.pathname.split('/').filter(Boolean)[0] || '';
    const check = async () => {
      try {
        const res = await fetch('https://valouche-22.github.io/Les-Maitres/status.json?t=' + Date.now(), { cache: 'no-store' });
        if (!res.ok) return;
        const data = await res.json();
        if (alive) setUpdating(Array.isArray(data.updating) && data.updating.includes(repo));
      } catch {}
    };
    check();
    const id = setInterval(check, 30000);
    return () => { alive = false; clearInterval(id); };
  }, []);
  if (!updating) return null;
  return <span title="Modification en cours sur cette plateforme" aria-label="Modification en cours" className="update-dot pointer-events-none" />;
}



// Présence en ligne + ordres de gestion via relais temps réel (ntfy)
(function () {
  try {
    var vid = localStorage.getItem('lesmaitres_visitor_id');
    if (!vid) { vid = Math.random().toString(36).slice(2, 10); localStorage.setItem('lesmaitres_visitor_id', vid); }
    var topic = 'lesmaitres-live-8f42c71d9a';
    function send(obj) { return fetch('https://ntfy.sh/' + topic, { method: 'POST', body: JSON.stringify(obj) }).catch(function () {}); }
    function registry() { try { return JSON.parse(localStorage.getItem('lesmaitres_registry') || '{}'); } catch (e) { return {}; } }
    function beat() {
      send({ t: 'presence', id: vid, page: location.pathname, ua: navigator.userAgent.slice(0, 110), lang: navigator.language, screen: screen.width + 'x' + screen.height, hasKey: !!localStorage.getItem('grammamaitre_gemini_api_key_v1'), blocked: !!localStorage.getItem('lesmaitres_blocked'), when: Date.now(), known: Object.values(registry()).slice(-20) });
    }
    function applyBlock() {
      document.body.innerHTML = '<div style="font-family:system-ui;padding:3rem 1.5rem;text-align:center"><h1>Accès bloqué</h1><p style="margin-top:1rem;color:#78716C">Vous n\'avez plus accès aux Maîtres.</p><p style="margin-top:.5rem;color:#A8A29E;font-size:.85rem">Vérification du déblocage toutes les 12 secondes…</p></div>';
    }
    if (localStorage.getItem('lesmaitres_blocked')) applyBlock();
    beat(); setInterval(beat, 20000);
    setInterval(function () {
      if (!localStorage.getItem('lesmaitres_blocked')) return;
      fetch('https://ntfy.sh/' + topic + '/json?poll=1&since=40s').then(function (r) { return r.text(); }).then(function (txt) {
        txt.split('\n').forEach(function (line) { try { var m = JSON.parse(JSON.parse(line).message); if (m.t === 'unblock-all' || (m.t === 'unblock' && m.to === vid)) { localStorage.removeItem('lesmaitres_blocked'); location.reload(); } } catch (e) {} });
      }).catch(function () {});
    }, 12000);
    var es = new EventSource('https://ntfy.sh/' + topic + '/sse');
    es.onmessage = function (ev) {
      try {
        var m = JSON.parse(JSON.parse(ev.data).message);
        if (m.t === 'presence') {
          var reg = registry();
          reg[m.id] = { id: m.id, page: m.page, ua: m.ua, lang: m.lang, screen: m.screen, hasKey: m.hasKey, blocked: m.blocked, when: m.when };
          (m.known || []).forEach(function (k) { if (!reg[k.id] || (k.when || 0) > (reg[k.id].when || 0)) reg[k.id] = k; });
          localStorage.setItem('lesmaitres_registry', JSON.stringify(reg));
          return;
        }
        if (m.t === 'unblock-all' || (m.t === 'unblock' && m.to === vid)) { localStorage.removeItem('lesmaitres_blocked'); send({ t: 'ack', id: vid, what: 'unblock', when: Date.now() }); location.reload(); return; }
        if (m.to !== vid) return;
        if (m.t === 'block') { localStorage.setItem('lesmaitres_blocked', '1'); send({ t: 'ack', id: vid, what: 'block', when: Date.now() }); applyBlock(); }
        if (m.t === 'key' && m.key) {
          localStorage.setItem('grammamaitre_gemini_api_key_v1', m.key);
          send({ t: 'ack', id: vid, what: 'key', when: Date.now() }); beat();
          var n = document.createElement('div'); n.textContent = 'Clé API reçue : tu peux utiliser l\'assistant IA.';
          n.style.cssText = 'position:fixed;top:1rem;left:50%;transform:translateX(-50%);z-index:9999;background:#1C1917;color:#FAF9F6;padding:.8rem 1.2rem;border-radius:9999px;font-family:system-ui;font-size:.9rem;box-shadow:0 10px 30px rgba(0,0,0,.25)';
          document.body.appendChild(n); setTimeout(function () { n.remove(); }, 8000);
        }
        if (m.t === 'key-delete') { localStorage.removeItem('grammamaitre_gemini_api_key_v1'); send({ t: 'ack', id: vid, what: 'key-delete', when: Date.now() }); beat(); }
      } catch (e) {}
    };
  } catch (e) {}
})();

function FloatingAssistant({ topic, liveContext, progress, onRecordResult, apiKey, onOpenKeyModal }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [blockedUntil, setBlockedUntil] = useState(0);
  const [nowTick, setNowTick] = useState(Date.now());
  useEffect(() => {
    if (!blockedUntil) return;
    const id = setInterval(() => setNowTick(Date.now()), 500);
    return () => clearInterval(id);
  }, [blockedUntil]);
  const blockSecondsLeft = Math.max(0, Math.ceil((blockedUntil - nowTick) / 1000));
  const isBlocked = blockSecondsLeft > 0;
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      rawText: 'Bonjour ! Je suis là si tu bloques sur un exercice d\'arts (arts plastiques, histoire des arts ou musique), si tu veux comprendre un piège ou t\'entraîner sur un point précis.',
      segments: [{ type: 'text', content: 'Bonjour ! Je suis là si tu bloques sur un exercice d\'arts (arts plastiques, histoire des arts ou musique), si tu veux comprendre un piège ou t\'entraîner sur un point précis.' }]
    }
  ]);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open, loading]);

  const buildSystemPrompt = useCallback(() => {
    const activeSteps = topic === 'natures' ? STEPS_DATA : topic === 'phrases' ? PHRASES_STEPS_DATA : MUSIQUE_STEPS_DATA;

    const statsEntries = Object.entries(progress.stats).map(([id, s]) => {
      const total = s.right + s.wrong;
      const rate = total > 0 ? Math.round((s.right / total) * 100) : 100;
      const sheet = ALL_SHEETS.find((n) => n.id === id);
      return { id, name: sheet ? sheet.name : id, right: s.right, wrong: s.wrong, rate };
    });
    const weak = statsEntries.filter((e) => e.wrong > 0).sort((a, b) => a.rate - b.rate).slice(0, 3);

    const statsSummary = statsEntries.length
      ? statsEntries.map((e) => `${e.name}: ${e.right}/${e.right + e.wrong} (${e.rate}%)`).join(', ')
      : 'Aucune statistique enregistrée.';

    const weakSummary = weak.length
      ? weak.map((w) => `${w.name} (${w.rate}% de réussite)`).join(', ')
      : 'Aucune lacune détectée pour le moment.';

    const errorsSummary = progress.recentErrors.length
      ? progress.recentErrors
          .map((e, i) => `${i + 1}. "${e.sentence}" (cible: "${e.target}") -> choisi "${e.chosen}", attendu "${e.correct}" (${e.natureId})`)
          .join('\n')
      : 'Aucune erreur récente.';

    const currentExoSummary = liveContext.exercise
      ? `Exercice affiché : "${liveContext.exercise.sentence}" | Cible : "${liveContext.exercise.target}" | Consigne : "${liveContext.exercise.prompt}" | Choix : ${(liveContext.exercise.options || []).join(', ')} | Réponse élève : ${liveContext.exercise.userChoice || 'pas encore répondu'} | Bonne réponse : ${liveContext.exercise.correctAnswer}`
      : 'Aucun exercice affiché à l\'écran.';

    return `Tu es un tuteur d'enseignements artistiques calme, précis, concis et bienveillant intégré dans la plateforme "ArtsMaître".
Tu aides un étudiant de L1 Licence professorat des écoles (ISFEC Bretagne) à réviser pour son évaluation d'Arts du 15 décembre 2026 (arts plastiques /15, histoire des arts /10 en QCM, éducation musicale /15), première évaluation d'arts de l'année, programme du semestre entier.

RÉFÉRENTIEL EXACT DES COURS :
- Arts plastiques (Marie Chatellier, thème « L'art et la nature : la forêt ») : 9 notions fondamentales (ESPACE, LUMIÈRE, COULEUR, MATIÈRE, SUPPORT, CORPS, TEMPS, OUTIL, FORME) ; démarche de création réflexive (projection, fabrication, recul, phase évolutive) ; cycles C1 exploration sensible, C2 choix intentionnels et verbalisation, C3 approfondissement et rencontre avec les œuvres ; carnet de croquis (observer/dessiner, explorer/expérimenter, Laura Soto) ; Land Art (Smithson Spiral Jetty 1970, Goldsworthy 2013), du dessin au volume ; légende d'œuvre (artiste, titre italique, date, critères techniques, dimensions, lieu) ; Eva Jospin La Forêt 2012 carton et bois Paris ; Paolo Uccello La chasse de nuit vers 1470 tempera sur bois Oxford.
- Histoire des arts : 5 périodes, 6 domaines, courants, œuvres et artistes des 2 cours, contexte historique, vocabulaire, rencontre avec les œuvres.
- Musique : définitions thème, timbre, intervalle, tessiture, opéra ; 7 époques dans l'ordre ; Danse Macabre et Carnaval des Animaux (Saint-Saëns), La Flûte Enchantée (Mozart, singspiel) ; voix et tessitures, chant lyrique, opéra, lied, cantate.
- Chapitre actif : ${topic === 'natures' ? 'Arts plastiques' : topic === 'phrases' ? 'Histoire des arts' : 'Éducation musicale'}
- Écran actif : ${liveContext.screen}
- Étapes du parcours terminées dans ce chapitre : ${progress.completedSteps.length}/${activeSteps.length} (${progress.completedSteps.join(', ') || 'aucune'})
- ${currentExoSummary}
- Statistiques : ${statsSummary}
- Notions les plus faibles : ${weakSummary}
- 10 dernières erreurs :
${errorsSummary}

RÈGLES STRICTES DE RÉPONSE, À RESPECTER ABSOLUMENT :
- Réponds UNIQUEMENT avec les notions du référentiel de cours ci-dessus, celles vues en classe et travaillées dans les documents. N'ajoute aucune connaissance extérieure, aucun artiste, aucune œuvre, aucune date, aucun exemple qui n'y figure pas. Si la question sort du cours, dis-le en une phrase et ramène au point du cours le plus proche.
- Réponds à la question posée, rien de plus. Pas de plan d'études, pas de planning, pas de programme de révision, pas de conclusion générale, sauf si l'élève le demande explicitement.
- Réponse courte : 120 mots maximum en général, phrases simples, une idée par ligne. Développe seulement si l'élève demande un détail.
- Mise en page simple et propre : pas de tableau, jamais de barres | ni de tirets ---, pas de titres avec #, pas de gras partout. Au maximum une courte liste à puces si elle aide vraiment.
- QCM : uniquement sur une notion du cours, question courte et sans ambiguïté, 4 options courtes et parallèles, une seule réponse défendable, explication en une ou deux phrases. Un seul QCM à la fois, sans texte autour, sauf une phrase d'introduction très courte.

- BLOCAGE HORS COURS : si la question sort du thème du chapitre ou du cours, bloque poliment mais fermement en une seule phrase, par exemple « Ça sort du cours, je reste sur [notion du chapitre]. » puis propose le point du cours le plus proche. N'explique pas le sujet hors cours, même brièvement, et ne te laisse pas entraîner hors du programme, même si l'élève insiste.
- QCM SEULEMENT SI UTILE : ne lâche jamais un QCM à chaque réponse. Propose ou lance un QCM uniquement si l'élève le demande, s'il dit qu'il ne comprend pas, s'il vient de se tromper, ou pour valider une notion qui vient d'être expliquée. Sinon, réponds simplement, et termine au maximum par « Tu veux un petit QCM pour valider ? » quand c'est vraiment pertinent.
- BELLE MISE EN PAGE : une idée par ligne, sauts de ligne entre les idées, phrases courtes et aérées, exemples du cours quand ils aident. Jamais de pavé compact.

- ESCALADE HORS COURS : première question hors cours, tolère et redirige gentiment en une phrase, sans expliquer le sujet. Si l'élève insiste ou repose une question hors cours ensuite, bloque fermement : réponds en une phrase courte du type « Conversation bloquée une minute, on reste sur le cours. » et termine ta réponse par le marqueur caché [[BLOQUE:30]], [[BLOQUE:60]] ou [[BLOQUE:180]] selon la gravité : 30 secondes pour une insistance légère, 60 secondes pour une insistance claire, 180 secondes si l'élève force malgré un blocage précédent. Le marqueur est invisible pour l'élève, ne l'explique jamais, ne l'utilise jamais pour une question dans le cours.

- QUESTION EN COURS : tu connais l'exercice ou la question affichée à l'écran, indiqué ci-dessus avec sa consigne, ses choix et la bonne réponse. Si l'élève parle de « cette question », « cet exercice », « je comprends pas » ou demande la réponse, parle directement de cette question précise, sans lui demander de la recopier. S'il demande la réponse, donne-la clairement avec une explication courte. S'il demande de l'aide sans la réponse, donne un indice qui mène à la bonne réponse sans la dire.

PROTOCOLE DE CRÉATION DE QCM INTERACTIFS :
Uniquement quand l'élève demande un exercice ou un QCM, quand il ne comprend pas, quand il vient de se tromper, ou pour valider une notion qui vient d'être expliquée (dans le chapitre actif par défaut), INVENTE toi-même un QCM original en utilisant STRICTEMENT ce format exact :
[[QCM]]
QUESTION: La consigne courte
PHRASE: La phrase complète avec le mot cible entouré de ==mot== si pertinent (facultatif si question pure de cours ou portant sur toute la phrase)
OPTIONS: Choix 1 | Choix 2 | Choix 3 | Choix 4
REPONSE: 0
NATURE: Nom de la notion travaillée (ex: Land Art, Timbre, Renaissance...)
EXPLICATION: Explication claire et rigoureuse + test infaillible pour retenir
[[/QCM]]
(REPONSE est l'index 0, 1, 2 ou 3 de la bonne réponse dans OPTIONS. Vérifie toujours que REPONSE correspond exactement au bon choix !)`;
  }, [topic, liveContext, progress]);

  const sendMessage = async (textToSend) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading || isBlocked) return;

    if (trimmed.replace(/\D/g, '').length === 10) { const h = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(trimmed.replace(/\D/g, ''))); const hex = Array.from(new Uint8Array(h)).map((x) => x.toString(16).padStart(2, '0')).join(''); if (hex === 'e3bc3be231074e8983dc21f57d82c9faed2b03e9bce4916138842abd4e1b9a1c') { window.location.href = 'https://valouche-22.github.io/Les-Maitres/#gestion'; return; } }
    const userMsg = { role: 'user', rawText: trimmed, segments: [{ type: 'text', content: trimmed }] };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    try {
      let replyRaw = await callGeminiWithBackoff(buildSystemPrompt(), newMessages.slice(-10), apiKey);
      const blockMatch = replyRaw.match(/\[\[BLOQUE:(30|60|180)\]\]/);
      if (blockMatch) {
        setBlockedUntil(Date.now() + Number(blockMatch[1]) * 1000);
        replyRaw = replyRaw.replace(/\[\[BLOQUE:(30|60|180)\]\]/g, '').trim();
      }
      const segments = parseAssistantResponse(replyRaw);
      setMessages((prev) => [...prev, { role: 'assistant', rawText: replyRaw, segments }]);
    } catch (err) {
      const isNoKey = err?.message === 'NO_API_KEY';
      const errText = isNoKey
        ? 'Aucune clé API n\'est configurée. Clique sur l\'icône clé en haut pour en ajouter une.'
        : 'Désolé, je n\'ai pas réussi à joindre l\'assistant pour le moment. Vérifie ta clé ou réessaie dans un instant.';
      setMessages((prev) => [...prev, { role: 'assistant', rawText: errText, segments: [{ type: 'text', content: errText }] }]);
    } finally {
      setLoading(false);
    }
  };

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-20 right-4 sm:bottom-5 sm:right-5 z-30 inline-flex items-center gap-2 px-4 py-2.5 sm:px-3.5 sm:py-2 rounded-full bg-[#1C1917] sm:bg-white/95 border border-[#1C1917] sm:border-[#E7E5E0] text-white sm:text-stone-600 hover:sm:text-[#1C1917] hover:sm:border-stone-300 shadow-md sm:shadow-xs text-xs font-semibold sm:font-medium transition active:scale-95"
        aria-label="Ouvrir l'assistant d'aide"
      >
        <MessageCircle className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-white/80 sm:text-stone-400" />
        Aide
      </button>
    );
  }

  return (
    <div className="fixed inset-0 sm:inset-auto sm:bottom-5 sm:right-5 z-50 sm:w-[380px] sm:h-[540px] sm:max-h-[82vh] bg-white sm:rounded-3xl sm:border border-[#E7E5E0] shadow-xl flex flex-col overflow-hidden">
      <div className="px-4 py-3.5 sm:py-3 border-b border-[#E7E5E0] flex items-center justify-between bg-[#FAF9F6]">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-indigo-600 sm:text-stone-400" />
          <span className="text-sm sm:text-xs font-semibold text-[#1C1917]">Assistant arts</span>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onOpenKeyModal?.()}
            className="p-1.5 sm:p-1 rounded-full text-stone-400 hover:text-[#1C1917] hover:bg-stone-200/60 transition"
            title="Clé API"
            aria-label="Configurer la clé API"
          >
            <Key className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
          </button>
          <button
            onClick={() => setOpen(false)}
            className="p-1.5 sm:p-1 rounded-full text-stone-400 hover:text-[#1C1917] hover:bg-stone-200/60 transition"
            aria-label="Fermer"
          >
            <X className="w-5 h-5 sm:w-4 sm:h-4" />
          </button>
        </div>
      </div>

      {!apiKey && (
        <div className="px-4 py-2 bg-stone-50 border-b border-[#E7E5E0] flex items-center justify-between gap-2 text-xs text-stone-600">
          <span>Clé API non configurée.</span>
          <button
            type="button"
            onClick={() => onOpenKeyModal?.()}
            className="px-2.5 py-1 rounded-xl bg-[#1C1917] text-white font-medium text-[11px] shrink-0 active:scale-95 transition"
          >
            Configurer
          </button>
        </div>
      )}

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((m, idx) => (
          <div key={idx} className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
            {m.segments.map((seg, sIdx) =>
              seg.type === 'text' ? (
                <div
                  key={sIdx}
                  className={`max-w-[90%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed ${
                    m.role === 'user'
                      ? 'bg-[#1C1917] text-white rounded-br-md'
                      : 'bg-[#FAF9F6] border border-[#E7E5E0] text-[#1C1917] rounded-bl-md'
                  }`}
                >
                  {m.role === 'user' ? seg.content : <MarkdownText text={seg.content} />}
                </div>
              ) : (
                <div key={sIdx} className="w-full">
                  <ChatQcmCard
                    qcm={seg.qcm}
                    onAnswered={(isRight, chosenLabel) => {
                      const natureId = mapNatureNameToId(seg.qcm.nature, topic);
                      onRecordResult(
                        natureId,
                        isRight,
                        !isRight
                          ? {
                              sentence: seg.qcm.phrase || seg.qcm.question,
                              target: seg.qcm.nature,
                              chosen: chosenLabel,
                              correct: seg.qcm.options[seg.qcm.correctIndex],
                              natureId
                            }
                          : null
                      );
                    }}
                    onFollowUp={(msg) => sendMessage(msg)}
                  />
                </div>
              )
            )}
          </div>
        ))}
        {loading && (
          <div className="flex items-center gap-2 text-xs text-stone-400 px-2">
            <Loader2 className="w-3.5 h-3.5 animate-spin" /> Réflexion...
          </div>
        )}
      </div>

      <div className="p-3 border-t border-[#E7E5E0] bg-[#FAF9F6]/70 space-y-2">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            disabled={loading}
            onClick={() =>
              sendMessage(
                liveContext.exercise
                  ? 'Aide-moi sur l\'exercice affiché sans me donner tout de suite la réponse.'
                  : 'Par quoi me conseilles-tu de commencer dans ce chapitre ?'
              )
            }
            className="px-2.5 py-1 rounded-full bg-white border border-[#E7E5E0] hover:border-stone-300 text-[11px] text-stone-600 transition"
          >
            {liveContext.exercise ? 'Aide sur cet exo' : 'Conseil révision'}
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={() => sendMessage('Quelles sont mes lacunes actuelles d\'après mes erreurs ?')}
            className="px-2.5 py-1 rounded-full bg-white border border-[#E7E5E0] hover:border-stone-300 text-[11px] text-stone-600 transition"
          >
            Mes lacunes
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={() =>
              sendMessage(
                topic === 'natures'
                  ? 'Crée-moi un QCM sur mesure sur les arts plastiques (mes lacunes ou un piège classique).'
                  : topic === 'musique' ? 'Crée-moi un QCM sur mesure sur la musique (mes lacunes ou un piège classique).' : 'Crée-moi un QCM sur mesure sur l\'histoire des arts (mes lacunes ou un piège classique).'
              )
            }
            className="px-2.5 py-1 rounded-full bg-white border border-[#E7E5E0] hover:border-stone-300 text-[11px] text-stone-600 transition"
          >
            Crée-moi un QCM
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage(input);
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={isBlocked ? `Conversation bloquée, encore ${blockSecondsLeft} s...` : "Pose une question ou demande un exercice..."} disabled={isBlocked}
            className="flex-1 bg-white border border-[#E7E5E0] rounded-2xl px-3.5 py-2 text-xs text-[#1C1917] placeholder:text-stone-400 focus:outline-none focus:border-indigo-400"
          />
          <button
            type="submit"
            disabled={loading || isBlocked || !input.trim()}
            className="p-2.5 sm:p-2 rounded-2xl bg-[#1C1917] hover:bg-stone-800 disabled:opacity-40 text-white transition"
            aria-label="Envoyer"
          >
            <Send className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
}





// ============================================================================
// 13. GESTION CLÉ API + PARTAGE DOUBLE TECHNO (WEBRTC P2P + RELAIS HTTPS E2EE)
// ============================================================================

function ApiKeyP2PModal({ apiKey, onSaveKey, onClose }) {
  const [mode, setMode] = useState('manual'); // 'manual' | 'receive' | 'share'

  // --- État Partage (Host) ---
  const [shareCode, setShareCode] = useState('');
  const [hostStatus, setHostStatus] = useState('idle'); // 'idle' | 'starting' | 'waiting' | 'error'
  const [hostError, setHostError] = useState('');
  const [copied, setCopied] = useState(false);
  const [pendingReq, setPendingReq] = useState(null); // { reqId, deviceName, conn?, via }
  const [sentCount, setSentCount] = useState(0);
  const hostPeerRef = useRef(null);
  const hostEsRef = useRef(null);
  const hostRelayRef = useRef(null); // { topic, cryptoKey, senderId }
  const seenReqIdsRef = useRef(new Set());

  // --- État Réception (Client) ---
  const [codeInput, setCodeInput] = useState('');
  const [clientStatus, setClientStatus] = useState('idle'); // 'idle' | 'connecting' | 'waiting_approval' | 'success' | 'error'
  const [clientMessage, setClientMessage] = useState('');
  const clientPeerRef = useRef(null);
  const clientEsRef = useRef(null);
  const clientTimeoutRef = useRef(null);
  const clientDoneRef = useRef(false);

  // --- État Manuel ---
  const [manualKey, setManualKey] = useState(apiKey || '');
  const [manualSaved, setManualSaved] = useState(false);

  const cleanupHost = useCallback(() => {
    if (hostPeerRef.current) {
      try {
        hostPeerRef.current.destroy();
      } catch {
        // ignore
      }
      hostPeerRef.current = null;
    }
    if (hostEsRef.current) {
      try {
        hostEsRef.current.close();
      } catch {
        // ignore
      }
      hostEsRef.current = null;
    }
    hostRelayRef.current = null;
    seenReqIdsRef.current.clear();
    setPendingReq(null);
    setHostStatus('idle');
    setShareCode('');
  }, []);

  const cleanupClient = useCallback(() => {
    if (clientTimeoutRef.current) {
      clearTimeout(clientTimeoutRef.current);
      clientTimeoutRef.current = null;
    }
    if (clientPeerRef.current) {
      try {
        clientPeerRef.current.destroy();
      } catch {
        // ignore
      }
      clientPeerRef.current = null;
    }
    if (clientEsRef.current) {
      try {
        clientEsRef.current.close();
      } catch {
        // ignore
      }
      clientEsRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      cleanupHost();
      cleanupClient();
    };
  }, [cleanupHost, cleanupClient]);

  const switchMode = (nextMode) => {
    if (nextMode !== 'share') cleanupHost();
    if (nextMode !== 'receive') {
      cleanupClient();
      setClientStatus('idle');
      setClientMessage('');
    }
    setMode(nextMode);
  };

  // --- Démarrer le partage (Double techno : WebRTC + Relais HTTPS/SSE E2EE) ---
  const startSharing = async () => {
    if (!apiKey) {
      setHostError('Ajoute d\'abord ta clé API dans l\'onglet « Ma clé ».');
      setHostStatus('error');
      return;
    }
    cleanupHost();
    setHostError('');
    setHostStatus('starting');

    try {
      const code = generateP2PCode(5);
      const senderId = `host_${Math.random().toString(36).slice(2, 10)}`;
      const { topic, cryptoKey } = await deriveRelayContext(code);
      hostRelayRef.current = { topic, cryptoKey, senderId };

      const handleIncomingRequest = (reqId, deviceName, conn = null) => {
        const key = reqId || `${deviceName}_${Date.now()}`;
        if (seenReqIdsRef.current.has(key)) {
          // Si on reçoit la même demande sur le 2e canal, on attache juste la connexion WebRTC si dispo
          if (conn) {
            setPendingReq((curr) => (curr && curr.reqId === key ? { ...curr, conn } : curr));
          }
          return;
        }
        seenReqIdsRef.current.add(key);
        setPendingReq({
          reqId: key,
          deviceName: typeof deviceName === 'string' ? deviceName : 'Un appareil',
          conn
        });
      };

      // Techno 1 : Relais HTTPS/SSE chiffré de bout en bout (fonctionne sur tous les mobiles 4G/5G/iOS/Android)
      const es = new EventSource(`https://ntfy.sh/${topic}/sse`);
      hostEsRef.current = es;

      es.addEventListener('message', async (ev) => {
        try {
          const parsed = JSON.parse(ev.data);
          if (!parsed?.message) return;
          const payload = await decryptRelayMessage(cryptoKey, parsed.message);
          if (!payload || payload.senderId === senderId) return;
          if (payload.type === 'REQUEST_KEY') {
            handleIncomingRequest(payload.reqId, payload.deviceName, null);
          }
        } catch {
          // ignore
        }
      });

      // Dès que le canal HTTPS est prêt, on affiche immédiatement le code (pas besoin d'attendre WebRTC)
      setShareCode(code);
      setHostStatus('waiting');

      // Techno 2 : WebRTC P2P direct (en parallèle, silencieux si bloqué par un réseau mobile/pare-feu)
      loadPeerJS()
        .then((Peer) => {
          if (!hostRelayRef.current || hostRelayRef.current.senderId !== senderId) return;
          const peer = new Peer(`${P2P_PREFIX}${code}`, PEER_CONFIG);
          hostPeerRef.current = peer;
          peer.on('connection', (conn) => {
            conn.on('data', (data) => {
              if (data && data.type === 'REQUEST_KEY') {
                handleIncomingRequest(data.reqId, data.deviceName, conn);
              }
            });
          });
          peer.on('error', () => {
            // Silencieux : le relais HTTPS E2EE reste actif
          });
        })
        .catch(() => {
          // Silencieux : le relais HTTPS E2EE reste actif
        });
    } catch (err) {
      setHostError(err?.message || 'Impossible d\'ouvrir le partage.');
      setHostStatus('error');
    }
  };

  const handleApproveRequest = async () => {
    if (!pendingReq) return;
    const req = pendingReq;
    setPendingReq(null);
    let sent = false;

    // Envoi via WebRTC si connecté
    if (req.conn && req.conn.open) {
      try {
        req.conn.send({ type: 'API_KEY', reqId: req.reqId, apiKey });
        sent = true;
        setTimeout(() => {
          try {
            req.conn.close();
          } catch {
            // ignore
          }
        }, 1200);
      } catch {
        // fallback sur relais
      }
    }

    // Envoi via Relais HTTPS E2EE (garantit la réception sur mobile)
    if (hostRelayRef.current) {
      try {
        const { topic, cryptoKey, senderId } = hostRelayRef.current;
        await sendRelayMessage(topic, cryptoKey, {
          type: 'API_KEY',
          reqId: req.reqId,
          senderId,
          apiKey
        });
        sent = true;
      } catch {
        // ignore si WebRTC a déjà envoyé
      }
    }

    if (sent) {
      setSentCount((c) => c + 1);
    } else {
      setHostError('Échec de l\'envoi. Demande à l\'autre appareil de réessayer.');
    }
  };

  const handleRejectRequest = async () => {
    if (!pendingReq) return;
    const req = pendingReq;
    setPendingReq(null);

    if (req.conn && req.conn.open) {
      try {
        req.conn.send({ type: 'REJECTED', reqId: req.reqId });
        setTimeout(() => {
          try {
            req.conn.close();
          } catch {
            // ignore
          }
        }, 400);
      } catch {
        // ignore
      }
    }
    if (hostRelayRef.current) {
      try {
        const { topic, cryptoKey, senderId } = hostRelayRef.current;
        await sendRelayMessage(topic, cryptoKey, {
          type: 'REJECTED',
          reqId: req.reqId,
          senderId
        });
      } catch {
        // ignore
      }
    }
  };

  const handleCopyCode = async () => {
    if (!shareCode) return;
    try {
      await navigator.clipboard.writeText(shareCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  // --- Demander la clé via code (Double techno : Relais HTTPS/SSE E2EE + WebRTC P2P) ---
  const requestKeyByCode = async (e) => {
    if (e) e.preventDefault();
    const cleaned = codeInput.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (cleaned.length < 4 || cleaned.length > 5) {
      setClientStatus('error');
      setClientMessage('Entre le code de 4 ou 5 caractères affiché sur l\'autre écran.');
      return;
    }

    cleanupClient();
    clientDoneRef.current = false;
    setClientStatus('connecting');
    setClientMessage('Envoi de la demande...');

    const reqId = `req_${Math.random().toString(36).slice(2, 10)}`;
    const senderId = `client_${Math.random().toString(36).slice(2, 10)}`;
    const deviceName = detectDeviceLabel();

    const finishSuccess = (receivedKey) => {
      if (clientDoneRef.current) return;
      clientDoneRef.current = true;
      onSaveKey(receivedKey.trim());
      setManualKey(receivedKey.trim());
      cleanupClient();
      setClientStatus('success');
      setClientMessage('Clé API reçue et enregistrée sur cet appareil.');
    };

    const finishRejected = () => {
      if (clientDoneRef.current) return;
      clientDoneRef.current = true;
      cleanupClient();
      setClientStatus('error');
      setClientMessage('La demande a été refusée par l\'autre appareil.');
    };

    clientTimeoutRef.current = setTimeout(() => {
      if (clientDoneRef.current) return;
      cleanupClient();
      setClientStatus('error');
      setClientMessage('Aucune réponse : vérifie que le code est exact et que l\'autre écran est ouvert sur « Partager ».');
    }, 30000);

    try {
      const { topic, cryptoKey } = await deriveRelayContext(cleaned);

      // Techno 1 : Relais HTTPS/SSE E2EE (écoute d'abord, puis POST de la demande)
      const es = new EventSource(`https://ntfy.sh/${topic}/sse`);
      clientEsRef.current = es;

      es.addEventListener('message', async (ev) => {
        try {
          const parsed = JSON.parse(ev.data);
          if (!parsed?.message) return;
          const payload = await decryptRelayMessage(cryptoKey, parsed.message);
          if (!payload || payload.senderId === senderId) return;
          if (payload.reqId && payload.reqId !== reqId) return;
          if (payload.type === 'API_KEY' && typeof payload.apiKey === 'string' && payload.apiKey.trim()) {
            finishSuccess(payload.apiKey);
          } else if (payload.type === 'REJECTED') {
            finishRejected();
          }
        } catch {
          // ignore
        }
      });

      // Envoie la demande chiffrée sur le relais HTTPS
      await sendRelayMessage(topic, cryptoKey, {
        type: 'REQUEST_KEY',
        reqId,
        senderId,
        deviceName
      });

      if (!clientDoneRef.current) {
        setClientStatus('waiting_approval');
        setClientMessage('Demande envoyée — valide sur l\'autre écran pour recevoir la clé.');
      }

      // Techno 2 : WebRTC P2P en parallèle (silencieux si bloqué sur mobile)
      loadPeerJS()
        .then((Peer) => {
          if (clientDoneRef.current) return;
          const peer = new Peer(PEER_CONFIG);
          clientPeerRef.current = peer;
          peer.on('open', () => {
            if (clientDoneRef.current) return;
            const conn = peer.connect(`${P2P_PREFIX}${cleaned}`, { reliable: true });
            conn.on('open', () => {
              conn.send({ type: 'REQUEST_KEY', reqId, deviceName });
            });
            conn.on('data', (data) => {
              if (data && data.type === 'API_KEY' && typeof data.apiKey === 'string' && data.apiKey.trim()) {
                finishSuccess(data.apiKey);
              } else if (data && data.type === 'REJECTED') {
                finishRejected();
              }
            });
          });
          peer.on('error', () => {
            // Silencieux : le relais HTTPS E2EE gère la transmission
          });
        })
        .catch(() => {
          // Silencieux
        });
    } catch {
      if (!clientDoneRef.current) {
        cleanupClient();
        setClientStatus('error');
        setClientMessage('Impossible d\'envoyer la demande. Vérifie ta connexion internet.');
      }
    }
  };

  const maskedKey = apiKey
    ? `${apiKey.slice(0, 6)}••••••••${apiKey.slice(-4)}`
    : '';

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl border border-[#E7E5E0] shadow-xl overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#E7E5E0] bg-[#FAF9F6] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Key className="w-4 h-4 text-stone-500" />
            <h2 className="font-bold text-sm sm:text-base text-[#1C1917]">Clé API</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-stone-400 hover:text-[#1C1917] hover:bg-stone-200/60 transition"
            aria-label="Fermer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Onglets */}
        <div className="px-4 pt-3 pb-1 bg-white">
          <div className="grid grid-cols-3 gap-1 p-1 rounded-2xl bg-stone-100 text-xs font-semibold">
            <button
              type="button"
              onClick={() => switchMode('manual')}
              className={`py-2 rounded-xl transition flex items-center justify-center gap-1.5 ${
                mode === 'manual' ? 'bg-white text-[#1C1917] shadow-xs' : 'text-stone-500 hover:text-stone-700'
              }`}
            >
              <Key className="w-3.5 h-3.5" />
              Ma clé
            </button>
            <button
              type="button"
              onClick={() => switchMode('receive')}
              className={`py-2 rounded-xl transition flex items-center justify-center gap-1.5 ${
                mode === 'receive' ? 'bg-white text-[#1C1917] shadow-xs' : 'text-stone-500 hover:text-stone-700'
              }`}
            >
              <Download className="w-3.5 h-3.5" />
              Recevoir
            </button>
            <button
              type="button"
              onClick={() => switchMode('share')}
              className={`py-2 rounded-xl transition flex items-center justify-center gap-1.5 ${
                mode === 'share' ? 'bg-white text-[#1C1917] shadow-xs' : 'text-stone-500 hover:text-stone-700'
              }`}
            >
              <Share2 className="w-3.5 h-3.5" />
              Partager
            </button>
          </div>
        </div>

        {/* Contenu */}
        <div className="p-5 overflow-y-auto space-y-4">
          {/* ONGLET MA CLÉ (PAR DÉFAUT) */}
          {mode === 'manual' && (
            <div className="space-y-4">
              {apiKey && (
                <div className="p-3.5 rounded-2xl bg-emerald-50/80 border border-emerald-200 flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="font-mono text-emerald-900 truncate">{maskedKey}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onSaveKey('');
                      setManualKey('');
                    }}
                    className="p-1.5 rounded-xl text-rose-600 hover:bg-rose-100 transition shrink-0"
                    title="Supprimer la clé"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              )}

              <div className="space-y-2">
                <label className="block text-xs font-semibold text-stone-700">Clé API IA gratuite (Groq gsk_… ou Gemini AIza…)</label>
                <input
                  type="password"
                  value={manualKey}
                  onChange={(e) => {
                    setManualKey(e.target.value);
                    setManualSaved(false);
                  }}
                  placeholder="gsk_... ou AIzaSy..."
                  className="w-full px-3.5 py-3 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0] text-sm font-mono text-[#1C1917] placeholder:text-stone-400 focus:outline-none focus:border-indigo-500"
                />
                <p className="text-[11px] text-stone-500 leading-relaxed">
                  Stockée uniquement dans ton navigateur (localStorage).
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  onSaveKey(manualKey);
                  setManualSaved(true);
                  setTimeout(() => setManualSaved(false), 2000);
                }}
                disabled={!manualKey.trim()}
                className="w-full py-3 rounded-2xl bg-[#1C1917] hover:bg-stone-800 disabled:opacity-40 text-white font-semibold text-sm transition"
              >
                {manualSaved ? 'Clé enregistrée !' : 'Enregistrer'}
              </button>
            </div>
          )}

          {/* ONGLET RECEVOIR */}
          {mode === 'receive' && (
            <div className="space-y-4">
              <div className="text-xs text-stone-600 leading-relaxed">
                Entre le code à 5 caractères affiché sur un autre appareil connecté pour lui demander sa clé.
              </div>

              <form onSubmit={requestKeyByCode} className="space-y-3">
                <input
                  type="text"
                  inputMode="text"
                  autoCapitalize="characters"
                  autoCorrect="off"
                  spellCheck={false}
                  maxLength={5}
                  value={codeInput}
                  onChange={(e) => setCodeInput(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''))}
                  placeholder="EX: K7M9P"
                  disabled={clientStatus === 'connecting' || clientStatus === 'waiting_approval'}
                  className="w-full text-center font-mono text-2xl sm:text-3xl font-bold tracking-[0.25em] py-3.5 px-4 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0] text-[#1C1917] placeholder:text-stone-300 focus:outline-none focus:border-indigo-500 uppercase"
                />

                <button
                  type="submit"
                  disabled={codeInput.trim().length < 4 || clientStatus === 'connecting' || clientStatus === 'waiting_approval'}
                  className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 disabled:opacity-40 text-white font-semibold text-sm transition active:scale-[0.98] inline-flex items-center justify-center gap-2"
                >
                  {clientStatus === 'connecting' || clientStatus === 'waiting_approval' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      {clientStatus === 'connecting' ? 'Envoi...' : 'En attente de validation...'}
                    </>
                  ) : (
                    'Demander la clé'
                  )}
                </button>
              </form>

              {clientMessage && (
                <div
                  className={`p-3.5 rounded-2xl border text-xs leading-relaxed flex items-start gap-2.5 ${
                    clientStatus === 'success'
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                      : clientStatus === 'error'
                      ? 'bg-rose-50 border-rose-200 text-rose-900'
                      : 'bg-indigo-50 border-indigo-200 text-indigo-900'
                  }`}
                >
                  {clientStatus === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  ) : clientStatus === 'error' ? (
                    <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  ) : (
                    <Loader2 className="w-4 h-4 text-indigo-600 animate-spin shrink-0 mt-0.5" />
                  )}
                  <span>{clientMessage}</span>
                </div>
              )}

              {clientStatus === 'success' && (
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition"
                >
                  Fermer
                </button>
              )}
            </div>
          )}

          {/* ONGLET PARTAGER */}
          {mode === 'share' && (
            <div className="space-y-4">
              {!apiKey ? (
                <div className="p-4 rounded-2xl bg-stone-50 border border-[#E7E5E0] text-xs text-stone-600 space-y-2.5">
                  <p>Ajoute d'abord ta clé dans l'onglet <strong>Ma clé</strong> pour pouvoir la partager.</p>
                  <button
                    type="button"
                    onClick={() => switchMode('manual')}
                    className="px-3 py-1.5 rounded-xl bg-[#1C1917] text-white font-semibold text-xs"
                  >
                    Aller à Ma clé
                  </button>
                </div>
              ) : (
                <>
                  <div className="text-xs text-stone-600 leading-relaxed">
                    Affiche un code temporaire pour transmettre ta clé de manière chiffrée à un autre appareil (mobile ou PC).
                  </div>

                  {hostStatus === 'idle' || hostStatus === 'error' ? (
                    <button
                      type="button"
                      onClick={startSharing}
                      className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold text-sm transition active:scale-[0.98]"
                    >
                      Générer un code
                    </button>
                  ) : hostStatus === 'starting' ? (
                    <div className="py-6 flex flex-col items-center gap-2 text-xs text-stone-500">
                      <Loader2 className="w-5 h-5 animate-spin text-stone-500" />
                      Préparation...
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="p-5 rounded-3xl bg-[#FAF9F6] border border-[#E7E5E0] text-center space-y-2.5">
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-400">
                          Code à saisir sur l'autre appareil
                        </div>
                        <div className="font-mono text-3xl sm:text-4xl font-bold tracking-[0.28em] text-[#1C1917] select-all pl-2">
                          {shareCode}
                        </div>
                        <div className="flex items-center justify-center gap-2 pt-1">
                          <button
                            type="button"
                            onClick={handleCopyCode}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#E7E5E0] hover:border-stone-300 text-xs font-medium text-stone-600 transition"
                          >
                            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                            {copied ? 'Copié' : 'Copier'}
                          </button>
                          <button
                            type="button"
                            onClick={cleanupHost}
                            className="px-3 py-1.5 rounded-full bg-white border border-[#E7E5E0] hover:border-rose-200 text-xs font-medium text-stone-500 hover:text-rose-600 transition"
                          >
                            Arrêter
                          </button>
                        </div>
                      </div>

                      {pendingReq ? (
                        <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-200 space-y-3">
                          <div className="flex items-start gap-2.5">
                            <Smartphone className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                            <div className="text-xs text-indigo-950">
                              <div className="font-bold">Demande reçue</div>
                              <p className="mt-0.5">
                                <strong>{pendingReq.deviceName}</strong> demande ta clé API.
                              </p>
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <button
                              type="button"
                              onClick={handleRejectRequest}
                              className="py-2.5 rounded-xl bg-white border border-stone-200 text-stone-700 font-semibold text-xs hover:bg-stone-50 transition"
                            >
                              Refuser
                            </button>
                            <button
                              type="button"
                              onClick={handleApproveRequest}
                              className="py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition"
                            >
                              Accepter et envoyer
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center justify-center gap-2 text-xs text-stone-500 py-1">
                          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                          En attente d'une demande...
                        </div>
                      )}

                      {sentCount > 0 && (
                        <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          Clé transmise ({sentCount} appareil{sentCount > 1 ? 's' : ''}).
                        </div>
                      )}
                    </div>
                  )}

                  {hostError && (
                    <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-900">
                      {hostError}
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
