class ChatController {
    constructor(MessageModel) {
        this.MessageModel = MessageModel;
    }

    async sendMessage(req, res) {
        try {
            const { sender, content } = req.body;
            const newMessage = new this.MessageModel({ sender, content });
            await newMessage.save();
            res.status(201).json(newMessage);
        } catch (error) {
            res.status(500).json({ message: 'Error sending message', error });
        }
    }

    async getMessages(req, res) {
        try {
            const messages = await this.MessageModel.find().sort({ createdAt: -1 });
            res.status(200).json(messages);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving messages', error });
        }
    }
}

export default ChatController;