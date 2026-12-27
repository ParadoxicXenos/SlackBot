import { App } from "@slack/bolt";
import { config } from "dotenv";
const quotes: string[] = [
                        "I create feelings in others that they themselves don't understand.",
                        "Float like a Cadillac, sting like a Beemer.",
                        "I'm in hillbilly hell! My IQ's dropping by the second!",
                        "Focus. Speed. I am speed. One winner, forty-two losers. I eat losers for breakfast.",
                        "Maybe I should have had breakfast? Brekkie could be good for me.",
                        "Speed. Faster than fast, quicker than quick. I am Lightning.",
                        "Oh, I love being me.",
                        "In your dreams, Thunder.",
                        "Oh, right. That makes perfect sense. Turn *right* to go *left*. Yes, thank you! Or should I say No, thank you, because in Opposite World, maybe that really means thank you.",
                        "I'm a precision instrument of speed and aerodynamics.",
                        "Ka-chow!",
                        "Ka-chigga!",
                        "You know, the Rust-eze Medicated Bumper Ointment team ran a great race today. And remember: with a little Rust-eze - and an insane amount of luck - you too can look like me. Ka-chow."
                        ];
 
config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});


(async () => {
    app.event('member_joined_channel', async ({ event, say}) =>{
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`Hello <@${event.user}>!`)
        }
    });
   
   app.event('message', async ({ message, say, client}) =>{
        if (message.channel === process.env.CHANNEL_ID) {
            if (message.subtype === undefined) {
                if (message.text){
                    var msg = message.text;
                    msg = msg.toLowerCase();
                    msg = msg.replace(/[^a-zA-Z0-9]/g, "");
                    if (msg.includes("kachow") == true){
                        await say({
                            text: quotes[Math.floor(Math.random() * quotes.length)],
                            thread_ts: message.thread_ts ?? message.ts,
                        });
                        const response = await client.reactions.add({
                            name: 'lightning-wx',
                            timestamp: message.ts,
                            channel: process.env.CHANNEL_ID,
                        });
                    }
                    if (msg.includes("ram") == true){
                        await say({
                            text: "RAM? Send it to <@U0B0MK8A6JY> pls?",
                            thread_ts: message.thread_ts ?? message.ts,
                        });
                        const response = await client.reactions.add({
                            name: 'ramm',
                            timestamp: message.ts,
                            channel: process.env.CHANNEL_ID,
                        });
                    }
                    if (msg.includes("wam") == true){
                        await say({
                            text: "RAM? Send it to <@U0B0MK8A6JY> pls?",
                            thread_ts: message.thread_ts ?? message.ts,
                        });
                        const response = await client.reactions.add({
                            name: 'ramm',
                            timestamp: message.ts,
                            channel: process.env.CHANNEL_ID,
                        });
                    }
                    if (msg.includes("luke") == true){
                        await say({
                            text: "his old username was frog_job btw!",
                            thread_ts: message.thread_ts ?? message.ts,
                        });
                    }
                    
                }

            }
        }
    });

    await app.start(process.env.PORT || 3000);

    app.logger.info('BOT IS RUNNING BOI')
})()