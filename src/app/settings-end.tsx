import { router } from 'expo-router';

import { Button } from '@/components/honey-ui';
import { Body, H1, Illus, Page } from '@/components/page';
import { useAppState } from '@/state';

export default function End() {
  const { love, update } = useAppState();
  return (
    <Page
      back={false}
      center
      footer={
        <Button
          onPress={() => {
            update({ linked: false, dates: [], hellos: [] });
            router.dismissAll();
            router.replace('/');
          }}>
          Revenir au début
        </Button>
      }>
      <Illus name="brokenHeart" size={140} />
      <H1 center>C’est fini pour vous deux</H1>
      <Body center>Votre espace a été supprimé et {love} en a été informé. Tu pourras inviter quelqu’un d’autre quand tu seras prêt(e).</Body>
    </Page>
  );
}
