import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SocialMedia } from '../../interfaces/social-media';
import { NavLink } from '../../interfaces/nav-link';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css',
})
export class FooterComponent {
  socialLinks: SocialMedia[] = [
    {
      name: 'twitter',
      url: 'https://twitter.com/adasah',
      icon: 'fa-brands fa-twitter',
    },
    {
      name: 'github',
      url: 'https://github.com/adasah',
      icon: 'fa-brands fa-github',
    },
    {
      name: 'linkedin',
      url: 'https://linkedin.com/company/adasah',
      icon: 'fa-brands fa-linkedin-in',
    },
    {
      name: 'youtube',
      url: 'https://youtube.com/@adasah',
      icon: 'fa-brands fa-youtube',
    },
  ];

  navLinks: NavLink[] = [
    { name: 'الرئيسية', route: '/home' },
    { name: 'المدونة', route: '/blog' },
    { name: 'من نحن', route: '/about' },
  ];
  categoryLinks: NavLink[] = [
    { name: 'إضاءة', route: '/blog' },
    { name: 'بورتريه', route: '/blog' },
    { name: 'مناظر طبيعية', route: '/blog' },
    { name: 'تقنيات', route: '/blog' },
  ];
}
