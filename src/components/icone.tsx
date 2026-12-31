import Svg, { Circle, Path, Rect } from 'react-native-svg';

export type IconeNom =
  | 'retour'
  | 'camera'
  | 'galerie'
  | 'whatsapp'
  | 'cadenas'
  | 'profil'
  | 'coeur'
  | 'coeurContour'
  | 'maison'
  | 'quiz'
  | 'cloche'
  | 'chevron'
  | 'crayon'
  | 'reglages'
  | 'annuler'
  | 'gomme'
  | 'envoyer'
  | 'notif'
  | 'calendrier'
  | 'coche'
  | 'horloge';

type Props = { nom: IconeNom; taille?: number; couleur: string };

const COEUR = 'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z';

export function Icone({ nom, taille = 22, couleur }: Props) {
  const trait = {
    fill: 'none',
    stroke: couleur,
    strokeWidth: nom === 'retour' ? 2.5 : 2.2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  } as const;

  return (
    <Svg width={taille} height={taille} viewBox="0 0 24 24" accessibilityElementsHidden importantForAccessibility="no">
      {nom === 'retour' && <Path d="M15 5l-7 7 7 7" {...trait} />}
      {nom === 'chevron' && <Path d="M9 5l7 7-7 7" {...trait} />}
      {nom === 'camera' && (
        <>
          <Path d="M4 8h3l2-3h6l2 3h3v11H4z" {...trait} />
          <Circle cx={12} cy={13} r={3.5} {...trait} />
        </>
      )}
      {nom === 'galerie' && (
        <>
          <Rect x={3} y={5} width={18} height={14} rx={3} {...trait} />
          <Circle cx={9} cy={10} r={1.8} {...trait} />
          <Path d="M21 16l-5-5-8 8" {...trait} />
        </>
      )}
      {nom === 'whatsapp' && <Path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1.1-4.6A8 8 0 1 1 21 12z" {...trait} />}
      {nom === 'cadenas' && (
        <>
          <Rect x={5} y={10} width={14} height={10} rx={2} {...trait} />
          <Path d="M8 10V7a4 4 0 0 1 8 0v3" {...trait} />
        </>
      )}
      {nom === 'profil' && (
        <>
          <Circle cx={12} cy={9} r={4} {...trait} strokeWidth={1.8} />
          <Path d="M4.5 20a7.5 7.5 0 0 1 15 0" {...trait} strokeWidth={1.8} />
        </>
      )}
      {nom === 'coeur' && <Path d={COEUR} fill={couleur} />}
      {nom === 'coeurContour' && <Path d={COEUR} {...trait} />}
      {nom === 'maison' && <Path d="M4 11.5L12 4l8 7.5V20H4z" {...trait} />}
      {nom === 'quiz' && <Path d="M5 19C5 10 10 5 19 5c0 9-5 14-14 14zM5 19l8-8" {...trait} />}
      {nom === 'cloche' && <Path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15zM10 21h4" {...trait} />}
      {nom === 'crayon' && <Path d="M4 20l1-4L16 5l3 3L8 19z" {...trait} />}
      {nom === 'reglages' && (
        <>
          <Circle cx={12} cy={12} r={3.5} {...trait} />
          <Path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" {...trait} />
        </>
      )}
      {nom === 'annuler' && <Path d="M9 6L5 10l4 4M5 10h8a6 6 0 0 1 0 12h-2" {...trait} />}
      {nom === 'gomme' && <Path d="M4 15l8-9 7 6-6 7H8zM9 19h11" {...trait} />}
      {nom === 'notif' && <Path d="M8 6v12M16 6v12M4 9v6M20 9v6" {...trait} />}
      {nom === 'calendrier' && (
        <>
          <Rect x={4} y={5} width={16} height={15} rx={3} {...trait} />
          <Path d="M4 10h16M9 3v4M15 3v4" {...trait} />
        </>
      )}
      {nom === 'horloge' && (
        <>
          <Circle cx={12} cy={12} r={8} {...trait} />
          <Path d="M12 7v5l3 2" {...trait} />
        </>
      )}
      {nom === 'coche' && <Path d="M5 12.5l4.5 4.5L19 7" {...trait} />}
      {nom === 'envoyer' && <Path d="M3 11l18-8-7 18-3-8z" {...trait} />}
    </Svg>
  );
}
