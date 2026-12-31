
import { Button, TextLink } from '@/components/honey-ui';
import { useFlow } from '@/flow';
import { Body, H1, Illus, Page } from '@/components/page';
import { askForNotifications } from '@/notifications';
import { useAppState } from '@/state';

/** Shown when the user skips the invitation ("Plus tard"): same notification ask as invitation-sent. */
export default function InvitationPending() {
  const { love } = useAppState();
  const { send } = useFlow();
  const end = () => send({ type: 'DONE' });
  const allow = async () => {
    await askForNotifications();
    end();
  };
  return (
    <Page
      back={false}
      center
      footer={
        <>
          <Button onPress={allow}>Oui, me prévenir</Button>
          <TextLink onPress={end}>Plus tard</TextLink>
        </>
      }>
      <Illus name="envelope" size={220} />
      <H1 center>Pas de souci !</H1>
      <Body center>Tu pourras inviter {love} quand tu veux. Active les notifications pour savoir dès que {love} te rejoint.</Body>
    </Page>
  );
}
