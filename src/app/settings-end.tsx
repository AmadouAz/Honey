import { Button } from '@/components/honey-ui';
import { useFlow } from '@/flow';
import { Body, H1, Illus, Page } from '@/components/page';
import { useAppState } from '@/state';

export default function End() {
  const { love } = useAppState();
  const { send } = useFlow();
  return (
    <Page
      back={false}
      center
      footer={
        <Button onPress={() => send({ type: 'RELATION_ENDED' })}>Revenir au début</Button>
      }>
      <Illus name="brokenHeart" size={140} />
      <H1 center>C’est fini pour vous deux</H1>
      <Body center>Votre espace a été supprimé et {love} en a été informé. Tu pourras inviter quelqu’un d’autre quand tu seras prêt(e).</Body>
    </Page>
  );
}
