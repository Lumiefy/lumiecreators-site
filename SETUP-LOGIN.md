# Turning on login

1. In Supabase, open Authentication > Emails > SMTP Settings and turn on custom SMTP.
   Sender `hello@lumiecreators.com`, name `LumieCreators`, host `smtp.gmail.com`, port `465`, username = the Google login, password = a Google app password.
   Never put that password in this repository.
2. In Authentication > Emails > Templates, change both "Confirm sign up" and "Magic link":
   Subject: `Your LumieCreators code`
   Body: `<p>Your LumieCreators login code is:</p><h2>{{ .Token }}</h2><p>If you didn’t ask for this, you can ignore it.</p>`
3. Test at /login with an email address that isn't on the Supabase team.
4. Change `login` to `true` in `lib/site.js`.
