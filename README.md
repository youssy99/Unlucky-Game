[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/uNTgnFHD)

# Exam #N: "Gioco della sfortuna"

## Student:  Yadini Youssef

## React Client Application Routes

- Route `/`:
  - Page content: Home page of the web application
  - Purpose: This is the main entry point to the web app, from here, users can:
    - Start a demo game (no login required)
    - Start a normal game (available only for logged-in users)
    - Login (if not already authenticated)
    - View the game rules
- Route `/games/demo`
  - Page content: Demo game page for unregistered users
  - Purpose: Allows unregistered users to play a game limited to a single round
- Route `/games`
  - Page content: Game page for registered users
  - Purpose: Allows registered users to start and play a full game consisting of at least 3 rounds.
- Route `/games/howToPlay`
  - Page content: Instructions page explaining how to play the game
  - Purpose: Displays the game rules to help users understand the game.
- Route `/session`
  - Page content: Login page containing the login form
  - Purpose: Allows users to enter their credentials and authenticate to access their account.
- Route `/profile`
  - Page content: User profile page if the user is logged in; otherwise, redirects the user to the login page.
  - Purpose: Allows logged-in users to view their profile and a history of their completed games. If the user is not logged in, redirects them to the login page.
- Route `*`
  - Page content: Not found page
  - Purpose: Catches all undefined routes and displays a 404 Not Found error page to inform the user that the requested page does not exist.

## API Server

- GET `/api/cards`

  - Description: On success, returns an array of cards in JSON format (see below). Otherwise, returns an error message.
  - Request body: None
  - Response codes:

    - `200 Ok`
      - Successful response with an array of cards.
    - `500 Internal server error`
      - Generic server error.

  - Response body:

  ```
   [
     {
       "idCard": 1,
       "text": "Bad situation example",
       "imageUrl":"https://cdn.unluckygame.com/images/slipped-on-a-banana-peel.png",
       "miseryIndex: 17"
     },
     ...
   ]
  ```

- GET `api/cards/random`

  - Description: On success, returns an array of 3 random cards in JSON format (see below). Otherwise, returns an error message.
  - Request body: None
  - Response codes:

    - `200 Ok`
      - Successful response with an array of cards.
    - `500 Internal server error`
      - Generic server error.

  - Response body:

  ```
   [
     {
       "idCard": 1,
       "text": "Bad situation example",
       "imageUrl":"https://cdn.unluckygame.com/images/slipped-on-a-banana-peel.png",
       "miseryIndex: 17"
     },
     {
       "idCard": 3,
       "text": "Bad situation example 3",
       "imageUrl":"https://cdn.unluckygame.com/images/lost-your-phone.png",
       "miseryIndex: 2"
     },
     {
       "idCard": 8,
       "text": "Bad situation example 8",
       "imageUrl":"https://cdn.unluckygame.com/images/intoxication.png",
       "miseryIndex: 90"
     },
   ]
  ```

- GET `/api/games/user/<idUser>`

  - Description: On success, returns an array of all games played by the user specified by `<idUser>` in JSON format. Otherwise, returns an error message.
  - Request body: None
  - Response codes:

    - `200 Ok`
      - Successful response with an array of games.
    - `404 Not Found`
      - Invalid user ID; no user found with `<idUser>`.
    - `500 Internal server error`
      - Generic server error.

  - Response body:

  ```
   [
     {
       "idGame": 1,
       "idUser": 1,
       "dateTime":"2025-06-20 08:00:00"
     },
     ...
   ]
  ```

- GET `/api/games/<idGame>`

  - Description: On success, returns an array of all cards associated with the game identified by <idGame>, including the round number (if any) and whether each card was won (0 if the card was won, 1 otherwise). Otherwise, returns an error message.
  - Request body: None
  - Response codes:

    - `200 Ok`
      - Successful response with an array of cards.
    - `404 Not Found`
      - Invalid game ID; no game found with `<idGame>`.
    - `500 Internal server error`
      - Generic server error.

  - Response body:

  ```
   [
     {
       "idCard":1,
       "round": NULL,
       "won": 1
     },
     {
       "idCard":2,
       "round": 1,
       "won": 0
     },

     ...
   ]
  ```

- POST `/api/games`

  - Description: On success, create a new game for the user specified by `idUser` in the request body. Otherwise, returns an error message.
  - Request body:

  ```
    {
      "idUser": 2,
      "dateTime": "2025-06-20 09:00:00"
    }
  ```

  - Response codes:

    - `201 Created`
      - Successfully created a new game.
    - `404 Not Found`
      - Invalid user ID; no user found with `idUser`.
    - `422 Unprocessable Entity`
      - Request body is not valid, Validation error
    - `500 Internal server error`
      - Generic server error.

  - Response body: None

- ...

## Database Tables

### Card

| Column      | Type    | Constraints                |
| ----------- | ------- | -------------------------- |
| idCard      | INTEGER | PRIMARY KEY, AUTOINCREMENT |
| text        | TEXT    | NOT NULL                   |
| imageUrl    | TEXT    | NOT NULL                   |
| miseryIndex | INTEGER | NOT NULL                   |

### User

| Column | Type    | Constraints                |
| ------ | ------- | -------------------------- |
| idUser | INTEGER | PRIMARY KEY, AUTOINCREMENT |
| email  | TEXT    | NOT NULL, UNIQUE           |
| hash   | TEXT    | NOT NULL                   |
| salt   | TEXT    | NOT NULL                   |

### Game

| Column   | Type    | Constraints                         |
| -------- | ------- | ----------------------------------- |
| idGame   | INTEGER | PRIMARY KEY, AUTOINCREMENT          |
| idUser   | INTEGER | NOT NULL, FOREIGN KEY(User.idUsers) |
| dateTime | TEXT    | NOT NULL                            |

### GameCard

| Column     | Type    | Constraints                        |
| ---------- | ------- | ---------------------------------- |
| idGameCard | INTEGER | PRIMARY KEY, AUTOINCREMENT         |
| idGame     | INTEGER | NOT NULL, FOREIGN KEY(Game.idGame) |
| idCard     | INTEGER | NOT NULL, FOREIGN KEY(Card.idCard) |
| round      | INTEGER |                                    |
| won        | INTEGER | NOT NULL                           |

## Main React Components

- `ListOfSomething` (in `List.js`): component purpose and main functionality
- `GreatButton` (in `GreatButton.js`): component purpose and main functionality
- ...

(only _main_ components, minor ones may be skipped)

## Screenshot

![Screenshot](./img/screenshot.jpg)

## Users Credentials

- StuffHappen00, password00 (plus any other requested info)
- Youssy99, password00 (plus any other requested info)
