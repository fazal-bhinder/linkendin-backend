const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // Create demo users
  const hashedPassword = await bcrypt.hash('password123', 10);

  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@demo.com' },
    update: {},
    create: {
      email: 'admin@demo.com',
      password: hashedPassword,
      name: 'Admin User',
      bio: 'Platform administrator and community manager. Passionate about building meaningful connections and fostering engaging discussions.',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
    }
  });

  const regularUser = await prisma.user.upsert({
    where: { email: 'user@demo.com' },
    update: {},
    create: {
      email: 'user@demo.com',
      password: hashedPassword,
      name: 'John Doe',
      bio: 'Software developer passionate about technology and innovation. Always eager to learn and share knowledge with the community.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
    }
  });

  const janeUser = await prisma.user.upsert({
    where: { email: 'jane@demo.com' },
    update: {},
    create: {
      email: 'jane@demo.com',
      password: hashedPassword,
      name: 'Jane Smith',
      bio: 'Product manager with 5+ years of experience. Love connecting with fellow professionals and sharing insights about product development.',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face'
    }
  });

  const mikeUser = await prisma.user.upsert({
    where: { email: 'mike@demo.com' },
    update: {},
    create: {
      email: 'mike@demo.com',
      password: hashedPassword,
      name: 'Mike Johnson',
      bio: 'UX/UI Designer creating beautiful and functional user experiences. Always excited to collaborate and share design insights.',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face'
    }
  });

  console.log('✅ Demo users created');

  // Create sample posts
  const samplePosts = [
    {
      content: "Just finished building this amazing community platform! 🚀 The tech stack includes Next.js, Node.js, and PostgreSQL. The UI is built with Shadcn/ui and Framer Motion for smooth animations. What do you think about the modern approach to social networking?",
      authorId: adminUser.id
    },
    {
      content: "Excited to share that I've been working on some innovative features for our platform. The combination of real-time updates and beautiful animations really makes the user experience stand out. Looking forward to your feedback!",
      authorId: adminUser.id
    },
    {
      content: "As a software developer, I'm always amazed by how technology can bring people together. This platform is a perfect example of that - clean code, beautiful design, and meaningful connections. What's your favorite tech stack for building social applications?",
      authorId: regularUser.id
    },
    {
      content: "The importance of user experience in modern applications cannot be overstated. When users feel comfortable and engaged, they're more likely to contribute meaningfully to the community. What UX principles do you think are most important?",
      authorId: regularUser.id
    },
    {
      content: "Product management is all about understanding user needs and delivering value. I love how this platform balances simplicity with powerful features. The key is making complex functionality feel intuitive. What's your approach to product development?",
      authorId: janeUser.id
    },
    {
      content: "Design is not just about aesthetics - it's about solving problems and creating meaningful experiences. The attention to detail in this platform's UI really shows how thoughtful design can enhance user engagement. What design trends are you most excited about?",
      authorId: mikeUser.id
    },
    {
      content: "Collaboration is the future of work. Platforms like this make it easier than ever to connect with like-minded professionals, share knowledge, and build meaningful relationships. How do you prefer to network in the digital age?",
      authorId: janeUser.id
    },
    {
      content: "The power of community cannot be underestimated. Whether you're a developer, designer, or product manager, having a supportive network of professionals can accelerate your growth and open new opportunities. What communities have been most valuable to your career?",
      authorId: mikeUser.id
    }
  ];

  for (const post of samplePosts) {
    await prisma.post.create({
      data: post
    });
  }

  console.log('✅ Sample posts created');

  // Add some likes
  const posts = await prisma.post.findMany();
  const users = [adminUser, regularUser, janeUser, mikeUser];

  // Create some random likes
  for (let i = 0; i < 15; i++) {
    const randomUser = users[Math.floor(Math.random() * users.length)];
    const randomPost = posts[Math.floor(Math.random() * posts.length)];

    try {
      await prisma.like.create({
        data: {
          userId: randomUser.id,
          postId: randomPost.id
        }
      });
    } catch (error) {
      // Ignore duplicate likes
    }
  }

  console.log('✅ Sample likes created');

  // Add some comments
  const sampleComments = [
    "This is absolutely amazing! The UI is so clean and intuitive.",
    "Great work! I love how smooth the animations are.",
    "The tech stack choice is perfect for this type of application.",
    "This reminds me of LinkedIn but with a much better user experience.",
    "The attention to detail in the design is impressive.",
    "I can see this becoming a popular platform for professionals.",
    "The real-time features are really well implemented.",
    "This is exactly what the market needs - a modern professional network."
  ];

  for (let i = 0; i < 10; i++) {
    const randomUser = users[Math.floor(Math.random() * users.length)];
    const randomPost = posts[Math.floor(Math.random() * posts.length)];
    const randomComment = sampleComments[Math.floor(Math.random() * sampleComments.length)];

    await prisma.comment.create({
      data: {
        content: randomComment,
        userId: randomUser.id,
        postId: randomPost.id
      }
    });
  }

  console.log('✅ Sample comments created');

  console.log('🎉 Database seeding completed successfully!');
  console.log('\n📋 Demo Credentials:');
  console.log('Admin: admin@demo.com / password123');
  console.log('User: user@demo.com / password123');
  console.log('Jane: jane@demo.com / password123');
  console.log('Mike: mike@demo.com / password123');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  }); 