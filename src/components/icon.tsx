import Svg, { Circle, Path, Rect } from 'react-native-svg';

export type IconName =
  | 'back'
  | 'camera'
  | 'gallery'
  | 'whatsapp'
  | 'lock'
  | 'profile'
  | 'heart'
  | 'heartOutline'
  | 'house'
  | 'quiz'
  | 'bell'
  | 'chevron'
  | 'pencil'
  | 'settings'
  | 'undo'
  | 'eraser'
  | 'send'
  | 'notification'
  | 'calendar'
  | 'check'
  | 'clock';

type Props = { name: IconName; size?: number; color: string };

const HEART = 'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z';

export function Icon({ name, size = 22, color }: Props) {
  const stroke = {
    fill: 'none',
    stroke: color,
    strokeWidth: name === 'back' ? 2.5 : 2.2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  } as const;

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" accessibilityElementsHidden importantForAccessibility="no">
      {name === 'back' && <Path d="M15 5l-7 7 7 7" {...stroke} />}
      {name === 'chevron' && <Path d="M9 5l7 7-7 7" {...stroke} />}
      {name === 'camera' && (
        <>
          <Path d="M4 8h3l2-3h6l2 3h3v11H4z" {...stroke} />
          <Circle cx={12} cy={13} r={3.5} {...stroke} />
        </>
      )}
      {name === 'gallery' && (
        <>
          <Rect x={3} y={5} width={18} height={14} rx={3} {...stroke} />
          <Circle cx={9} cy={10} r={1.8} {...stroke} />
          <Path d="M21 16l-5-5-8 8" {...stroke} />
        </>
      )}
      {name === 'whatsapp' && <Path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1.1-4.6A8 8 0 1 1 21 12z" {...stroke} />}
      {name === 'lock' && (
        <>
          <Rect x={5} y={10} width={14} height={10} rx={2} {...stroke} />
          <Path d="M8 10V7a4 4 0 0 1 8 0v3" {...stroke} />
        </>
      )}
      {name === 'profile' && (
        <>
          <Circle cx={12} cy={9} r={4} {...stroke} strokeWidth={1.8} />
          <Path d="M4.5 20a7.5 7.5 0 0 1 15 0" {...stroke} strokeWidth={1.8} />
        </>
      )}
      {name === 'heart' && <Path d={HEART} fill={color} />}
      {name === 'heartOutline' && <Path d={HEART} {...stroke} />}
      {name === 'house' && <Path d="M4 11.5L12 4l8 7.5V20H4z" {...stroke} />}
      {name === 'quiz' && <Path d="M5 19C5 10 10 5 19 5c0 9-5 14-14 14zM5 19l8-8" {...stroke} />}
      {name === 'bell' && <Path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15zM10 21h4" {...stroke} />}
      {name === 'pencil' && <Path d="M4 20l1-4L16 5l3 3L8 19z" {...stroke} />}
      {name === 'settings' && (
        <>
          <Circle cx={12} cy={12} r={3.5} {...stroke} />
          <Path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" {...stroke} />
        </>
      )}
      {name === 'undo' && <Path d="M9 6L5 10l4 4M5 10h8a6 6 0 0 1 0 12h-2" {...stroke} />}
      {name === 'eraser' && <Path d="M4 15l8-9 7 6-6 7H8zM9 19h11" {...stroke} />}
      {name === 'notification' && <Path d="M8 6v12M16 6v12M4 9v6M20 9v6" {...stroke} />}
      {name === 'calendar' && (
        <>
          <Rect x={4} y={5} width={16} height={15} rx={3} {...stroke} />
          <Path d="M4 10h16M9 3v4M15 3v4" {...stroke} />
        </>
      )}
      {name === 'clock' && (
        <>
          <Circle cx={12} cy={12} r={8} {...stroke} />
          <Path d="M12 7v5l3 2" {...stroke} />
        </>
      )}
      {name === 'check' && <Path d="M5 12.5l4.5 4.5L19 7" {...stroke} />}
      {name === 'send' && <Path d="M3 11l18-8-7 18-3-8z" {...stroke} />}
    </Svg>
  );
}
