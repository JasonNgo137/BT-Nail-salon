# Turn on online booking requests

Do this once, on a computer, signed in to the **salon's** Gmail.

1. Go to https://script.google.com and click **New project**.
2. Delete what is there, paste in everything from `Code.gs`, and click the save icon.
3. At the top, choose **sendTest** and click **Run**. Google asks for permission: choose the salon account and allow it.
   Google may warn that the app isn't verified, because you made it yourself. Click **Advanced**, then **Go to (project name)**.
4. Check the salon inbox for the test email. If it isn't there, look in Spam.
5. Click **Deploy**, then **New deployment**. Click the gear and choose **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
6. Click **Deploy** and copy the **Web app URL**. It ends in `/exec`.
7. Put that link in `bookingLink` in `config.js`. "Pick your time" on the website then sends requests to the inbox.

If you change `Code.gs` later, use **Deploy > Manage deployments > Edit > New version** so the link stays the same.
