import amqp from 'amqplib';

export class Producer {
    channel;
    url; 

    constructor(configService) {
        this.url = configService.getEnv().RABBITMQ_URL
        this.exchangeName = configService.getEnv().ACCOUNT_EXCHANGE
    }    

    async createChannel() {
        const connection = await amqp.connect(this.url);
        this.channel = await connection.createChannel();
    }

    async publishMessage(routingKey, message) {
        if(!this.channel) {
            await this.createChannel()
        }

        const messageDetails = JSON.stringify({
            message
        })

        await this.channel.assertExchange(this.exchangeName, "topic")
        await this.channel.publish(this.exchangeName, routingKey, Buffer.from(messageDetails))
    }
}