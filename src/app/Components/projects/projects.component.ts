import { Component, OnInit } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css']
})
export class ProjectsComponent implements OnInit {
  projects = [
    {
      title: 'Smart Project Contstruction Platform',
      year:2025,
      description: 'Construction is an advanced digital platform designed to streamline and optimize every aspect of construction project management. Built using a microservices architecture, the solution ensures flexibility, scalability, and high availability across its modular services. Developed as part of our academic journey at ESPRIT – École Supérieure Privée d Ingénierie et de Technologies, this platform reflects months of hands-on learning, collaboration, and engineering best practices.',
      tags: ['SpringBoot', 'Angular', 'MySQL', 'Flask','Python'],
      image: 'assets/build.png',
       screenshots:['assets/1.png','assets/2.png','assets/3.png','assets/4.png','assets/screen5.jpg','assets/screen4.jpg','assets/screen3.jpg','assets/screen2.jpg','assets/screen1.jpg',],
       demo:'https://www.youtube.com/watch?v=HkjN8jzlEyk',
      code:'https://github.com/ahmedboughdiri-it/Application_web_modulaire_de_Gestion_de_Projet_de-_Construction'
    },
    { 
      title: ' Blockchain Intern– Patient Data Security Application',
      year:2025,
      description: 'This decentralized application is designed to ensure the security, traceability, and integrity of patient medical data. It is built on a microservices architecture (patient, doctor, pharmacy, AI) connected to a blockchain to guarantee transparency and trust in managing sensitive information. Solidity smart contracts, integrated via Web3j and MetaMask, are used to validate and immutably store medical prescriptions. In addition, an AI microservice automatically verifies disease–medication compatibility, enhancing both the reliability and the security of prescriptions.',
      tags: ['Python', ' Spring Boot', 'Angular ', ' Microservices', 'Solidity',' Web3j',
 'MySQL', 'Blockchain'],
      image: 'assets/qq.png',
        screenshots:['assets/review.png','assets/app.png','assets/link (1).png','assets/result (1).png',],
      demo:'',
      code:'https://github.com/MedKhaledTebourbi/App_blockchain_pour_la_s-curit-_des_donn-es_des_patients'
    },
    {
      title: 'PowerFit — Smart Gym Management System',
      year:2023,
      description: 'PowerFit is a full-featured smart gym web and desktop application developed to streamline gym operations and enhance the fitness experience for both clients and administrators. The backend is powered by Symfony, ensuring robust RESTful services and secure data handling, while the frontend desktop client is built using JavaFX for smooth and responsive user interactions. The platform is designed to manage memberships, track workout sessions, monitor progress, schedule coaching sessions, and handle payments — all in one integrated ecosystem.',
      tags: ['Symfony', 'JavaFX','MySQL',],
      image: 'assets/powerfit.png',
      screenshots:['assets/power5.png','assets/power1.png','assets/power2.png','assets/power3.png','assets/power4.png','assets/power6.png',],
      demo:'',
      code:'https://github.com/ahmedboughdiri-it/powerfit/tree/main'
    },
    {
      title: 'Smart Court Modular Application for Legal Management',
      year:2022,
      description: 'SmartCourt is a modular app for managing legal cases. It helps law firms, courts, and legal teams track cases, handle documents, schedule hearings, and communicate efficiently. It’s flexible and adapts to specific needs.',
      tags: ['C', 'QT', 'C++','MySQL','Arduino'],
      image: 'assets/smartcourt.png',
      screenshots:['assets/smartcourt.jpg','assets/smartcourt1.png',],
      demo:'https://youtu.be/VOeCVGgYI2U',
      code:'https://github.com/NadaLouhichi/Smart_Court_2A38'
    },
    {
      title: 'Application de Scraping – Job Title to Skills & Certifications',
      year:2024,
      description: 'This application automatically analyzes a LinkedIn link to extract the job title. Once the position is identified, the system associates and displays the key skills as well as the recommended certifications related to that role. The scraping is implemented using Python (Selenium, BeautifulSoup), while a matching engine powers a knowledge base of skills and certifications. The application thus provides users with an intelligent tool to understand the requirements of a job and identify the skills they need to acquire in order to strengthen their employability.',
      tags: ['Python', 'Selenium', 'Angular ', 'BeautifulSoup'],
      image: 'assets/wq.png',
      demo:'',
      code:'https://github.com/MedKhaledTebourbi/web_scrapping'
    },
    
  ];

  ngOnInit() {
    gsap.registerPlugin(ScrollTrigger);
    
    gsap.from('.section-title', {
      scrollTrigger: {
        trigger: '.projects',
        start: 'top 80%'
      },
      y: 50,
      opacity: 0,
      duration: 0.8,
      ease: 'power2.out'
    });
    
    gsap.from('.project-card', {
      scrollTrigger: {
        trigger: '.projects',
        start: 'top 70%'
      },
      y: 50,
      opacity: 0,
      duration: 0.6,
      stagger: 0.1,
      ease: 'power1.out'
    });
  }
 selectedProject: any = null;
 currentScreenshotIndex = 0;

openModal(project: any) {
  this.selectedProject = project;
  this.currentScreenshotIndex = 0; // reset to first screenshot
}

closeModal() {
  this.selectedProject = null;
}

nextScreenshot() {
  if (this.selectedProject?.screenshots?.length) {
    this.currentScreenshotIndex = (this.currentScreenshotIndex + 1) % this.selectedProject.screenshots.length;
  }
}

prevScreenshot() {
  if (this.selectedProject?.screenshots?.length) {
    this.currentScreenshotIndex =
      (this.currentScreenshotIndex - 1 + this.selectedProject.screenshots.length) % this.selectedProject.screenshots.length;
  }
}

}