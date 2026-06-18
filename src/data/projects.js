export const PROJECTS_DATA = {
  quickcart: {
    title: 'QuickCart',
    tagline: 'Full-Stack Multi-Service Delivery Platform',
    challenge: 'Most delivery platforms focus on a single service category. QuickCart needed a unified system capable of handling multiple delivery workflows under one platform.',
    solution: 'Built a comprehensive MERN-stack platform that combines food delivery, grocery ordering, real-time order tracking, payment processing, and administration into a single scalable ecosystem.',
    metrics: [
      { label: 'Role Types', value: '4+', change: 'Users', changeType: 'positive' },
      { label: 'Database', value: 'MongoDB', change: 'Scalable', changeType: 'positive' },
      { label: 'Real-time', value: 'Socket.IO', change: 'Tracking', changeType: 'positive' },
      { label: 'Payments', value: 'Razorpay', change: 'Integrated', changeType: 'positive' },
    ],
    timeline: [
      { date: 'Phase 1', title: 'Architecture & Roles', description: 'Designed scalable JWT authentication and Multi-Role User Management.' },
      { date: 'Phase 2', title: 'Order Systems', description: 'Built distinct Food and Grocery ordering systems with Cart & Address management.' },
      { date: 'Phase 3', title: 'Real-Time Tracking', description: 'Integrated Socket.IO for live delivery tracking and Razorpay for seamless checkouts.' },
    ],
    techStack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO', 'JWT', 'Razorpay', 'Cloudinary'],
    features: ['Multi-Role Dashboard', 'Food & Grocery Ordering', 'Real-Time Order Updates', 'Delivery Tracking', 'Coupon & Inventory Management'],
    whatWorked: [
      'Modular backend architecture allowed distinct service categories to share core logic.',
      'Socket.IO enabled extremely responsive real-time order notifications.',
    ],
    lessonsLearned: [
      'Role-based access control (RBAC) required strict middleware to prevent privilege escalation.',
      'Handling concurrent orders required robust database aggregation pipelines.',
    ],
    nextSteps: 'Implementing an advanced recommendation engine based on user order history.',
    architecture: [
      { id: 'client', label: 'React Client', icon: '🌐' },
      { id: 'api', label: 'Express API Gateway', icon: '⚡' },
      { id: 'socket', label: 'Socket.IO Server', icon: '🔄' },
      { id: 'db', label: 'MongoDB Replica', icon: '🗄️' },
    ],
    codeSnippets: [
      {
        title: 'Real-time Order Tracking (Socket.IO)',
        language: 'javascript',
        code: `// Server-side Socket Event Handling
io.on('connection', (socket) => {
  socket.on('join_order_room', (orderId) => {
    socket.join(orderId);
    console.log(\`User joined order room: \${orderId}\`);
  });

  socket.on('update_location', async (data) => {
    // Broadcast courier location exclusively to the order room
    io.to(data.orderId).emit('location_updated', {
      lat: data.lat,
      lng: data.lng,
      timestamp: Date.now()
    });
  });
});`
      }
    ],
    livePreview: 'https://quickcart-webstore.vercel.app/',
    github: 'https://github.com/Sumukhms/quickcart',
    heroImage: '/images/quickcart.png',
    themeId: 'DARK_LUXURY',
  },
  edugram: {
    title: 'Edugram',
    tagline: 'Modern Learning Platform',
    challenge: 'Many educational platforms become cluttered and difficult to navigate, overwhelming users with poorly structured content.',
    solution: 'Designed a modern educational platform emphasizing simplicity, accessibility, and efficient content management while maintaining a clean user experience.',
    metrics: [
      { label: 'Frontend', value: 'React', change: 'Modern', changeType: 'positive' },
      { label: 'Backend', value: 'Node.js', change: 'Express', changeType: 'positive' },
      { label: 'Design', value: 'Tailwind', change: 'Responsive', changeType: 'positive' },
      { label: 'Architecture', value: 'Component', change: 'Based', changeType: 'positive' },
    ],
    timeline: [
      { date: 'Phase 1', title: 'UI/UX Design', description: 'Drafted a clean navigation system and mobile-friendly responsive design.' },
      { date: 'Phase 2', title: 'Content Delivery', description: 'Built backend APIs for structured content delivery and course organization.' },
      { date: 'Phase 3', title: 'User Experience', description: 'Polished the frontend with optimized learning workflows and modern component architecture.' },
    ],
    techStack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    features: ['User Authentication', 'Course Organization', 'Structured Content Delivery', 'Responsive UI', 'Clean Navigation System'],
    whatWorked: [
      'Component-based design with Tailwind CSS accelerated frontend development.',
      'Keeping the UI minimalistic significantly improved the perceived learning experience.',
    ],
    lessonsLearned: [
      'Structuring educational content requires deeply nested but easily queryable database schemas.',
    ],
    nextSteps: 'Integrating video streaming capabilities and progress tracking analytics.',
    architecture: [
      { id: 'frontend', label: 'Next.js App Router', icon: '🚀' },
      { id: 'auth', label: 'NextAuth.js', icon: '🔐' },
      { id: 'cms', label: 'Headless CMS', icon: '📝' },
    ],
    codeSnippets: [
      {
        title: 'Dynamic Content Routing',
        language: 'javascript',
        code: `export async function generateStaticParams() {
  const courses = await fetchCourses();
  
  return courses.map((course) => ({
    slug: course.slug,
  }));
}

export default async function CoursePage({ params }) {
  const data = await getCourseContent(params.slug);
  return <CourseViewer initialData={data} />;
}`
      }
    ],
    livePreview: 'https://edugram-web.vercel.app',
    github: 'https://github.com/Sumukhms/edugram',
    heroImage: '/images/edugram.png',
    themeId: 'WARM_EDITORIAL',
  },
  echomood: {
    title: 'Echomood',
    tagline: 'AI-Powered Mood Tracking & Reflection Platform',
    challenge: 'People often struggle to identify emotional patterns over time, lacking a simple way to track moods and discover trends.',
    solution: 'Developed an AI-powered application that helps users track emotions, reflect on experiences, and gain meaningful insights into their well-being through data visualization.',
    metrics: [
      { label: 'Core', value: 'AI', change: 'Powered', changeType: 'positive' },
      { label: 'Analysis', value: 'Sentiment', change: 'Tracking', changeType: 'positive' },
      { label: 'UX', value: 'Interactive', change: 'Dashboards', changeType: 'positive' },
      { label: 'Storage', value: 'MongoDB', change: 'History', changeType: 'positive' },
    ],
    timeline: [
      { date: 'Phase 1', title: 'Logging System', description: 'Built the core emotion logging and mood history database.' },
      { date: 'Phase 2', title: 'AI Integration', description: 'Integrated Sentiment Analysis workflows to generate personalized insights.' },
      { date: 'Phase 3', title: 'Data Visualization', description: 'Created an interactive dashboard for visual reflection and pattern discovery.' },
    ],
    techStack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'AI APIs'],
    features: ['Mood Tracking', 'Sentiment Analysis', 'Personalized Insights', 'Interactive Dashboard', 'Reflection System'],
    whatWorked: [
      'Using AI APIs for sentiment analysis provided deeper insights than manual user tagging.',
      'Interactive data visualizations made the reflection process highly engaging.',
    ],
    lessonsLearned: [
      'Handling AI API rate limits and response times requires graceful loading states in the UI.',
    ],
    nextSteps: 'Adding long-term trend forecasting and daily automated insight summaries.',
    livePreview: 'https://echomood-app.vercel.app/',
    github: null,
    heroImage: '/images/echomood_hero_dark.png',
    themeId: 'VIBRANT_GRADIENT',
  }
};
