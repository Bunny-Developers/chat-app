# Chat Application

This is a simple chat application built using Node.js, Express, and MongoDB. It allows users to send and receive messages in real-time using WebSocket communication.

## Features

- Real-time messaging using Socket.io
- MongoDB for message storage
- Simple and intuitive user interface

## Project Structure

```
chat-app
├── src
│   ├── server.js                # Entry point of the application
│   ├── config
│   │   └── db.js                # MongoDB connection configuration
│   ├── controllers
│   │   └── chatController.js     # Chat-related operations
│   ├── models
│   │   └── message.js            # Mongoose model for messages
│   ├── routes
│   │   └── chatRoutes.js         # Chat-related routes
│   ├── public
│   │   ├── index.html            # Main HTML file
│   │   ├── styles.css            # Styles for the chat application
│   │   └── client.js             # Client-side JavaScript
│   └── utils
│       └── socket.js             # WebSocket communication setup
├── package.json                  # npm configuration file
├── .env                          # Environment variables
└── README.md                     # Project documentation
```

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd chat-app
   ```

2. Install the dependencies:
   ```
   npm install
   ```

3. Create a `.env` file in the root directory and add your MongoDB connection string:
   ```
   MONGODB_URI=<your_mongodb_connection_string>
   ```

## Usage

1. Start the server:
   ```
   npm start
   ```

2. Open your browser and navigate to `http://localhost:3000` to access the chat application.

## Contributing

Feel free to submit issues or pull requests if you have suggestions or improvements for the project.

## License

This project is licensed under the MIT License.