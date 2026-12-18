import { portfolioConfig } from '../data/portfolioData';

export function getBuddyReply(rawQuery: string): string {
  const q = rawQuery.toLowerCase().trim();
  if (!q) {
    return "Ask me anything about Shivam's projects, skills, internship, education, or how to get in touch!";
  }

  // Greeting
  if (/^(hi|hello|hey|hola|namaste|yo)\b/.test(q)) {
    return "Hi! I'm Shivam's AI Buddy. Ask me about my projects (like Vastra Track or RentPilot), skills, ProAzure internship, hackathon win, or contact info.";
  }

  // Thanks
  if (/\b(thanks|thank you|thx|ty)\b/.test(q)) {
    return "You're welcome! Let me know if you'd like to explore my projects or connect via email.";
  }

  // Specific projects
  for (const project of portfolioConfig.projects) {
    const titleLower = project.title.toLowerCase();
    const idLower = project.id.toLowerCase();
    if (
      q.includes(titleLower) ||
      q.includes(idLower) ||
      (project.id === 'vastra-track' && q.includes('vastra')) ||
      (project.id === 'rent-pilot' && q.includes('rentpilot')) ||
      (project.id === 'ai-submission-detector' && (q.includes('plagiarism') || q.includes('detector') || q.includes('submission'))) ||
      (project.id === 'car-price-prediction' && q.includes('car')) ||
      (project.id === 'agriguru' && (q.includes('agriguru') || q.includes('krushi')))
    ) {
      const links: string[] = [];
      if (project.githubUrl) links.push(`GitHub: ${project.githubUrl}`);
      if (project.liveUrl) links.push(`Live Demo: ${project.liveUrl}`);
      return `I built ${project.title} (${project.tags.join(', ')}). ${project.summary}${
        links.length ? ` ${links.join(' | ')}` : ''
      }`;
    }
  }

  // All projects
  if (/\b(project|projects|work|built|portfolio)\b/.test(q)) {
    const names = portfolioConfig.projects.map((p) => p.title).join(', ');
    return `I've built 5 main projects: ${names}. Ask me about any of them for details!`;
  }

  // Skills
  if (/\b(skill|skills|tech|stack|language|languages|framework|tool|tools|backend|frontend|database)\b/.test(q)) {
    const top = portfolioConfig.skillGroups
      .map((g) => `${g.category}: ${g.skills.map((s) => s.name).join(', ')}`)
      .slice(0, 4)
      .join(' | ');
    return `My core technical skills include ${top}.`;
  }

  // Experience / Internships / Hackathon
  if (/\b(intern|internship|internships|experience|proazure|work history|company|hackathon|winner)\b/.test(q)) {
    const list = portfolioConfig.experience
      .map((e) => `${e.role} at ${e.company} (${e.dates})`)
      .join('; ');
    return `My experience & milestones include: ${list}.`;
  }

  // Education / Diploma / B.Tech
  if (/\b(education|college|university|jspm|diploma|b\.?tech|school|rt-?mssu|ratan tata|degree)\b/.test(q)) {
    const { degree, institution, period, cgpa } = portfolioConfig.education;
    return `I'm pursuing my ${degree} at ${institution} (${period}), after completing my Computer Science Diploma at JSPM's Bhivrabai Sawant Polytechnic (${cgpa}).`;
  }

  // Certificates
  if (/\b(cert|certificate|certificates|certification|infosys|uniathena|simplilearn)\b/.test(q)) {
    const count = portfolioConfig.certificates.length;
    const sample = portfolioConfig.certificates
      .map((c) => c.title)
      .join(', ');
    return `I have ${count} recognitions and certifications in my portfolio: ${sample}.`;
  }

  // Coding profiles / DSA / CodeChef / LeetCode
  if (/\b(leetcode|codechef|dsa|achievement|achievements|problem|problems|competitive|silver)\b/.test(q)) {
    return `I've solved 173+ problems on CodeChef (Silver League: ${portfolioConfig.urls.codechef}) and practice DSA on LeetCode (${portfolioConfig.urls.leetcode}), and won 1st Place in a Hackathon at RT-MSSU.`;
  }

  // Resume
  if (/\b(resume|cv|pdf)\b/.test(q)) {
    return `You can view or download my resume at ${portfolioConfig.contact.resumeUrl}.`;
  }

  // Contact / Email / Socials
  if (/\b(contact|email|mail|reach|linkedin|github|hire|available|availability)\b/.test(q)) {
    return `I'm open to software development opportunities! You can email me at ${portfolioConfig.contact.email}, or connect on LinkedIn (${portfolioConfig.urls.linkedin}) and GitHub (${portfolioConfig.urls.github}).`;
  }

  // Location
  if (/\b(location|where|based|city|pune|india|maharashtra)\b/.test(q)) {
    return `I'm based in ${portfolioConfig.personal.location} and studying at ${portfolioConfig.education.institution}.`;
  }

  return `I don't have that on my portfolio yet. You can email me directly at ${portfolioConfig.contact.email}.`;
}
