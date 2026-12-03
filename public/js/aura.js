
const AURA = {
  name: "AURA",
  version: "1.0",

  respond(question) {
    const q = question.toLowerCase().trim();

    if (q.includes("bonjour") || q.includes("salut")) {
      return "Bonjour ! Je suis AURA, ton assistant. Comment puis-je t'aider ?";
    }
    if (q.includes("ton nom") || q.includes("qui es-tu")) {
      return "Je suis AURA, David le Roi de l'IA !";
    }

    if (q.includes("heure")) {
      return "Je peux bientôt intégrer une fonction pour donner l'heure actuelle.";
    }

    if (q.includes("aide")) {
      return "Je peux t'aider à préparer des textes, apprendre, programmer et réfléchir à des idées.";
    }

    return "J'ai bien reçu ta question : " + question +
      "\nJe suis encore en mode démonstration. Mon moteur d'intelligence artificielle sera connecté dans une prochaine étape.";
  }
};

window.AURA = AURA;
