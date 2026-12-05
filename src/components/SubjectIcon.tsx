import {
  BookOpen,
  Compass,
  FlaskConical,
  Globe,
  Languages,
  Laptop,
} from 'lucide-react';
import { SubjectId } from '../types';

interface SubjectIconProps {
  subjectId: SubjectId;
  className?: string;
}

export function SubjectIcon({ subjectId, className = 'w-4 h-4' }: SubjectIconProps) {
  switch (subjectId) {
    case 'english':
      return <BookOpen className={className} strokeWidth={2} />;
    case 'odia':
      return <Languages className={className} strokeWidth={2} />;
    case 'maths':
      return <Compass className={className} strokeWidth={2} />;
    case 'science':
      return <FlaskConical className={className} strokeWidth={2} />;
    case 'social':
      return <Globe className={className} strokeWidth={2} />;
    case 'it':
      return <Laptop className={className} strokeWidth={2} />;
  }
}
