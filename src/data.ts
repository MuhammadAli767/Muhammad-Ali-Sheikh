export const profile = {
  name: 'Muhammad Ali Sheikh',
  email: 'muhammadalisheikh767@gmail.com',
  linkedin: 'https://linkedin.com/in/muhammad-ali-sheikh-836934246',
  location: 'Karachi, Pakistan',
  cv: import.meta.env.VITE_CV_PATH || import.meta.env.BASE_URL + encodeURIComponent('Muhammad Ali Sheikh CV.pdf'),
};

export const groups = [
  ['Power Platform', 'Microsoft Power Apps|Canvas Apps|Model-Driven Apps|Microsoft Power Pages|Microsoft Power Automate|Microsoft Power BI|Microsoft Dataverse|Liquid Templates|FetchXML|Power Pages Web API|Power Pages Server Logic|Web Templates|Page Templates|Table Permissions|Web Roles|Custom Business Logic|Power Platform Integrations'],
  ['Dynamics 365', 'Microsoft Dynamics 365|Dynamics 365 CRM|Dataverse Customization|Custom Tables and Columns|Model-Driven Applications|Business Rules|Business Process Automation|Dynamics 365 Integrations|Business Central'],
  ['Azure & Cloud', 'Microsoft Azure|Azure Functions|Azure OpenAI|Azure AI Foundry|Microsoft Entra ID|Azure Key Vault|Application Insights|Serverless Architecture|Cloud Integrations|Cloud-Based Application Development'],
  ['Languages', 'JavaScript|C#|PHP|SQL|Dart|HTML5|CSS3'],
  ['Frontend', 'React.js|JavaScript|HTML|CSS|Bootstrap|jQuery|Responsive Web Design|UI Development|Component-Based Development'],
  ['Backend', 'PHP|C#|REST APIs|Server-Side Development|API Authentication|JSON Processing|Backend Integrations|Business Logic Implementation'],
  ['Mobile', 'Flutter|Dart|Cross-Platform Mobile Development|Mobile UI Development|Firebase Integration|Supabase Integration|REST API Integration|Mobile Application Backend Integration'],
  ['Databases', 'Microsoft Dataverse|Microsoft SQL Server|MySQL|MongoDB|Firebase Firestore|Supabase Database|Relational Databases|NoSQL Databases|Database Design|Data Management'],
  ['Backend Services', 'Firebase|Supabase|Firebase Authentication|Firestore|Cloud Storage|Supabase Authentication|Real-Time Data|Backend Services|Database Integration|API Integration'],
  ['Microsoft 365', 'SharePoint Online|SharePoint REST API|Microsoft Graph API|SharePoint Document Libraries|SharePoint Permissions|Microsoft 365 Integrations|Automated Document Management'],
  ['API Integrations', 'REST API Development|REST API Integration|Microsoft Graph API|Dataverse Web API|SharePoint API|OAuth 2.0|API Authentication|Access Tokens|Client ID and Client Secret|JSON Data Processing|Third-Party Integrations'],
] as const;

export const experience = [
  {
    company: 'Microsharp Solutions',
    role: 'Microsoft Dynamics Consultant / Power App Developer',
    dates: 'Sep 2025 – Present',
    location: 'Karachi, Pakistan (On-site)',
    current: true,
    summary: 'I deliver Dynamics 365 and Dataverse solutions for clients, from business applications and portals to workflow automation and reporting.',
    responsibilities: [
      'Design business solutions using Power Apps, Power Automate, Power Pages, and Power BI.',
      'Integrate Dataverse, SharePoint, and Azure Functions to automate business processes based on client requirements.',
      'Work with stakeholders to develop custom applications and dashboards that improve operations and support data-driven decisions.',
      'Customize Power Pages portals with reusable templates, Server Logic, JavaScript, and jQuery.',
      'Implement role-based access and custom data filtering with FetchXML.',
      'Integrate REST APIs and Microsoft Graph for document and image workflows.',
      'Manage Dataverse tables and relationships, build Power BI data models, and troubleshoot portal and Dataverse issues.',
    ],
  },
  {
    company: 'Trixone Technologies',
    role: 'Web Developer',
    dates: 'Nov 2023 – Aug 2025',
    location: 'Karachi, Pakistan (On-site)',
    current: false,
    summary: 'I developed and maintained web applications across the full software development lifecycle.',
    responsibilities: [
      'Developed and maintained web applications using C# and front-end development practices.',
      'Built and managed database-driven web solutions using PHP and JavaScript.',
    ],
  },
  {
    company: 'The Elev8 (Design & Development Agency)',
    role: 'Web Developer',
    dates: 'Jan 2023 – Oct 2023',
    location: '',
    current: false,
    summary: 'I developed web solutions using C# and HTML as part of a design and development agency team.',
    responsibilities: [],
  },
];

export const education = [
  {
    institution: 'Hamdard University, Karachi',
    qualification: 'Bachelor of Software Engineering',
    dates: '2021 – 2025',
    details: ['CGPA 3.38'],
  },
  {
    institution: 'Jinnah Government College',
    qualification: 'Intermediate in Computer Science',
    dates: '2019 – 2021',
    details: [],
  },
  {
    institution: 'S.M Public Academy',
    qualification: 'Matriculation in Computer Science',
    dates: '2019',
    details: [],
  },
];

export interface Project {
  id: 'chase' | 'server' | 'assistant' | 'sharepoint' | 'analytics' | 'web' | 'mobile';
  name: string;
  category: string;
  status: string;
  tags: string[];
  summary: string;
  description: string;
  sections: { title: string; items: string[] }[];
}

export const projects: Project[] = [
  {
    id: 'chase', name: 'Chase Enterprise Portal', category: 'Enterprise application development', status: 'Enterprise work',
    tags: ['Power Pages', 'Dataverse', 'JavaScript', 'Liquid', 'Server Logic', 'Power Automate', 'SharePoint'],
    summary: 'One portal for timesheets, safety checks, vehicle requests, and other daily operations.',
    description: 'An enterprise business portal developed to support multiple operational processes through customized modules, role-based access, data management, and workflow automation.',
    sections: [
      { title: 'Modules', items: ['Job Safety Analysis (JSA)', 'Timesheet Management', 'Vehicle Requests', 'Vehicle Inspections', 'Per Diem Management', 'Credit & Fuel Expenses', 'Spray Reports', 'Inspection Management'] },
      { title: 'My contributions', items: ['Portal interface customization', 'Server-side data retrieval', 'Role-based data access', 'Dataverse integration', 'Dynamic filtering and searching', 'Reusable Web Templates', 'SharePoint integration', 'Workflow automation'] },
    ],
  },
  {
    id: 'server', name: 'Power Pages Server Logic', category: 'Backend & enterprise development', status: 'Implementation',
    tags: ['Power Pages', 'Server Logic', 'Dataverse', 'JavaScript', 'FetchXML'],
    summary: 'Custom server-side logic for retrieving data and managing operations in Power Pages.',
    description: 'Implementation of custom server-side business logic to handle enterprise data retrieval and application operations more effectively.',
    sections: [{ title: 'Key areas', items: ['Server-side data processing', 'Dataverse integration', 'User-specific data retrieval', 'Administrator-level access handling', 'Reusable server-side functions', 'Improved maintainability', 'Custom business logic'] }],
  },
  {
    id: 'assistant', name: 'Azure OpenAI Business Assistant', category: 'Artificial intelligence & cloud', status: 'Concept',
    tags: ['Azure Functions', 'Azure OpenAI', 'Azure AI Foundry', 'Microsoft Dataverse'],
    summary: 'A chat assistant concept for finding business information using natural-language questions.',
    description: 'An AI-powered business assistant concept designed to process natural-language questions and retrieve relevant enterprise information.',
    sections: [{ title: 'Implementation areas', items: ['Azure Function App', 'Azure OpenAI integration', 'Natural-language query processing', 'Dataverse data retrieval', 'API-based communication', 'Authentication and security', 'Business data processing'] }],
  },
  {
    id: 'sharepoint', name: 'SharePoint Data & Image Integration', category: 'Cloud & API integration', status: 'Integration work',
    tags: ['SharePoint', 'Microsoft Graph API', 'Power Automate', 'Dataverse'],
    summary: 'SharePoint files and images connected to Microsoft business apps and workflows.',
    description: 'Integration of SharePoint document management with Microsoft business applications for handling enterprise files, images, and automated workflows.',
    sections: [{ title: 'Key areas', items: ['SharePoint document libraries', 'File and image retrieval', 'API integrations', 'Automated document management', 'Data migration', 'Backup workflows'] }],
  },
  {
    id: 'analytics', name: 'Power BI Business Intelligence', category: 'Business intelligence & analytics', status: 'Reporting work',
    tags: ['Power BI', 'Dataverse', 'SQL', 'Power Query'],
    summary: 'Reports and data models for tracking operations and business performance.',
    description: 'Working with business intelligence reports and data models to help organizations analyze operational information and monitor business performance.',
    sections: [{ title: 'Key areas', items: ['Dataverse connectivity', 'Data modeling', 'Business reporting', 'Dashboard development', 'Data analysis'] }],
  },
  {
    id: 'web', name: 'Web Development', category: 'Full-stack web development', status: 'Development focus',
    tags: ['HTML', 'CSS', 'JavaScript', 'React.js', 'PHP', 'MySQL'],
    summary: 'Responsive websites and web apps with database and third-party integrations.',
    description: 'Development of modern, responsive websites and dynamic web applications with interactive interfaces, backend functionality, database connectivity, and third-party integrations.',
    sections: [{ title: 'Key areas', items: ['Responsive interfaces', 'Component-based UI development', 'Backend functionality', 'Database connectivity', 'Third-party integrations'] }],
  },
  {
    id: 'mobile', name: 'Flutter Mobile Development', category: 'Mobile application development', status: 'Development focus',
    tags: ['Flutter', 'Dart', 'Firebase', 'Supabase', 'MongoDB'],
    summary: 'Cross-platform Flutter apps connected to APIs and backend services.',
    description: 'Cross-platform mobile application development using Flutter, with modern backend services and database technologies.',
    sections: [{ title: 'Key areas', items: ['Flutter UI development', 'Cross-platform application development', 'Firebase integration', 'Supabase integration', 'Database connectivity', 'API integrations'] }],
  },
];

export const services = [
  ['Microsoft Power Apps Development', 'Build canvas and model-driven applications around the way your team works.'],
  ['Microsoft Power Pages Development', 'Create secure business portals with custom templates, roles, and Dataverse integration.'],
  ['Power Automate Workflow Automation', 'Automate approvals, notifications, and recurring business processes.'],
  ['Microsoft Dynamics 365 Customization', 'Adapt CRM data, processes, and interfaces to your business requirements.'],
  ['Power BI Dashboards & Reporting', 'Turn operational data into reports, dashboards, and clear data models.'],
  ['Azure Cloud Integrations', 'Connect applications and data with serverless functions and Azure services.'],
  ['AI-Powered Business Solutions', 'Explore ways to use Azure OpenAI with business data and workflows.'],
  ['Custom Web Development', 'Build responsive websites and web applications with modern frontend and backend technologies.'],
  ['Flutter Mobile Application Development', 'Develop cross-platform mobile interfaces connected to APIs and backend services.'],
  ['REST API Development & Integrations', 'Connect applications through authenticated APIs and reliable data exchange.'],
  ['Database Design & Integration', 'Structure relational or NoSQL data and connect it to your applications.'],
  ['SharePoint & Microsoft 365 Integration', 'Connect document libraries, permissions, and workflows through Microsoft 365.'],
] as const;
