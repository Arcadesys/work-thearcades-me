---
id: how-we-all-win
title: 'How we all win: polymorphism and where I think product opportunities are living'
slug: how-we-all-win
group: the-singularity-log
publishDate: '2026-12-22T23:39:00.000Z'
excerpt: 'What happens when software capabilities stay dependable, but the interface adapts to the person, device, and task?'
tags:
  - the-singularity-log
  - ai
  - accessibility
  - product-design
  - software-engineering
hero:
  src: /images/blog/how-we-all-win/hero.jpg
  alt: 'A computer connected to a smartphone with a voice waveform, an annotated e-ink reader, and a tablet with colorful high-contrast controls.'
  caption: 'AI-generated editorial illustration: one computer, three different ways to interact.'
---

# How we all win: polymorphism and where I think product opportunities are living

## The computer keeps saying “mm-hmm.” We're working on that.

This is how I write now; not with a keyboard and a screen but with a voice on my phone.

Or how I'm learning to write. I've been working on it for four years. I can still type, but it's the other shit that gets you when you're losing your sight. Where's the cursor? Where was that sentence? Where did I put that thing I wrote ten minutes ago? The actual act of putting words together is only a fraction of what I used to do when I sat down at a keyboard.

I have only so much sight to spend in a day, and I'd rather spend some of it doing things other than hunting for a cursor. So I'm talking.

---

I'm having this conversation while waiting for my first 3D print commission: a portable Tak board. I showed an earlier prototype to a friend, who immediately asked what it would cost to make one for them. So I went back to the drawing board and redesigned it based on what I'd learned from version 27.

![Exploded render of the redesigned portable Tak set: a translucent case, four interlocking board sections, and separate compartments for the green and white pieces.](/images/blog/how-we-all-win/tak-board.jpg)

*The redesigned Tak set, incorporating what I learned from version 27.*

While I wait I'm writing - well, talking - about the future of computers. The computer knows more than me. I know that. Three months ago, I would have had a substantially different relationship with the device in front of me.

It's not just that I'm dictating. Dictation has been around for ages. It's that the conversation is now the place where I do the work. I can argue with an idea, ask the computer to remember something, work through the order in which I want to tell a story, and then ask it to turn the discussion into something I can work with later.

I'm currently writing a zine. At one point in the process I wanted to annotate what we had written. So I asked for an annotation interface. I didn't go look for a piece of software for annotating zines. I didn't try to figure out how to import my zine into an existing piece of software and hope to God it would preserve the formatting. I asked for the thing I needed to do, in the context of the thing I was already doing.

There's a much bigger idea hiding in that little interaction.

For most of my life, when I encountered a piece of software that wasn't accessible, I had three options. I could memorize the location of all the controls so that I didn't need to see it. (Which works until the app does a redesign.) I could go looking for another piece of software. Or I could make something myself, which is great fun if you have the time and inclination, but not a particularly good way to get through a Tuesday.

Now there's a fourth option. I can ask the computer to modify the way I interact with it.

Being blind makes that fourth option particularly interesting to me. But I don't think you need to be blind to see that the future of technology is polymorphic.

By polymorphic software, I mean software whose underlying capabilities remain consistent, but whose interface can change to accommodate the person, the device, and the task at hand.

Let me show you.

---

## My wife is yelling at the television.

Well, bitching at the television.

We have a smart TV. It takes forever to load. There are ads all over the place. My wife was fed up with the whole thing and was wondering whether we couldn't do something different. In fact, my wife was the one who raised the possibility of doing something about it.

So, on a whim, sitting there with my laptop, I asked:

“Hey, Claude. Can you see my TV?”

“It’s on the network. What’s up?”

The television has an Android computer in it. We own the television. The television lives in our house. And yet my wife and I have fairly little say in what happens when we turn it on.

“Let’s make a custom launcher for my TV.”

“On it.”

We ended up with a custom home screen with big, high-contrast tiles for the apps and inputs we actually use, and a way to reorganize those tiles from a browser on my phone. We could even name the inputs after the things that were plugged into them.

![Screenshot of my custom Bravia TV launcher, with a synthwave background, large app tiles, and named HDMI inputs.](/images/blog/how-we-all-win/bravia-launcher.jpg)

*The launcher running on the television itself, October 2026.*

Some of this is sensible. I don't particularly want every television on my network accepting arbitrary commands from every other computer. Some of it, however, has very little to do with keeping me safe and quite a lot to do with how money is made. If I have to go through somebody's interface to get to the thing I bought the device to do, that interface is valuable real estate. You can advertise to me there. You can promote your own services. You can decide what is easy for me to discover and what isn't.

For many years there have been very good economic incentives for companies to build walled gardens.

There's also a wonderful tradition of people looking at perfectly capable pieces of hardware and going, “Well, hang on a minute.”

If you knew how to program Android, the fact that a television was running Android suggested all sorts of possibilities that weren't necessarily on offer in the official interface. Communities formed around opening up devices, documenting protocols, making alternative launchers, and generally doing things the manufacturer hadn't considered important enough to put on the remote.

But there is a difference between technology being capable of something and that capability being available to the person who bought it.

I am somebody who can write software. I still didn't particularly want to spend my evening figuring out the internals of a television. My wife wanted to watch TV. That was the outcome I was driving toward, and AI did that faster and better than I could.

A person shouldn't have to develop an interest in the engineering of a product in order to have an opinion about how that product behaves.

And once people get accustomed to being able to ask for changes, I suspect the products that say no are going to start feeling different. The same interface I begrudgingly accepted three years ago might suddenly feel like somebody else's decision that I'm being made to live with.

## An editor in my hand

Before I went to Costa Rica, I was working on the edits for *Bait and Switch*, the first novel in my *Ink & Paint* trilogy. (Coming out Spring 2027, buy my books at https://freeplaypublishing.com &lt;/writerhat&gt;)

I had a Kindle Scribe, an e-reader I could write on with a pen. I wanted to be able to review the AI's editorial suggestions while I was on the beach. I didn't want to lug a print manuscript around with me, and I didn't want to sit in front of my laptop for the entire vacation, because for Christ's sake, I was going on vacation.

So instead of trying to design an application, I listed my outcomes.

I wanted to be able to see the proposed edits in the context of my writing. I wanted to be able to accept them, reject them, or make edits of my own. I wanted it to be quick and easy to comment on the suggestions.

Most importantly, I didn't want the AI to change my text until I said so.

And I wanted to be able to do it on an e-reader, preferably by a beach, with a piña colada.

That last one is a perfectly legitimate product requirement, by the way.

The Kindle is a relatively closed piece of hardware. I couldn't simply ask Claude to build me an application and expect to load it up on the device in the same way I might on a laptop. We had to work with the capabilities the device exposed.

What it could do was open a PDF. What I could do was write on that PDF. And I could get the PDF back out and into my harness without friction.

So I had Claude generate a document that served as my editing interface. I could take it on a plane. I could sit there with my manuscript and the proposed changes in my hands and respond with a pen.

![A page from the Bait and Switch review packet: an editorial question about giving a reconciliation more emotional weight, a highlighted manuscript passage, and an empty box for my handwritten response.](/images/blog/how-we-all-win/bait-review-page.png)

*Imagine a whole packet of this: 144 editorial questions. This thing was battle-tested.*

A PDF. Not some spectacular, technically groundbreaking piece of new software. A format that had been around for decades turned out to be enough of a user interface for the job I was doing.

And it worked. It was a genuinely pleasant editing experience. It felt a bit like having an editor in my hand.

There were suggestions I disagreed with. There were suggestions that I wanted to handle slightly differently. But most of the edits made the text stronger. I could review them without getting bogged down in the logistics of operating a word processor. I got to do the interesting part of editing a book, which is making decisions about how the book reads.

The experience was designed for one person. Me. And not even for everything that person might conceivably want to do with a manuscript. It was designed for a particular person, with a particular UX need, on particular hardware, under particular circumstances, trying to accomplish a particular task.

Which is a ridiculous product to build if you have to sell it to a hundred thousand people to make your money back.

It turns out the only customer I needed to convince was me.

## The economics of the interface

One of the longstanding criticisms of open-source software has been the quality of the user experience. This isn't universal, obviously. I've used lovely open-source software and some truly godawful proprietary software.

But building a capable program and designing a pleasant experience around that program are different kinds of work. Good design takes effort. Somebody has to understand the problem, work out what to expose to the user, figure out how people are going to discover it, watch people attempt to use it, and refine the result. If you're a handful of people maintaining a project in your spare time, that work can be difficult to fund and difficult to sustain.

The result can be a wonderful piece of software whose usefulness is contingent on you learning to think like the people who made it. GIMP is an entirely capable alternative to Photoshop you can download today; using it is another mountain to climb entirely.

Commercial software absolutely suffers from this problem, too. It just has a different set of incentives. Even with excellent designers, you're still trying to make a piece of software for a population of users. You have to decide which users you're designing for and which use cases are important enough to support well.

And the more unusual your use case is, the less likely it is to make it into the product.

Accessibility gives you a very good view of the edges of that system. So does having a weird hobby. So does owning one particular piece of hardware. So does being somebody who enjoys working in a way different from the way the product team imagined.

What happens to those economics if we get substantially better at generating experiences for individuals?

Not if design becomes unnecessary. If the cost of producing and adapting a good design goes down.

---

I think there is a market for polymorphic software. And this isn't necessarily a new idea. Researchers working on [SUPPLE](https://doi.org/10.1016/j.artint.2010.05.005) were generating personalized interfaces years before the current generation of AI systems. They found that adapting interfaces to individual users' motor abilities could improve speed, accuracy, and satisfaction compared with manufacturers' defaults. The W3C has also been advocating for [adaptable experiences](https://www.w3.org/WAI/WCAG22/Understanding/adaptable), where information and structure survive changes in how they're presented.

What's interesting to me is what's happening to the cost of doing it.

Rather than designing one interface intended to fit the average person, could I design a system around a collection of outcomes and give people the ability to produce interfaces for those outcomes? The rules behind those outcomes would be the same. The arrangement of the experience need not be.

A writing system might expose capabilities for reading, suggesting changes, attaching comments, accepting or rejecting suggestions, and maintaining versions of a manuscript. Those are useful primitives. There's quite a bit of engineering that goes into making them reliable.

But why does every one of them have to be visible all the time?

Sometimes I want a word processor. Sometimes I want an annotation layer. Sometimes I want a computer to read my own writing back to me so I can hear whether the dialogue works. Sometimes I want to be able to sit down near the 3D printer and ramble for half an hour without touching my keyboard.

I could imagine four different interfaces sitting on top of the same underlying capabilities. Better yet, I could imagine asking for the one that makes sense at the time.

There's an important distinction here between a design system made up of buttons and boxes and a design system that knows what those buttons and boxes are meant to accomplish. If I say that the author must explicitly approve a change before it is applied, that's a rule. It's not a specification for where the green button goes.

The software could offer me a visual list of changes with an approve button. It could generate a document I mark up with a pen. It could read the changes to me aloud and take my decisions verbally. In all three cases the same rule applies. I get to make the decision before it changes my manuscript.

This is where I think some really interesting work is going to be done in software engineering. We need reliable ways of describing capabilities, permissions, states, and constraints, and then making those things available to different experiences.

We're starting to see pieces of that infrastructure materialize. [Google's A2UI](https://developers.googleblog.com/en/a2ui-v0-9-generative-ui/) lets agents describe interfaces in terms of a client's existing component catalog. [MCP Apps](https://modelcontextprotocol.org/extensions/apps/overview) gives tools a standard way to provide interactive experiences inside a conversation, with the host controlling access to its capabilities. Neither of these things solves the whole problem. But both point toward an architecture in which the thing the product can do and the interface through which I do it are increasingly independent.

The engineering doesn't go away. If anything, it becomes particularly important to get that part right. An interface that's generated on demand had better respect the same permissions as the ordinary one. It had better be navigable by the people it's being generated for. I ought to be able to undo what happens through it. And the fact that I can change the layout of a television shouldn't mean it gets to expose my family's private information.

I don't want to generate an entirely new banking application every time I check my balance. I want to know that the rules governing what the application can do with my money are dependable. But why should the experience of checking my balance be identical for me and somebody who can see the screen perfectly well?

These are design problems, and I think designers are going to have a lot of work to do figuring out what good looks like when a product's interface no longer has to be a fixed thing.

I would love for the software industry to compete on that freedom. Give me dependable capabilities, let me get at my data, and let me decide how I'd like to use the thing. Make extending the product a feature instead of making it a hobby practiced by a small group of people who are willing to spend their weekends figuring out how to get around its limitations.

## How we all win

If you've ever been a product manager, you've probably had an interesting feature request that you knew you weren't going to put on the roadmap. The person asking for it had a perfectly legitimate problem. You might even have liked the idea. You just couldn't justify dividing your engineering team up to solve it.

What if you could give that person the capabilities to solve the problem without committing to maintaining another interface? Suddenly some of the long tail of your feature requests starts to look less like a backlog and more like a market you weren't able to address before.

For engineers, I think the interesting opportunity is building those capabilities well. I would rather invest in one excellent, testable system for making changes to a manuscript than three mediocre systems for doing the same thing in a web app, a mobile app, and a document editor. The presentation can change. The behavior we need to trust can't.

And for designers? I don't think we get to retire UX. I think the design system gets a promotion. You're not just choosing what a button looks like. You're working out how people discover actions, what feedback they get, what they must understand before they commit to something, and which parts of an experience ought to stay familiar. A user should be able to keep an interface they like. Nobody wants their cutlery drawer rearranged every time they open it.

There's a business opportunity there, too. Sell me a good set of capabilities and make it easy for me to use them in ways you haven't thought of yet. Sell me the exceedingly good manuscript editing engine, or the accounting engine, or the tools for operating my house. The more ways I can use your product, the more reasons I have to keep paying for it. The company whose business model depends on making me pass through a particular interface to get to what I want has a harder question to answer.

I don't think any of this is inevitable. Generated interfaces still need to be tested, and maintaining the underlying capabilities costs money. But if we can make the marginal cost of accommodating another person's needs smaller, all of us have a lot more room to play.

Customized software all the way down.

## And yes, I used AI to write this.

You're seeing the process I'm describing.

I sat down and told a computer how I felt about my relationship with technology. The television anecdote came to mind, and then I remembered the Kindle. I decided that I wanted three examples. I worked through why the economics of open-source user experience mattered to the argument. At several points the computer started talking before I had finished my thought, which was annoying.

Then I told it to make a first draft of the essay so I could go upstairs and annotate it.

Once I've roughed in an essay like this, it goes into my writing agent. I have been building a writing and publishing application called Heinlein, which gives me a place to work on the manuscript itself. I can make changes to the Markdown, annotate a passage with instructions for the agent, or flag a passage I want to remove. My next conversation with the writing agent starts with the draft and my annotations, not with a blank piece of paper.

In fact, that's how this part of the essay came to be. I marked the draft up in Heinlein, and then asked ChatGPT to review it. One of the annotations asked it to research the technical claims I was making. I read what it found and told it where I wanted the argument to go next. Here we are, using the thing I'm writing about to write about the thing I'm using.

There isn't a finished essay hiding somewhere that I handed to the computer to paraphrase. There is a conversation in which I am developing the essay, and there is a subsequent draft which I am going to read, disagree with, mark up, and change. The process is visible because I have chosen to describe it to you.

My ideas about how I want to use computers have changed as my ability to use them has changed. I've been forced to think a great deal more about what the experience of operating software actually costs me. Because of that, I've stumbled into a way of working that I think could be useful to a hell of a lot of people who aren't losing their sight.

I also happen to quite like it.

What I'm getting out of these tools isn't an exemption from the obligation to have opinions, develop taste, or exercise judgment. Lord knows I have enough opinions to go around. I'm getting a little more freedom over the circumstances under which I can do those things.

And some time back.

Time in which I could write another book. Time in which I could play piano. Time in which I could sit on a beach and enjoy a piña colada and occasionally have a disagreement with an editor in my hand.

There are things I want to do with computers, and there are things I want to do with my life.

Increasingly, I want the former to accommodate the latter.

---

*Austen Tucker is a writer, builder, and leader in the Chicagoland area. Read her fiction at [freeplaypublishing.com](https://freeplaypublishing.com) and her build logs at [work.thearcades.me](https://work.thearcades.me).*
