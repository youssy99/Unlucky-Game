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

function User(email) {
  this.email = email; //UNIVOCA 
  this.toString = () => {
    return `email: ${this.email}`;
  };
}

export { Card, User };
