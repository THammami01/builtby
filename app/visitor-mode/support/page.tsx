import type { Metadata } from 'next';
import { Fact } from '../../Facts';
import { Support } from '../../Support';
import { SUPPORT } from '../links';

export const metadata: Metadata = {
  title: 'Visitor Mode for LinkedIn support',
  description: 'How to get help with Visitor Mode for LinkedIn, and answers for when it can’t find your profile or some buttons still show.',
  alternates: { canonical: '/visitor-mode/support' },
};

export default function VisitorModeSupport() {
  return (
    <Support href={SUPPORT} ask="Say what you see, and which language your LinkedIn is in.">
      <Fact title="It asks you to open your profile">
        It only works on your own profile. If that’s the page you’re on, reload it: LinkedIn was probably open before you added the
        extension.
      </Fact>
      <Fact title="Some of your buttons still show">
        Set LinkedIn to English, because the extension goes by the words on your page. If it’s in English already, LinkedIn may have
        changed something: write to us.
      </Fact>
      <Fact title="A button does nothing">
        Visitor view is read only, so nothing gets changed or sent by accident. Turn it off to use your profile as always.
      </Fact>
      <Fact title="Contact info shows too much">
        It shows what you see yourself. By default, LinkedIn shows your email address and phone number only to your connections.
      </Fact>
      <Fact title="Your phone shows something else">
        Phone sizes show LinkedIn’s desktop site in a narrow window. The app looks different, and so does LinkedIn in a phone’s
        browser.
      </Fact>
    </Support>
  );
}
