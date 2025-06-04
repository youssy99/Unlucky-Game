import dayjs from "dayjs";

function Card(id, text, imageUrl, miseryIndex) {
  this.id = id;
  this.text = text;
  this.imageUrl = imageUrl;
  this.miseryIndex = miseryIndex;

  this.toString = () => {
    return `Card: ${this.text} with misery index ${this.miseryIndex} and image ${this.imageUrl}`;
  };
}

function Game(idGame, idUser, dateTime) {
  this.idGame = idGame; //UNIVOCA
  this.idUser = idUser; //UNIVOCA
  this.dateTime = dayjs(dateTime).format("YYYY-MM-DD HH:mm:ss"); // Formatted date-time

  this.toString = () => {
    return `Game ID: ${this.idGame}, User ID: ${this.idUser}, Date-Time: ${this.dateTime}`;
  };
}

function User(email) {
  this.email = email; //UNIVOCA 
  this.toString = () => {
    return `email: ${this.email}`;
  };
}

export { Card,Game, User };
