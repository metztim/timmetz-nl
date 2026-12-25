---
# Source: We Eat Robots post 16, https://www.weeatrobots.com/p/chatgpt-research-process-for-writers, published 2023-05-31
title: "Transform Your Research Process with ChatGPT"
description: "How I used ChatGPT's Browse feature and plugins for research in May 2023, in three steps from quick lookups to reading PDFs."
pubDate: 2023-05-31
draft: false
topics: [ai, content]
kind: how-to
minor: true
---

First published on [We Eat Robots](https://www.weeatrobots.com) on 31 May 2023.

![Futuristic research desk with a glowing round screen, lamps, and floating orbs above a neon city](/images/we-eat-robots/chatgpt-research-process-for-writers/fedf00b2-4abd-4940-9d2b-eb7eea22bc22_1456x816.jpg)

*Trust Me, I'm Lying* is the brilliant title of Ryan Holiday's first book about the PR and Marketing industrial complex. It could also have been the tagline of ChatGPT—until now, that is.

![ChatGPT message box above the notice: ChatGPT may produce inaccurate information about people, places, or facts](/images/we-eat-robots/chatgpt-research-process-for-writers/3ab396df-ee7d-474a-aeb2-b8db6dbdb5fa_1406x214.png)

*Even ChatGPT itself wants to assure you it can’t be trusted. Imagine Google putting below its search bar: our search results can’t be relied upon. (Come to think of it, maybe they should, but that’s a story for another time.)*

While the free version of ChatGPT still can't be trusted, ChatGPT Plus subscribers now have plugins and the Browse[^1] feature. These open up a whole new range of possibilities, including supercharging your research—if you know how to use them.

I’ve been experimenting with these new features over the past two weeks. After some wrestling, I managed to unleash their powerful research capabilities. By the end of this article, you’ll also know how to wield these superpowers. 🦸‍♀️

## What should an AI research assistant do for you?

Let’s first align quickly on what a dream AI research assistant should be capable of, then look at how to do such things with ChatGPT.

Ideally, an AI research assistant should be able to:

- Find relevant articles, data, examples, and other information from reliable sources.

- Analyze and summarize that information for you.

- Organize your materials and findings.

- Identify gaps in your research where more information could be helpful.

- Fact-check your information.


## Meet ChatGPT’s plugins and Browse features

Before looking at how ChatGPT can handle the items from our wishlist, we must discuss ChatGPT's plugins and Browse feature.

### ChatGPT’s Browse feature

Browse allows ChatGPT to search the internet (with Bing). When you use this functionality, you literally see it surf the internet:

![ChatGPT in Web Browsing mode searching Bing for AI transformation after a request for the top-ranking articles](/images/we-eat-robots/chatgpt-research-process-for-writers/c80c7868-83b7-4a0d-a8be-2789ecfa24a1_600x163.gif)

In theory, Browse is the solution to most items on our wishlist. ChatGPT + internet = most research work solved.

In reality, Browse can’t read the content on many websites[^2], and you often get errors like the one below:

![ChatGPT saying it could not find the top three articles due to time limitations, followed by Error in message stream](/images/we-eat-robots/chatgpt-research-process-for-writers/7ab2bab0-4377-40f9-9ee5-b62f5a914ee2_1342x319.png)

This means plugins have to make our AI-powered research dreams come true.

### ChatGPT plugins

Third parties can develop plugins for ChatGPT, which the AI can then use to resolve your requests. For example, a Wolfram plugin can do complex math and computations, and Expedia can plan your travels in ChatGPT.

For our research purposes, I’ve found the following plugins[^3] helpful:

- **Web Requests, Access Link, Link Reader:** Allow ChatGPT to read specific links.

- **ChatWithPDF:** Allows ChatGPT to access and read PDFs.

- **ScholarAI, [NextPaper.ai](http://NextPaper.ai):** Searches through large databases of research papers.

- **VoxScript:** Goes through YouTube video transcripts, Google Search results, and other sources.

------------------------------------------------------------------------

#### 💡 How to turn on plugins and Browse?

Once you’ve subscribed to ChatGPT Plus, turn on Browse and plugins in *Settings \> Beta features*.

![ChatGPT Beta features settings with Browse with Bing and Plugins both switched on](/images/we-eat-robots/chatgpt-research-process-for-writers/1579cc21-d2fa-450f-82be-a711312404ad_2150x1326.jpg)

*You can access Settings by clicking on your account name in the bottom left of the screen.*

You can now select and install plugins from the Plugin store. Start a new chat, then select Plugins from the dropdown of the GPT-4 option at the top of your screen.

![GPT-4 model menu in ChatGPT Plus with the Plugins Beta option highlighted and selected](/images/we-eat-robots/chatgpt-research-process-for-writers/6db8567d-8e81-4150-b5d7-6aecf7e879aa_1644x1665.jpg)

You'll see a small menu below the GPT-3.5 and GPT-4 options at the top of your screen; that's where you can access the Plugin store and select plugins.

![Plugin dropdown below the GPT-4 option, scrolled from 2/3 enabled plugins down to the Plugin store link](/images/we-eat-robots/chatgpt-research-process-for-writers/c2d71b7a-4e31-46a5-b17d-df4dba2a7cf1_400x256.gif)

You can select three plugins simultaneously in one chat, and ChatGPT will determine which plugins are most helpful for your prompt.

------------------------------------------------------------------------

## Three steps to grant your research wishes

These three steps can cover all of the items on our wishlist. The first is the fastest but often doesn't work, while the third can handle almost anything but requires a bit more effort.

### 1. Try your luck with ChatGPT’s Browse function

As mentioned earlier, Browse is great in theory but hit-and-miss in reality.

Say you want a summary of an article to include in your research notes and outline. You could ask ChatGPT with Browse enabled the following:

```
Please review the article on the LINK below and find anything that’s relevant to the main topic of “marathon running for beginners”.

Organize your findings in a list that’s MECE with related sub-topics to the main topic. 

LINK: https://www.runnersworld.com/uk/training/marathon/a36969929/successful-marathon-training-rules/
```

Sometimes this works, and you get decent results, but often you don't, which means moving on to approach two.

### 2. Use a plugin that can search the web for you

For reasons I don’t entirely understand, some plugins can do what ChatGPT’s Browse function *should* be able to do but can’t.

### Analyze info from one link

Instead of running a chat with *Browse* enabled, create a new one where you turn on a plugin like *Web Requests*, *Access Link*, or *Link Reader.* These can access links and have a better chance of getting you the desired results.

We can do this with a prompt that’s pretty similar to the one we used just now, except we specifically ask ChatGPT to use the enabled plugin to check the link:

```
Please review the article on the LINK below using the enabled plugin. Find anything that’s relevant to the main topic of “marathon running for beginners”.

Organize your findings in a list that’s MECE with related sub-topics to the main topic. 

LINK: https://www.runnersworld.com/uk/training/marathon/a36969929/successful-marathon-training-rules/
```

### Broadly research a topic

You can similarly use plugins to do broader research on a topic without a specific link.

Turn on plugins like VoxScript and ScholarAI that can search the web, YouTube video scripts, Google Search Results, and research papers. Then run a prompt similar to the one below to collect an initial overview of research on a topic:

```
Please research the main topic “marathon running for beginners” using all the plugins I've enabled. Please only visit reputable and reliable sources, and find anything that’s relevant to the main topic.

Organize your findings in a list that’s MECE with related sub-topics to the main topic. Make sure to include a link to the source for each piece of information you find.
```

I've [gotten impressive results](https://chat.openai.com/share/74c3af0f-fc4d-4f6e-bc85-bac0dae8273b) doing research in this way, and you can use the same plugin approach for things like finding examples and identifying gaps in an existing draft. Just specify what you want ChatGPT to do, make explicit that it should use the selected plugins, and include reference materials like your current outline or draft when relevant.

![ChatGPT research results on marathon training with linked sources and article cards from Runner's World and Verywell Fit](/images/we-eat-robots/chatgpt-research-process-for-writers/7f09b3ec-373d-4220-a752-92b4b5bb3cc9_1426x1356.jpg)

*Here's what part of the results look like from the example prompt I just gave. The entire prompt and results [are here in a shared ChatGPT link](https://chat.openai.com/share/74c3af0f-fc4d-4f6e-bc85-bac0dae8273b).*

### 3. Select manually, analyze automatically

Despite the effectiveness of approach two, you might still have situations where you want to analyze a specific link or file that you can’t access with a plugin.

Say you want to ensure a particular article from the search results is included in your research, or a customer has given you a document with information to review.

In such cases, we can rely on a plugin like ChatWithPDF. This add-on allows ChatGPT to read any PDF document from a link. As you can export most documents and information to PDFs, this feature lets you feed the AI with almost anything.

Once you’ve created the PDF you want to use, put it on a server or cloud-sharing service like Dropbox. You can then use a prompt similar to this example:

```
Please read the PDF on the LINK below and summarize its content in a topical list with subtopics that’s MECE.

LINK: https://dl.dropbox.com/s/lc6ct2096m3codj/pomodoro-article-PDF-example.pdf
```

Note that some file-sharing services might block access, but Dropbox definitely works. To use a Dropbox link, remove the “?dl=0” at the end of the URL and replace “www” with “dl” (see the link in the example prompt above).

*💡 This approach with PDFs also works well for overcoming ChatGPTs character input limit. You can feed it a long PDF that would never fit the standard chat input window*[^4]*.*

## Understand the great powers you’ve been handed

With the strategies outlined in this article, you can transform ChatGPT into your personal *and reliable* research assistant. I've kept the earlier examples simple, but you can combine these browsing and plugin capabilities with more advanced prompts.

Here are a few examples to inspire you. Ask ChatGPT to:

- Fact-check an article against an online source or PDF.

- Compare the style of a piece of writing against another link or PDF.

- Extract the outline of one or more articles from links or PDFs.

- Identify key trends and themes across multiple articles or PDFs.

- Perform a sentiment analysis on a blog post or social media comments.

- Summarize the main arguments from a debate or discussion panel transcript.

- Identify contradictions or discrepancies in different sources on the same topic.

It's up to you now to experiment with these capabilities. Enjoy your new superpowers, and let me know what other use cases you discover with Browse and plugins! 💪

Subscribe to *We Eat Robots* and become a creative superhero, not an algorithm’s lunch.


[^1]: *Even though ChatGPT doesn’t capitalize its “browse” feature, I’ve decided to do so in this article for clarity (to distinguish the verb “browse” from the feature).*

[^2]: *Part of the problem is with ChatGPT’s browsing technology, which can’t read every site, and part of it has to do with sites blocking ChatGPT from crawling their sites.*

[^3]: *New plugins come out every week, so likely soon, there will be ones with more advanced features than these. This rapid pace of change is why [making a habit of daily or weekly AI experimentation](https://www.weeatrobots.com/p/ai-transformation-a-soothing-framework) pays off.*

[^4]: *Note that the plugin might still take steps to summarize your information, so it’s actually feeding ChatGPT summaries of your source, not the entire data set. However, I’ve so far not experienced major issues with this.*
