"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from 'next/image';

const timelineData = [
  {
    month: "January 2025",
    title: "Where it all began",
    description: "This was the day when I fell for you. The excitement, the butterflies, the magic. I still remember our first conversation. This picture captures that moment. I still smile when I see it.",
    images: ["/images/january/img1.jpg"],
  },
  {
    month: "February 2025",
    title: "Deepening Roots",
    description: "The late night talks and realizing that this was something truly special. My heart felt lighter with you. Distance made our bond stronger, and every moment we shared felt like a beautiful secret. The iconic dialogue 'You know na, I like u?!', tui janis na amar hearbeat koto tez chilo tokhon. These pictures of us living our own lives. Meghalaya phase was unforgettable. You are the one who saved me from my loneliness.",
    images: ["/images/february/img1.jpg", "/images/february/img2.jpeg", "/images/february/img3.jpg", "/images/february/img4.jpeg" , "/images/february/img5.jpeg"],
  },
  {
    month: "March 2025",
    title: "Getting closer",
    description: "We met as a couple this time, In real life. I still remember when i first saw you in the Howrah Railway Station,That was the day I realized I wanted to be with you forever, Tui janis, ami just vablam eto shundor meye amar gf ki kore hote pare, You were just fucking Beautiful. This month made things real. Do you remember our Digah trip? Ofcourse you do love! These pictures capture the joy and warmth of that day.I still cannot believe how lucky I am to have you.",
    images: ["/images/march/img1.jpg", "/images/march/img2.jpg", "/images/march/img3.jpg", "/images/march/img4.jpg", "/images/march/img5.jpg", "/images/march/img6.jpeg"],
  },
  {
    month: "April 2025",
    title: "When life got busy",
    description: "This was the month where we were really busy with our lives but we still made time for each other. Every moment with you felt like a cherished gift. These pictures remind me of the little adventures we had together, and how every day with you felt special. You got your first job this month. I am so proud of you. Keep shining my love. I was busy with my college works but you always supported me. Our VCs became our daily dose of happiness.",
    images: ["/images/april/img1.jpg", "/images/april/img2.jpeg"],
  },
  {
    month: "May 2025",
    title: "Where we created memories",
    description: "This was the month was a bit busy too but we made sure to create beautiful memories together. From our cozy movie nights to our deep talks of knowing each other, every moment felt magical because I was with you. These pictures capture the essence of our life in a long-distance relationship. I cherish every second we spent together. This was the time we just knew we were meant to be.We were and are each other's home, strength, everything.",
    images: ["/images/may/img1.jpg", "/images/may/img2.jpeg", "/images/may/img3.jpeg"],
  },
  {
    month: "June 2025",
    title: "A month to remember",
    description: "Oh june the beautiful month of june. This was the month where we finally met after a long time. The excitement of seeing you again was uffff. Every moment felt like a dream come true. These pictures capture the joy and warmth of our reunion. The day you proposed to me was the most magical moment of my life. Tui janis na, amar chokh theke koto khushi'r jol ber hochiilo jokhon tui amake prothom bar 'I LOVE YOU?' boli, I was shocked,ami jantam na ki kore react korbo but ami eta jantam ki ami tomake onek bhalobashi. We Went to water park, we had so much fun. I will cherish these memories forever. We had our first breakfast date too. I still remember the weather, koto vlo chilo right?  I love you so much my bby ❤️. I still remember you came to drop me off at the station, that was the hardest part of the day. But I knew we will meet again soon.",
    images: ["/images/june/img1.jpg", "/images/june/img2.jpg", "/images/june/img3.jpg", "/images/june/img4.jpg", "/images/june/img5.jpg",   "/images/june/img6.jpg", "/images/june/img7.jpg", "/images/june/img8.jpg"],
  },
  {
    month: "July 2025",
    title: "Where distance felt harder, mistakes were made",
    description: "This was the month was the month when distance felt harder than ever. Missing you was a constant ache in my heart. I was home and it was tough for me to contact you, I still know it was my fault i never realized how important communication was for us. But you were patient with me, understanding and supportive.  Tui janis na, ami koto besi miss kortam tomake. Koto raat ami tomar sathe kotha bolte chai but bolte partam na. But you never blamed me, you were always there for me. Thank you for being my strength during that time. We had a big fight but This picture was time time i came back and met you, we can see how happy we were. That day I promised myself ki kuch bhi ho jaye tujhe toh happy rakhna hi hai. I love you so much my choto penguin ❤️",
    images: ["/images/july/img1.jpg"],
  },
  {
    month: "August 2025",
    title: "A month full of happiness",
    description: "Omg August was one of the best month of my life because I got to spend so much time with you. From our Bidhannagar station e amake nite aai to not leaving each others hand. These pictures capture the essence of our time together. I cherish every second we spent together.All thanks to papa to come to kolkata we were  able to spend so much quality time together. Eco park experience and meeting pooja di, and visiting your home without no one knowing, Adventure toh korlam onek right. Ami tomake onek bhalobashi❤️",
    images: ["/images/august/img1.jpg", "/images/august/img2.jpg", "/images/august/img3.jpg",   "/images/august/img4.jpg", "/images/august/img5.jpg"],
  },
  {
    month: "September 2025",
    title: "A month full of adventures",
    description: "September your birthday month. Remember i can for your birthday. You always wanted me to come na. First day was great, but the next day was full of adventures. From the flood in the city , to amake haldia taratari jete hobe amr Infosys er exam aache,to getiing into an accident and raising your heatbeat. That day was so stressful yet so memorable. Ami kokhono bhulbo na koto besi stress chilo amader dujoner. But in the end we made it through together. These pictures capture the essence of our adventurous month. I cherish every second we spent together. Happy birthday again my love. I again came to meet you,and your parents had invited me for lunch after two days, Hope they liked me hehe. We also went to Pandal hoping for the first time which was my dream to be doing this with someone whom i can call mine forever. I love you so much ❤️",
    images: ["/images/september/img1.jpg", "/images/september/img2.jpg"],
  },
  {
    month: "October 2025",
    title: "Enjoying our lives in different cities",
    description: "Durga puja month. This was the month where we were in different cities but we made sure to celebrate durga puja together. From our video calls to sharing pictures of the pandals we visited, every moment felt special because I was with you in spirit. These pictures capture the essence of our durga puja celebrations. I cherish every second we spent together virtually. Amra alda chilam but onek happy chilm ..... onek time ditam du jon ke onek vlo besechilm, from Our video calls to sharing and talking about our lives ❤️",
    images: ["/images/october/img1.jpeg", "/images/october/img2.jpeg", "/images/october/img3.jpeg", "/images/october/img4.jpeg", "/images/october/img5.jpg", "/images/october/img6.jpg"],
  },
  {
    month: "November 2025",
    title: "Where it all began",
    description: "This was the month where we met after a long time and when i was home you sent me a cake, no one ever did that for me before. I came to kolkata and we went to a cozy cafe and we had so much fun, it was almost a private cafe because no one was there and we spent some quality time with delicious food, I still remember the way you looked that day, so beautiful. These pictures capture the essence of our time together. I cherish every second we spent together. Ami tomake onek bhalobashi ❤️",
    images: ["/images/november/img1.jpg", "/images/november/img2.jpg"],
  },
  {
    month: "December 2025",
    title: "Best end to a beautiful year",
    description: "Oh December, the best end to a beautiful year, i was there for whole four days, from our cafe hopping to spending quality time to meeting friends, to irritating each other. Every moment felt magical because I was with you. These pictures capture the essence of our time together. I cherish every second we spent together. Thank you for making 2025 so special for me. I love you so much my bby ❤️",
    images: ["/images/december/img1.jpg", "/images/december/img2.jpg", "/images/december/img3.jpg" , "/images/december/img4.jpg", "/images/december/img5.jpeg"],
  },
];

export default function TimelinePage() {
  // Logic to determine grid layout based on image count
  const getGridClass = (count: number) => {
    if (count === 1) return "grid-cols-1";
    if (count === 2) return "grid-cols-2";
    if (count === 3) return "grid-cols-2 md:grid-cols-3";
    return "grid-cols-2 lg:grid-cols-3"; // 4+ images
  };

  return (
    <main className="min-h-screen bg-[#0b0b14] text-white px-6 py-24 overflow-hidden relative">
      
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-pink-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-indigo-500/10 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-6xl mx-auto relative">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-32"
        >
          <h1 className="text-5xl md:text-7xl font-serif text-transparent bg-clip-text bg-gradient-to-b from-pink-200 to-pink-500 underline decoration-pink-500/30 underline-offset-8">
            Our Journey
          </h1>
          <p className="mt-6 text-gray-400 font-light tracking-widest uppercase">A journey through time</p>
        </motion.div>

        {/* The Vertical Line (Desktop only) */}
        <div className="absolute left-1/2 top-48 bottom-48 w-px bg-gradient-to-b from-transparent via-pink-500/30 to-transparent hidden md:block" />

        <div className="space-y-40 relative">
          {timelineData.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className={`flex flex-col ${index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"} items-start gap-12`}
            >
              {/* CONTENT CARD */}
              <div className={`w-full lg:w-1/3 ${index % 2 === 0 ? "lg:text-right" : "lg:text-left"} sticky top-24`}>
                <span className="text-pink-400 font-mono text-sm tracking-widest mb-2 block italic">
                  {item.month}
                </span>
                <h2 className="text-3xl md:text-4xl font-serif mb-4 text-white">
                  {item.title}
                </h2>
                <p className="text-gray-400 leading-relaxed text-lg italic">
                  {item.description}
                </p>
              </div>

              {/* TIMELINE DOT (Hidden on small screens) */}
              <div className="relative z-10 hidden lg:flex items-center justify-center w-12 mt-10">
                <div className="w-4 h-4 bg-pink-500 rounded-full shadow-[0_0_20px_rgba(236,72,153,0.6)] border-4 border-[#0b0b14]" />
              </div>

              {/* SMART IMAGE GRID */}
              <div className="w-full lg:w-2/3">
                <div className={`grid gap-3 ${getGridClass(item.images.length)}`}>
                  {item.images.map((img, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.1, duration: 0.5 }}
                      whileHover={{ scale: 1.03, zIndex: 10 }}
                      className={`relative group rounded-2xl overflow-hidden shadow-xl border border-white/10
                        ${item.images.length === 1 ? 'aspect-video' : 'aspect-[4/5]'} 
                        ${i === 0 && item.images.length === 3 ? 'md:col-span-2 md:aspect-video' : ''}
                      `}
                    >
                      <Image
                        src={img}
                        alt={`Memory ${i}`}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* FOOTER BUTTON */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-center mt-64 mb-20"
        >
          <Link
            href="/moments"
            className="group relative inline-flex items-center gap-3 px-12 py-5 bg-transparent border border-pink-500/50 rounded-full text-white overflow-hidden transition-all hover:border-pink-500 hover:shadow-[0_0_30px_rgba(236,72,153,0.3)]"
          >
            <div className="absolute inset-0 bg-pink-500/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            <span className="relative text-xl font-light">Little Moments 🧸</span>
            <span className="relative group-hover:translate-x-2 transition-transform duration-300">→</span>
          </Link>
        </motion.div>
      </div>
    </main>
  );
}