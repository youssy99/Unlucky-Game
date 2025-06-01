[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/uNTgnFHD)

# Exam #N: "Gioco della sfortuna"

## Student:  Yadini Youssef

## React Client Application Routes

- Route `/`: page content and purpose
- Route `/something/:param`: page content and purpose, param specification
- ...

## API Server

- GET `/api/cards`

  - Description: in case of success, returns an array of cards in JSON format (see below), otherwise it returns an error message.
  - Request body: no
  - Response codes:

    - `200 OK` (success)
    - `500 Internal server error` (generic error)

  - Response body:

  ```
   [
     {
       "IdCard": 1,
       "Text": "Bad situation example",
       "ImageUrl":"https://cdn.unluckygame.com/images/slipped-on-a-banana-peel.png",
       "MiseryIndex: 17"
     },
     ...
   ]
  ```

- GET `/api/something`
  - request parameters
  - response body content
- POST `/api/something`
  - request parameters and request body content
  - response body content
- ...

## Database Tables

### Card

| Column      | Type    | Constraints                |
| ----------- | ------- | -------------------------- |
| IdCard      | INTEGER | PRIMARY KEY, AUTOINCREMENT |
| Text        | TEXT    | NOT NULL                   |
| ImageUrl    | TEXT    | NOT NULL                   |
| MiseryIndex | INTEGER | NOT NULL                   |

### User

| Column | Type    | Constraints                |
| ------ | ------- | -------------------------- |
| IdUser | INTEGER | PRIMARY KEY, AUTOINCREMENT |
| Email  | TEXT    | NOT NULL, UNIQUE           |
| Hash   | TEXT    | NOT NULL                   |
| Salt   | TEXT    | NOT NULL                   |

### Game

| Column | Type    | Constraints                         |
| ------ | ------- | ----------------------------------- |
| IdGame | INTEGER | PRIMARY KEY, AUTOINCREMENT          |
| IdUser | INTEGER | NOT NULL, FOREIGN KEY(User.IdUsers) |
| Date   | TEXT    | NOT NULL                            |

### GameCards

| Column     | Type    | Constraints                        |
| ---------- | ------- | ---------------------------------- |
| IdGameCard | INTEGER | PRIMARY KEY, AUTOINCREMENT         |
| IdGame     | INTEGER | NOT NULL, FOREIGN KEY(Game.IdGame) |
| IdCard     | INTEGER | NOT NULL, FOREIGN KEY(Card.IdCard) |
| Round      | INTEGER |                                    |
| Won        | INTEGER | NOT NULL                           |

## Main React Components

- `ListOfSomething` (in `List.js`): component purpose and main functionality
- `GreatButton` (in `GreatButton.js`): component purpose and main functionality
- ...

(only _main_ components, minor ones may be skipped)

## Screenshot

![Screenshot](./img/screenshot.jpg)

## Users Credentials

- username, password (plus any other requested info)
- username, password (plus any other requested info)
