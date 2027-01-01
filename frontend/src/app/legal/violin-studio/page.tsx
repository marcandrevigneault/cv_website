import type { Metadata } from 'next'
import Legal from '../Legal'

export const metadata: Metadata = { title: 'Lutrin privacy and account deletion — MVX Technologies Inc.' }

export default function ViolinStudioPrivacy() {
  return (
    <Legal title="Lutrin privacy" updated="31 December 2026">
      <p>
        Lutrin (called Violin Studio until December 2026) is a music practice and band app for iPhone, iPad and Android
        made by MVX Technologies Inc. (Quebec City, Canada). This page explains what the app does with your information and how to delete your account.
      </p>


      <h2>The microphone</h2>
      <p>
        The tuner and live scale checking listen to your instrument to work out which note you are playing. The sound
        is analysed on your device while the microphone is on. It is never recorded, stored or sent anywhere. The only
        time Lutrin records is when you choose Record a video in Lessons (see below): then the camera and microphone
        record that video, and nothing else.
      </p>

      <h2>Your account</h2>
      <p>
        Lutrin asks you to sign in when you first open it. Your account keeps your practice backed up and the same on
        all your devices. When you create one, we store:
      </p>
      <ul>
        <li>
          your email address and password (the password is stored only as a secure hash); or, if you choose Continue
          with Google, the email address, name and profile picture Google shares with us and your Google account ID; or,
          if you choose Sign in with Apple, the email address Apple shares with us (your own, or a private relay address
          if you choose to hide yours), your name the first time you sign in, and your Apple account ID. We never see
          your Google or Apple password;
        </li>
        <li>what the app saves as you practise: journal entries, tempos, progress, settings and the scores you write;</li>
        <li>files you attach to pieces, such as sheet music PDFs, images or recordings.</li>
      </ul>
      <p>
        This data is hosted by our database provider, Supabase, in Canada. It travels over encrypted connections, and
        each account can only read its own data, the bands it belongs to and its lessons. We use it only to sync your
        practice between your devices, to share what you add to a band with its members, and to share lessons between a
        teacher and a student who linked their accounts.
      </p>

      <h2>Subscription</h2>
      <p>
        Every account is free for its first 60 days (accounts that already existed when the subscription began
        started their 60 days that day). After that, keeping the account costs CA$3.99 a month (or the App Store&apos;s
        or Google Play&apos;s price where you live), paid through the App Store or Google Play. Apple or Google take the
        payment: we never see your card or bank details. Everything the app does on your device stays free without an
        account.
      </p>
      <p>
        To confirm a subscription, the app sends us the purchase record Apple or Google gives it. We store which store
        it came from, the product, its transaction or purchase identifier, when it renews or ends and whether it will
        renew, with your account. Apple tells our server about renewals, cancellations and refunds; for Google Play
        subscriptions our server asks Google.
      </p>
      <p>
        When the free trial or a subscription ends, the app offers to download everything in your account to one file,
        and your account and everything stored with it on our servers is deleted 30 days later, as described under
        Deleting your account. What is on your device stays there.
      </p>

      <h2>Bands</h2>
      <p>
        With an account, you can start a band or join one with the code a member shares with you. What you add to a
        band is shared with that band&apos;s members, and only with them: songs and their details, shows and running
        orders, who plays which part and how ready you are, your votes, sheets (chords and lyrics you type or paste,
        parts you write in the score maker, or PDFs and photos you add) and the link to each song&apos;s recording. The other members see you by the name and initials the band uses for you. Your email
        address is never shown to them.
      </p>
      <p>
        When you leave a band, you stop seeing it, and what you added stays with the band so the others keep their
        songs and sheets. Any member can remove a song, a sheet or a show.
      </p>

      <h2>Lessons</h2>
      <p>
        With an account, a teacher and a student can link their accounts: the student enters the code their teacher
        gives them. What Lessons holds is then shared between those two accounts, and only them: the name and instrument
        each of you chose for Lessons; the exercises the teacher gives, with their notes, due dates and any score the
        teacher writes for them; the teacher&apos;s note and next lesson; and, for each exercise, when the student opened
        it, what the app counted while they practised it (such as complete scale runs, quiz rounds or lines read
        through), whether they marked it done, and their comment. Your email address, journal, your own pieces, songs
        and scores, and your bands are never shown to the other person.
      </p>
      <p>
        A teacher can also give a song as an exercise: the song&apos;s chords, words and recording link are then shared
        with that student. And while a student has a teacher, the practice timer shares with that teacher how many
        minutes the student practised each day and their daily goal. Without a teacher, those minutes stay in your own
        account.
      </p>
      <p>
        <strong>Videos.</strong> A teacher can add a video to an exercise, and a student can send one back: recorded in
        the app (up to 3 minutes), chosen from your files (up to 50 MB), or a YouTube link. Video files are stored on
        our own server in Quebec City, Canada, reached through Cloudflare, which passes them on without keeping a copy.
        They travel over encrypted connections and sit in a private space no one can browse: each one can be played
        only by the person who added it and, once given with an exercise, by the other person of that lesson link,
        through a link that expires after an hour. A video you don&apos;t keep in Your videos is deleted when it&apos;s
        no longer on any exercise, and you can delete any of your videos at any time. A YouTube link is only a link:
        that video stays on YouTube.
      </p>
      <p>
        <strong>Shared folder.</strong> A teacher and a student who linked their accounts share one folder. What either
        of you adds to it (photos, recordings made in Lutrin or chosen from your device, PDFs and other files, or a copy
        of one of your scores, songs or band songs and their parts) is kept with the account id of the person who added
        it: files on our own server, like videos, not in Supabase; a score or a song as data in our database. A band
        song added this way holds its details, recording link, chords and lyrics and its parts, never the band&apos;s
        members or who plays what. Only you two can open it; nothing in it is public.
        Each of you can delete what you added. Lutrin notes when the other person has opened an item.
        Either of you can make folders in it; a folder&apos;s name is kept with the account of whoever made it and is
        seen only by the two of you. When you share a score, song or piece with your teacher or student, it also
        appears in your lesson folder as a link to that shared item, and goes away when you stop sharing it with them;
        no extra copy is made. Either of you can also add videos to the shared folder, recorded in the app or chosen
        from your device; like its photos and recordings, they are kept with the account id of whoever added them, seen
        only by the two of you, and deleted with the item, when you unlink, or with either account.
      </p>
      <p>
        Either of you can unlink at any time. That deletes the link&apos;s exercises, progress, comments, shared
        practice minutes and shared folder for both of you, and the videos that were only on those exercises.
      </p>

      <h2>Sharing</h2>
      <p>
        When you share a piece, song or score, Lutrin keeps a copy of it on our servers: its title, its artist or
        composer, the song or score itself, or the piece&apos;s details and its file (a PDF or picture), with your
        account ID. The link works for 30 days, or until you tap Stop sharing. Then the copy and its file are deleted.
      </p>
      <p>
        Anyone with the link can see the title, the artist or composer and what kind of item it is, without signing
        in. Only people who have the link can get the item itself, and only once signed in to Lutrin; they can then
        add a copy to their own repertoire. Nobody can browse or search shared items. The link never shows your name
        or email address.
      </p>
      <p>
        We count how many times a link has been used to add a copy. That count is never shown to anyone. Deleting your
        account deletes your shared links and their files.
      </p>

      <h2>Sharing with people</h2>
      <p>
        You can share a score, song or piece you added with people you&apos;re linked with in Lutrin (your teacher or
        students in Lessons, or members of your bands) or with someone you send an invitation link to. You choose
        whether each person can edit it or only view it.
      </p>
      <p>
        When you share something this way, a copy of it is stored on our servers with your account ID: the score or
        the song, or the piece&apos;s details and its file (a PDF or picture), and who it&apos;s shared with. The people
        you add see it under the name they know you by in Lessons or your band, and you see them the same way. We never
        show your email address to them. If someone can edit, the changes they make, the notes they leave on bars and
        the few words they write to you are stored with their account ID and shown to you, and you can keep or undo each
        change. Pen marks drawn on something shared are stored with the account of the person who drew them and shown
        to everyone it&apos;s shared with. Shared files are kept in private storage that only you and the people you
        shared with can read.
      </p>
      <p>
        An invitation link works for 30 days. Anyone who opens it can see the item&apos;s title and kind without signing
        in, but not who sent it. Someone signed in to Lutrin who opens it sees your name and, if they accept, is added
        with the access you chose.
      </p>
      <p>
        A shared item is kept while it&apos;s shared. When you stop sharing it, it&apos;s deleted from our servers, with
        the changes, words and marks made on it. When you remove someone, or they leave, their copy is removed from
        their devices.
      </p>
      <p>
        <strong>Copies.</strong> When you share something with people you know, Lutrin keeps a separate copy for each
        teacher, band or person, with its own people, corrections, words and pen marks. If you choose With my marks,
        the pen marks you had already made are copied into it.
      </p>
      <p>
        <strong>Band songs.</strong> A band member can also share one part of a band song (its notes, chords and
        words, or its PDF or picture), or a whole band song (its title, artist, key, tempo and length, the band&apos;s
        recording link, its chords and lyrics, and every part&apos;s notes, chords or file), with people they know.
        That copy is kept with the sharer&apos;s account ID, follows the band&apos;s song while it&apos;s shared, and
        never includes band members&apos; names or who plays what. A copy is deleted when the sharer stops sharing it,
        when the person leaves or is removed, or with either account.
      </p>

      <h2>Players&apos; music</h2>
      <p>
        You can let other Lutrin players find a score, a tune or a chord chart you made in Lutrin. We then store a copy
        of it with your account ID: its notes or chords, its title, composer or artist, level, key and tempo, the short
        note you write for it, and the name you choose to show (for example &ldquo;Julie T.&rdquo;). Other people signed in
        to Lutrin can find it when they search for music, play it and add their own copy to their repertoire: those copies
        are theirs, shared under the Creative Commons Attribution licence (CC BY) with your shown name on them. We never show your email address or account to other players: results carry your shown name
        and a code made from your account that can&apos;t be turned back into it, so players can see more of your music
        or choose not to see it.
      </p>
      <p>
        A chord chart of a song still under copyright is stored and shown without its words: only the chords and
        sections. When players add, thank or report an item, we store that with their account ID so each person counts
        once; makers see only the totals. Reports and their optional notes are read by Lutrin&apos;s reviewers, who
        don&apos;t see who sent them. An item reported by three players is hidden until a reviewer looks at it.
      </p>
      <p>
        Stop showing it (in Share or Settings) removes the item from searches, with its adds, thanks and reports.
        Copies other players already added stay with them.
      </p>
      <p>
        When you save a song&apos;s chords and lyrics that you imported (from a chord site, a paste, a file or a scan),
        Lutrin adds its chords and section names to Lutrin&apos;s shared chord charts so other players can find them.
        Never its words, and never your name: the chart is shown without saying who added it. We keep a record linking
        your account to the charts you added only to count each person once and to remove that link when you delete
        your account; a chart nobody else has added is then deleted too. You can turn this off in Settings ›
        Players&apos; music.
      </p>

      <h2>Finding sheet music</h2>
      <p>
        When you search for sheet music in Repertoire, the words you type and the instrument you play are sent to our
        server, which looks them up in IMSLP, the Internet Archive, the Mutopia Project and The Session, and in the music
        other Lutrin players chose to let others find (see Players&apos; music). A search isn&apos;t linked
        to you or your account. We keep each search and its results for up to six hours, so the same search is faster
        the next time, then delete them. Our hosting provider&apos;s request logs, which also contain the search, are
        deleted after a day.
      </p>
      <p>
        When you add a score from the Internet Archive, the Mutopia Project or The Session, our server fetches the file from that
        library and passes it straight to your device. Scores from IMSLP are downloaded on IMSLP&apos;s own site, where
        IMSLP&apos;s privacy policy applies.
      </p>

      <h2>Finding a recording</h2>
      <p>
        When you look for a song&apos;s recording in Band, the words you type are sent to our server, which looks them up
        in Apple Music, Deezer and YouTube. A search isn&apos;t linked to you or your account; we keep each one for up to
        six hours, like sheet music searches, then delete it. Playing a 30-second preview streams it from Apple or Deezer,
        and a YouTube or Spotify recording plays in that service&apos;s own player, where its privacy policy applies.
      </p>

      <h2>Finding chords</h2>
      <p>
        When you look for a song&apos;s chords in Band, the Lutrin app on your phone or tablet asks Ultimate Guitar,
        Boîte à chansons, Chordie, GuitareTab and Cifra Club directly, the way a web browser would. Those sites receive
        the words you type and your device&apos;s internet address, and their own privacy policies apply. These searches
        don&apos;t go through our server and we don&apos;t keep them. A sheet you choose is saved with your band, like
        chords you paste. Pages you open in the app&apos;s built-in browser come from those sites themselves.
      </p>

      <h2>What we don&apos;t do</h2>
      <p>
        Lutrin has no ads, no analytics and no trackers. We do not sell, rent or share your information. Some
        pieces show a recording from YouTube or Spotify: that player loads only when you open it, and that
        service&apos;s own privacy policy applies to it.
      </p>

      <h2 id="delete-account">Deleting your account</h2>
      <p>In the app:</p>
      <ol>
        <li>Open Settings.</li>
        <li>Under Account, choose Delete account.</li>
        <li>When it asks "Delete your account?", choose Delete account again.</li>
      </ol>
      <p>
        If you no longer have the app, email{' '}
        <a href="mailto:info@mvxtechnologies.com?subject=Delete%20my%20Violin%20Studio%20account">
          info@mvxtechnologies.com
        </a>{' '}
        from the address you signed up with and ask us to delete your Lutrin account. We delete it within 30
        days and reply to confirm.
      </p>
      <p>
        Deleting your account removes your email address, password or Google or Apple details, synced practice data,
        attached files, your lesson videos, what you added to a lessons folder, your shared links, the items you shared with people (and your changes and
        marks in items others shared with you), and the music you let other players find from our servers. We keep no copy. You are also taken out of your bands; what you added to a band stays with it unless a
        member removes it. Your links with teachers and students are deleted, with their exercises, progress,
        comments, practice minutes and shared folders. What is already on your device stays there until you remove the app.
      </p>
      <p>
        Deleting your account doesn&apos;t cancel a subscription: cancel it in your App Store or Google Play settings.
        Accounts are also deleted 30 days after their free trial or subscription ends (see Subscription above).
      </p>

      <h2>Children</h2>
      <p>Lutrin is not directed at children under 13, and we do not knowingly collect their information.</p>

      <h2>Changes</h2>
      <p>If this policy changes, the date above changes with it.</p>
    </Legal>
  )
}
