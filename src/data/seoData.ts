
const SITE_URL = "https://booksbymaggie.com";

const absoluteImage = (path: string) =>
  path.startsWith("http") ? path : `${SITE_URL}${path}`;

export const bookSEOData = {
  creation: {
    title: "Creation as told by Maggie - Children's Bible Story Book",
    description: "Discover God's creation story through Maggie's eyes! A children's Bible book in English, Spanish, and Italian — perfect for teaching kids about God's world.",
    keywords: [
      "creation story for children",
      "children's bible stories",
      "christian children's books",
      "creation book for kids",
      "bible stories for toddlers",
      "religious picture books",
      "God's creation children's book",
      "multilingual bible stories",
      "spanish christian books for kids",
      "italian bible stories children"
    ],
    ogImage: absoluteImage("/lovable-uploads/2541c224-1f8f-49ba-af72-b6d7d52bb1a7.png")
  },
  "noah": {
    title: "Noah's Ark as told by Maggie - Children's Bible Adventure",
    description: "Join Maggie as she tells the story of Noah's Ark! A captivating children's Bible book with beautiful illustrations and engaging storytelling for kids.",
    keywords: [
      "noah's ark children's book",
      "bible stories for kids",
      "noah's ark picture book",
      "christian children's literature",
      "animal stories for children",
      "bible adventures for kids",
      "religious books for toddlers",
      "noah and the flood story",
      "children's bible collection",
      "maggie bible stories"
    ],
    ogImage: absoluteImage("/lovable-uploads/6eafedb9-930e-4688-8ed6-23f6eea36ca1.png")
  },
  jonah: {
    title: "Jonah as told by Maggie - Children's Bible Story",
    description: "Experience the story of Jonah and the whale through Maggie's storytelling! A children's Bible book about obedience, forgiveness, and God's love.",
    keywords: [
      "jonah and the whale children's book",
      "bible stories for kids",
      "jonah children's bible",
      "whale story for children",
      "christian picture books",
      "bible adventures kids",
      "religious stories for children",
      "obedience stories for kids",
      "forgiveness children's books",
      "maggie tells bible stories"
    ],
    ogImage: absoluteImage("/lovable-uploads/c970bc57-998b-46d1-ae91-2a990f12a72e.png")
  },
  "gods-love": {
    title: "God's Love as told by Maggie - Children's Christian Book",
    description: "Discover the depth of God's love through Maggie's heartwarming storytelling! A children's book that teaches kids about God's unconditional love and care.",
    keywords: [
      "god's love children's book",
      "christian books for kids",
      "children's bible stories",
      "god's love picture book",
      "religious books for children",
      "faith stories for kids",
      "christian picture books",
      "god's care children's book",
      "bible stories about love",
      "maggie christian stories"
    ],
    ogImage: absoluteImage("/lovable-uploads/e318e838-5b07-4cb8-bec7-25b2c12f9a63.png")
  },
  "ai-adventures": {
    title: "AI Adventures with Maggie - Educational Children's Book",
    description: "Join Maggie on AI adventures! A unique educational book that introduces children to artificial intelligence in a fun, age-appropriate way.",
    keywords: [
      "ai for kids",
      "artificial intelligence children's book",
      "technology books for children",
      "stem education kids",
      "computer science for children",
      "educational picture books",
      "maggie adventures",
      "tech literacy for kids",
      "ai education children",
      "future technology kids book"
    ],
    ogImage: absoluteImage("/lovable-uploads/AI-Adventures-with-Maggie-new-cover.png")
  },
  "christmas": {
    title: "Christmas as told by Maggie - Kids Christian Book",
    description: "The Christmas story through God's promises with Maggie! See how every prophecy came true on that holy night — perfect for teaching kids about Jesus' birth.",
    keywords: [
      "christmas story for children",
      "children's christmas bible book",
      "nativity story for kids",
      "christian christmas books",
      "jesus birth children's book",
      "christmas picture book kids",
      "biblical christmas story",
      "prophecy christmas children",
      "religious christmas books",
      "god's promises children's book",
      "christian holiday books kids",
      "christmas devotional children",
      "bethlehem story kids",
      "maggie christmas book"
    ],
    ogImage: absoluteImage("/lovable-uploads/christmas-cover.jpg")
  },
  "thanksgiving": {
    title: "Thanksgiving as told by Maggie - Children's Christian Book",
    description: "Celebrate Thanksgiving with Maggie! A heartwarming children's story about gratitude, family, and God's blessings — perfect for the holiday season.",
    keywords: [
      "thanksgiving story for children",
      "children's thanksgiving book",
      "christian thanksgiving books",
      "gratitude story for kids",
      "thanksgiving picture book",
      "faith-based thanksgiving",
      "kids thanksgiving devotional",
      "maggie thanksgiving",
      "thankfulness children's book",
      "harvest story kids"
    ],
    ogImage: absoluteImage("/lovable-uploads/thanksgiving-cover.jpg")
  },
  "easter": {
    title: "Free Easter Story by Maggie - Download for Kids & Families",
    description: "Download Maggie's free Easter story PDF! A heartwarming children's story about hope, love, and new beginnings — perfect for families and Sunday school.",
    keywords: [
      "free easter story for children",
      "easter children's book pdf",
      "free christian easter book",
      "easter story for kids",
      "easter sunday school resources",
      "free easter download children",
      "christian easter story kids",
      "maggie easter story",
      "easter picture book free",
      "resurrection story children"
    ],
    ogImage: absoluteImage("/lovable-uploads/easter-cover.png")
  },
  "independence-day": {
    title: "Independence Day by Maggie - Fourth of July Kids Book",
    description: "Celebrate America's 250th birthday with Maggie and Matteo! A patriotic Fourth of July story about the Declaration of Independence — perfect for ages 4–10.",
    keywords: [
      "independence day book for kids",
      "fourth of july children's book",
      "patriotic story for children",
      "american history kids book",
      "declaration of independence kids",
      "fourth of july picture book",
      "america's 250th anniversary book",
      "maggie independence day",
      "patriotic bedtime story",
      "children's american history book",
      "founding fathers story kids",
      "july 4th book for children"
    ],
    ogImage: absoluteImage("/lovable-uploads/independence-day-cover.jpg")
  }
};

export const homeSEOData = {
  title: "Books by Maggie | Bible Stories, Games & Family Adventures",
  description: "Discover faith-filled children's books, free stories, coloring pages and games with Maggie and friends. Explore Maggie's Bookshelf and Clubhouse.",
  keywords: [
    "children's bible stories",
    "christian children's books",
    "bible stories for kids",
    "religious picture books",
    "christian literature children",
    "bible adventures kids",
    "maggie bible stories",
    "children's christian education",
    "faith books for children",
    "biblical stories toddlers",
    "christian picture books",
    "religious education kids",
    "bible story collection children",
    "christian books for toddlers",
    "bible stories with illustrations"
  ],
  ogImage: absoluteImage("/lovable-uploads/maggie1.jpg")
};
