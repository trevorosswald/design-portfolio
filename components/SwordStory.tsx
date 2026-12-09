import SwordFlow from './SwordFlows'
import SwordPreview from './SwordPreview'

export const swordAppStoreUrl = 'https://apps.apple.com/us/app/id6789375292'

const features = [
  {
    title: 'Reading Progress in the Books Drawer',
    text: 'I put progress beside each book title so readers can see where they left off while choosing what to open. Listening counts automatically. Marking John 8 by hand moves the book from 33% to 38%.',
    image: 'progress',
  },
  {
    title: 'Finding a Passage',
    text: 'Sometimes you know the reference. Sometimes all you remember is a phrase. I put both in one search field. Searching “still waters” leads to Psalm 23, with the matching verse highlighted in context.',
    image: 'search',
  },
  {
    title: 'Taking a Book Offline',
    text: 'I put downloads in the chapter picker so readers can save a whole book in their chosen voice. The badge beside the title appears once every verse is ready to play offline.',
    image: 'offline',
  },
  {
    title: 'Take a Moment',
    text: 'For someone who wants a short guided prayer, Take a Moment opens directly from Settings. Separate voice and music controls let the listener bring the narration forward or let the music fall silent.',
    image: 'moment',
  },
] as const

export default function SwordStory() {
  return <div className="sword-story">
    <figure className="sword-hero case-hero-slot"><SwordPreview /></figure>
    <section className="case-passage">
      <h2>Why I Made The Sword</h2>
      <p>On the first waitlist page, I wrote, “Listen to the Bible without distractions.” I wanted someone to open a passage and press play. They could follow the words on screen or put the phone down and keep listening.</p>
    </section>
    <section className="case-passage">
      <h2>The Early Reader</h2>
      <p>In late 2025 I started building a reader, a voice picker, and a player on iPhone. By February 2026, people could try Psalm 23 on the web and follow the words as they were spoken.</p>
      <p>That passage helped me work out how poetry should sit on a small screen. I set the first line against the left margin and indented the continuation underneath. Later I brought that structure back to iOS, using paragraph breaks and poetry lines across all 66 books of the World English Bible.</p>
    </section>
    {features.map(feature => (
      <section className="case-passage sword-feature" key={feature.image}>
        <div>
          <h2>{feature.title}</h2>
          <p>{feature.text}</p>
        </div>
        <figure className="sword-feature-screen">
          <SwordFlow kind={feature.image} />
        </figure>
      </section>
    ))}
    <section className="case-passage">
      <h2>Shipping on iOS</h2>
      <p>Locking the phone halfway through a verse worked. Reaching the end of a chapter with the screen locked could stall playback. I changed the handoff so the audio session stayed active while the next chapter loaded.</p>
      <p>I released The Sword on the App Store and kept working on the voices after launch. Today Oliver and Emma both narrate all 66 books of the World English Bible.</p>
    </section>
    <section className="case-passage">
      <h2>When Exodus Wouldn’t Download</h2>
      <p>On my iPhone, Exodus stopped after 1,198 of its 1,213 verses. The audio was fine. I traced the failure to a final period whose timestamp fell past the end of the recording. That one verse could block the whole book.</p>
      <p>In version 1.0.8, I changed how downloads handle trailing punctuation while keeping the checks for spoken words. In testing, all 1,213 verses downloaded and stayed available after I reopened the app.</p>
    </section>
    <footer className="sword-story-footer"><a href={swordAppStoreUrl}>View The Sword on the App Store</a></footer>
  </div>
}
