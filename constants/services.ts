import { 
  Smartphone, 
  Code, 
  Brain, 
  TrendingUp, 
  Search, 
  Rocket,
  CheckCircle2,
  Cpu,
  Layers,
  Shield,
  Zap,
  BarChart3,
  Activity
} from 'lucide-react';

export interface Service {
  slug: string;
  icon: any;
  title: string;
  description: string;
  inDepthDescription: string;
  keyFeatures: string[];
  methodology: { step: string; detail: string }[];
  metrics: { label: string; value: string }[];
  deliverables: string[];
  technologies: string[];
  image: string;
  faqs: { question: string; answer: string }[];
  benefits: { title: string; description: string }[];
}

export const services: Service[] = [
  {
    slug: 'mobile-app-development',
    icon: Smartphone,
    title: 'Mobile App Development',
    description: 'Native and Cross-Platform engineering for iOS and Android.',
    inDepthDescription: 'In the mobile-first era, your application is the most direct touchpoint between your brand and your customers. We specialize in building high-performance, feature-rich mobile applications that provide intuitive user experiences and foster long-term loyalty. Our engineering team leverages cutting-edge frameworks like React Native and Swift to ensure your app is scalable, secure, and ready for the global market.',
    keyFeatures: [
      'React Native & Swift Expertise',
      'Secure End-to-End Encryption',
      'Offline-First Data Architecture',
      'Optimized App Store Presence'
    ],
    methodology: [
      { step: 'Strategy & UX Blueprinting', detail: 'We map out the user journey, identifying every possible interaction point to ensure a seamless experience.' },
      { step: 'Core Engineering', detail: 'Using React Native or Swift, we build a robust, modular codebase that functions perfectly across devices.' },
      { step: 'Rigorous QA Testing', detail: 'Comprehensive testing on over 50 real devices to ensure zero crashes and peak performance.' },
      { step: 'Deployment & Scaling', detail: 'Handling the technicalities of App Store and Play Store launches while planning for rapid growth.' }
    ],
    metrics: [
      { label: 'Avg Store Rating', value: '4.9/5' },
      { label: 'App Load Time', value: '< 1s' },
      { label: 'User Retention', value: '+45%' },
      { label: 'Daily Active Users (avg)', value: '10K+' }
    ],
    deliverables: ['Native Source Code', 'UI/UX Interactive Prototypes', 'API Integration Docs', 'Post-Launch Analytics Suite'],
    technologies: ['React Native', 'Swift', 'Kotlin', 'Firebase', 'GraphQL'],
    image: 'https://images.pexels.com/photos/1092671/pexels-photo-1092671.jpeg',
    faqs: [
      { question: 'Do you build native or cross-platform apps?', answer: 'We do both! We recommend the best approach based on your specific performance requirements and budget.' },
      { question: 'How long does development take?', answer: 'A typical MVP takes 3-4 months, depending on the complexity of the features.' }
    ],
    benefits: [
      { title: 'Increased Engagement', description: 'Direct notifications and user-friendly design keep customers coming back.' },
      { title: 'Brand Loyalty', description: 'A polished app reflects a premium brand, building long-term trust.' }
    ]
  },
  {
    slug: 'web-app-development',
    icon: Code,
    title: 'Web App Development',
    description: 'Next-gen web applications built for scale and speed.',
    inDepthDescription: 'Modern web applications require more than just a beautiful interface; they need backend power, lightning-fast load times, and rock-solid security. Our team utilizes Next.js 14 and serverless architectures to create enterprise-level web platforms that deliver superior performance and a competitive edge.',
    keyFeatures: [
      'Next.js 14 App Router Focus',
      'Full-Stack TypeScript Efficiency',
      'Advanced Edge Middleware',
      'Complex 3rd Party Integrations'
    ],
    methodology: [
      { step: 'Architecture Design', detail: 'Modeling scalable database schemas and serverless functions for maximum uptime.' },
      { step: 'Sprint-Based Development', detail: 'Bi-weekly development cycles to ensure stability and regular feature releases.' },
      { step: 'Core Web Vital Optimization', detail: 'Focusing on LCP, FID, and CLS to ensure the best possible SEO and user experience.' },
      { step: 'Infrastructure as Code', detail: 'Automated deployment pipelines to Vercel/AWS for a zero-downtime experience.' }
    ],
    metrics: [
      { label: 'Lighthouse Score', value: '98/100' },
      { label: 'Global Latency', value: '< 200ms' },
      { label: 'Uptime Reliability', value: '99.99%' },
      { label: 'Cost Savings', value: '30%' }
    ],
    deliverables: ['Full Source Access', 'CI/CD Pipeline Setup', 'System Architecture Docs', 'Performance Audit Logs'],
    technologies: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'Tailwind'],
    image: 'https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg',
    faqs: [
      { question: 'Will my web app be mobile-friendly?', answer: 'Yes, all our web applications are built with a "mobile-first" responsive design strategy.' },
      { question: 'Can you integrate with my existing CRM?', answer: 'Absolutely. We specialize in API-driven integrations with everything from Salesforce to HubSpot.' }
    ],
    benefits: [
      { title: 'Superior Performance', description: 'Next.js rendering ensures your users never have to wait.' },
      { title: 'SEO Dominance', description: 'Technically optimized structures to help you climb search rankings.' }
    ]
  },
  {
    slug: 'ai-machine-learning',
    icon: Brain,
    title: 'AI & Machine Learning',
    description: 'Intelligent automation to future-proof your business.',
    inDepthDescription: 'Artificial Intelligence is no longer just for big tech. We help businesses of all sizes integrate AI-driven solutions—from automated customer support to advanced data analytics—to streamline operations and unlock new revenue streams. We focus on ethical, scalable, and practical AI implementation.',
    keyFeatures: [
      'Custom LLM & RAG Pipelines',
      'Business Process Automation',
      'Fine-Tuned Domain Models',
      'Vector Database Architecture'
    ],
    methodology: [
      { step: 'Data Discovery', detail: 'Audit of your current data to identify opportunities for automation and insights.' },
      { step: 'Model Selection', detail: 'Choosing the right models (OpenAI, Anthropic, or Open Source) for your specific use case.' },
      { step: 'Engineering & Integration', detail: 'Building robust integration layers with Python and LangChain.' },
      { step: 'AI Guardrails & Testing', detail: 'Implementing strict filters to prevent hallucinations and ensure data privacy.' }
    ],
    metrics: [
      { label: 'Manual Time Saved', value: '40hr/wk' },
      { label: 'Model Precision', value: '96.5%' },
      { label: 'Inference Speed', value: '350ms' },
      { label: 'Error Reduction', value: '85%' }
    ],
    deliverables: ['Custom AI Roadmap', 'Trained Model Endpoints', 'RAG Framework Implementation', 'Dataset Accuracy Reports'],
    technologies: ['Python', 'OpenAI', 'LangChain', 'Pinecone', 'PyTorch'],
    image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg',
    faqs: [
      { question: 'Is my data secure with AI?', answer: 'Yes, we use private API instances and ensure that your data is never used to train public models.' },
      { question: 'What is RAG?', answer: 'Retrieval Augmented Generation allows an AI to use your specific business documents to provide accurate answers.' }
    ],
    benefits: [
      { title: 'Efficiency at Scale', description: 'Automate repetitive tasks so your team can focus on creative strategy.' },
      { title: 'Predictive Insights', description: 'Turn your historical data into a roadmap for future growth.' }
    ]
  },
  {
    slug: 'digital-marketing',
    icon: TrendingUp,
    title: 'Digital Marketing',
    description: 'Data-driven strategies for high-ROI performance.',
    inDepthDescription: 'Marketing is more than just impressions; it\'s about conversions. Our digital marketing strategies are built on a foundation of deep data analysis and creative excellence. We combine Meta Ads, Google Ads, and content strategy to create a full-funnel approach that transforms visitors into loyal customers.',
    keyFeatures: [
      'Full-Funnel ROAS Scaling',
      'Omni-Channel Attribution',
      'Creative Alpha Ad Sprints',
      'Strategic CRO Optimization'
    ],
    methodology: [
      { step: 'Funnel Analysis', detail: 'Audit of your current customer journey to find and fix performance leakages.' },
      { step: 'Campaign Launch', detail: 'Precision-targeted ads launched across Meta, Google, and TikTok.' },
      { step: 'Continuous Optimization', detail: 'Daily budget and ad set tweaks based on real-time performance data.' },
      { step: 'Detailed Reporting', detail: 'Full executive dashboards showing every dollar spent and every dollar earned.' }
    ],
    metrics: [
      { label: 'Avg ROAS', value: '4.8x' },
      { label: 'CPL Reduction', value: '-35%' },
      { label: 'CTR Growth', value: '+120%' },
      { label: 'Conversion Lift', value: '+60%' }
    ],
    deliverables: ['Performance Audit Report', 'Full Ad Creative Suite', 'Attribution Pixel Setup', 'Competitor Gap Analysis'],
    technologies: ['Meta Ads', 'Google Ads', 'HubSpot', 'Google Analytics 4'],
    image: 'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg',
    faqs: [
      { question: 'Which platform is best for my business?', answer: 'We analyze your target audience to recommend the highest-yield platform for you.' },
      { question: 'How much budget do I need?', answer: 'We scale with you. We start with testing budgets and only increase spend once ROI is proven.' }
    ],
    benefits: [
      { title: 'Scalable Growth', description: 'Our systems are built to scale your revenue exponentially.' },
      { title: 'Data Clarity', description: 'Stop guessing which ads work; see the clear data and attribution.' }
    ]
  },
  {
    slug: 'enterprise-seo',
    icon: Search,
    title: 'Enterprise SEO',
    description: 'Dominating organic search through technical authority.',
    inDepthDescription: 'SEO is the most sustainable way to grow your business. We go beyond simple keywords to focus on tactical semantic dominance and site architecture. Our Enterprise SEO service positions your brand as the definitive authority in your niche, ensuring you own the search engine results pages.',
    keyFeatures: [
      'Semantic Content Clusters',
      'Technical Site Hygiene Audit',
      'Premium Backlink Outreach',
      'LSI Keyword Strategy'
    ],
    methodology: [
      { step: 'Technical Remediation', detail: 'Fixing complex crawler issues, sitemaps, and core web vital red zones.' },
      { step: 'Content Engine Deployment', detail: 'Producing high-intent, authoritative pages that answer specific user queries.' },
      { step: 'Authority Building', detail: 'Gaining quality backlinks from high DR (Domain Rating) industry leaders.' },
      { step: 'Monitoring & Adjusting', detail: 'Real-time tracking of SERP position movements and algorithm updates.' }
    ],
    metrics: [
      { label: 'Organic Traffic', value: '+210%' },
      { label: 'Top 3 Keywords', value: '45+' },
      { label: 'Domain Rating (DR)', value: '+28' },
      { label: 'Search Visibility', value: '94%' }
    ],
    deliverables: ['SEO Growth Roadmap', 'Authority Link Portfolio', 'Technical Audit Log', 'Monthly Keyword Tracking'],
    technologies: ['Ahrefs', 'Screaming Frog', 'SurferSEO', 'Search Console'],
    image: 'https://images.pexels.com/photos/270637/pexels-photo-270637.jpeg',
    faqs: [
      { question: 'How long until I see results?', answer: 'SEO is a marathon. Significant results typically start showing between 3-6 months.' },
      { question: 'Do you handle the content writing?', answer: 'Yes, our team of technical writers handles everything from planning to publishing.' }
    ],
    benefits: [
      { title: 'Sustainable Traffic', description: 'Earn clicks for years without recurring ad spend.' },
      { title: 'Authority Bias', description: 'Ranking high on Google automatically builds brand trust.' }
    ]
  },
  {
    slug: 'devops-cloud-infrastructure',
    icon: Rocket,
    title: 'DevOps & Cloud Infrastructure',
    description: 'Scalable infrastructure for global performance.',
    inDepthDescription: 'A robust cloud infrastructure is the backbone of any digital enterprise. We build resilient, automated systems that ensure your applications are always available, secure, and ready to scale. Our DevOps experts focus on automation and security so your development team can focus on code.',
    keyFeatures: [
      'Infrastructure as Code (IaC)',
      'Zero-Downtime CI/CD',
      'Serverless Scalability',
      'IAM & Cloud Security Protocols'
    ],
    methodology: [
      { step: 'Infrastructure Mapping', detail: 'Designing multi-region, resilient cloud architectures using AWS or Azure.' },
      { step: 'Terraform Automation', detail: 'Automating everything from server rollout to network security groups.' },
      { step: 'Pipeline Engineering', detail: 'Building seamless GitHub Actions for testing and automated deployment.' },
      { step: '24/7 Monitoring Setup', detail: 'Implementing robust alert systems to catch and fix issues before users see them.' }
    ],
    metrics: [
      { label: 'Uptime (SLA)', value: '99.99%' },
      { label: 'Cloud Cost Savings', value: '25%' },
      { label: 'Deployment Speed', value: '12x/day' },
      { label: 'Incident MTTR', value: '< 8m' }
    ],
    deliverables: ['Terraform/Kubernetes Scripts', 'Security Hardening Report', 'Migration Roadmap', '24/7 Alert Dashboard'],
    technologies: ['AWS', 'Terraform', 'Docker', 'Kubernetes', 'Datadog'],
    image: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg',
    faqs: [
      { question: 'Can you migrate our legacy servers to AWS?', answer: 'Yes, we have a proven roadmap for zero-downtime migrations from on-prem to cloud.' },
      { question: 'How do you handle security?', answer: 'We implement "Security by Design" using least-privilege IAM and encrypted data-at-rest.' }
    ],
    benefits: [
      { title: 'Global Scaling', description: 'Launch to new regions in seconds with infrastructure automation.' },
      { title: 'Peace of Mind', description: 'Rest easy knowing automated systems are monitoring your health 24/7.' }
    ]
  }
];
