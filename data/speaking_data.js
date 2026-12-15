window.KET_SPEAKING_DATA = {
  part1Bank: [
    {
      phase: "Chào hỏi & Thông tin cá nhân",
      questions: [
        { q: "Good morning/afternoon. What's your name?", a: "Good afternoon. My name is [Your Name]." },
        { q: "How do you spell your surname?", a: "It's spelled [N-G-U-Y-E-N]." },
        { q: "Where do you come from / live?", a: "I come from [City], in the north/south of Vietnam. I live with my family." },
        { q: "Do you work or are you a student?", a: "I'm a student. I study at [School/University]." }
      ]
    },
    {
      phase: "Đời sống hằng ngày & Sở thích",
      questions: [
        { q: "What subjects do you like best at school?", a: "I like English and Maths best because they are interesting and useful." },
        { q: "What do you usually do in your free time?", a: "In my free time, I usually listen to music, read books, or play sports with my friends." },
        { q: "Do you like watching television? What programmes do you like?", a: "Yes, I do. I enjoy watching comedy shows and football matches at the weekend." },
        { q: "Tell me something about your last weekend.", a: "Last weekend was great. On Saturday morning I went shopping with my mother. In the afternoon I played badminton, and on Sunday I stayed at home and did my homework." }
      ]
    }
  ],
  books: [
    {
      id: "ket1",
      title: "KET – CUP 1",
      subtitle: "4 Test",
      bookName: "Cambridge Key English Test 1",
      hasFrames: false,
      tests: [
        {
          id: "t1",
          title: "Test 1",
          p3Page: { img: "assets/pages/ket1/p3_t1.webp", bookPage: 25, label: "Paper 3 · Speaking (Trang 25)" },
          tasks: [
            {
              id: "task1",
              label: "Part 2 · Tình huống 1 (1A & 1B)",
              topic: "Happy Days Club",
              cardA: { code: "1A", title: "Happy Days Club", img: "assets/pages/ket1/vis_1.webp", bookPage: 86,
                info: ["For young people from 12–18 years", "Every Friday, 7.30–10.30 pm", "29 Milton Street", "Just £1 per week", "Games – music – dancing and lots more"] },
              cardB: { code: "1B", title: "Club for young people", img: "assets/pages/ket1/vis_3.webp", bookPage: 88,
                prompts: [
                  { p: "name?", q: "What is the name of the club?", a: "It's called Happy Days Club." },
                  { p: "when?", q: "When does it open / meet?", a: "It meets every Friday from 7.30 to 10.30 pm." },
                  { p: "what / do?", q: "What can you do there?", a: "You can play games, listen to music, go dancing and lots more." },
                  { p: "where?", q: "Where is the club?", a: "It's at 29 Milton Street." },
                  { p: "cost? £?", q: "How much does it cost?", a: "It costs just £1 per week." }
                ] }
            },
            {
              id: "task2",
              label: "Part 2 · Tình huống 2 (1C & 1D)",
              topic: "Sandon Air Museum",
              cardA: { code: "1C", title: "Sandon Air Museum", img: "assets/pages/ket1/vis_3.webp", bookPage: 88,
                info: ["More than 70 aeroplanes to look at", "Open daily 10 am – 6 pm", "Shop with books and postcards", "Large free car park", "Tickets: Adults £8.00, Students £5.00"] },
              cardB: { code: "1D", title: "Museum", img: "assets/pages/ket1/vis_1.webp", bookPage: 86,
                prompts: [
                  { p: "what / see?", q: "What can you see at the museum?", a: "You can see more than 70 aeroplanes." },
                  { p: "open / weekends?", q: "Is it open at weekends?", a: "Yes, it is open daily from 10 am to 6 pm." },
                  { p: "student ticket? £?", q: "How much is a student ticket?", a: "A student ticket costs £5.00." },
                  { p: "car park?", q: "Is there a car park?", a: "Yes, there is a large free car park." },
                  { p: "buy / postcard?", q: "Can I buy a postcard there?", a: "Yes, there is a shop with books and postcards." }
                ] }
            }
          ]
        },
        {
          id: "t2",
          title: "Test 2",
          p3Page: { img: "assets/pages/ket1/p3_t2.webp", bookPage: 45, label: "Paper 3 · Speaking (Trang 45)" },
          tasks: [
            {
              id: "task1",
              label: "Part 2 · Tình huống 1 (2A & 2B)",
              topic: "Peter's Party",
              cardA: { code: "2A", title: "Come to Peter's Party", img: "assets/pages/ket1/vis_7.webp", bookPage: 92,
                info: ["He's passed his school exams!!", "Garden Room, Grand Hotel", "Saturday night, 8 – 11.30 p.m.", "Live music! Disco!"] },
              cardB: { code: "2B", title: "Party", img: "assets/pages/ket1/vis_5.webp", bookPage: 90,
                prompts: [
                  { p: "where?", q: "Where is the party?", a: "It's in the Garden Room at the Grand Hotel." },
                  { p: "whose party?", q: "Whose party is it?", a: "It's Peter's party." },
                  { p: "why?", q: "Why is he having a party?", a: "Because he's passed his school exams." },
                  { p: "finish? (clock)", q: "What time does the party finish?", a: "It finishes at 11.30 p.m." },
                  { p: "dance?", q: "Can we dance there?", a: "Yes, there is live music and a disco." }
                ] }
            },
            {
              id: "task2",
              label: "Part 2 · Tình huống 2 (2C & 2D)",
              topic: "The Present (Book)",
              cardA: { code: "2C", title: "The Present (English Made Easy)", img: "assets/pages/ket1/vis_4.webp", bookPage: 89,
                info: ["Book: English Made Easy", "To David, Happy Birthday from all your friends", "White's Bookshop", "Total £6.99"] },
              cardB: { code: "2D", title: "The Present", img: "assets/pages/ket1/vis_2.webp", bookPage: 87,
                prompts: [
                  { p: "who for?", q: "Who is the present for?", a: "It's for David." },
                  { p: "why?", q: "Why are they giving him a present?", a: "Because it's his birthday." },
                  { p: "name of book?", q: "What is the name of the book?", a: "It's called 'English Made Easy'." },
                  { p: "price? £?", q: "How much did it cost?", a: "It cost £6.99." },
                  { p: "shop?", q: "Which shop did they buy it from?", a: "They bought it from White's Bookshop." }
                ] }
            }
          ]
        },
        {
          id: "t3",
          title: "Test 3",
          p3Page: { img: "assets/pages/ket1/p3_t3.webp", bookPage: 65, label: "Paper 3 · Speaking (Trang 65)" },
          tasks: [
            {
              id: "task1",
              label: "Part 2 · Tình huống 1 (3A & 3B)",
              topic: "North London Language School",
              cardA: { code: "3A", title: "North London Language School", img: "assets/pages/ket1/vis_4.webp", bookPage: 89,
                info: ["6, Mill Road", "Business English Course", "Starts April 29, Ends May 24", "4-week course, 15 hours every week", "£180"] },
              cardB: { code: "3B", title: "Language School", img: "assets/pages/ket1/vis_8.webp", bookPage: 93,
                prompts: [
                  { p: "name of school?", q: "What is the name of the school?", a: "It's North London Language School." },
                  { p: "English classes?", q: "What kind of English classes do they have?", a: "They have a Business English Course." },
                  { p: "number of hours?", q: "How many hours of classes are there?", a: "There are 15 hours every week (for 4 weeks)." },
                  { p: "price? £?", q: "How much does the course cost?", a: "It costs £180." },
                  { p: "begin?", q: "When does the course begin?", a: "It starts on April 29." }
                ] }
            },
            {
              id: "task2",
              label: "Part 2 · Tình huống 2 (3C & 3D)",
              topic: "New England Bookshop",
              cardA: { code: "3C", title: "New England Bookshop", img: "assets/pages/ket1/vis_7.webp", bookPage: 92,
                info: ["18 Preston Road", "Largest bookshop in town", "Books for language learning, dictionaries, travel books", "Monday – Friday, 9 a.m. – 6 p.m.", "Tel: 713880"] },
              cardB: { code: "3D", title: "Bookshop", img: "assets/pages/ket1/vis_6.webp", bookPage: 91,
                prompts: [
                  { p: "name of bookshop?", q: "What is the name of the bookshop?", a: "It's New England Bookshop." },
                  { p: "English dictionaries?", q: "Does it sell English dictionaries?", a: "Yes, it has dictionaries, language learning books and travel books." },
                  { p: "closing time?", q: "What time does it close?", a: "It closes at 6 p.m." },
                  { p: "open Saturday?", q: "Is it open on Saturday?", a: "No, it is only open Monday to Friday." },
                  { p: "address?", q: "What is the address?", a: "It's at 18 Preston Road." }
                ] }
            }
          ]
        },
        {
          id: "t4",
          title: "Test 4",
          p3Page: { img: "assets/pages/ket1/p3_t4.webp", bookPage: 85, label: "Paper 3 · Speaking (Trang 85)" },
          tasks: [
            {
              id: "task1",
              label: "Part 2 · Tình huống 1 (4A & 4B)",
              topic: "School Bus Trip to London",
              cardA: { code: "4A", title: "School Bus Trip to London", img: "assets/pages/ket1/vis_2.webp", bookPage: 87,
                info: ["Saturday 24th April", "Morning – Buckingham Palace", "Lunch – 1.00 p.m.", "Afternoon – shopping in Oxford Street", "Take your raincoat!!"] },
              cardB: { code: "4B", title: "School Trip", img: "assets/pages/ket1/vis_8.webp", bookPage: 93,
                prompts: [
                  { p: "where to?", q: "Where is the school trip going?", a: "It's going to London." },
                  { p: "day?", q: "Which day is the trip?", a: "It's on Saturday 24th April." },
                  { p: "visit?", q: "What will we visit?", a: "We'll visit Buckingham Palace in the morning and go shopping in Oxford Street in the afternoon." },
                  { p: "take anything?", q: "Do we need to take anything?", a: "Yes, you should take your raincoat." },
                  { p: "lunch? (clock)", q: "What time is lunch?", a: "Lunch is at 1.00 p.m." }
                ] }
            },
            {
              id: "task2",
              label: "Part 2 · Tình huống 2 (4C & 4D)",
              topic: "Swimming Pool",
              cardA: { code: "4C", title: "Swimming Pool (Orford Sports Centre)", img: "assets/pages/ket1/vis_5.webp", bookPage: 90,
                info: ["Times: Mon–Sat 7.30 a.m. – 8.00 p.m., Sun 8.00 a.m. – 6.30 p.m.", "Tickets: Adults £1.75, Under 16s 70p", "Swimming lessons for children: Saturday morning", "Café: Open every day", "Orford Sports Centre, Norman Road"] },
              cardB: { code: "4D", title: "Swimming Pool", img: "assets/pages/ket1/vis_6.webp", bookPage: 91,
                prompts: [
                  { p: "opening times?", q: "What are the opening times?", a: "Monday to Saturday 7.30 a.m. to 8.00 p.m., and Sunday 8.00 a.m. to 6.30 p.m." },
                  { p: "price? £?", q: "How much is a ticket?", a: "It's £1.75 for adults and 70p for under 16s." },
                  { p: "address?", q: "What is the address?", a: "It's at Orford Sports Centre, Norman Road." },
                  { p: "café?", q: "Is there a café?", a: "Yes, there is a café open every day." },
                  { p: "lessons for children?", q: "Are there swimming lessons for children?", a: "Yes, on Saturday morning." }
                ] }
            }
          ]
        }
      ]
    },
    {
      id: "ket2",
      title: "KET – CUP 2",
      subtitle: "4 Test",
      bookName: "Cambridge Key English Test 2",
      hasFrames: false,
      tests: [
        {
          id: "t1",
          title: "Test 1",
          p3Page: { img: "assets/pages/ket2/p3_t1.webp", bookPage: 19, label: "Paper 3 · Speaking (Trang 19)" },
          tasks: [
            {
              id: "task1",
              label: "Part 2 · Tình huống 1 (1A & 1B)",
              topic: "Mary Brown Dentist",
              cardA: { code: "1A", title: "Mary Brown Dentist", img: "assets/pages/ket2/vis_1.webp", bookPage: 74,
                info: ["Mary Brown, Dentist", "17, Mount Street", "For appointments Tel: 980 4723", "Opening times: Monday–Thursday 12.30–8 p.m.", "Car parking in Water Lane"] },
              cardB: { code: "1B", title: "Dentist", img: "assets/pages/ket2/vis_2.webp", bookPage: 75,
                prompts: [
                  { p: "name?", q: "What is the dentist's name?", a: "Her name is Mary Brown." },
                  { p: "telephone number?", q: "What is the telephone number?", a: "It's 980 4723." },
                  { p: "appointment / evening?", q: "Can I make an appointment in the evening?", a: "Yes, it's open Monday to Thursday until 8 p.m." },
                  { p: "address?", q: "What is the address?", a: "It's at 17, Mount Street." },
                  { p: "car park?", q: "Is there a car park?", a: "Yes, there is car parking in Water Lane." }
                ] }
            },
            {
              id: "task2",
              label: "Part 2 · Tình huống 2 (1C & 1D)",
              topic: "Westwood Shopping Centre",
              cardA: { code: "1C", title: "Westwood Shopping Centre", img: "assets/pages/ket2/vis_2.webp", bookPage: 75,
                info: ["Opens next month!", "10 kilometres from city centre", "Free car park for 800 cars", "More than 100 shops, 2 restaurants, 4 cafés and a cinema"] },
              cardB: { code: "1D", title: "New Shopping Centre", img: "assets/pages/ket2/vis_1.webp", bookPage: 74,
                prompts: [
                  { p: "name?", q: "What is the name of the shopping centre?", a: "It's called Westwood Shopping Centre." },
                  { p: "where?", q: "Where is it?", a: "It's 10 kilometres from the city centre." },
                  { p: "many shops?", q: "Are there many shops?", a: "Yes, there are more than 100 shops, plus restaurants, cafés and a cinema." },
                  { p: "car park?", q: "Is there a car park?", a: "Yes, a free car park for 800 cars." },
                  { p: "open today?", q: "Is it open today?", a: "No, it opens next month." }
                ] }
            }
          ]
        },
        {
          id: "t2",
          title: "Test 2",
          p3Page: { img: "assets/pages/ket2/p3_t2.webp", bookPage: 37, label: "Paper 3 · Speaking (Trang 37)" },
          tasks: [
            {
              id: "task1",
              label: "Part 2 · Tình huống 1 (2A & 2B)",
              topic: "International Library",
              cardA: { code: "2A", title: "International Library", img: "assets/pages/ket2/vis_3.webp", bookPage: 76,
                info: ["Books, CDs and Videos", "Over 100 foreign newspapers and magazines", "Entrance free", "Monday – Saturday 9.30 a.m. – 6 p.m.", "New England House, Museum Street"] },
              cardB: { code: "2B", title: "Library", img: "assets/pages/ket2/vis_4.webp", bookPage: 77,
                prompts: [
                  { p: "where?", q: "Where is the library?", a: "It's at New England House, Museum Street." },
                  { p: "close? (clock)", q: "What time does it close?", a: "It closes at 6 p.m." },
                  { p: "open / Sunday?", q: "Is it open on Sunday?", a: "No, it's open Monday to Saturday." },
                  { p: "cost? £", q: "How much does it cost?", a: "Entrance is free." },
                  { p: "foreign magazines?", q: "Does it have foreign magazines?", a: "Yes, over 100 foreign newspapers and magazines." }
                ] }
            },
            {
              id: "task2",
              label: "Part 2 · Tình huống 2 (2C & 2D)",
              topic: "Holiday Sports Club",
              cardA: { code: "2C", title: "Holiday Sports Club", img: "assets/pages/ket2/vis_4.webp", bookPage: 77,
                info: ["27 London Road", "July – August", "For young people (10–18 years)", "Play a different sport every day (football, basketball, volleyball, tennis and baseball)", "Price £25 a week"] },
              cardB: { code: "2D", title: "Holiday Sports Club", img: "assets/pages/ket2/vis_3.webp", bookPage: 76,
                prompts: [
                  { p: "what sports?", q: "What sports can you play?", a: "You can play football, basketball, volleyball, tennis and baseball." },
                  { p: "address?", q: "What is the address?", a: "It's at 27 London Road." },
                  { p: "all ages?", q: "Is it for all ages?", a: "No, it's for young people aged 10 to 18 years." },
                  { p: "cost? £", q: "How much does it cost?", a: "It costs £25 a week." },
                  { p: "when / open?", q: "When is it open?", a: "It's open in July and August." }
                ] }
            }
          ]
        },
        {
          id: "t3",
          title: "Test 3",
          p3Page: { img: "assets/pages/ket2/p3_t3.webp", bookPage: 55, label: "Paper 3 · Speaking (Trang 55)" },
          tasks: [
            {
              id: "task1",
              label: "Part 2 · Tình huống 1 (3A & 3B)",
              topic: "Silver Lake",
              cardA: { code: "3A", title: "Silver Lake", img: "assets/pages/ket2/vis_5.webp", bookPage: 78,
                info: ["A great place for a holiday", "20 kilometres from the city airport", "5 large, new hotels", "Walking, swimming and boat trips", "Dry and sunny 300 days a year"] },
              cardB: { code: "3B", title: "Lake", img: "assets/pages/ket2/vis_6.webp", bookPage: 79,
                prompts: [
                  { p: "name / lake?", q: "What is the name of the lake?", a: "It's called Silver Lake." },
                  { p: "where?", q: "Where is it?", a: "It's 20 kilometres from the city airport." },
                  { p: "rain / often?", q: "Does it rain often?", a: "No, it's dry and sunny 300 days a year." },
                  { p: "what / do?", q: "What can you do there?", a: "You can go walking, swimming and on boat trips." },
                  { p: "modern hotels?", q: "Are there modern hotels?", a: "Yes, there are 5 large, new hotels." }
                ] }
            },
            {
              id: "task2",
              label: "Part 2 · Tình huống 2 (3C & 3D)",
              topic: "Red Sands Island",
              cardA: { code: "3C", title: "Red Sands Island", img: "assets/pages/ket2/vis_6.webp", bookPage: 79,
                info: ["A beautiful island for a special holiday", "Sun and blue sky", "Hundreds of different birds", "Campsite for 50 tents", "Boats daily from Port Martin"] },
              cardB: { code: "3D", title: "Island", img: "assets/pages/ket2/vis_5.webp", bookPage: 78,
                prompts: [
                  { p: "name / island?", q: "What is the name of the island?", a: "It's called Red Sands Island." },
                  { p: "what / see?", q: "What can you see there?", a: "You can see hundreds of different birds." },
                  { p: "where / stay?", q: "Where can you stay?", a: "There is a campsite for 50 tents." },
                  { p: "weather?", q: "What is the weather like?", a: "There is sun and blue sky." },
                  { p: "how / get there?", q: "How do you get there?", a: "There are boats daily from Port Martin." }
                ] }
            }
          ]
        },
        {
          id: "t4",
          title: "Test 4",
          p3Page: { img: "assets/pages/ket2/p3_t4.webp", bookPage: 73, label: "Paper 3 · Speaking (Trang 73)" },
          tasks: [
            {
              id: "task1",
              label: "Part 2 · Tình huống 1 (4A & 4B)",
              topic: "Sandon Air Museum",
              cardA: { code: "4A", title: "Sandon Air Museum", img: "assets/pages/ket2/vis_7.webp", bookPage: 80,
                info: ["More than 70 aeroplanes to look at", "Open daily 10 a.m. – 6 p.m.", "Shop with books and postcards", "Large free car park", "Tickets: Adults £8.00, Students £5.00"] },
              cardB: { code: "4B", title: "Museum", img: "assets/pages/ket2/vis_8.webp", bookPage: 81,
                prompts: [
                  { p: "what / see?", q: "What can you see at the museum?", a: "You can see more than 70 aeroplanes." },
                  { p: "open / weekends?", q: "Is it open at weekends?", a: "Yes, it is open daily from 10 a.m. to 6 p.m." },
                  { p: "student ticket? £", q: "How much is a student ticket?", a: "It costs £5.00." },
                  { p: "car park?", q: "Is there a car park?", a: "Yes, there is a large free car park." },
                  { p: "buy postcard?", q: "Can I buy a postcard?", a: "Yes, there is a shop with books and postcards." }
                ] }
            },
            {
              id: "task2",
              label: "Part 2 · Tình huống 2 (4C & 4D)",
              topic: "World Books",
              cardA: { code: "4C", title: "World Books", img: "assets/pages/ket2/vis_8.webp", bookPage: 81,
                info: ["212 Main Street", "Largest bookshop in the country", "Get your travel books here", "Monday–Saturday 10.00 a.m. – 8.00 p.m., Sunday 12.30 p.m. – 8.00 p.m.", "Tel: 724 399"] },
              cardB: { code: "4D", title: "Bookshop", img: "assets/pages/ket2/vis_7.webp", bookPage: 80,
                prompts: [
                  { p: "address?", q: "What is the address?", a: "It's at 212 Main Street." },
                  { p: "big / small?", q: "Is it a big or small bookshop?", a: "It's the largest bookshop in the country." },
                  { p: "closed / Sundays?", q: "Is it closed on Sundays?", a: "No, it's open on Sunday from 12.30 p.m. to 8.00 p.m." },
                  { p: "sell / travel books?", q: "Does it sell travel books?", a: "Yes, you can get travel books there." },
                  { p: "telephone / number?", q: "What is the telephone number?", a: "It's 724 399." }
                ] }
            }
          ]
        }
      ]
    },
    {
      id: "ket3",
      title: "KET – CUP 3",
      subtitle: "4 Test",
      bookName: "Cambridge Key English Test 3",
      hasFrames: false,
      tests: [
        {
          id: "t1",
          title: "Test 1",
          p3Page: { img: "assets/pages/ket3/p3_t1.webp", bookPage: 25, label: "Paper 3 · Speaking (Trang 25)" },
          tasks: [
            {
              id: "task1",
              label: "Part 2 · Tình huống 1 (1A & 1B)",
              topic: "The White House Disco",
              cardA: { code: "1A", title: "The White House Disco", img: "assets/pages/ket3/vis_1.webp", bookPage: 86,
                info: ["Rock music from the U.S.A.", "Over 18s only", "Doors open: 9 pm, Tuesday – Saturday", "Tickets: £6 (Students £5)", "No jeans or T-shirts"] },
              cardB: { code: "1B", title: "Disco", img: "assets/pages/ket3/vis_3.webp", bookPage: 88,
                prompts: [
                  { p: "every evening?", q: "Is it open every evening?", a: "No, it's open from Tuesday to Saturday." },
                  { p: "what music?", q: "What kind of music do they play?", a: "They play rock music from the U.S.A." },
                  { p: "clothes / wear?", q: "What clothes should you wear?", a: "You must not wear jeans or T-shirts." },
                  { p: "student ticket? £?", q: "How much is a student ticket?", a: "A student ticket is £5." },
                  { p: "begin?", q: "What time does it begin?", a: "Doors open at 9 pm." }
                ] }
            },
            {
              id: "task2",
              label: "Part 2 · Tình huống 2 (1C & 1D)",
              topic: "Painting Competition",
              cardA: { code: "1C", title: "Painting Competition", img: "assets/pages/ket3/vis_5.webp", bookPage: 90,
                info: ["For young people 8–16 years old", "Paint a picture of an animal", "Send it to: Young Artist Magazine, 12 High Street", "Before 14 September", "Win a bicycle!"] },
              cardB: { code: "1D", title: "Painting Competition", img: "assets/pages/ket3/vis_7.webp", bookPage: 92,
                prompts: [
                  { p: "win something?", q: "Can you win something?", a: "Yes, you can win a bicycle." },
                  { p: "what / paint?", q: "What do you have to paint?", a: "You have to paint a picture of an animal." },
                  { p: "for everybody?", q: "Is it for everybody?", a: "No, it's for young people aged 8 to 16 years old." },
                  { p: "competition address?", q: "What is the competition address?", a: "Young Artist Magazine, 12 High Street." },
                  { p: "last day?", q: "When is the last day to enter?", a: "You must send it before 14 September." }
                ] }
            }
          ]
        },
        {
          id: "t2",
          title: "Test 2",
          p3Page: { img: "assets/pages/ket3/p3_t2.webp", bookPage: 45, label: "Paper 3 · Speaking (Trang 45)" },
          tasks: [
            {
              id: "task1",
              label: "Part 2 · Tình huống 1 (2A & 2B)",
              topic: "Art Show",
              cardA: { code: "2A", title: "Art Show", img: "assets/pages/ket3/vis_3.webp", bookPage: 88,
                info: ["Pictures by David Piper", "Meet the artist and buy a painting for your home", "6–8pm every evening", "Adults: £4, Students: £2", "28 Market Street"] },
              cardB: { code: "2B", title: "Art Show", img: "assets/pages/ket3/vis_1.webp", bookPage: 86,
                prompts: [
                  { p: "where?", q: "Where is the art show?", a: "It's at 28 Market Street." },
                  { p: "when?", q: "When is it open?", a: "From 6 to 8 pm every evening." },
                  { p: "whose pictures?", q: "Whose pictures are in the show?", a: "They are pictures by David Piper." },
                  { p: "ticket? £", q: "How much is a ticket?", a: "Tickets are £4 for adults and £2 for students." },
                  { p: "buy / picture?", q: "Can I buy a picture?", a: "Yes, you can buy a painting for your home." }
                ] }
            },
            {
              id: "task2",
              label: "Part 2 · Tình huống 2 (2C & 2D)",
              topic: "City University Film Club",
              cardA: { code: "2C", title: "City University Film Club", img: "assets/pages/ket3/vis_7.webp", bookPage: 92,
                info: ["Every Monday 6–9.30 p.m.", "Films from America, Australia and Britain", "Get your tickets from the Student Office", "Adults £3, Students £1.50", "Café open for drinks and snacks"] },
              cardB: { code: "2D", title: "Film Club", img: "assets/pages/ket3/vis_5.webp", bookPage: 90,
                prompts: [
                  { p: "every week?", q: "Does the film club meet every week?", a: "Yes, every Monday from 6 to 9.30 p.m." },
                  { p: "price? £", q: "What is the ticket price?", a: "It's £3 for adults and £1.50 for students." },
                  { p: "where / ticket?", q: "Where can I get a ticket?", a: "You can get your tickets from the Student Office." },
                  { p: "French films?", q: "Do they show French films?", a: "No, they show films from America, Australia and Britain." },
                  { p: "café?", q: "Is there a café?", a: "Yes, the café is open for drinks and snacks." }
                ] }
            }
          ]
        },
        {
          id: "t3",
          title: "Test 3",
          p3Page: { img: "assets/pages/ket3/p3_t3.webp", bookPage: 65, label: "Paper 3 · Speaking (Trang 65)" },
          tasks: [
            {
              id: "task1",
              label: "Part 2 · Tình huống 1 (3A & 3B)",
              topic: "Parker's Sweet Shop",
              cardA: { code: "3A", title: "Parker's Sweet Shop", img: "assets/pages/ket3/vis_2.webp", bookPage: 87,
                info: ["14 Barrett Road, 5 minutes from town centre", "Try our famous chocolate eggs and sugar hearts", "Prices lower than in other shops", "Open Monday–Saturday 9am–5pm"] },
              cardB: { code: "3B", title: "Sweet Shop", img: "assets/pages/ket3/vis_4.webp", bookPage: 89,
                prompts: [
                  { p: "name?", q: "What is the name of the sweet shop?", a: "It's called Parker's Sweet Shop." },
                  { p: "expensive?", q: "Is it expensive?", a: "No, the prices are lower than in other shops." },
                  { p: "when / open?", q: "When is it open?", a: "It's open Monday to Saturday from 9 am to 5 pm." },
                  { p: "chocolate eggs?", q: "Does it sell chocolate eggs?", a: "Yes, it sells famous chocolate eggs and sugar hearts." },
                  { p: "near town centre?", q: "Is it near the town centre?", a: "Yes, it's 5 minutes from the town centre at 14 Barrett Road." }
                ] }
            },
            {
              id: "task2",
              label: "Part 2 · Tình huống 2 (3C & 3D)",
              topic: "Gloria's Sandwich Shop",
              cardA: { code: "3C", title: "Gloria's Sandwich Shop", img: "assets/pages/ket3/vis_6.webp", bookPage: 91,
                info: ["We make 100 different sandwiches!", "Hot soup, Orange juice, Coffee", "£2.80 each sandwich", "Car park behind shop", "Closed on Mondays"] },
              cardB: { code: "3D", title: "Sandwich Shop", img: "assets/pages/ket3/vis_8.webp", bookPage: 93,
                prompts: [
                  { p: "what sandwiches?", q: "What sandwiches do they make?", a: "They make 100 different sandwiches." },
                  { p: "price?", q: "What is the price of a sandwich?", a: "It's £2.80 for each sandwich." },
                  { p: "open every day?", q: "Is it open every day?", a: "No, it's closed on Mondays." },
                  { p: "drinks?", q: "Can I buy drinks there?", a: "Yes, they have orange juice and coffee (plus hot soup)." },
                  { p: "car park?", q: "Is there a car park?", a: "Yes, there is a car park behind the shop." }
                ] }
            }
          ]
        },
        {
          id: "t4",
          title: "Test 4",
          p3Page: { img: "assets/pages/ket3/p3_t4.webp", bookPage: 85, label: "Paper 3 · Speaking (Trang 85)" },
          tasks: [
            {
              id: "task1",
              label: "Part 2 · Tình huống 1 (4A & 4B)",
              topic: "Walk Through Our Beautiful Town",
              cardA: { code: "4A", title: "Walk Through Our Beautiful Town", img: "assets/pages/ket3/vis_4.webp", bookPage: 89,
                info: ["Friendly tour guides", "See the museum, market and castle", "Every Tuesday", "Starts: Grand Hotel at 10 am", "Finishes with lunch in Park Restaurant", "£13 per person"] },
              cardB: { code: "4B", title: "A Walk for Tourists", img: "assets/pages/ket3/vis_2.webp", bookPage: 87,
                prompts: [
                  { p: "where / start?", q: "Where does the walk start?", a: "It starts at the Grand Hotel at 10 am." },
                  { p: "what / visit?", q: "What will we visit?", a: "You'll see the museum, market and castle." },
                  { p: "every day?", q: "Is the walk every day?", a: "No, it's every Tuesday." },
                  { p: "expensive?", q: "Is it expensive?", a: "It's £13 per person, which includes lunch." },
                  { p: "lunch?", q: "Is lunch included?", a: "Yes, it finishes with lunch in Park Restaurant." }
                ] }
            },
            {
              id: "task2",
              label: "Part 2 · Tình huống 2 (4C & 4D)",
              topic: "Happy Days Club",
              cardA: { code: "4C", title: "Happy Days Club", img: "assets/pages/ket3/vis_8.webp", bookPage: 93,
                info: ["For young people from 12–18 years", "Every Friday 7.30–10.30 pm", "29 Milton Street", "Just £2 per week", "Games – music – dancing and lots more"] },
              cardB: { code: "4D", title: "Club for Young People", img: "assets/pages/ket3/vis_6.webp", bookPage: 91,
                prompts: [
                  { p: "name?", q: "What is the name of the club?", a: "It's called Happy Days Club." },
                  { p: "when?", q: "When is it open?", a: "Every Friday from 7.30 to 10.30 pm." },
                  { p: "what / do?", q: "What can you do there?", a: "You can play games, listen to music and go dancing." },
                  { p: "where?", q: "Where is it?", a: "It's at 29 Milton Street." },
                  { p: "cost? £?", q: "How much does it cost?", a: "It costs £2 per week." }
                ] }
            }
          ]
        }
      ]
    },
    {
      id: "ket4",
      title: "KET – CUP 4",
      subtitle: "4 Test",
      bookName: "Cambridge Key English Test 4",
      hasFrames: true,
      tests: [
        {
          id: "t1",
          title: "Test 1",
          p3Page: { img: "assets/pages/ket4/p3_t1.webp", bookPage: 27, label: "Paper 3 · Speaking (Trang 27)" },
          framePages: [
            { img: "assets/pages/ket4/frame_t1_1.webp", bookPage: 96, label: "Frame Part 1 (Trang 96)" },
            { img: "assets/pages/ket4/frame_t1_2.webp", bookPage: 97, label: "Frame Part 2.1 (Trang 97)" },
            { img: "assets/pages/ket4/frame_t1_3.webp", bookPage: 98, label: "Frame Part 2.2 (Trang 98)" }
          ],
          tasks: [
            {
              id: "task1",
              label: "Part 2 · Tình huống 1 (1A & 1B)",
              topic: "New World Music Shop",
              cardA: { code: "1A", title: "New World Music Shop", img: "assets/pages/ket4/vis_1.webp", bookPage: 88,
                info: ["All CDs £8", "Buy the latest dance music here!", "Monday to Saturday 9 am – 8 pm", "Books and magazines", "58 Walton Street"] },
              cardB: { code: "1B", title: "Music Shop", img: "assets/pages/ket4/vis_3.webp", bookPage: 90,
                prompts: [
                  { p: "name?", q: "What is the name of the music shop?", a: "It's New World Music Shop." },
                  { p: "price / CDs? £?", q: "What is the price of CDs?", a: "All CDs are £8." },
                  { p: "address?", q: "What is the address?", a: "It's at 58 Walton Street." },
                  { p: "open / evenings?", q: "Is it open in the evenings?", a: "Yes, Monday to Saturday from 9 am to 8 pm." },
                  { p: "music magazines?", q: "Does it sell music magazines?", a: "Yes, it sells books and magazines." }
                ] }
            },
            {
              id: "task2",
              label: "Part 2 · Tình huống 2 (1C & 1D)",
              topic: "Guitar Lessons",
              cardA: { code: "1C", title: "Guitar Lessons", img: "assets/pages/ket4/vis_5.webp", bookPage: 92,
                info: ["Learn in your home", "7 days a week – morning, afternoon or evening", "All kinds of music", "£90 for 10 lessons", "Children from 8 years old"] },
              cardB: { code: "1D", title: "Guitar Lessons", img: "assets/pages/ket4/vis_7.webp", bookPage: 94,
                prompts: [
                  { p: "cost? £?", q: "How much do the lessons cost?", a: "They cost £90 for 10 lessons." },
                  { p: "pop music?", q: "Can I learn pop music?", a: "Yes, they teach all kinds of music." },
                  { p: "children's lessons?", q: "Are there lessons for children?", a: "Yes, for children from 8 years old." },
                  { p: "where?", q: "Where are the lessons?", a: "You learn in your own home." },
                  { p: "Saturday afternoon?", q: "Can I have lessons on Saturday afternoon?", a: "Yes, 7 days a week – morning, afternoon or evening." }
                ] }
            }
          ]
        },
        {
          id: "t2",
          title: "Test 2",
          p3Page: { img: "assets/pages/ket4/p3_t2.webp", bookPage: 47, label: "Paper 3 · Speaking (Trang 47)" },
          framePages: [
            { img: "assets/pages/ket4/frame_t2_1.webp", bookPage: 99, label: "Frame Part 1 (Trang 99)" },
            { img: "assets/pages/ket4/frame_t2_2.webp", bookPage: 100, label: "Frame Part 2.1 (Trang 100)" },
            { img: "assets/pages/ket4/frame_t2_3.webp", bookPage: 101, label: "Frame Part 2.2 (Trang 101)" }
          ],
          tasks: [
            {
              id: "task1",
              label: "Part 2 · Tình huống 1 (2A & 2B)",
              topic: "Boston Castle",
              cardA: { code: "2A", title: "Boston Castle", img: "assets/pages/ket4/vis_3.webp", bookPage: 90,
                info: ["Adults: £3, Students: £2, Children: £1.50", "Monday – Saturday, 10 am – 4 pm", "Castle Shop – postcards, guidebooks, maps", "Free Parking", "For information tel: 543876"] },
              cardB: { code: "2B", title: "Castle", img: "assets/pages/ket4/vis_1.webp", bookPage: 88,
                prompts: [
                  { p: "open / afternoon?", q: "Is the castle open in the afternoon?", a: "Yes, it's open Monday to Saturday from 10 am to 4 pm." },
                  { p: "student ticket? £?", q: "How much is a student ticket?", a: "A student ticket is £2." },
                  { p: "car park?", q: "Is there a car park?", a: "Yes, there is free parking." },
                  { p: "buy / guidebook?", q: "Can I buy a guidebook?", a: "Yes, the Castle Shop sells postcards, guidebooks and maps." },
                  { p: "telephone number?", q: "What is the telephone number?", a: "It's 543876." }
                ] }
            },
            {
              id: "task2",
              label: "Part 2 · Tình huống 2 (2C & 2D)",
              topic: "Small World Computer Café",
              cardA: { code: "2C", title: "Small World Computer Café", img: "assets/pages/ket4/vis_7.webp", bookPage: 94,
                info: ["£1 for 30 minutes on computer", "Tuesday – Sunday 8 am – 8 pm", "Cakes, cold drinks, coffee", "23 George Street"] },
              cardB: { code: "2D", title: "Computer Café", img: "assets/pages/ket4/vis_5.webp", bookPage: 92,
                prompts: [
                  { p: "name / café?", q: "What is the name of the café?", a: "It's Small World Computer Café." },
                  { p: "where?", q: "Where is it?", a: "It's at 23 George Street." },
                  { p: "open / Sunday?", q: "Is it open on Sunday?", a: "Yes, it's open Tuesday to Sunday from 8 am to 8 pm." },
                  { p: "cost? £?", q: "How much does it cost to use a computer?", a: "It costs £1 for 30 minutes." },
                  { p: "what / food?", q: "What food can you buy?", a: "You can buy cakes, cold drinks and coffee." }
                ] }
            }
          ]
        },
        {
          id: "t3",
          title: "Test 3",
          p3Page: { img: "assets/pages/ket4/p3_t3.webp", bookPage: 67, label: "Paper 3 · Speaking (Trang 67)" },
          framePages: [
            { img: "assets/pages/ket4/frame_t3_1.webp", bookPage: 102, label: "Frame Part 1 (Trang 102)" },
            { img: "assets/pages/ket4/frame_t3_2.webp", bookPage: 103, label: "Frame Part 2.1 (Trang 103)" },
            { img: "assets/pages/ket4/frame_t3_3.webp", bookPage: 104, label: "Frame Part 2.2 (Trang 104)" }
          ],
          tasks: [
            {
              id: "task1",
              label: "Part 2 · Tình huống 1 (3A & 3B)",
              topic: "Alison's Animal Hospital",
              cardA: { code: "3A", title: "Alison's Animal Hospital", img: "assets/pages/ket4/vis_2.webp", bookPage: 89,
                info: ["44 North Road", "Help for all animals", "7 days a week – 8 am to 5 pm", "For appointments: 234567", "Car park behind hospital"] },
              cardB: { code: "3B", title: "Animal Hospital", img: "assets/pages/ket4/vis_4.webp", bookPage: 91,
                prompts: [
                  { p: "name / animal hospital?", q: "What is the name of the animal hospital?", a: "It's Alison's Animal Hospital." },
                  { p: "open / Sunday?", q: "Is it open on Sunday?", a: "Yes, it's open 7 days a week from 8 am to 5 pm." },
                  { p: "for birds?", q: "Is it for birds too?", a: "Yes, it provides help for all animals." },
                  { p: "address?", q: "What is the address?", a: "It's at 44 North Road." },
                  { p: "car park?", q: "Is there a car park?", a: "Yes, there is a car park behind the hospital." }
                ] }
            },
            {
              id: "task2",
              label: "Part 2 · Tình huống 2 (3C & 3D)",
              topic: "Horse-Riding Lessons",
              cardA: { code: "3C", title: "Horse-Riding Lessons", img: "assets/pages/ket4/vis_6.webp", bookPage: 93,
                info: ["Bell Riding School, West Road", "£15 per hour", "Friendly, quiet horses", "Classes every day", "Everyone must wear a riding hat"] },
              cardB: { code: "3D", title: "Horse-Riding Lessons", img: "assets/pages/ket4/vis_8.webp", bookPage: 95,
                prompts: [
                  { p: "where?", q: "Where are the lessons?", a: "At Bell Riding School, West Road." },
                  { p: "expensive?", q: "Are they expensive?", a: "They cost £15 per hour." },
                  { p: "wear special clothes?", q: "Do I have to wear special clothes?", a: "Everyone must wear a riding hat." },
                  { p: "lessons / Friday?", q: "Are there lessons on Friday?", a: "Yes, there are classes every day." },
                  { p: "nice horses?", q: "Are the horses nice?", a: "Yes, they are friendly, quiet horses." }
                ] }
            }
          ]
        },
        {
          id: "t4",
          title: "Test 4",
          p3Page: { img: "assets/pages/ket4/p3_t4.webp", bookPage: 87, label: "Paper 3 · Speaking (Trang 87)" },
          framePages: [
            { img: "assets/pages/ket4/frame_t4_1.webp", bookPage: 105, label: "Frame Part 1 (Trang 105)" },
            { img: "assets/pages/ket4/frame_t4_2.webp", bookPage: 106, label: "Frame Part 2.1 (Trang 106)" },
            { img: "assets/pages/ket4/frame_t4_3.webp", bookPage: 107, label: "Frame Part 2.2 (Trang 107)" }
          ],
          tasks: [
            {
              id: "task1",
              label: "Part 2 · Tình huống 1 (4A & 4B)",
              topic: "I.C.C. College – New Teacher",
              cardA: { code: "4A", title: "I.C.C. College (New Teacher)", img: "assets/pages/ket4/vis_4.webp", bookPage: 91,
                info: ["From next Monday, our new English and French teacher is Mr Tom Cooper", "From Canada", "He wants to have a football club after school"] },
              cardB: { code: "4B", title: "New Teacher", img: "assets/pages/ket4/vis_2.webp", bookPage: 89,
                prompts: [
                  { p: "name?", q: "What is the new teacher's name?", a: "His name is Mr Tom Cooper." },
                  { p: "what / teach?", q: "What does he teach?", a: "He teaches English and French." },
                  { p: "where / from?", q: "Where is he from?", a: "He's from Canada." },
                  { p: "when / start?", q: "When does he start?", a: "He starts next Monday." },
                  { p: "play sport?", q: "Does he play any sport?", a: "Yes, he wants to have a football club after school." }
                ] }
            },
            {
              id: "task2",
              label: "Part 2 · Tình huống 2 (4C & 4D)",
              topic: "Central Library",
              cardA: { code: "4C", title: "Central Library", img: "assets/pages/ket4/vis_8.webp", bookPage: 95,
                info: ["Books, videos, music CDs", "Videos – £1 per week", "Monday – Saturday 9.30 am – 5 pm", "12 computers on 4th floor", "Next to City Museum"] },
              cardB: { code: "4D", title: "Library", img: "assets/pages/ket4/vis_6.webp", bookPage: 93,
                prompts: [
                  { p: "where?", q: "Where is the library?", a: "It's next to the City Museum." },
                  { p: "opening times?", q: "What are the opening times?", a: "Monday to Saturday, 9.30 am to 5 pm." },
                  { p: "CDs?", q: "Does it have CDs?", a: "Yes, it has books, videos and music CDs." },
                  { p: "free?", q: "Is everything free?", a: "Videos cost £1 per week." },
                  { p: "computers?", q: "Are there any computers?", a: "Yes, there are 12 computers on the 4th floor." }
                ] }
            }
          ]
        }
      ]
    },
    {
      id: "ket5",
      title: "KET – CUP 5",
      subtitle: "4 Test",
      bookName: "Cambridge Key English Test 5",
      hasFrames: true,
      tests: [
        {
          id: "t1",
          title: "Test 1",
          p3Page: { img: "assets/pages/ket5/p3_t1.webp", bookPage: 33, label: "Paper 3 · Speaking (Trang 33)" },
          framePages: [
            { img: "assets/pages/ket5/frame_t1_1.webp", bookPage: 102, label: "Frame Part 1 (Trang 102)" },
            { img: "assets/pages/ket5/frame_t1_2.webp", bookPage: 103, label: "Frame Part 2.1 (Trang 103)" },
            { img: "assets/pages/ket5/frame_t1_3.webp", bookPage: 104, label: "Frame Part 2.2 (Trang 104)" }
          ],
          tasks: [
            {
              id: "task1",
              label: "Part 2 · Tình huống 1 (1A & 1B)",
              topic: "Animal World Zoo",
              cardA: { code: "1A", title: "Animal World Zoo", img: "assets/pages/ket5/vis_1.webp", bookPage: 94,
                info: ["Open every day of the year, 9.00 am – 6.00 pm", "Elephants, lions, bears and much more", "Adults £12, Children £6", "2 kilometres from town centre"] },
              cardB: { code: "1B", title: "Zoo", img: "assets/pages/ket5/vis_3.webp", bookPage: 96,
                prompts: [
                  { p: "name / zoo?", q: "What is the name of the zoo?", a: "It's called Animal World Zoo." },
                  { p: "where?", q: "Where is it?", a: "It's 2 kilometres from the town centre." },
                  { p: "child's ticket? £?", q: "How much is a child's ticket?", a: "A child's ticket is £6." },
                  { p: "what animals?", q: "What animals can you see?", a: "You can see elephants, lions, bears and much more." },
                  { p: "open tomorrow?", q: "Is it open tomorrow?", a: "Yes, it's open every day of the year from 9.00 am to 6.00 pm." }
                ] }
            },
            {
              id: "task2",
              label: "Part 2 · Tình huống 2 (1C & 1D)",
              topic: "Horse for Sale",
              cardA: { code: "1C", title: "Horse for Sale", img: "assets/pages/ket5/vis_5.webp", bookPage: 98,
                info: ["£500 to a good home", "Six years old", "Brown with white face", "Small and friendly – good for children", "Call Garden Farm on 997551"] },
              cardB: { code: "1D", title: "Horse for Sale", img: "assets/pages/ket5/vis_7.webp", bookPage: 100,
                prompts: [
                  { p: "big horse?", q: "Is it a big horse?", a: "No, it's small and friendly – good for children." },
                  { p: "colour?", q: "What colour is it?", a: "It's brown with a white face." },
                  { p: "price?", q: "How much does it cost?", a: "It costs £500." },
                  { p: "age?", q: "How old is it?", a: "It's six years old." },
                  { p: "more information? (phone)?", q: "Where can I get more information?", a: "Call Garden Farm on 997551." }
                ] }
            }
          ]
        },
        {
          id: "t2",
          title: "Test 2",
          p3Page: { img: "assets/pages/ket5/p3_t2.webp", bookPage: 53, label: "Paper 3 · Speaking (Trang 53)" },
          framePages: [
            { img: "assets/pages/ket5/frame_t2_1.webp", bookPage: 105, label: "Frame Part 1 (Trang 105)" },
            { img: "assets/pages/ket5/frame_t2_2.webp", bookPage: 106, label: "Frame Part 2.1 (Trang 106)" },
            { img: "assets/pages/ket5/frame_t2_3.webp", bookPage: 107, label: "Frame Part 2.2 (Trang 107)" }
          ],
          tasks: [
            {
              id: "task1",
              label: "Part 2 · Tình huống 1 (2A & 2B)",
              topic: "Car Museum",
              cardA: { code: "2A", title: "Car Museum", img: "assets/pages/ket5/vis_3.webp", bookPage: 96,
                info: ["36 Spring Road", "Open every day of the year, 10 am – 6 pm", "Cars from 1890 until today", "Entrance free", "For information: tel 723619"] },
              cardB: { code: "2B", title: "Car Museum", img: "assets/pages/ket5/vis_1.webp", bookPage: 94,
                prompts: [
                  { p: "very old cars?", q: "Does it have very old cars?", a: "Yes, it has cars from 1890 until today." },
                  { p: "time / close?", q: "What time does it close?", a: "It closes at 6 pm." },
                  { p: "open / weekends?", q: "Is it open at weekends?", a: "Yes, it's open every day of the year." },
                  { p: "address?", q: "What is the address?", a: "It's at 36 Spring Road." },
                  { p: "more information? (phone)?", q: "How can I get more information?", a: "Call 723619." }
                ] }
            },
            {
              id: "task2",
              label: "Part 2 · Tình huống 2 (2C & 2D)",
              topic: "Visit Greystone Castle",
              cardA: { code: "2C", title: "Visit Greystone Castle", img: "assets/pages/ket5/vis_7.webp", bookPage: 100,
                info: ["Over 500 years old", "Tickets: £4, Family Ticket: £12", "Castle shop with postcards, snacks and drinks", "Free parking"] },
              cardB: { code: "2D", title: "Castle", img: "assets/pages/ket5/vis_5.webp", bookPage: 98,
                prompts: [
                  { p: "name / castle?", q: "What is the name of the castle?", a: "It's called Greystone Castle." },
                  { p: "age?", q: "How old is it?", a: "It's over 500 years old." },
                  { p: "restaurant?", q: "Is there a restaurant?", a: "There's a castle shop with postcards, snacks and drinks." },
                  { p: "family ticket? £?", q: "How much is a family ticket?", a: "A family ticket is £12." },
                  { p: "car park?", q: "Is there a car park?", a: "Yes, there is free parking." }
                ] }
            }
          ]
        },
        {
          id: "t3",
          title: "Test 3",
          p3Page: { img: "assets/pages/ket5/p3_t3.webp", bookPage: 73, label: "Paper 3 · Speaking (Trang 73)" },
          framePages: [
            { img: "assets/pages/ket5/frame_t3_1.webp", bookPage: 108, label: "Frame Part 1 (Trang 108)" },
            { img: "assets/pages/ket5/frame_t3_2.webp", bookPage: 109, label: "Frame Part 2.1 (Trang 109)" },
            { img: "assets/pages/ket5/frame_t3_3.webp", bookPage: 110, label: "Frame Part 2.2 (Trang 110)" }
          ],
          tasks: [
            {
              id: "task1",
              label: "Part 2 · Tình huống 1 (3A & 3B)",
              topic: "School Picnic",
              cardA: { code: "3A", title: "School Picnic", img: "assets/pages/ket5/vis_2.webp", bookPage: 95,
                info: ["All students welcome", "Next Sunday in Spring Park", "Free sandwiches and cakes", "Bring some drinks", "Bus leaves school 12.30 pm"] },
              cardB: { code: "3B", title: "School Picnic", img: "assets/pages/ket5/vis_4.webp", bookPage: 97,
                prompts: [
                  { p: "where / picnic?", q: "Where is the picnic?", a: "It's in Spring Park." },
                  { p: "when?", q: "When is it?", a: "Next Sunday. The bus leaves school at 12.30 pm." },
                  { p: "for everybody?", q: "Is it for everybody?", a: "Yes, all students are welcome." },
                  { p: "go by bus?", q: "Do we go by bus?", a: "Yes, the bus leaves school at 12.30 pm." },
                  { p: "bring food?", q: "Do we need to bring food?", a: "No, there are free sandwiches and cakes, just bring some drinks." }
                ] }
            },
            {
              id: "task2",
              label: "Part 2 · Tình huống 2 (3C & 3D)",
              topic: "Ride on the Mountain Train",
              cardA: { code: "3C", title: "Ride on the Mountain Train", img: "assets/pages/ket5/vis_6.webp", bookPage: 99,
                info: ["Go to the top of Silver Mountain", "See the beautiful lakes", "A 3-hour journey to remember!", "Tickets £11", "Every day – 2 pm"] },
              cardB: { code: "3D", title: "Mountain Train Ride", img: "assets/pages/ket5/vis_8.webp", bookPage: 101,
                prompts: [
                  { p: "where / go?", q: "Where does the train go?", a: "It goes to the top of Silver Mountain." },
                  { p: "on Saturdays?", q: "Does it run on Saturdays?", a: "Yes, it runs every day at 2 pm." },
                  { p: "what / see?", q: "What can you see?", a: "You can see the beautiful lakes." },
                  { p: "long journey?", q: "Is it a long journey?", a: "It's a 3-hour journey." },
                  { p: "price? £?", q: "How much is a ticket?", a: "Tickets are £11." }
                ] }
            }
          ]
        },
        {
          id: "t4",
          title: "Test 4",
          p3Page: { img: "assets/pages/ket5/p3_t4.webp", bookPage: 93, label: "Paper 3 · Speaking (Trang 93)" },
          framePages: [
            { img: "assets/pages/ket5/frame_t4_1.webp", bookPage: 111, label: "Frame Part 1 (Trang 111)" },
            { img: "assets/pages/ket5/frame_t4_2.webp", bookPage: 112, label: "Frame Part 2.1 (Trang 112)" },
            { img: "assets/pages/ket5/frame_t4_3.webp", bookPage: 113, label: "Frame Part 2.2 (Trang 113)" }
          ],
          tasks: [
            {
              id: "task1",
              label: "Part 2 · Tình huống 1 (4A & 4B)",
              topic: "The Storm (School Play)",
              cardA: { code: "4A", title: "The Storm (School Play)", img: "assets/pages/ket5/vis_4.webp", bookPage: 97,
                info: ["In the Queen Mary School on 10th July", "The Storm", "Written by students in Class 8", "Tickets: £2.50"] },
              cardB: { code: "4B", title: "School Play", img: "assets/pages/ket5/vis_2.webp", bookPage: 95,
                prompts: [
                  { p: "name / play?", q: "What is the name of the play?", a: "It's called 'The Storm'." },
                  { p: "where?", q: "Where is it?", a: "It's in the Queen Mary School." },
                  { p: "writer?", q: "Who wrote the play?", a: "It was written by students in Class 8." },
                  { p: "ticket? £?", q: "How much is a ticket?", a: "A ticket costs £2.50." },
                  { p: "date?", q: "What date is the play?", a: "It's on 10th July." }
                ] }
            },
            {
              id: "task2",
              label: "Part 2 · Tình huống 2 (4C & 4D)",
              topic: "New College Shop",
              cardA: { code: "4C", title: "New College Shop", img: "assets/pages/ket5/vis_8.webp", bookPage: 101,
                info: ["Opposite Library", "This week only – everything half price", "Monday – Saturday, 8 am – 8 pm", "For paper, pens, bags ... and more!", "Manager: Tom Green"] },
              cardB: { code: "4D", title: "College Shop", img: "assets/pages/ket5/vis_6.webp", bookPage: 99,
                prompts: [
                  { p: "open every day?", q: "Is it open every day?", a: "No, it's open Monday to Saturday from 8 am to 8 pm." },
                  { p: "what / buy?", q: "What can you buy there?", a: "You can buy paper, pens, bags and more." },
                  { p: "low prices?", q: "Are the prices low?", a: "Yes, this week only everything is half price." },
                  { p: "where?", q: "Where is the shop?", a: "It's opposite the library." },
                  { p: "closing time?", q: "What time does it close?", a: "It closes at 8 pm." }
                ] }
            }
          ]
        }
      ]
    },
    {
      id: "ket6",
      title: "KET – CUP 6",
      subtitle: "4 Test",
      bookName: "Cambridge English: Key 6",
      hasFrames: true,
      tests: [
        {
          id: "t1",
          title: "Test 1",
          p3Page: { img: "assets/pages/ket6/p3_t1.webp", bookPage: 35, label: "Paper 3 · Speaking (Trang 35)" },
          framePages: [
            { img: "assets/pages/ket6/frame_t1_1.webp", bookPage: 104, label: "Frame Part 1 (Trang 104)" },
            { img: "assets/pages/ket6/frame_t1_2.webp", bookPage: 105, label: "Frame Part 2.1 (Trang 105)" },
            { img: "assets/pages/ket6/frame_t1_3.webp", bookPage: 106, label: "Frame Part 2.2 (Trang 106)" }
          ],
          tasks: [
            {
              id: "task1",
              label: "Part 2 · Tình huống 1 (1A & 1B)",
              topic: "Blue Sky International Airport",
              cardA: { code: "1A", title: "Blue Sky International Airport", img: "assets/pages/ket6/vis_1.webp", bookPage: 96,
                info: ["Opens next January", "Cheap flights to the USA", "8 miles from city centre", "Car park for 2000 cars"] },
              cardB: { code: "1B", title: "New Airport", img: "assets/pages/ket6/vis_3.webp", bookPage: 98,
                prompts: [
                  { p: "name / airport?", q: "What is the name of the airport?", a: "It's Blue Sky International Airport." },
                  { p: "where / airport?", q: "Where is the airport?", a: "It's 8 miles from the city centre." },
                  { p: "when / open?", q: "When does it open?", a: "It opens next January." },
                  { p: "expensive flights?", q: "Are the flights expensive?", a: "No, there are cheap flights to the USA." },
                  { p: "car park?", q: "Is there a car park?", a: "Yes, a car park for 2,000 cars." }
                ] }
            },
            {
              id: "task2",
              label: "Part 2 · Tình huống 2 (1C & 1D)",
              topic: "Cheap Flights",
              cardA: { code: "1C", title: "Cheap Flights", img: "assets/pages/ket6/vis_5.webp", bookPage: 100,
                info: ["Internet bookings only: www.cheaptravel.com", "London to Hong Kong", "From £400 return", "Every Monday", "New planes with televisions and computer games"] },
              cardB: { code: "1D", title: "Cheap Flights", img: "assets/pages/ket6/vis_7.webp", bookPage: 102,
                prompts: [
                  { p: "where / fly to?", q: "Where do the flights go to?", a: "From London to Hong Kong." },
                  { p: "cost?", q: "How much does a flight cost?", a: "From £400 return." },
                  { p: "fly / weekends?", q: "Do they fly at weekends?", a: "No, they fly every Monday." },
                  { p: "TV / plane?", q: "Is there a TV on the plane?", a: "Yes, new planes have televisions and computer games." },
                  { p: "internet address?", q: "What is the internet address?", a: "It's www.cheaptravel.com." }
                ] }
            }
          ]
        },
        {
          id: "t2",
          title: "Test 2",
          p3Page: { img: "assets/pages/ket6/p3_t2.webp", bookPage: 55, label: "Paper 3 · Speaking (Trang 55)" },
          framePages: [
            { img: "assets/pages/ket6/frame_t2_1.webp", bookPage: 107, label: "Frame Part 1 (Trang 107)" },
            { img: "assets/pages/ket6/frame_t2_2.webp", bookPage: 108, label: "Frame Part 2.1 (Trang 108)" },
            { img: "assets/pages/ket6/frame_t2_3.webp", bookPage: 109, label: "Frame Part 2.2 (Trang 109)" }
          ],
          tasks: [
            {
              id: "task1",
              label: "Part 2 · Tình huống 1 (2A & 2B)",
              topic: "International College Summer Picnic",
              cardA: { code: "2A", title: "International College Summer Picnic", img: "assets/pages/ket6/vis_3.webp", bookPage: 98,
                info: ["In Victoria Park", "Saturday 29th June", "Dance to the music of The Starmen", "Starts 4pm", "Please bring food"] },
              cardB: { code: "2B", title: "Picnic", img: "assets/pages/ket6/vis_1.webp", bookPage: 96,
                prompts: [
                  { p: "where / picnic?", q: "Where is the picnic?", a: "It's in Victoria Park." },
                  { p: "date?", q: "What date is it?", a: "It's on Saturday 29th June." },
                  { p: "start? (clock)?", q: "What time does it start?", a: "It starts at 4 pm." },
                  { p: "what / take?", q: "What should we take?", a: "Please bring food." },
                  { p: "music?", q: "Will there be music?", a: "Yes, you can dance to the music of The Starmen." }
                ] }
            },
            {
              id: "task2",
              label: "Part 2 · Tình huống 2 (2C & 2D)",
              topic: "Summer Palace Restaurant",
              cardA: { code: "2C", title: "Summer Palace Restaurant", img: "assets/pages/ket6/vis_7.webp", bookPage: 102,
                info: ["The best Chinese food in town!", "Special meals for children", "10 tables in our pretty garden", "To book a table – call 813729"] },
              cardB: { code: "2D", title: "Restaurant", img: "assets/pages/ket6/vis_5.webp", bookPage: 100,
                prompts: [
                  { p: "name / restaurant?", q: "What is the name of the restaurant?", a: "It's Summer Palace Restaurant." },
                  { p: "what kind / food?", q: "What kind of food do they serve?", a: "They serve Chinese food." },
                  { p: "eat outside?", q: "Can we eat outside?", a: "Yes, there are 10 tables in their pretty garden." },
                  { p: "good for families?", q: "Is it good for families?", a: "Yes, they have special meals for children." },
                  { p: "telephone number?", q: "What is the telephone number?", a: "It's 813729." }
                ] }
            }
          ]
        },
        {
          id: "t3",
          title: "Test 3",
          p3Page: { img: "assets/pages/ket6/p3_t3.webp", bookPage: 75, label: "Paper 3 · Speaking (Trang 75)" },
          framePages: [
            { img: "assets/pages/ket6/frame_t3_1.webp", bookPage: 110, label: "Frame Part 1 (Trang 110)" },
            { img: "assets/pages/ket6/frame_t3_2.webp", bookPage: 111, label: "Frame Part 2.1 (Trang 111)" },
            { img: "assets/pages/ket6/frame_t3_3.webp", bookPage: 112, label: "Frame Part 2.2 (Trang 112)" }
          ],
          tasks: [
            {
              id: "task1",
              label: "Part 2 · Tình huống 1 (3A & 3B)",
              topic: "Fit World Sports Shop",
              cardA: { code: "3A", title: "Fit World Sports Shop", img: "assets/pages/ket6/vis_2.webp", bookPage: 97,
                info: ["6 Bell Street", "Clothes for all sports, for adults and children", "Low prices on everything", "Open Monday – Saturday, 9am – 5pm"] },
              cardB: { code: "3B", title: "Sports Shop", img: "assets/pages/ket6/vis_4.webp", bookPage: 99,
                prompts: [
                  { p: "open every day?", q: "Is it open every day?", a: "No, it's open Monday to Saturday from 9 am to 5 pm." },
                  { p: "address?", q: "What is the address?", a: "It's at 6 Bell Street." },
                  { p: "sell tennis shoes?", q: "Do they sell clothes/shoes for tennis?", a: "They sell clothes for all sports." },
                  { p: "expensive?", q: "Is it expensive?", a: "No, there are low prices on everything." },
                  { p: "clothes / children?", q: "Do they have clothes for children?", a: "Yes, for adults and children." }
                ] }
            },
            {
              id: "task2",
              label: "Part 2 · Tình huống 2 (3C & 3D)",
              topic: "Town Running Race",
              cardA: { code: "3C", title: "Town Running Race", img: "assets/pages/ket6/vis_6.webp", bookPage: 101,
                info: ["Saturday 14th June", "From Clifton Bridge to Market Square", "For adults and children over 12 years old", "Great prizes – new sports clothes and trainers", "Call 848244"] },
              cardB: { code: "3D", title: "Running Race", img: "assets/pages/ket6/vis_8.webp", bookPage: 103,
                prompts: [
                  { p: "when / race?", q: "When is the race?", a: "It's on Saturday 14th June." },
                  { p: "for everyone?", q: "Is it for everyone?", a: "It's for adults and children over 12 years old." },
                  { p: "what / win?", q: "What can you win?", a: "You can win new sports clothes and trainers." },
                  { p: "where / start?", q: "Where does it start?", a: "It starts at Clifton Bridge (and goes to Market Square)." },
                  { p: "more information? (phone)?", q: "Where can I get more information?", a: "Call 848244." }
                ] }
            }
          ]
        },
        {
          id: "t4",
          title: "Test 4",
          p3Page: { img: "assets/pages/ket6/p3_t4.webp", bookPage: 95, label: "Paper 3 · Speaking (Trang 95)" },
          framePages: [
            { img: "assets/pages/ket6/frame_t4_1.webp", bookPage: 113, label: "Frame Part 1 (Trang 113)" },
            { img: "assets/pages/ket6/frame_t4_2.webp", bookPage: 114, label: "Frame Part 2.1 (Trang 114)" },
            { img: "assets/pages/ket6/frame_t4_3.webp", bookPage: 115, label: "Frame Part 2.2 (Trang 115)" }
          ],
          tasks: [
            {
              id: "task1",
              label: "Part 2 · Tình huống 1 (4A & 4B)",
              topic: "Adventure Tours",
              cardA: { code: "4A", title: "Adventure Tours", img: "assets/pages/ket6/vis_4.webp", bookPage: 99,
                info: ["4 Silver Street", "We need a tour guide to work in South America", "September – March", "You must speak English and Spanish", "Minimum 8 hours each day"] },
              cardB: { code: "4B", title: "Job with a Tour Company", img: "assets/pages/ket6/vis_2.webp", bookPage: 97,
                prompts: [
                  { p: "what / job?", q: "What is the job?", a: "It's a tour guide to work in South America." },
                  { p: "hours per day?", q: "How many hours per day is it?", a: "Minimum 8 hours each day." },
                  { p: "address / company?", q: "What is the company's address?", a: "It's at 4 Silver Street." },
                  { p: "work all year?", q: "Do you work all year?", a: "No, it's from September to March." },
                  { p: "speak other languages?", q: "Do you need to speak other languages?", a: "Yes, you must speak English and Spanish." }
                ] }
            },
            {
              id: "task2",
              label: "Part 2 · Tình huống 2 (4C & 4D)",
              topic: "City Walk",
              cardA: { code: "4C", title: "City Walk", img: "assets/pages/ket6/vis_8.webp", bookPage: 103,
                info: ["Friendly guides, see the old market and castle", "Starts: train station at 11am", "Finishes with lunch at Park Café", "On Saturdays", "All for only £15"] },
              cardB: { code: "4D", title: "Walk for Tourists", img: "assets/pages/ket6/vis_6.webp", bookPage: 101,
                prompts: [
                  { p: "where / start?", q: "Where does the walk start?", a: "It starts at the train station at 11 am." },
                  { p: "what / visit?", q: "What will we visit?", a: "You'll see the old market and castle." },
                  { p: "every day?", q: "Is it every day?", a: "No, it's on Saturdays." },
                  { p: "expensive?", q: "Is it expensive?", a: "No, it's only £15." },
                  { p: "lunch?", q: "Is lunch included?", a: "Yes, it finishes with lunch at Park Café." }
                ] }
            }
          ]
        }
      ]
    },
    {
      id: "ket7",
      title: "KET – CUP 7",
      subtitle: "4 Test",
      bookName: "Cambridge English: Key 7",
      hasFrames: true,
      tests: [
        {
          id: "t1",
          title: "Test 1",
          p3Page: { img: "assets/pages/ket7/p3_t1.webp", bookPage: 35, label: "Paper 3 · Speaking (Trang 35)" },
          framePages: [
            { img: "assets/pages/ket7/frame_t1_1.webp", bookPage: 104, label: "Frame Part 1 (Trang 104)" },
            { img: "assets/pages/ket7/frame_t1_2.webp", bookPage: 105, label: "Frame Part 2.1 (Trang 105)" },
            { img: "assets/pages/ket7/frame_t1_3.webp", bookPage: 106, label: "Frame Part 2.2 (Trang 106)" }
          ],
          tasks: [
            {
              id: "task1",
              label: "Part 2 · Tình huống 1 (1A & 1B)",
              topic: "City Sports",
              cardA: { code: "1A", title: "City Sports", img: "assets/pages/ket7/vis_1.webp", bookPage: 96,
                info: ["14 High Street", "Sale starts Monday 3 January", "Cheap skis, snowboards and jackets", "Open Monday to Saturday 9 a.m. – 6 p.m.", "For more information call 846730"] },
              cardB: { code: "1B", title: "Sports Shop", img: "assets/pages/ket7/vis_3.webp", bookPage: 98,
                prompts: [
                  { p: "address?", q: "What is the address?", a: "It's at 14 High Street." },
                  { p: "what / sell?", q: "What do they sell?", a: "They sell skis, snowboards and jackets." },
                  { p: "phone number?", q: "What is the phone number?", a: "It's 846730." },
                  { p: "open / Friday?", q: "Is it open on Friday?", a: "Yes, it's open Monday to Saturday." },
                  { p: "close? (clock)", q: "What time does it close?", a: "It closes at 6 p.m." }
                ] }
            },
            {
              id: "task2",
              label: "Part 2 · Tình huống 2 (1C & 1D)",
              topic: "Skiing Holiday",
              cardA: { code: "1C", title: "Skiing Holiday", img: "assets/pages/ket7/vis_5.webp", bookPage: 100,
                info: ["In the beautiful Blue Mountains", "18–24 February", "Only £800! Skis and boots included!", "Stay in comfortable hotel with good views", "Go to www.holiday.com"] },
              cardB: { code: "1D", title: "Skiing Holiday", img: "assets/pages/ket7/vis_7.webp", bookPage: 102,
                prompts: [
                  { p: "where / holiday?", q: "Where is the holiday?", a: "In the Blue Mountains." },
                  { p: "cost / £?", q: "How much does it cost?", a: "It costs £800." },
                  { p: "when?", q: "When is it?", a: "From 18 to 24 February." },
                  { p: "pay extra / skis and boots?", q: "Do I pay extra for skis and boots?", a: "No, skis and boots are included." },
                  { p: "website?", q: "What is the website?", a: "It's www.holiday.com." }
                ] }
            }
          ]
        },
        {
          id: "t2",
          title: "Test 2",
          p3Page: { img: "assets/pages/ket7/p3_t2.webp", bookPage: 55, label: "Paper 3 · Speaking (Trang 55)" },
          framePages: [
            { img: "assets/pages/ket7/frame_t2_1.webp", bookPage: 107, label: "Frame Part 1 (Trang 107)" },
            { img: "assets/pages/ket7/frame_t2_2.webp", bookPage: 108, label: "Frame Part 2.1 (Trang 108)" },
            { img: "assets/pages/ket7/frame_t2_3.webp", bookPage: 109, label: "Frame Part 2.2 (Trang 109)" }
          ],
          tasks: [
            {
              id: "task1",
              label: "Part 2 · Tình huống 1 (2A & 2B)",
              topic: "River Island Café",
              cardA: { code: "2A", title: "River Island Café", img: "assets/pages/ket7/vis_3.webp", bookPage: 98,
                info: ["Opposite the cinema", "Monday – Saturday 9 a.m. – 11 p.m.", "Excellent coffee and cakes", "Sit inside, or in our beautiful garden", "Great place to meet friends"] },
              cardB: { code: "2B", title: "Café", img: "assets/pages/ket7/vis_1.webp", bookPage: 96,
                prompts: [
                  { p: "name / café?", q: "What is the name of the café?", a: "It's River Island Café." },
                  { p: "where?", q: "Where is it?", a: "It's opposite the cinema." },
                  { p: "what / sell?", q: "What does it sell?", a: "It sells coffee and cakes." },
                  { p: "open / Sundays?", q: "Is it open on Sundays?", a: "No, it's open Monday to Saturday." },
                  { p: "sit outside?", q: "Can we sit outside?", a: "Yes, you can sit in their beautiful garden." }
                ] }
            },
            {
              id: "task2",
              label: "Part 2 · Tình huống 2 (2C & 2D)",
              topic: "Cake-making Course",
              cardA: { code: "2C", title: "Cake-making Course", img: "assets/pages/ket7/vis_7.webp", bookPage: 102,
                info: ["Saturday 8 July, 9 a.m. – 5 p.m.", "Top chef Frank Martin will teach you to make cakes and biscuits", "£50 (Lunch in Frank's café)", "Call Frank on 866354"] },
              cardB: { code: "2D", title: "Cake-making Course", img: "assets/pages/ket7/vis_5.webp", bookPage: 100,
                prompts: [
                  { p: "date / course?", q: "What date is the course?", a: "It's on Saturday 8 July." },
                  { p: "cost? / £?", q: "How much does it cost?", a: "It costs £50." },
                  { p: "start? (clock)", q: "What time does it start?", a: "It starts at 9 a.m." },
                  { p: "learn / cook biscuits?", q: "Will I learn to cook biscuits?", a: "Yes, you'll learn to make cakes and biscuits." },
                  { p: "telephone number?", q: "What is the telephone number?", a: "It's 866354." }
                ] }
            }
          ]
        },
        {
          id: "t3",
          title: "Test 3",
          p3Page: { img: "assets/pages/ket7/p3_t3.webp", bookPage: 75, label: "Paper 3 · Speaking (Trang 75)" },
          framePages: [
            { img: "assets/pages/ket7/frame_t3_1.webp", bookPage: 110, label: "Frame Part 1 (Trang 110)" },
            { img: "assets/pages/ket7/frame_t3_2.webp", bookPage: 111, label: "Frame Part 2.1 (Trang 111)" },
            { img: "assets/pages/ket7/frame_t3_3.webp", bookPage: 112, label: "Frame Part 2.2 (Trang 112)" }
          ],
          tasks: [
            {
              id: "task1",
              label: "Part 2 · Tình huống 1 (3A & 3B)",
              topic: "Car Museum",
              cardA: { code: "3A", title: "Car Museum", img: "assets/pages/ket7/vis_2.webp", bookPage: 97,
                info: ["26 Station Road", "Lots of cars from famous films!", "Open daily 10 a.m. – 5 p.m.", "Ticket prices: Adults £7.00, Children £4.00", "Lovely café for hot and cold snacks"] },
              cardB: { code: "3B", title: "Museum", img: "assets/pages/ket7/vis_4.webp", bookPage: 99,
                prompts: [
                  { p: "address?", q: "What is the address?", a: "It's at 26 Station Road." },
                  { p: "what / see?", q: "What can you see?", a: "Lots of cars from famous films." },
                  { p: "adult ticket? / £?", q: "How much is an adult ticket?", a: "An adult ticket is £7.00." },
                  { p: "open / Wednesdays?", q: "Is it open on Wednesdays?", a: "Yes, it's open daily from 10 a.m. to 5 p.m." },
                  { p: "buy / food?", q: "Can I buy food there?", a: "Yes, there is a café for hot and cold snacks." }
                ] }
            },
            {
              id: "task2",
              label: "Part 2 · Tình huống 2 (3C & 3D)",
              topic: "The Boat Show",
              cardA: { code: "3C", title: "The Boat Show", img: "assets/pages/ket7/vis_6.webp", bookPage: 101,
                info: ["At West Park", "On Sunday 5 August", "Doors open 8 a.m.", "Find out about all the latest boats and sailing", "Buy boats, sailing clothes and shoes", "www.boats.com"] },
              cardB: { code: "3D", title: "Boat Show", img: "assets/pages/ket7/vis_8.webp", bookPage: 103,
                prompts: [
                  { p: "where / show?", q: "Where is the show?", a: "It's at West Park." },
                  { p: "when / show?", q: "When is the show?", a: "It's on Sunday 5 August." },
                  { p: "start? (clock)", q: "What time does it start?", a: "Doors open at 8 a.m." },
                  { p: "what / sell?", q: "What do they sell?", a: "They sell boats, sailing clothes and shoes." },
                  { p: "website?", q: "What is the website?", a: "It's www.boats.com." }
                ] }
            }
          ]
        },
        {
          id: "t4",
          title: "Test 4",
          p3Page: { img: "assets/pages/ket7/p3_t4.webp", bookPage: 95, label: "Paper 3 · Speaking (Trang 95)" },
          framePages: [
            { img: "assets/pages/ket7/frame_t4_1.webp", bookPage: 113, label: "Frame Part 1 (Trang 113)" },
            { img: "assets/pages/ket7/frame_t4_2.webp", bookPage: 114, label: "Frame Part 2.1 (Trang 114)" },
            { img: "assets/pages/ket7/frame_t4_3.webp", bookPage: 115, label: "Frame Part 2.2 (Trang 115)" }
          ],
          tasks: [
            {
              id: "task1",
              label: "Part 2 · Tình huống 1 (4A & 4B)",
              topic: "College Library",
              cardA: { code: "4A", title: "College Library", img: "assets/pages/ket7/vis_4.webp", bookPage: 99,
                info: ["First floor, next to art room", "Open 8 a.m. till 10 p.m.", "Books on all subjects, DVDs to rent", "24 excellent new computers", "Bring student card to join library"] },
              cardB: { code: "4B", title: "College Library", img: "assets/pages/ket7/vis_2.webp", bookPage: 97,
                prompts: [
                  { p: "where / library?", q: "Where is the library?", a: "On the first floor, next to the art room." },
                  { p: "open / evenings?", q: "Is it open in the evenings?", a: "Yes, it's open from 8 a.m. till 10 p.m." },
                  { p: "good computers?", q: "Does it have good computers?", a: "Yes, it has 24 excellent new computers." },
                  { p: "how / join?", q: "How do I join?", a: "Bring your student card to join the library." },
                  { p: "DVDs?", q: "Does it have DVDs?", a: "Yes, there are DVDs to rent." }
                ] }
            },
            {
              id: "task2",
              label: "Part 2 · Tình huống 2 (4C & 4D)",
              topic: "Story-writing Competition",
              cardA: { code: "4C", title: "Story-writing Competition", img: "assets/pages/ket7/vis_8.webp", bookPage: 103,
                info: ["For ages 15–18", "Stories must be about nature", "Write 500–1000 words", "Best story wins a laptop!", "Send stories to: david@college.com by 5 April"] },
              cardB: { code: "4D", title: "Story-writing Competition", img: "assets/pages/ket7/vis_6.webp", bookPage: 101,
                prompts: [
                  { p: "competition for 16-year-olds?", q: "Is the competition for 16-year-olds?", a: "Yes, it's for ages 15 to 18." },
                  { p: "how many words?", q: "How many words should the story be?", a: "Between 500 and 1,000 words." },
                  { p: "what / write about?", q: "What should we write about?", a: "Stories must be about nature." },
                  { p: "email address?", q: "What is the email address?", a: "Send stories to david@college.com." },
                  { p: "what / first prize?", q: "What is the first prize?", a: "The best story wins a laptop." }
                ] }
            }
          ]
        }
      ]
    }
  ]
};
