import Consumer from './consumer.js'

export default async function (configService) {
    const consumer = new Consumer(configService); 

    await consumer.consumeMessages('account.getId', 'account.getId.queue')

    return consumer;
}