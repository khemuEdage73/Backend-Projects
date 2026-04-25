const mongoose = require("mongoose");

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
}

main()
  .then(() => console.log("connection successful"))
  .catch((err) => console.log(err));

const Chat = require("./models/chat.js");

Chat.insertMany([
  {
    from: "Khemu",
    to: "Rahul",
    message: "Hey Rahul, how are you?",
    created_at: new Date(),
  },
  {
    from: "Rahul",
    to: "Khemu",
    message: "I am good, what about you?",
    created_at: new Date(),
  },
  {
    from: "Amit",
    to: "Neha",
    message: "Did you complete the task?",
    created_at: new Date(),
  },
  {
    from: "Neha",
    to: "Amit",
    message: "Yes, I submitted it today",
    created_at: new Date(),
  },
  {
    from: "Priya",
    to: "Rohit",
    message: "Let's meet tomorrow",
    created_at: new Date(),
  },
  {
    from: "Rohit",
    to: "Priya",
    message: "Sure, what time?",
    created_at: new Date(),
  },
  {
    from: "Ankit",
    to: "Simran",
    message: "Call me when free",
    created_at: new Date(),
  },
  {
    from: "Simran",
    to: "Ankit",
    message: "Okay, will call tonight",
    created_at: new Date(),
  },
  {
    from: "Vikas",
    to: "Pooja",
    message: "Meeting is at 5 PM",
    created_at: new Date(),
  },
  {
    from: "Pooja",
    to: "Vikas",
    message: "Got it, see you there",
    created_at: new Date(),
  },

  {
    from: "Arjun",
    to: "Sneha",
    message: "Project update needed",
    created_at: new Date(),
  },
  {
    from: "Sneha",
    to: "Arjun",
    message: "Will send by evening",
    created_at: new Date(),
  },
  { from: "Karan", to: "Isha", message: "Lunch?", created_at: new Date() },
  {
    from: "Isha",
    to: "Karan",
    message: "Yes, let's go at 1",
    created_at: new Date(),
  },
  {
    from: "Dev",
    to: "Meera",
    message: "Happy Birthday!",
    created_at: new Date(),
  },
  {
    from: "Meera",
    to: "Dev",
    message: "Thank you so much!",
    created_at: new Date(),
  },
  {
    from: "Sahil",
    to: "Riya",
    message: "Assignment done?",
    created_at: new Date(),
  },
  { from: "Riya", to: "Sahil", message: "Almost done", created_at: new Date() },
  {
    from: "Manish",
    to: "Kavya",
    message: "Check your email",
    created_at: new Date(),
  },
  {
    from: "Kavya",
    to: "Manish",
    message: "Received, thanks!",
    created_at: new Date(),
  },

  {
    from: "Ajay",
    to: "Nikita",
    message: "Join meeting now",
    created_at: new Date(),
  },
  {
    from: "Nikita",
    to: "Ajay",
    message: "Joining in 2 mins",
    created_at: new Date(),
  },
  { from: "Ravi", to: "Anu", message: "Dinner plans?", created_at: new Date() },
  {
    from: "Anu",
    to: "Ravi",
    message: "Let's order food",
    created_at: new Date(),
  },
  {
    from: "Varun",
    to: "Tina",
    message: "Where are you?",
    created_at: new Date(),
  },
  { from: "Tina", to: "Varun", message: "On my way", created_at: new Date() },
  {
    from: "Deepak",
    to: "Sana",
    message: "Send me notes",
    created_at: new Date(),
  },
  {
    from: "Sana",
    to: "Deepak",
    message: "Shared on WhatsApp",
    created_at: new Date(),
  },
  {
    from: "Harsh",
    to: "Divya",
    message: "Exam tomorrow!",
    created_at: new Date(),
  },
  {
    from: "Divya",
    to: "Harsh",
    message: "Yes, all the best!",
    created_at: new Date(),
  },

  {
    from: "Naveen",
    to: "Pallavi",
    message: "Check code once",
    created_at: new Date(),
  },
  {
    from: "Pallavi",
    to: "Naveen",
    message: "Looks good",
    created_at: new Date(),
  },
  {
    from: "Yash",
    to: "Komal",
    message: "Movie tonight?",
    created_at: new Date(),
  },
  {
    from: "Komal",
    to: "Yash",
    message: "Yes, let's go",
    created_at: new Date(),
  },
  {
    from: "Tarun",
    to: "Rekha",
    message: "Need help with SQL",
    created_at: new Date(),
  },
  {
    from: "Rekha",
    to: "Tarun",
    message: "Sure, I will help",
    created_at: new Date(),
  },
  {
    from: "Akash",
    to: "Ritu",
    message: "Submit report today",
    created_at: new Date(),
  },
  {
    from: "Ritu",
    to: "Akash",
    message: "Working on it",
    created_at: new Date(),
  },
  {
    from: "Gaurav",
    to: "Payal",
    message: "Good morning!",
    created_at: new Date(),
  },
  { from: "Payal", to: "Gaurav", message: "Morning!", created_at: new Date() },

  {
    from: "Sameer",
    to: "Alisha",
    message: "Ping me later",
    created_at: new Date(),
  },
  {
    from: "Alisha",
    to: "Sameer",
    message: "Sure thing",
    created_at: new Date(),
  },
  {
    from: "Rakesh",
    to: "Shreya",
    message: "Deadline today",
    created_at: new Date(),
  },
  {
    from: "Shreya",
    to: "Rakesh",
    message: "Will complete soon",
    created_at: new Date(),
  },
  {
    from: "Mohit",
    to: "Nisha",
    message: "Where is the file?",
    created_at: new Date(),
  },
  {
    from: "Nisha",
    to: "Mohit",
    message: "Check shared drive",
    created_at: new Date(),
  },
  {
    from: "Abhishek",
    to: "Priti",
    message: "Let's study together",
    created_at: new Date(),
  },
  {
    from: "Priti",
    to: "Abhishek",
    message: "Okay, sounds good",
    created_at: new Date(),
  },
  {
    from: "Kunal",
    to: "Aarti",
    message: "Call me urgent",
    created_at: new Date(),
  },
  {
    from: "Aarti",
    to: "Kunal",
    message: "Calling now",
    created_at: new Date(),
  },
]);

main().then(()=>console.log("inserted successfully")).catch(err => console.log(err));
