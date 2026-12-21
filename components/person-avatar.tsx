import { Avatar, AvatarFallback } from '@/design/components/avatar';

interface PersonAvatarProps {
  name: string;
  className?: string;
}

export function PersonAvatar({ name, className }: PersonAvatarProps) {
  return (
    <Avatar className={className}>
      <AvatarFallback>
        {name
          .split(/\s+/)
          .map((part) => part[0])
          .join('')
          .slice(0, 2)
          .toUpperCase()}
      </AvatarFallback>
    </Avatar>
  );
}
