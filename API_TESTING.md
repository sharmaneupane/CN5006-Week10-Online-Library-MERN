# REST API testing

The backend runs on `http://localhost:5001` by default. Start MongoDB and the backend before testing these requests.

## Check the server and database

```bash
curl http://localhost:5001/health
```

Expected response when MongoDB is connected:

```json
{
  "status": "ok",
  "database": "connected"
}
```

## Add a book

```bash
curl -X POST http://localhost:5001/addbooks \
  -H "Content-Type: application/json" \
  -d '{"booktitle":"Introduction to Programming","PubYear":2024,"author":"A. Student","Topic":"Programming","formate":"Hard Copy"}'
```

The response includes the saved book and its MongoDB `_id`.

## Display all books

```bash
curl http://localhost:5001/allbooks
```

## Display one book

Replace `BOOK_ID` with the `_id` returned when adding a book:

```bash
curl http://localhost:5001/getbook/BOOK_ID
```

## Update a book

Replace `BOOK_ID` with a real MongoDB `_id`:

```bash
curl -X POST http://localhost:5001/updatebook/BOOK_ID \
  -H "Content-Type: application/json" \
  -d '{"booktitle":"Introduction to Programming - Second Edition","PubYear":2025,"author":"A. Student","Topic":"Programming","formate":"Electronic Copy"}'
```

## Delete a book

Replace `BOOK_ID` with a real MongoDB `_id`:

```bash
curl -X POST http://localhost:5001/deleteBook/BOOK_ID
```

The update and delete methods are POST because that is how they are specified in the supplied tutorial.
