export interface TeamMember {
  name: string;
  role: string;
  image: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'ТАРАС КОВАЛЕНКО',
    role: 'Засновник і директор із БПЛА-систем',
    image: '/assets/people/founder-ceo.webp',
  },
  {
    name: 'ОЛЕКСАНДР ВОРОНОВ',
    role: 'Керівник відділу LiDAR-геодезії',
    image: '/assets/people/team-alexander-ward.webp',
  },
  {
    name: 'ДЕНИС БРОВКО',
    role: 'Інженер автономного аеромоніторингу',
    image: '/assets/people/team-daniel-brooks.webp',
  },
  {
    name: 'СОФІЯ КАРПЕНКО',
    role: 'Керівниця відділу GIS-аналітики та AI',
    image: '/assets/people/team-sophia-carter.webp',
  },
];
