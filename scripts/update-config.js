import fs from 'fs';

const brandConfigPath = './src/config/brands/diamondplay99.js';
let content = fs.readFileSync(brandConfigPath, 'utf8');

// The new data to inject based on the user's prompt
const newData = `    "gamesGrid": {
      "tag": "Explore Lobby",
      "title": "Comprehensive Sportsbook & Live Casino Lobbies",
      "subtitle": "Register Once and Enjoy Various Sports Betting Exchanges and Live Card Rooms",
      "games": [
        {
          "id": "cricket",
          "tag": "Popular",
          "title": "Cricket Exchange",
          "tagline": "Lowest commission, highest odds.",
          "desc": "Bet on the IPL, Test series, ODI, international matches on India's best cricket exchange with lay and back options.",
          "btn": "Get ID to Play"
        },
        {
          "id": "football",
          "tag": "Leagues",
          "title": "Football Betting",
          "tagline": "Global leagues coverage.",
          "desc": "Predict scores and results of all major football leagues such as Premier League, Champions League, and FIFA.",
          "btn": "Get ID to Play"
        },
        {
          "id": "tennis",
          "tag": "Live",
          "title": "Tennis Betting",
          "tagline": "ATP & WTA matches.",
          "desc": "Get live court betting odds on all Grand Slams and ATP Tour events along with detailed game statistics.",
          "btn": "Get ID to Play"
        },
        {
          "id": "casino",
          "tag": "VIP",
          "title": "Live Casino Rooms",
          "tagline": "Real human dealers.",
          "desc": "Play Live Roulette, Baccarat, and Blackjack with full streaming, high stakes, and real-time interaction with dealers.",
          "btn": "Get ID to Play"
        },
        {
          "id": "teen-patti",
          "tag": "Hot",
          "title": "Teen Patti & Card Games",
          "tagline": "Traditional Indian card rooms.",
          "desc": "Compete in live Andar Bahar, Teen Patti, and poker lobbies optimized for mobile gamers with instant credit settlements.",
          "btn": "Get ID to Play"
        },
        {
          "id": "slots",
          "tag": "Jackpot",
          "title": "Online Slot Games",
          "tagline": "High RTP slot reels.",
          "desc": "Spin hundreds of slot machine formats including retro fruit machines, video reels, and jackpot slots.",
          "btn": "Get ID to Play"
        }
      ]
    },
    "features": {
      "tag": "Why Choose Us",
      "title": "Premium Features Designed For You",
      "subtitle": "We offer you a rewarding betting experience on India's best cricket exchange with instant payouts and a safe interactive environment.",
      "list": [
        {
          "title": "Instant Cricket IDs",
          "desc": "Get online cricket exchange and gaming IDs on DiamondPlay99 in under 2 minutes on WhatsApp"
        },
        {
          "title": "15 Min Cashouts",
          "desc": "Directly withdraw funds from your exchange wallet to your bank or UPI account within 10-15 minutes"
        },
        {
          "title": "24x7 WhatsApp Support",
          "desc": "Our representatives are always available to assist you in loading deposits and clearing withdrawal requests"
        },
        {
          "title": "Secure & Private Platform",
          "desc": "All user data, financial records, and encryption are protected in 256-bit SSL encrypted servers"
        },
        {
          "title": "Live Match Betting",
          "desc": "Enjoy interactive back and lay betting odds on all Cricket matches, Football leagues, and Tennis events"
        },
        {
          "title": "100% Trusted Service",
          "desc": "Join the thousands of active Indian punters who use DiamondPlay99 for cricket gaming, online casinos, and Teen Patti."
        }
      ]
    },
    "workflow": {
      "tag": "Simple Workflow",
      "title": "Get Your Online Cricket ID and Play in Minutes",
      "subtitle": "It is effortless to get started on DiamondPlay99. We've optimized our registration and banking procedures to make your gaming life simpler. There are no extra steps to verify your account or lengthy approval processes to fund your exchange wallet",
      "checklist": [
        "Instant account activation within 2 minutes",
        "Wide range of local payment gateways",
        "All withdrawals processed within 15 minutes",
        "End-to-end data encryption"
      ],
      "steps": [
        {
          "num": "01",
          "title": "Request ID",
          "desc": "Send a WhatsApp message to our support desk to register and receive your login instructions"
        },
        {
          "num": "02",
          "title": "Make Deposit",
          "desc": "Fund your wallet using BHIM UPI, PhonePe, Paytm, or net-banking (minimum deposit: ₹500)"
        },
        {
          "num": "03",
          "title": "Start Playing",
          "desc": "Login to the DiamondPlay99 portal, track live scores, and start betting with instant odds"
        },
        {
          "num": "04",
          "title": "Instant Cashout",
          "desc": "Send a WhatsApp request to withdraw your winning balance directly to your bank account"
        }
      ]
    },`;

if (!content.includes('"gamesGrid"')) {
  // Insert before "about": {
  content = content.replace(/(\s*)"about": \{/, "$1" + newData + "$1\"about\": {");
  fs.writeFileSync(brandConfigPath, content);
  console.log("Updated diamondplay99.js with new structured data.");
} else {
  console.log("Data already exists in diamondplay99.js");
}
