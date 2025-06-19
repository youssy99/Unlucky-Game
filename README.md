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
- Route `/howToPlay`
  - Page content: Instructions page explaining how to play the game
  - Purpose: Displays the game rules to help users understand the game.
- Route `/login`
  - Page content: Login page containing the login form
  - Purpose: Allows users to enter their credentials and authenticate to access their account.
- Route `/profile`
  - Page content: User profile page if the user is logged in; otherwise, redirects the user to the login page.
  - Purpose: Allows logged-in users to view their profile and a history of their completed games. If the user is not logged in, redirects them to the login page.
- Route `*`
  - Page content: Not found page
  - Purpose: Catches all undefined routes and displays a 404 Not Found error page to inform the user that the requested page does not exist.

## API Server

- GET `api/cards/random3Cards`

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

  - POST `api/cards/random`

  - Description: On success, returns a single card in JSON format (see below). Otherwise, returns an error message.
  - Request body:

  ```
  {
    "exclude": [1, 5, 7]
  }
  ```

  - Response codes:

    - `200 Ok`
      - Successful response with a single card.
    - `500 Internal server error`
      - Generic server error.

  - Response body:

  ```
     {
       "idCard": 1,
       "text": "Bad situation example",
       "imageUrl":"https://cdn.unluckygame.com/images/slipped-on-a-banana-peel.png",
       "miseryIndex: 17"
     }
  ```

- GET `/api/cards/<idCard>`

  - Description: On success, returns the misery index about card JSON format (see below). Otherwise, returns an error message.
  - Request body: None
  - Response codes:

    - `200 Ok`
      - Successful response with the misery index of a card.
    - `400 Time expired`
      - Time elapsed since the card was assigned to the round
    - `404 Card not found`
      - No card found with ID: `idCard`
    - `500 Internal server error`
      - Generic server error.

  - Response body:

  ```
     {
       "miseryIndex: 17"
     }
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
       "dateTime":"2025-06-20 08:00:00",
       "wonGame": 1
     },
     ...
   ]
  ```

- POST `/api/games`

  - Description: On success, creates a new game and returns its unique `idGame`. Otherwise, returns an error message.
  - Request body:

    ```
    {
      "idUser": 2,
      "dateTime": "2025-06-20 09:00:00"
    }
    ```

  - Response codes:

    - `201 Created`
      - New game created successfully.
    - `403 Wrong user`
      - The idUser received in the body does not match the idUser of the currently logged-in user.
    - `422 Unprocessable Entity`
      - Request body is not valid, Validation error
    - `503 Internal server error`
      - Generic server error.

  - Response body: None

- PATCH `/api/games/<idGame>`

  - Description: Updates the result (`won`) of an existing game identified by `idGame`. On success, returns no content. Otherwise, returns an error message.
  - Request body:

    ```
    {
    "idUser": 2,
    "won": 1
    }
    ```

  - Response codes:

    - `204`
      - Game updated successfully
    - `403 Wrong user`
      - The idUser received in the body does not match the idUser of the currently logged-in user.
    - `422 Unprocessable Entity`
      - Request body is not valid, Validation error
    - `503 Internal server error`
      - Generic server error.

  - Response body: None

- POST `/api/games/<idGame>/cards`

  - Description: Adds a new card to the game identified by `idGame`, if the logged-in user matches the idUser in the request body. Otherwise, returns an error message.
  - Request body:

  ```
    {
  "idUser": 2,
  "idCard": 42,
  "round": 1,
  "won": 0
  }
  ```

  - Response codes:

    - `201 Created`
      - Card added successfully
    - `403 Wrong user`
      - The idUser received in the body does not match the idUser of the currently logged-in user.
    - `422 Unprocessable Entity`
      - Request body is not valid, Validation error
    - `500 Internal server error`
      - Generic server error.

- Response body:

```
{
  "id": <newCardId>
}
```

- POST `/api/sessions`

  - Description: Authenticates the user using local strategy. If authentication succeeds, returns the user's information.
  - Request body:

  ```
  {
  "username": "Youssy99",
  "password": "password00"
  }
  ```

  - Response codes:

    - `201 Created`
      - Login successful, user authenticated.
    - `401 Unauthorized`
      - Authentication failed (invalid credentials).

- Response body:

```
{
  "id": 1,
  "username":"Youssy99"
}
```

- GET `/api/sessions/current`

  - Description:Returns information about the currently authenticated user, if any.
  - Request body: None
  - Response codes:

    - `200 Ok`
      - Successful response with an array of games.
    - `401 Unauthorized`
      - Authentication failed (invalid credentials).

  - Response body:

  ```
     {
       "idUser": 1,
       "username": "Youssy99"
     }
  ```

- DELETE `/api/sessions/current`

  - Description: Logs out the currently authenticated user and ends the session.
  - Request body: None
  - Response codes:

    - `200 Ok`
      - Logout successful.

  - Response body: None
  ```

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
| wonGame  | INTEGER |                                     |

### GameCard

| Column     | Type    | Constraints                        |
| ---------- | ------- | ---------------------------------- |
| idGameCard | INTEGER | PRIMARY KEY, AUTOINCREMENT         |
| idGame     | INTEGER | NOT NULL, FOREIGN KEY(Game.idGame) |
| idCard     | INTEGER | NOT NULL, FOREIGN KEY(Card.idCard) |
| round      | INTEGER |                                    |
| won        | INTEGER | NOT NULL                           |

## Main React Components

- `GameContent` (in `GameContent.jsx`): is the component responsible for managing the entire game flow — from creating a new game to requesting a card for each new round.
- `GameTable` (in `GameTable.jsx`): is the component responsible for retrieving game data and organizing it for display in a table format.
- `GuideComponent` (in `GuideComponent.jsx`): is responsible for rendering the game rules.
- `LoginForm` (in `AuthComponent.jsx`): handles the authentication logic, specifically user login, including input validation and login request handling.
- `LogoutButton` (in `AuthComponent.jsx`): Manages user logout by triggering the appropriate logout request.
- `MainContent` (in `MainContent.jsx`): serves as the homepage, presenting the user with an overview of available actions and navigation options.
- `StuffCard` (in `StuffCard.jsx`): is responsible for displaying individual cards using a visual layout that resembles the original game design.
- `Timer` (in `Timer.jsx`): manages the time available to the user during each game round.

(only _main_ components, minor ones may be skipped)

## Screenshot

![alt text](/screenshots/image.png)
![alt text](/screenshots/image-2.png)
![alt text](/screenshots/image-3.png)
![alt text](/screenshots/image-4.png)
![alt text](/screenshots/image-5.png)
![alt text](/screenshots/image-6.png)
![alt text](/screenshots/image-7.png)
![alt text](/screenshots/image-8.png)
![alt text](/screenshots/image-9.png)

## Users Credentials

- StuffHappen00, password00 (No games played)
- Youssy99, password00 (User that has already played 2 games)
