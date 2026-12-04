/**
 * Skills section (homepage). Preliminary inventory — to be reviewed once all six project
 * case studies are complete. Edit categories and tags here only.
 */

export interface SkillGroup {
  category: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: 'Languages',
    skills: ['Python', 'C++', 'JavaScript', 'TypeScript', 'SQL', 'HTML / CSS'],
  },
  {
    category: 'AI & Machine Learning',
    skills: ['PyTorch', 'Scikit-learn', 'YOLO', 'OpenCV', 'LLM Tool Calling'],
  },
  {
    category: 'Backend & Frontend',
    skills: ['Django', 'FastAPI', 'React', 'REST APIs'],
  },
  {
    category: 'Databases',
    skills: ['PostgreSQL', 'MariaDB', 'MongoDB', 'Redis'],
  },
  {
    category: 'DevOps & Cloud',
    skills: ['Docker', 'Linux', 'Git / CI-CD', 'Azure', 'Nginx', 'systemd'],
  },
  {
    category: 'Scientific Computing & IoT',
    skills: ['Geant4', 'HPC', 'MQTT', 'Node-RED', 'RFID'],
  },
];
