import { useEffect, useState } from 'react';

export default function App() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const projects = [
    {
      title: "Healthcare Management Platform",
      env: "AWS, Terraform, Kubernetes, Jenkins, Docker, CloudWatch, RDS",
      achievements: [
        "Reduced infrastructure deployment time by 75%",
        "Improved availability from 97% to 99.95%",
        "Reduced cloud cost by 30%",
        "Improved security compliance by 40%"
      ]
    },
    {
      title: "Learning Management System (LMS)",
      env: "Azure, AKS, Azure DevOps, Docker, Azure Monitor",
      achievements: [
        "Reduced release cycle from 2 days to 2 hours",
        "Improved platform performance by 35%",
        "Reduced production incidents by 50%",
        "Increased deployment success rate to 98%"
      ]
    },
    {
      title: "Real Estate Management Portal",
      env: "AWS, EC2, RDS, S3, Route53, CloudFront, Jenkins",
      achievements: [
        "Reduced page load time by 45%",
        "Reduced monthly cloud costs by 25%",
        "Improved response time by 40%",
        "Increased infrastructure reliability to 99.9%"
      ]
    }
  ];

  const experiences = [
    {
      company: "NEXT CLOUDWAVE SOLUTIONS",
      role: "Cloud Engineer",
      period: "Sep 2024 – Present",
      location: "Hyderabad",
      details: "Manage AWS and Azure cloud infrastructure, provision infrastructure using Terraform (IaC), deploy and manage Docker and Kubernetes workloads, build CI/CD pipelines using Jenkins and GitHub Actions, Linux administration, server hardening, patch management, troubleshooting, configure monitoring and alerting solutions, handle incidents via ServiceNow, support cloud security and IAM policies."
    },
    {
      company: "NEXT CLOUDWAVE SOLUTIONS",
      role: "Jr Cloud Engineer",
      period: "Aug 2023 – Sep 2024",
      location: "Hyderabad",
      details: "Assisted in managing AWS and Azure infrastructure, supported Infrastructure as Code using Terraform, worked with Docker and Kubernetes, monitored cloud resources and Linux servers, assisted with CI/CD processes, implemented IAM policies and backup procedures."
    },
    {
      company: "NCORE TECHNOLOGY",
      role: "Network Engineer",
      period: "Aug 2022 – Jul 2023",
      location: "Hyderabad",
      details: "LAN/WAN troubleshooting and monitoring, routing and switching fundamentals, DNS, DHCP, VLANs, IP addressing, documentation and incident support, Cisco Packet Tracer and basic network administration."
    }
  ];

  const skills = {
    "Cloud Platforms": [
      "AWS (EC2, VPC, IAM, S3, RDS, Lambda, CloudFormation, Route53, CloudWatch, EKS, ELB, Auto Scaling, SNS, SQS, Secrets Manager)",
      "Microsoft Azure (VMs, VNets, NSG, Azure AD, App Services, Storage Accounts, Azure Monitor, Key Vault, Azure Kubernetes Service, Load Balancer)"
    ],
    "Infrastructure & System Administration": [
      "Windows Server Administration", "Linux Administration", "Active Directory", "VMware", "Hyper-V", "System Administration"
    ],
    "Networking": [
      "Routing & Switching", "TCP/IP", "OSPF", "VLANs", "Inter-VLAN Routing", "DNS", "DHCP", "NAT", "VPN", "ACLs", "STP", "EtherChannel", "LAN/WAN Technologies", "Wireless Networking", "Cisco IOS", "Network Monitoring", "Troubleshooting"
    ],
    "DevOps & Automation": [
      "Terraform", "Docker", "Kubernetes", "Jenkins", "GitHub Actions", "Ansible", "CI/CD Pipeline Automation"
    ],
    "Tools & Technologies": [
      "Cisco Packet Tracer", "PuTTY", "SQL", "MySQL", "Python", "HTML", "CSS", "JavaScript"
    ],
    "ERP Knowledge": [
      "SAP ABAP on S/4HANA", "Open SQL", "Reports", "Data Dictionary", "Smart Forms", "Debugging", "Basic Enhancements"
    ]
  };

  const navItems = ['About', 'Projects', 'Experience', 'Skills', 'Education', 'Contact'];

  return (
    <div className="bg-neutral-950 text-neutral-100 min-h-screen font-sans overflow-x-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@100;200;300;400;500;600;700;800;900&display=swap');
        
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInLeft {
          from { opacity: 0; transform: translateX(-40px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes fadeInRight {
          from { opacity: 0; transform: translateX(40px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in-up { animation: fadeInUp 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards; }
        .animate-fade-in-left { animation: fadeInLeft 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards; }
        .animate-fade-in-right { animation: fadeInRight 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards; }
        .animate-scale-in { animation: scaleIn 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards; }
        .golden-text { color: #D4AF37; }
        .golden-bg { background-color: #D4AF37; }
        .golden-gradient { background: linear-gradient(135deg, #D4AF37 0%, #B8860B 100%); }
        .tracking-tight { letter-spacing: -0.025em; }
        .tracking-wide { letter-spacing: 0.025em; }
        .shadow-modern { box-shadow: 0 20px 60px -15px rgba(0, 0, 0, 0.5); }
        .skill-tag { transition: all 0.3s ease; }
        .skill-tag:hover { transform: translateY(-3px); box-shadow: 0 8px 25px rgba(212, 175, 55, 0.2); }
        .project-card { transition: all 0.4s ease; }
        .project-card:hover { transform: translateY(-8px); box-shadow: 0 30px 60px -12px rgba(212, 175, 55, 0.15); }
        .experience-item { transition: all 0.3s ease; }
        .experience-item:hover { background: #222222; }
        .social-link { transition: all 0.3s ease; }
        .social-link:hover { color: #E0C87B; }
        .nav-link { position: relative; }
        .nav-link::after { content: ''; position: absolute; bottom: -4px; left: 0; width: 0; height: 1.5px; background: linear-gradient(90deg, #D4AF37, #B8860B); transition: width 0.3s ease; }
        .nav-link:hover::after { width: 100%; }
      `}</style>

      {/* Header */}
      <header className="fixed top-0 w-full z-50 border-b border-neutral-800 bg-neutral-950/80 backdrop-blur">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-lg font-extrabold tracking-wider" style={{ color: '#D4AF37' }}>
            ZUBAIR UDDIN MOHAMMED
          </div>
          <nav className="hidden md:flex space-x-10">
            {navItems.map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className="text-neutral-400 hover:text-neutral-100 nav-link text-xs font-medium tracking-wider uppercase"
              >
                {item}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 text-center border-b border-neutral-800 relative">
        <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #D4AF37 1px, transparent 0)' }}></div>
        <div className="container mx-auto max-w-4xl relative">
          <div className={isVisible ? 'animate-fade-in-up' : 'opacity-0'} style={{ animationDelay: '0.2s' }}>
            <h1 className="text-5xl md:text-7xl font-extrabold mb-8 tracking-tight" style={{ background: 'linear-gradient(90deg, #FFFFFF 0%, #CCCCCC 50%, #D4AF37 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Cloud Engineer
            </h1>
            <p className="text-xl md:text-2xl text-neutral-400 mb-12 font-light">
              AWS & Azure Specialist | Terraform | Docker | Kubernetes | DevOps
            </p>
          </div>
          <div className={isVisible ? 'animate-fade-in-up' : 'opacity-0'} style={{ animationDelay: '0.4s' }}>
            <div className="flex flex-wrap justify-center gap-x-12 gap-y-4 text-neutral-500 mb-16">
              <span className="hover:text-neutral-300 transition-colors">Jiddah, Makkah, Saudi Arabia</span>
              <span className="hover:text-neutral-300 transition-colors">+966 57 922 3409</span>
              <a href="mailto:mdxzubair1926@gmail.com" className="hover:text-neutral-300 transition-colors">mdxzubair1926@gmail.com</a>
            </div>
          </div>
          <div className={isVisible ? 'animate-scale-in' : 'opacity-0'} style={{ animationDelay: '0.6s' }}>
            <div className="w-32 h-0.5 mx-auto golden-bg"></div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6">
        <div className="container mx-auto max-w-3xl">
          <div className={isVisible ? 'animate-fade-in-up' : 'opacity-0'} style={{ animationDelay: '0.3s' }}>
            <h2 className="text-3xl md:text-4xl font-extrabold mb-16 text-center tracking-tight" style={{ color: '#D4AF37' }}>Professional Overview</h2>
          </div>
          <div className={isVisible ? 'animate-fade-in-left' : 'opacity-0'} style={{ animationDelay: '0.5s' }}>
            <div className="bg-neutral-900 p-10 rounded-3xl shadow-modern">
              <p className="text-neutral-300 leading-relaxed mb-8 text-lg font-light">
                Cloud Engineer with 2.5 years of experience designing, deploying, and managing secure and scalable infrastructure across AWS and Microsoft Azure environments. Specialized in transforming complex infrastructure challenges into streamlined, cost-effective solutions.
              </p>
              <div className="grid md:grid-cols-2 gap-12">
                <div>
                  <h3 className="font-semibold mb-4 tracking-wide" style={{ color: '#D4AF37' }}>Core Competencies</h3>
                  <ul className="text-neutral-300 space-y-3">
                    {['Cloud Infrastructure Architecture', 'Infrastructure as Code', 'Linux System Administration', 'DevOps Pipeline Engineering', 'Container Orchestration'].map((item) => (
                      <li key={item} className="flex items-center">
                        <span className="mr-3 text-lg" style={{ color: '#D4AF37' }}>✦</span> {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold mb-6 tracking-wide" style={{ color: '#D4AF37' }}>Technical Skills</h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <h4 className="text-sm font-medium text-neutral-400 mb-2">Cloud Technologies</h4>
                      <div className="flex flex-wrap gap-2">
                        {['AWS', 'Azure'].map((skill) => (
                          <span key={skill} className="px-3 py-1 bg-neutral-800 rounded-full text-sm border border-neutral-700">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-neutral-400 mb-2">DevOps & Tools</h4>
                      <div className="flex flex-wrap gap-2">
                        {['Terraform', 'Docker', 'Kubernetes', 'Jenkins'].map((skill) => (
                          <span key={skill} className="px-3 py-1 bg-neutral-800 rounded-full text-sm border border-neutral-700">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 px-6 bg-neutral-900/50">
        <div className="container mx-auto max-w-5xl">
          <div className={isVisible ? 'animate-fade-in-up' : 'opacity-0'} style={{ animationDelay: '0.3s' }}>
            <h2 className="text-3xl md:text-4xl font-extrabold mb-20 text-center tracking-tight" style={{ color: '#D4AF37' }}>Featured Projects</h2>
          </div>
          <div className="space-y-14">
            {projects.map((project, idx) => (
              <div 
                key={idx} 
                className={isVisible ? 'animate-fade-in-up project-card bg-neutral-900 p-10 rounded-3xl' : 'opacity-0'}
                style={{ animationDelay: `${0.4 + idx * 0.2}s` }}
              >
                <div className="flex items-start justify-between mb-6">
                  <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight" style={{ color: '#D4AF37' }}>{project.title}</h3>
                  <span className="text-xs uppercase tracking-wider text-neutral-500 bg-neutral-800 px-4 py-2 rounded-full">
                    {idx === 0 ? 'Healthcare' : idx === 1 ? 'Education' : 'Real Estate'}
                  </span>
                </div>
                <p className="text-neutral-400 mb-8 text-sm">{project.env}</p>
                <ul className="space-y-4">
                  {project.achievements.map((achievement, i) => (
                    <li key={i} className="text-neutral-300 flex items-start">
                      <span className="mr-3 font-bold" style={{ color: '#D4AF37' }}>✓</span>
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className={isVisible ? 'animate-fade-in-up' : 'opacity-0'} style={{ animationDelay: '0.3s' }}>
            <h2 className="text-3xl md:text-4xl font-extrabold mb-20 text-center tracking-tight" style={{ color: '#D4AF37' }}>Career Journey</h2>
          </div>
          <div className="space-y-12">
            {experiences.map((exp, idx) => (
              <div 
                key={idx} 
                className={isVisible ? 'animate-fade-in-right experience-item bg-neutral-900 rounded-2xl p-8' : 'opacity-0'}
                style={{ animationDelay: `${0.4 + idx * 0.2}s` }}
              >
                <div className="flex items-start">
                  <div className="w-12 h-12 rounded-full mr-8 mt-2" style={{ background: 'linear-gradient(135deg, #D4AF37 0%, #B8860B 100%)', boxShadow: '0 0 20px rgba(212, 175, 55, 0.4)' }}></div>
                  <div className="flex-1">
                    <div className="flex flex-wrap justify-between items-start mb-6">
                      <div>
                        <h3 className="text-xl md:text-2xl font-extrabold tracking-tight" style={{ color: '#D4AF37' }}>{exp.company}</h3>
                        <p className="text-neutral-300 font-medium">{exp.role}</p>
                      </div>
                      <div className="text-right text-sm text-neutral-400">
                        <p>{exp.period}</p>
                        <p>{exp.location}</p>
                      </div>
                    </div>
                    <p className="text-neutral-300 leading-relaxed">{exp.details}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 px-6 bg-neutral-900/50">
        <div className="container mx-auto max-w-6xl">
          <div className={isVisible ? 'animate-fade-in-up' : 'opacity-0'} style={{ animationDelay: '0.3s' }}>
            <h2 className="text-3xl md:text-4xl font-extrabold mb-20 text-center tracking-tight" style={{ color: '#D4AF37' }}>Technical Skills</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(skills).map(([category, items], idx) => (
              <div 
                key={category} 
                className={isVisible ? 'animate-fade-in-up bg-neutral-900 rounded-2xl p-6 skill-tag' : 'opacity-0'}
                style={{ animationDelay: `${0.4 + idx * 0.1}s` }}
              >
                <div className="flex items-center mb-4">
                  <div className="w-2 h-2 rounded-full mr-3" style={{ backgroundColor: '#D4AF37' }}></div>
                  <h3 className="text-base font-bold tracking-wide text-white">{category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {items.map((item) => (
                    <span 
                      key={item} 
                      className="px-3 py-1.5 rounded-lg text-sm text-neutral-400 border border-neutral-700 hover:border-amber-500/50 hover:text-amber-200 transition-all duration-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-24 px-6">
        <div className="container mx-auto max-w-3xl">
          <div className={isVisible ? 'animate-fade-in-up' : 'opacity-0'} style={{ animationDelay: '0.3s' }}>
            <h2 className="text-3xl md:text-4xl font-extrabold mb-16 text-center tracking-tight" style={{ color: '#D4AF37' }}>Education</h2>
          </div>
          <div className={isVisible ? 'animate-scale-in' : 'opacity-0'} style={{ animationDelay: '0.5s' }}>
            <div className="bg-neutral-900 p-12 rounded-3xl text-center shadow-modern">
              <h3 className="text-xl md:text-2xl font-extrabold mb-3 tracking-tight" style={{ color: '#D4AF37' }}>Kasireddy Narayanreddy College of Engineering & Research</h3>
              <p className="text-neutral-300 mb-2">Bachelor's Degree in Computer Science</p>
              <p className="text-neutral-400">May 2019 – June 2023</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6 bg-neutral-900 text-white relative">
        <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #D4AF37 1px, transparent 0)' }}></div>
        <div className="container mx-auto max-w-3xl relative">
          <div className={isVisible ? 'animate-fade-in-up' : 'opacity-0'} style={{ animationDelay: '0.3s' }}>
            <h2 className="text-3xl md:text-4xl font-extrabold mb-20 text-center tracking-tight" style={{ color: '#D4AF37' }}>Let's Connect</h2>
          </div>
          <div className={isVisible ? 'animate-fade-in-up' : 'opacity-0'} style={{ animationDelay: '0.5s' }}>
            <div className="text-center space-y-10">
              <a 
                href="mailto:mdxzubair1926@gmail.com" 
                className="inline-block text-3xl md:text-4xl hover:underline social-link font-extrabold tracking-tight"
                style={{ color: '#D4AF37' }}
              >
                mdxzubair1926@gmail.com
              </a>
              <div className="flex justify-center gap-12">
                <a 
                  href="https://linkedin.com/in/mdxzubair08" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="social-link font-extrabold tracking-wide"
                  style={{ color: '#D4AF37' }}
                >
                  LinkedIn
                </a>
                <a 
                  href="tel:+966579223409" 
                  className="social-link font-extrabold tracking-wide"
                  style={{ color: '#D4AF37' }}
                >
                  +966 57 922 3409
                </a>
              </div>
              <p className="text-neutral-600 text-sm mt-16 max-w-md mx-auto">
                Based in Jiddah, Makkah, Saudi Arabia | Transferable Iqama | Immediate Joining Available
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center border-t border-neutral-800">
        <p className="text-neutral-600">
          © 2025 ZUBAIR UDDIN MOHAMMED. All rights reserved.
        </p>
      </footer>
    </div>
  );
}