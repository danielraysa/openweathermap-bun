import TelegramBot from "node-telegram-bot-api";
import { Client, Databases } from 'appwrite';
import { toWeatherModel } from "./models/WeatherModel";

console.log("Hello via Bun!");

const retrieveWeatherData = async (city: String) => {
    const API_KEY = process.env.API_KEY;
    const queryString = [
      `q=${city}`,
      'lang=id',
      'units=metric',
      `appId=${API_KEY}`
    ];
    const url = `https://api.openweathermap.org/data/2.5/weather?${queryString.join('&')}`;
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error('Failed to fetch weather data');
        }
        return await response.json();
    }
    catch (error) {
        console.error(error);
        return new Response(JSON.stringify({ error: 'Failed to fetch weather data' }), { status: 500, headers: { 'Content-Type': 'application/json' } });
    }
}

const server = Bun.serve({
    development: true,
    port: 3000,
    routes: {
        '/weather': async (req) => {
            const urlObj = new URL(req.url);
            const city = urlObj.searchParams.get('city');
            if (!city) {
                return new Response(JSON.stringify({ error: 'City is required' }), { status: 400, headers: { 'Content-Type': 'application/json' } });
            }
            try {
                const response = await retrieveWeatherData(city);
                const weatherData = toWeatherModel(response);
                const weather = weatherData.weather.at(0);
                return new Response(JSON.stringify(weather?.main), { headers: { 'Content-Type': 'application/json' } });
            } catch (error) {
                console.error(error);
                return new Response(error?.toString(), {status: 500});
            }
        },
    },
    async fetch(req) {
        const path = new URL(req.url).pathname;

        // respond with text/html
        if (path === '/') return new Response('Welcome to Bun!');

        // 404s
        return new Response('Page not found', {status: 404});
    },
});

console.log(`Listening on ${server.url}`);

const bot = new TelegramBot(process.env.TELEGRAM_BOT_TOKEN!, { polling: true });
// const appWrite = new Client();
// appWrite.setEndpoint('https://fra.cloud.appwrite.io/v1').setProject('64536e3aeee9719a5384');

bot.onText(/\/weather (.+)/, async (msg: TelegramBot.Message, match: RegExpExecArray | null) => {
    const chatId = msg.chat.id;
    const city = match ? match[1] : '';
    
    try {
        const response = await retrieveWeatherData(city!);
        const weatherData = toWeatherModel(response);
        const weather = weatherData.weather.at(0);
        bot.sendMessage(chatId, weather!.main);
    } catch (error) {
        console.error(error);
        bot.sendMessage(chatId, error?.toString() || 'An error occurred');
    }
});

bot.on('message', (msg) => {
    const chatId = msg.chat.id;

    // send a message to the chat acknowledging receipt of their message
    bot.sendMessage(chatId, 'Received your message');
});