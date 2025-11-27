import { Component } from '@angular/core';
import { 
  trigger,
  stagger,
  query,
  style,
  animate,
  transition,
  sequence
} from '@angular/animations';

@Component({
  selector: 'app-experience-education',
  templateUrl: './experience-education.component.html',
  styleUrls: ['./experience-education.component.css'],
  animations: [
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        animate('0.6s ease-out', 
          style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ]),
    trigger('listAnimation', [
      transition('* => *', [
        query(':enter', [
          style({ opacity: 0, transform: 'translateY(20px)' }),
          stagger(100, [
            animate('0.5s cubic-bezier(0.35, 0, 0.25, 1)', 
            style({ opacity: 1, transform: 'translateY(0)' }))
          ])
        ], { optional: true })
      ])
    ]),
    trigger('itemFade', [
      transition(':enter', [
        sequence([
          style({ opacity: 0, transform: 'translateX(-20px)' }),
          animate('0.4s ease-out', 
            style({ opacity: 1, transform: 'translateX(0)' }))
        ])
      ])
    ])
  ]
})
export class ExperienceEducationComponent {
  activeTab: 'experience' | 'education' = 'experience';
  
  experiences = [
    {
      role: 'Application de Scraping – Job Title to Skills & Certifications',
      company: 'Clevory Training. ',
      period: 'Summer 2024',
      description: 'This application automatically analyzes a LinkedIn link to extract the job title. Once the position is identified, the system associates and displays the key skills as well as the recommended certifications related to that role. The scraping is implemented using Python (Selenium, BeautifulSoup), while a matching engine powers a knowledge base of skills and certifications. The application thus provides users with an intelligent tool to understand the requirements of a job and identify the skills they need to acquire in order to strengthen their employability.',
      skills: ['Python', 'Selenium', 'Angular ', 'BeautifulSoup']
    },
     {
      role: 'App_Blockchain_for_Patient_Data_Security',
      company: 'ESPRIT. ',
      period: 'Summer 2025',
      description: 'This decentralized application is designed to ensure the security, traceability, and integrity of patient medical data. It is built on a microservices architecture (patient, doctor, pharmacy, AI) connected to a blockchain to guarantee transparency and trust in managing sensitive information. Solidity smart contracts, integrated via Web3j and MetaMask, are used to validate and immutably store medical prescriptions. In addition, an AI microservice automatically verifies disease–medication compatibility, enhancing both the reliability and the security of prescriptions.',
      skills: ['Python', ' Spring Boot', 'Angular ', ' Microservices', 'Solidity',' Web3j',
 'MySQL', 'Blockchain']
    }
  ];

  education = [
    {
      degree: 'Baccalaureate Degree',
      institution: 'School Ibnou Rachik Ezzahra',
      period: '2021',
    },
    {
      degree: 'ESPRIT - Engineering Degree',
      institution: 'The Private Higher School of Engineering and Technology Tunis',
      period: '2021 - 2026',
      highlights: ['Software Architecture Engineering']
    }
  ];

  toggleTab(tab: 'experience' | 'education') {
    this.activeTab = tab;
  }

  getSkillIcon(skill: string): string {
  const icons: { [key: string]: string } = {
    'Angular': 'fab fa-angular',
    'React': 'fab fa-react',
    'TypeScript': 'fas fa-code',
    'JavaScript': 'fab fa-js',
    'RxJS': 'fas fa-stream',
    'NgRx': 'fas fa-database',
    'CSS3': 'fab fa-css3-alt',
    'HTML5': 'fab fa-html5',
    'Selenium': 'fas fa-robot',
    'BeautifulSoup': 'fas fa-seedling',
    'NLP': 'fas fa-language',
    'Python': 'fab fa-python'
  };
  return icons[skill] || 'fas fa-code';
}

}