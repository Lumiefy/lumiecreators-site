import { site } from '../../lib/site.js';
export const metadata = { title: 'Privacy policy' };

// A plain-language starting point. Have a lawyer check it before the site goes live.
export default function Privacy() {
  const who = site.legalName ? `${site.legalName}${site.abn ? ` (ABN ${site.abn})` : ''}, the partnership that runs LumieCreators` : 'LumieCreators, by Lumiefy';
  const mail = <a href={'mailto:' + site.email}>{site.email}</a>;
  return (
    <main className="inv"><article className="wrap prose">
      <h1>Privacy policy</h1>
      <p>This policy explains what {who}, collects through this website and what we do with it.</p>
      <h2>What we collect</h2>
      <p>We collect what you put in our forms. For brands, that’s your name, business, contact details, location, budget and goals. For creators, it’s your name, email, social accounts, location, follower count, rates and the kind of work you make. If you log in, we keep your email address and whether you’re a brand or a creator, and we use cookies to keep you logged in for 14 days. Our hosting provider also records basic technical details, such as IP addresses, to keep the site running and secure.</p>
      <h2>Why we use it</h2>
      <p>We use your details to reply to you, match brands with creators and arrange collabs. We don’t sell your information.</p>
      <h2>Who sees it</h2>
      <p>The LumieCreators team can see your details. When there’s a possible match, we may share a creator’s name, social accounts, style and rate with the brand, or a brand’s campaign details with the creator. We don’t pass on your email or phone number until you’ve agreed to the introduction. If you’re a creator and you agree to it, we show your profile on our public Creators page. That can include your name, photo, suburb, social accounts, follower count and work. Ask us at any time and we’ll take it down.</p>
      <h2>Ask Lumie, our AI helper</h2>
      <p>When a brand chats with Ask Lumie, we send the chat and creators’ profile details, such as suburb, style, follower count and past brands, to Anthropic, which runs the AI. We don’t send creators’ names, photos, usernames or contact details. The AI only makes suggestions. The brand and our team decide. When a creator chats with Ask Lumie, we send the chat and the details of our open campaigns. Please don’t type private details into the chat. We count how many messages each person sends, so we can limit daily use. We use your email address for this, or a scrambled version of your IP address if you’re not logged in. We clear old counts as new messages come in. We don’t save the chat ourselves. If you chat before you log in, it stays in your browser tab so it can carry on afterwards. But a brief or application you send us in the form is kept like any other sign-up.</p>
      <h2>Where it’s kept</h2>
      <p>Sign-ups and logins are stored with Supabase, and this website runs on Vercel. These companies may handle information outside Australia, including in the United States. Our home and gallery pages also show videos from Instagram. When they load, Instagram’s owner, Meta, can receive details such as your IP address and may use cookies, as its own privacy policy explains.</p>
      <h2>How long we keep it</h2>
      <p>We keep your details while you’re working with us or waiting for a match. You can ask us to delete them at any time.</p>
      <h2>Your choices</h2>
      <p>To see, correct or delete your information, or to make a privacy complaint, email {mail}. If you’re not happy with our answer, you can contact the Office of the Australian Information Commissioner at <a href="https://www.oaic.gov.au">oaic.gov.au</a>.</p>
      <p className="k">Last updated January 2027</p>
    </article></main>
  );
}
