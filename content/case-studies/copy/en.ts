import type { CaseStudyCopyMap } from "../types";

export const en: CaseStudyCopyMap = {
  "auto-plac-vardar": {
    city: "Skopje",
    countryName: "North Macedonia",
    focus: "German and Austrian used-car imports",
    headline: "Two cars secured in 48 hours. The difference was being the first to write to the seller.",
    hook: "Two promising purchases arranged in the first two days, one from Austria and one from Germany.",
    stat: { value: "48 h", label: "to arrange two purchases" },
    keyResult: "Two vehicles secured within the first two days of using Car Bot.",
    metrics: [
      { value: "2", label: "cars arranged in the first two days" },
      { value: "~2 h", label: "from the seller's reply to a booked viewing" },
      { value: "DE", label: "first message written in German" },
    ],
    challenge: {
      title: "Good cars disappeared before the dealership could react.",
      paragraphs: [
        "Auto Plac Vardar has imported used cars from Germany and Austria for years. The plan is simple: find well-kept cars from private sellers, negotiate a fair price, import them and resell them locally.",
        "Finding cars was never the problem. Getting to them before other dealers was. The owner spent hours on mobile.de and AutoScout24, refreshing searches, checking notifications and writing to sellers by hand.",
        "Even with notifications on, he was always behind. A good BMW or Volkswagen can get dozens of messages in its first hour online. And when you run a dealership, you can't stare at your phone all day.",
      ],
    },
    solution: {
      title: "Car Bot became the dealership's first line of contact.",
      paragraphs: [
        "We set Car Bot up with their brands, mileage limits, budgets and target countries. From then on, it watched their searches on its own and sent the first personal message to each matching seller, in German.",
        "The owner no longer had to be available when a new listing appeared. He got a WhatsApp message only when a seller answered, with the car, the listing and the seller's contact.",
      ],
      steps: [
        "A new listing matches their searches",
        "The bot writes to the seller in German",
        "The seller answers",
        "The owner gets the car and contact on WhatsApp",
      ],
    },
    results: {
      title: "Two cars secured in two days.",
      paragraphs: [
        "The owner still makes every buying decision. He negotiates, checks the cars and arranges transport. What changed is that he no longer competes with hundreds of buyers just to get an answer.",
      ],
      timeline: [
        {
          when: "Day 1",
          text: "A well-kept Volkswagen Passat from a private seller in Austria, at an attractive price. The bot wrote to the seller almost immediately and the seller replied.",
        },
        {
          when: "Day 1, ~2 h later",
          text: "The owner had called the seller, agreed on the next steps and booked a viewing.",
        },
        {
          when: "Day 2",
          text: "A second car, this time from Germany. The conversation had already started before the owner opened the marketplace.",
        },
        { when: "48 h", text: "Two promising purchases arranged." },
      ],
    },
    quote:
      "Before Car Bot, I was constantly checking my phone and trying to be faster than everyone else. Now the first message is already sent while I'm doing something else. I just pick up the conversation when the seller answers. Those first two cars made me understand why this matters.",
    takeaway:
      "You don't need more marketplaces. Sometimes you just need to be first on the ones you already use.",
  },

  "mondo-automobili": {
    city: "Novi Sad",
    countryName: "Serbia",
    focus: "Private sellers and underpriced cars",
    headline: "One Nissan brought enough margin to pay for almost a full year of Car Bot.",
    hook: "A private-seller Nissan, found while the owner stood in his own parking lot.",
    stat: { value: "~€2,500", label: "potential gross margin on one car" },
    keyResult: "About €2,500 in potential gross margin identified on one Nissan.",
    metrics: [
      { value: "~€2,500", label: "potential gross margin, one car" },
      { value: "1", label: "conversation to arrange the purchase" },
      { value: "DE", label: "first message written in the seller's language" },
    ],
    challenge: {
      title: "Finding good cars while running the dealership.",
      paragraphs: [
        "Mondo Automobili buys affordable, reliable used cars from private sellers in Germany. There is no buying department: the owner meets customers, inspects cars, handles paperwork and looks for the next good purchase himself.",
        "He knew some of the best deals don't come from dealers. They come from ordinary people: a family moving abroad, someone upgrading, an owner who just wants to sell quickly. The hard part was reaching them before other buyers did.",
      ],
    },
    solution: {
      title: "A buying assistant that never leaves the marketplace alone.",
      paragraphs: [
        "Car Bot watched selected searches on Kleinanzeigen and mobile.de, set up for specific Nissan models, mileage ranges, years and a maximum price. The owner kept running the dealership instead of checking marketplace apps.",
      ],
      steps: [
        "Watches new listings",
        "Checks each car against his criteria",
        "Spots attractive prices",
        "Sends the first personal message in German",
        "Sends him a WhatsApp message when the seller answers",
      ],
    },
    results: {
      title: "A €2,500 opportunity, found in the dealership parking lot.",
      paragraphs: [
        "One afternoon the owner was outside, helping a customer with another car, when his phone buzzed. Car Bot had found a Nissan from a private seller in a small German town. It matched his filters and the price looked unusually good. The bot had already written to the seller in German, and the seller had answered.",
        "He called the seller straight away and arranged a viewing. After comparing the price with his expected local resale value and costs, he saw about €2,500 in potential gross margin. One car, one conversation, and the subscription suddenly looked very small.",
      ],
    },
    extra: {
      title: "Beyond the Nissan: more opportunities, less manual work.",
      paragraphs: [
        "Car Bot is now part of his daily buying routine. He no longer interrupts customer meetings to check notifications, and he searches private sellers in smaller towns with more confidence, where good deals are easy to miss.",
      ],
    },
    quote:
      "I remember standing in the parking lot when the WhatsApp message came in. The bot had already contacted the seller. I called him immediately and arranged everything. The potential margin on that Nissan was around €2,500. That one purchase made the yearly subscription a very easy decision.",
    takeaway: "One well-sourced car can pay for the whole investment in automated buying.",
  },

  "autoselect-europe": {
    city: "Pristina",
    countryName: "Kosovo",
    focus: "Imports from Germany, Belgium and the Netherlands",
    headline: "More than €10,000 in additional profit in the first month of testing.",
    hook: "German, Dutch and French sellers, each contacted in their own language. No translator needed.",
    stat: { value: "€10,000+", label: "additional profit reported in month one" },
    keyResult: "More than €10,000 in additional profit reported during the first month of testing.",
    metrics: [
      { value: "€10,000+", label: "reported additional profit, month one" },
      { value: "3", label: "seller languages: German, Dutch, French" },
      { value: "3", label: "markets: Germany, Belgium, Netherlands" },
    ],
    challenge: {
      title: "The language barrier was costing deals.",
      paragraphs: [
        "AutoSelect Europe has imported used cars from Western Europe for several years. The business was growing, but one problem kept coming back: the owner doesn't speak German, Dutch or French well enough to approach private sellers comfortably.",
        "Even when they found a great car, writing to the seller meant extra time, translation and sometimes help from someone else. In the used-car market, waiting is expensive. He knew he was losing cars simply because he couldn't react fast enough.",
      ],
    },
    solution: {
      title: "Car Bot removed the language barrier.",
      paragraphs: [
        "During testing, Car Bot watched selected marketplaces in Germany, Belgium and the Netherlands, set up around the dealership's models, mileage, years and price limits. For every matching car, it wrote a personal message in the seller's own language.",
        "Nobody had to translate listings or write introductions by hand. When a seller answered, the owner got a WhatsApp message and took over.",
      ],
      steps: [
        "German sellers got German messages",
        "Dutch sellers got Dutch messages",
        "French-speaking sellers got French messages",
      ],
    },
    results: {
      title: "More opportunities across three markets.",
      paragraphs: [
        "In the first month, AutoSelect Europe reported more than €10,000 in additional profit from cars found and contacted through Car Bot.",
        "The dealership could now approach sellers in markets that used to take a lot of manual work. They also started reaching more private sellers instead of only dealers, which opened a new buying channel and gave them more room to negotiate.",
      ],
    },
    extra: {
      title: "Growing without hiring another buyer.",
      paragraphs: [
        "Before, expanding into more European markets meant more searching, more translating and probably another employee. With Car Bot, the dealership increased its buying activity without building a bigger team. The owner spends his time on judging cars, negotiating, inspections and growing the import business.",
      ],
    },
    quote:
      "Before this, I always felt limited by the countries and languages we could comfortably work with. Now the first conversation happens automatically. I don't need perfect German or Dutch to get the seller's attention. In our first month, the extra profit was already well above what I expected.",
    takeaway:
      "Your next profitable car may be listed in a country whose language you don't speak. That shouldn't stop you from being the first buyer to write.",
  },

  eurodrive: {
    city: "Tirana",
    countryName: "Albania",
    focus: "Multi-brand imports from Germany, Italy and Austria",
    headline: "From waiting on marketplace notifications to competing for the best deals in Europe.",
    hook: "The team stopped asking who saw a listing and started asking which cars are worth buying.",
    stat: { value: "3", label: "countries covered without adding staff" },
    keyResult: "A completely different way of sourcing cars.",
    metrics: [
      { value: "3", label: "countries: Germany, Italy, Austria" },
      { value: "0", label: "extra people needed to watch marketplaces" },
      { value: "2", label: "seller languages: German, Italian" },
    ],
    shift: { before: "Did anyone see this listing?", after: "Is this car worth buying?" },
    challenge: {
      title: "Too many opportunities, too little time.",
      paragraphs: [
        "EuroDrive is a busy independent dealership importing from several European countries. The owner and his buyers look for a wide range of cars: Volkswagen, Audi, BMW, Mercedes-Benz and selected Italian models.",
        "They had notifications, spreadsheets, saved searches and several people checking listings by hand. But the process had one big weakness: they were always reacting. A car appeared, someone got a notification, someone else checked the price, and eventually somebody wrote to the seller. By then the car was often gone.",
      ],
    },
    solution: {
      title: "Car sourcing became an automated buying operation.",
      paragraphs: [
        "The team set up separate searches for different car types, budgets and countries. Car Bot watched their marketplaces non-stop and checked every new listing against their preferences.",
        "When a good car appeared, Car Bot sent a personal first message in the seller's language. The team got a WhatsApp message when the seller answered and took over the conversation straight away.",
      ],
    },
    results: {
      title: "More conversations and better buying decisions.",
      paragraphs: [
        "The biggest difference wasn't the number of messages sent. It was the quality and timing of the opportunities reaching the team. EuroDrive could look at more listings without more people watching marketplaces.",
        "The quick price checks helped them focus on cars worth a closer look. Before buying, they compared resale value, transport costs and expected margin. They became more selective while reaching more sellers, and more comfortable buying across borders because language no longer slowed down the first contact.",
      ],
    },
    extra: {
      title: "From manual sourcing to a repeatable system.",
      paragraphs: [
        "Car Bot became part of EuroDrive's buying setup. The owner defines what the dealership wants to buy and lets the bot handle the repetitive first contact. His team keeps the important decisions: negotiating, inspecting and buying.",
      ],
    },
    quote:
      "Honestly, the biggest change is that we're no longer wondering whether we were fast enough. We have a system working in the background that contacts sellers and brings real conversations to us. We choose which opportunities deserve our attention instead of spending the whole day searching.",
    takeaway:
      "More opportunities don't have to mean more work. With the right automation they mean more choice, better margins and a dealership that can grow.",
  },

  "braca-motors": {
    city: "Banja Luka",
    countryName: "Bosnia and Herzegovina",
    focus: "German and Austrian imports",
    headline: "A €1,000-a-month manual sourcing job, replaced by a buying operation that runs 24/7.",
    hook: "Listings posted overnight no longer wait for the next shift.",
    stat: { value: "24/7", label: "marketplace coverage, no extra shift" },
    keyResult: "Less manual sourcing work and no more limits of a single working shift.",
    metrics: [
      { value: "€1,000", label: "monthly cost of manual sourcing before" },
      { value: "24/7", label: "coverage, nights and weekends included" },
      { value: "0", label: "extra shifts added" },
    ],
    challenge: {
      title: "Paying someone for a job that never really ends.",
      paragraphs: [
        "Braća Motors had a full-time buying assistant whose main job was finding interesting cars on European marketplaces: checking listings, keeping spreadsheets, comparing prices, writing to sellers and following up. The position cost about €1,000 a month.",
        "He did a good job, but he was human. He worked set hours, needed breaks and couldn't watch marketplaces around the clock. A great car could appear late at night or early in the morning, and by the time he was back at work, other buyers had already written. The dealership was paying for manual monitoring and still missing cars.",
      ],
    },
    solution: {
      title: "Car Bot took over the repetitive part of buying.",
      paragraphs: [
        "After testing Car Bot, the owner decided to automate the first step of sourcing. We set up the dealership's searches, budgets and seller criteria, and the bot started watching their marketplaces non-stop.",
        "It finds relevant cars, checks them against the dealership's requirements and sends the first personal message to private sellers in their own language. When a seller answers, the owner gets a WhatsApp message with everything he needs to take over.",
      ],
    },
    results: {
      title: "A buying operation that doesn't clock out.",
      paragraphs: [
        "The biggest difference came outside business hours. Listings posted overnight used to wait for the next shift. Now Car Bot finds them and writes to the seller without waiting for the next working day.",
        "The buying process also became more organised. Instead of spreadsheets and tracking who had been contacted, the owner focuses on real conversations and buying decisions. The bot didn't replace human judgement. It removed the repetitive work that kept the team from using its time well.",
      ],
    },
    extra: {
      title: "A different way to think about hiring.",
      paragraphs: [
        "For Braća Motors, the main benefit wasn't only saving the monthly cost of manual sourcing. It was round-the-clock marketplace coverage without adding a shift or more work for the existing team. The owner says it saves him a lot of time every week and lets the dealership go after cars it used to miss.",
      ],
    },
    quote:
      "I was paying around €1,000 every month for someone to search, update spreadsheets and contact sellers. Even then, we were missing cars posted overnight. Car Bot doesn't need a shift, doesn't take breaks and doesn't forget to contact anyone. My team now spends its time talking to sellers and buying cars instead of searching for them.",
    takeaway:
      "Don't pay people to spend the whole day on repetitive work that can be automated. Let your team focus on the decisions that make money.",
  },

  "auto-centar-petro": {
    city: "Niš",
    countryName: "Serbia",
    focus: "Underpriced German cars from private sellers",
    headline: "20+ marketplace notifications in one afternoon. Not one opportunity left to chase.",
    hook: "Two underpriced cars were gone before he opened the app. That changed how he buys.",
    stat: { value: "20+", label: "notifications in one afternoon, zero cars" },
    keyResult: "From notification-based sourcing to automatic first contact.",
    metrics: [
      { value: "20+", label: "notifications in one busy afternoon" },
      { value: "2", label: "underpriced cars already gone" },
      { value: "1st", label: "to write to the seller, now automatic" },
    ],
    shift: { before: "Being informed", after: "Being first" },
    challenge: {
      title: "A notification doesn't mean you get the car.",
      paragraphs: [
        "Auto Centar Petro had used mobile.de for years, with several saved searches and phone notifications for every matching car. He thought it was a good system. Then one afternoon changed his mind.",
        "Busy with his other business, he couldn't check his phone. When he finally opened mobile.de, there were more than 20 new notifications. Two cars stood out, priced well below what similar cars usually cost. But he was already too late: one had hundreds of views, the other a pile of inquiries. He didn't even send a message. Two potentially profitable purchases were gone before he could start negotiating.",
      ],
    },
    solution: {
      title: "The first message now goes out on its own.",
      paragraphs: [
        "That afternoon made him question his whole buying process. He was getting information about cars, but so was everyone else. A notification 30 minutes after a listing went live wasn't enough when other buyers had already written. He needed something that does more than alert him. That's when he found Car Bot.",
      ],
      steps: [
        "Finds the new listing",
        "Checks it against the dealership's filters",
        "Runs a quick price check",
        "Prepares a personal first message",
        "Writes to the seller in their own language",
        "Sends the owner a WhatsApp message when the seller answers",
      ],
    },
    results: {
      title: "From passive notifications to active buying.",
      paragraphs: [
        "The difference was immediate. Whether he was with customers, driving or doing paperwork, the first contact was already done. Car Bot became the first step of his buying process: he follows more opportunities without spending more hours on marketplaces.",
        "Most importantly, he no longer fights for a seller's attention after everyone else has written. He gets real replies, seller contacts and conversations he can take over while they still matter. He's also more confident going after private sellers across Germany and Austria.",
      ],
    },
    quote:
      "I used to think marketplace notifications were enough. After missing those two cars, I realised that being informed isn't the same as being first. I don't need another notification telling me a good car is available. I need someone to contact the seller immediately. That's exactly what changed with Car Bot.",
    takeaway:
      "The best car deals don't wait for you to finish your workday. Your buying process shouldn't either.",
  },
};
