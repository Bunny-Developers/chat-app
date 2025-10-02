const socketIO = require('socket.io');

const setupSocket = (server) => {
    const io = socketIO(server);

    io.on('connection', (socket) => {
        console.log('A user connected');

        socket.on('disconnect', () => {
            console.log('User disconnected');
        });

        socket.on('sendMessage', (message) => {
            io.emit('receiveMessage', message);
        });
    });
};

module.exports = setupSocket;