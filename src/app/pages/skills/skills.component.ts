import { Component } from '@angular/core';

@Component({
  selector: 'app-skills',
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.css']
})
export class SkillsComponent {
  skills = [
    { name: 'Angular', level: 90 },
    { name: 'TypeScript', level: 85 },
    { name: 'RxJS', level: 80 },
    { name: 'HTML/CSS', level: 95 },
    { name: 'Bootstrap', level: 90 },
    { name: 'Git', level: 85 }
  ];
}
