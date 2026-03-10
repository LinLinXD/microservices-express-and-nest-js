import amqp from 'amqplib';

export default class Consumer {
  channel;
  connection;
  url;
  exchangeName;

  constructor(configService) {
    this.url = configService.getEnv().RABBITMQ_URL;
    this.exchangeName = configService.getEnv().ACCOUNT_EXCHANGE;
  }

  async createChannel() {
    this.connection = await amqp.connect(this.url);
    this.channel = await this.connection.createChannel();
  }

  async consumeMessages(routingKey, queueName) {
    if (!this.channel) await this.createChannel();

    await this.channel.assertExchange(this.exchangeName, 'topic')

    const q = await this.channel.assertQueue(queueName);

    await this.channel.bindQueue(q.queue, this.exchangeName, routingKey);

    await this.channel.consume(q.queue, (msg) => {
      if (!msg) return;

      try {
        const data = JSON.parse(msg.content.toString('utf8'));
        console.log('📩', routingKey, data);
        this.channel.ack(msg);
      } catch (e) {
        this.channel.nack(msg, false, false);
      }
    });
  }
}