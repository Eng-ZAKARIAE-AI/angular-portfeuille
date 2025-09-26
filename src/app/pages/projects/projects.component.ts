import { Component } from '@angular/core';

interface ProjectItem {
  title: string;
  description: string;
  image?: string;
  tags?: string[];
  link?: string;
}

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css']
})
export class ProjectsComponent {
  projects: ProjectItem[] = [
    {
      title: 'Angular Portfolio',
      description: 'A responsive portfolio website built with Angular and Bootstrap.',
      image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1200&auto=format&fit=crop',
      tags: ['Angular', 'Bootstrap', 'Responsive'],
      link: '#'
    },
    {
      title: 'Task Manager',
      description: 'A simple task manager with CRUD features and local storage.',
      image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=1200&auto=format&fit=crop',
      tags: ['TypeScript', 'RxJS'],
      link: '#'
    },
    {
      title: 'Chart Dashboard',
      description: 'Interactive data visualizations with charts and filters.',
      image: 'https://images.unsplash.com/photo-1551281044-8af0ef45f0f4?q=80&w=1200&auto=format&fit=crop',
      tags: ['Angular', 'Charts'],
      link: '#'
    }
  ];
}
