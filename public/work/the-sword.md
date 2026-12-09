# The Sword

The Sword is an iPhone app for reading Scripture and listening to it aloud. Readers can follow a verse word by word or keep listening with the screen locked.

I designed the reader, built the iOS app, and launched it on the App Store.

[View on the App Store](https://apps.apple.com/us/app/id6789375292)

## Why I Made The Sword

On the first waitlist page, I wrote, “Listen to the Bible without distractions.” I wanted someone to open a passage and press play. They could follow the words on screen or put the phone down and keep listening.

## The Early Reader

In late 2025 I started building a reader, a voice picker, and a player on iPhone. By February 2026, people could try Psalm 23 on the web and follow the words as they were spoken.

That passage helped me work out how poetry should sit on a small screen. I set the first line against the left margin and indented the continuation underneath. Later I brought that structure back to iOS, using paragraph breaks and poetry lines across all 66 books of the World English Bible.

## Reading Progress in the Books Drawer

I put progress beside each book title so readers can see where they left off while choosing what to open. Listening counts automatically. Marking John 8 by hand moves the book from 33% to 38%.

## Finding a Passage

Sometimes you know the reference. Sometimes all you remember is a phrase. I put both in one search field. Searching “still waters” leads to Psalm 23, with the matching verse highlighted in context.

## Taking a Book Offline

I put downloads in the chapter picker so readers can save a whole book in their chosen voice. The badge beside the title appears once every verse is ready to play offline.

## Take a Moment

For someone who wants a short guided prayer, Take a Moment opens directly from Settings. Separate voice and music controls let the listener bring the narration forward or let the music fall silent.

## Shipping on iOS

Locking the phone halfway through a verse worked. Reaching the end of a chapter with the screen locked could stall playback. I changed the handoff so the audio session stayed active while the next chapter loaded.

I released The Sword on the App Store and kept working on the voices after launch. Today Oliver and Emma both narrate all 66 books of the World English Bible.

## When Exodus Wouldn’t Download

On my iPhone, Exodus stopped after 1,198 of its 1,213 verses. The audio was fine. I traced the failure to a final period whose timestamp fell past the end of the recording. That one verse could block the whole book.

In version 1.0.8, I changed how downloads handle trailing punctuation while keeping the checks for spoken words. In testing, all 1,213 verses downloaded and stayed available after I reopened the app.

[View the illustrated case study](/work/the-sword) · [Portfolio index](/index.md)
