---
# Source: Animalz blog, https://www.animalz.co/blog/aeo-glossary, published 2026-03-24
title: "Glossary of AEO and AI Search Terms"
description: "45 AEO and AI search terms defined, from query fan-out to AI share of voice. Most entries include practical dos and don’ts for your AEO work."
pubDate: 2026-03-24
updatedDate: 2026-11-19
sourceName: "Animalz"
tags: ["aeo","ai-search","seo"]
---

First published on the [Animalz blog](https://www.animalz.co/blog/aeo-glossary) on 24 March 2026.

Someone mentions “visibility” in a brief, and three people nod for three different reasons. AI search moves so fast that new terms arrive before we’ve defined the old ones.

This AEO glossary gives your team one shared reference, covering terms from agentic search to zero-click visibility. All entries come with definitions, and many include research, dos and don’ts, and additional reads.

## A to Z Index

[AEO](#aeo-answer-engine-optimization) · [Agentic Search](#agentic-search) · [AI Crawlers](#ai-crawlers) · [AI Mode](#ai-mode) · [AI Overview](#ai-overview-aio) · [AI Referral Traffic](#ai-referral-traffic) · [AI Share of Voice](#ai-share-of-voice) · [AI Visibility Pyramid](#ai-visibility-pyramid) · [Answer Engine](#answer-engine) · [Atomic Answer](#atomic-answer) · [BLUF](#bluf-bottom-line-up-front) · [Brand Mention](#brand-mention) · [Chunking](#chunking) · [Citation Gap](#citation-gap) · [Citation Rate](#citation-rate) · [Content Refresh](#content-refresh) · [Conversational Search](#conversational-search) · [E-E-A-T](#e-e-a-t-experience-expertise-authoritativeness-trustworthiness) · [Entity](#entity) · [Entity Optimization](#entity-optimization) · [Extractability](#extractability) · [Freshness Signal](#freshness-signal) · [GEO](#geo-generative-engine-optimization) · [Ghost Citation](#ghost-citation) · [Grounding](#grounding) · [Hallucination](#hallucination) · [Hub and Spoke](#hub-and-spoke) · [Information Gain](#information-gain) · [Knowledge Graph](#knowledge-graph) · [llms.txt](#llmstxt) · [Non-Determinism](#non-determinism) · [Parametric Memory](#parametric-memory) · [Passage Retrieval](#passage-retrieval) · [People Also Ask](#people-also-ask-paa) · [Prompt Tracking](#prompt-tracking) · [Query Fan-Out](#query-fan-out) · [RAG](#rag-retrieval-augmented-generation) · [Recommendation Rate](#recommendation-rate) · [Retrievability](#retrievability) · [Scaled Content Abuse](#scaled-content-abuse) · [Semantic Search](#semantic-search) · [Source Diversity](#source-diversity) · [Structured Data](#structured-data-schema-markup) · [Triple](#triple) · [Zero-Click Visibility](#zero-click-visibility)

## Terms by Topic

| Topic | Terms |
|---|---|
| How AI Search Builds Answers | [Agentic Search](#agentic-search) · [Answer Engine](#answer-engine) · [Chunking](#chunking) · [Conversational Search](#conversational-search) · [Entity](#entity) · [Grounding](#grounding) · [Hallucination](#hallucination) · [Knowledge Graph](#knowledge-graph) · [Non-Determinism](#non-determinism) · [Parametric Memory](#parametric-memory) · [Passage Retrieval](#passage-retrieval) · [Query Fan-Out](#query-fan-out) · [RAG](#rag-retrieval-augmented-generation) · [Retrievability](#retrievability) · [Semantic Search](#semantic-search) · [Triple](#triple) |
| What to Measure | [AI Referral Traffic](#ai-referral-traffic) · [AI Share of Voice](#ai-share-of-voice) · [Brand Mention](#brand-mention) · [Citation Gap](#citation-gap) · [Citation Rate](#citation-rate) · [Ghost Citation](#ghost-citation) · [Prompt Tracking](#prompt-tracking) · [Recommendation Rate](#recommendation-rate) · [Source Diversity](#source-diversity) · [Zero-Click Visibility](#zero-click-visibility) |
| How to Write and Structure Pages | [Atomic Answer](#atomic-answer) · [BLUF](#bluf-bottom-line-up-front) · [Content Refresh](#content-refresh) · [E-E-A-T](#e-e-a-t-experience-expertise-authoritativeness-trustworthiness) · [Entity Optimization](#entity-optimization) · [Extractability](#extractability) · [Freshness Signal](#freshness-signal) · [Hub and Spoke](#hub-and-spoke) · [Information Gain](#information-gain) |
| Google Features and Policies | [AI Mode](#ai-mode) · [AI Overview](#ai-overview-aio) · [People Also Ask](#people-also-ask-paa) · [Scaled Content Abuse](#scaled-content-abuse) |
| Disciplines, Frameworks, and Site Setup | [AEO](#aeo-answer-engine-optimization) · [AI Crawlers](#ai-crawlers) · [AI Visibility Pyramid](#ai-visibility-pyramid) · [GEO](#geo-generative-engine-optimization) · [llms.txt](#llmstxt) · [Structured Data](#structured-data-schema-markup) |

## A

### AEO (Answer Engine Optimization)

Answer engine optimization (AEO) is the practice of writing and structuring pages so AI [answer engines](#answer-engine) can find a passage and cite it. The goal is for your brand or page to appear inside the generated answer, alongside your rankings in traditional search.

*Further reading: [SEO vs. AEO: A Field Guide for B2B SaaS Content Marketers](https://www.animalz.co/blog/seo-vs-aeo)*

### Agentic Search

Agentic search is search in which an AI agent researches for a user. Instead of running one query, it runs many ([Query Fan-Out](#query-fan-out)), compares the results, and synthesizes the findings.

Some agents also take actions on websites for the user, like [submitting expenses or making a purchase](https://openai.com/index/introducing-chatgpt-agent/).

> **For your AEO work:** Check your server logs to see which pages AI agents visit. Some identify themselves by name. For example, Google added [Google-Agent](https://developers.google.com/crawling/docs/crawlers-fetchers/google-user-triggered-fetchers) in [March 2026](https://developers.google.com/crawling/docs/changelog) for its agents that act on a user’s request. The [AI Crawlers](#ai-crawlers) entry lists the other bots you'll see in your logs, like training and search crawlers.

*Further reading: [Everything You Need to Know about Agentic Search](https://www.conductor.com/academy/agentic-search/) (Conductor)*

### AI Crawlers

AI crawlers are the bots AI companies send to fetch web pages. Platforms like [OpenAI](https://platform.openai.com/docs/bots), [Anthropic](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler), and [Perplexity](https://docs.perplexity.ai/guides/bots) run up to three kinds of crawlers:

1.  Training crawlers (GPTBot, ClaudeBot).

2.  Search crawlers that surface pages in AI search (OAI-SearchBot, Claude-SearchBot, PerplexityBot).

3.  User-triggered fetchers that load a page when a user asks (ChatGPT-User, Claude-User, Perplexity-User).

Site owners steer crawlers with robots.txt, a file that tells bots which pages they may visit. Not every bot honors these instructions. OpenAI says robots.txt rules may not apply to its user-triggered fetcher, Perplexity says its fetcher generally ignores them, and Google says the same of its user-triggered fetchers, such as Google-Agent. Anthropic says all its bots honor robots.txt.

> **For your AEO work:** Check `robots.txt` so you aren’t blocking search bots by mistake. Each bot has its own setting, so you can block training bots (GPTBot, ClaudeBot) and still appear in AI search. [Google-Extended](https://developers.google.com/search/docs/crawling-indexing/google-common-crawlers) is different: it covers both Gemini training and grounding in Gemini Apps and Vertex AI, so blocking it can also keep you out of Gemini answers. It doesn’t affect Google Search.

*Further reading: [The AI Bots That ~140 Million Websites Block the Most](https://ahrefs.com/blog/ai-bot-block-rates/) (Ahrefs)*

### AI Mode

AI Mode is [Google’s AI search experience](https://support.google.com/websearch/answer/16011537) for questions that need more exploration, reasoning, or comparison than just a list of links. It works as a conversation: you can ask with text, voice, images, or files, ask follow-up questions, and get answers that can include interactive diagrams, charts, and simulations.

Behind each answer, AI Mode uses [Query Fan-Out](#query-fan-out). Google says it divides your question into subtopics and searches for all of them at the same time across multiple data sources.

| | AI Overview | AI Mode |
|---|---|---|
| Where it appears | On the regular results page | In its own space: google.com/ai, or the AI Mode button in Search |
| When it appears | Only when Google judges it adds to classic Search, so often not at all | Whenever the user chooses it |
| What you get | A snapshot of key information with links | A back-and-forth conversation, with follow-ups and interactive visuals |
| Best for | Getting the gist of a topic | Exploring, reasoning through, or comparing options |
| Query fan-out | May use it | Uses it |

[Google notes](https://developers.google.com/search/docs/appearance/ai-features) that AI Mode and [AI Overviews](#ai-overview-aio) may use different AI models and techniques, so the answers and links they show vary. From an AI Overview, a user can continue into AI Mode with a follow-up question.

### AI Overview (AIO)

An AI Overview (AIO) is the [AI-generated summary](https://support.google.com/websearch/answer/14901683?hl=en&co=GENIE.Platform%3DAndroid) Google shows on some search results pages: a snapshot of key information, with links to pages for digging deeper. [Google](https://developers.google.com/search/docs/appearance/ai-features) shows an AIO only when doing so adds something to the regular results, so many searches don’t get one. A user who wants to go further can ask a follow-up and continue in [AI Mode](#ai-mode). The table in the AI Mode entry compares AI Overviews and AI Mode.

> **For your AEO work:** Search your target queries. Note which ones show an overview and whether it includes your page. A page qualifies as a link if it’s indexed and eligible to show with a snippet in Google Search, [Google says](https://developers.google.com/search/docs/appearance/ai-features).

*Further reading: [AI Overviews Are Eating Your Search Traffic: Here’s How to Adapt](https://www.animalz.co/blog/ai-overviews-search-traffic)*

### AI Referral Traffic

AI referral traffic is the visits your site gets when someone clicks a link in an AI assistant’s answer. [Google Analytics 4](https://support.google.com/analytics/answer/9756891) groups these visits in a default channel called “AI Assistant” (medium `ai-assistant`), for referrers such as ChatGPT, Gemini, Deepseek, Copilot, and Grok. The channel excludes clicks from Google’s own [AI Overviews](#ai-overview-aio) and [AI Mode](#ai-mode), which GA4 counts as Organic Search.

Referral numbers might understate how much buyers rely on AI. In Tracey Wallace’s [Contentment newsletter](https://community.workweek.com/library/9a7bee64-ce29-43ce-a91b-03dd4143bfe6) (October 16, 2026), Klaviyo reported that 40% of its prospects use LLMs to evaluate their product, yet AI shows up as the referrer less than 2% of the time. People find Klaviyo in an AI answer, then go straight to their homepage or search for the brand on Google.

> **For your AEO work:** Watch the GA4 AI Assistant channel, but don’t judge AI’s impact on that number alone. Like Klaviyo, also track direct and branded search traffic, and add a question to your signup flow asking whether people used an AI assistant to evaluate you.

### AI Share of Voice

AI share of voice is how often AI assistants name your brand compared with your competitors, across the questions people ask about your category. It’s sometimes also called share of model.

A [prompt tracking](#prompt-tracking) tool measures AI share of voice. The tool runs a fixed set of prompts through AI assistants on a schedule and counts how often your brand and your competitors appear.

AI share of voice has no standard definition, so different tools calculate it in different ways. Some examples:

- [Writesonic](https://docs.writesonic.com/docs/brand-explorer) counts answers: the answers that mention your brand, divided by the answers that mention any competitor.

- [Peec AI](https://docs.peec.ai/metrics/brand-metrics/share-of-voice.md) and [Otterly.AI](https://help.otterly.ai/brand-report-kpi-definition) count mentions: your brand’s mentions, divided by all [brand mentions](#brand-mention).

- [Semrush](https://www.semrush.com/solutions/ai-brand-recommendation-tracking/) bases its number on how often your brand is mentioned and how early it appears in the answer.

- [Ahrefs Brand Radar](https://help.ahrefs.com/en/articles/15501968-ai-visibility-metrics) reports your share of estimated impressions.

![The same 10 AI answers give one brand two AI shares of voice: 60% counted by answers, the way Writesonic counts it (6 of 10), and 20% counted by mentions, the way Peec AI counts it (6 of 30).](/images/animalz/aeo-glossary/aeo-glossary-ai-share-of-voice.png)

*The same 10 AI answers give one brand two AI shares of voice: 60% counted by answers, the way [Writesonic](https://docs.writesonic.com/docs/brand-explorer) counts it (6 of 10), and 20% counted by mentions, the way [Peec AI](https://docs.peec.ai/metrics/brand-metrics/share-of-voice.md) counts it (6 of 30).*

***Example:*** *A brand appears in 6 of 10 AI answers about project management tools, and those answers name competitors 24 times. Counted by answers, the brand’s AI share of voice is 60%. Counted by mentions, it’s 20% (6 of 30).*

> **For your AEO work:** Keep one tracking tool and one fixed prompt set. Next to the share-of-voice number in your reports, write how many prompts you track, which engines the tool tests, and whether it counts answers or mentions.

### AI Visibility Pyramid

The AI Visibility Pyramid is [Animalz’s framework](https://www.animalz.co/blog/ai-visibility-pyramid) for building a brand’s presence in AI search. The base layer is traditional SEO: relevant content for your audience, which makes you visible in classic search.

The middle layer is context and content strategy. You learn how AI answers mention your brand and your competitors, then create citation-worthy content to change those answers.

![The AI Visibility Pyramid: traditional SEO at the base, context and content strategy in the middle, and trust and authority signals at the top.](/images/animalz/aeo-glossary/aeo-glossary-ai-visibility-pyramid.png)

*The [AI Visibility Pyramid](https://www.animalz.co/blog/ai-visibility-pyramid): traditional SEO at the base, context and content strategy in the middle, and trust and authority signals at the top.*

The top layer, trust and authority signals, extends your content’s reach and credibility through reviews, PR, third-party mentions, and directory listings.

> **For your AEO work:** Build from the base up, since each layer depends on the one below it. Use the pyramid to see which layer needs more attention. Once the base is in place, ship one improvement at each layer every month. For example, a high-intent page at the base, a citation-worthy asset in the middle, and a review, PR, or directory push at the top.

*Further reading: [AI Visibility Pyramid: How to Improve Your Presence in AI Search](https://www.animalz.co/blog/ai-visibility-pyramid)*

### Answer Engine

An answer engine is a search tool that answers a question directly [instead of returning a list of pages](https://www.conductor.com/academy/answer-engine/) that might contain the answer. Examples include AI assistants such as ChatGPT, Perplexity, Gemini, and Claude, and the AI features inside Google Search ([AI Overviews](#ai-overview-aio) and [AI Mode](#ai-mode)).

> **For your AEO work:** Answer engines don’t all find pages the same way. Google’s AI features retrieve pages from Google’s Search index (see [Grounding](#grounding)). OpenAI, Anthropic, and Perplexity each document a search crawler of their own (see [AI Crawlers](#ai-crawlers)). Check how your brand shows up in each engine, not only in Google.

### Atomic Answer

An atomic answer is a term we use at Animalz for a short passage that answers one question and still makes sense when it’s read without the rest of the page.

It matters for AI search because [answer engines](#answer-engine) work with passages, not whole pages. [Google says](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) its AI features retrieve relevant pages and then “review the specific information from those retrieved pages” to build a response. [Microsoft says](https://about.ads.microsoft.com/en/blog/post/october-2025/optimizing-your-content-for-inclusion-in-ai-search-answers) assistants like Copilot break content into “smaller, structured pieces,” then assemble those pieces into answers. A passage that stands on its own can be used as is.

***Example:*** *For the question “What is a 301 redirect?,” the answer “It permanently sends users to a new URL” doesn’t make sense on its own. The answer “A 301 redirect permanently sends users and search engines from an old URL to a new one” does.*

*Further reading: [20 Techniques That Get You Cited in Answer Engines](https://www.animalz.co/blog/ai-aeo-answer-engine-citation)*

[Back to the A to Z index](#a-to-z-index)

## B

### BLUF (Bottom Line Up Front)

BLUF (Bottom Line Up Front) is the practice of putting the main point at the start of a piece of writing, before any other background or detail. It comes from [US Army writing standards](https://www.maine.gov/dvem/policies/documents/AR%2025-50%20(10%20October%202020).pdf), which call for “putting the main point at the beginning of the correspondence.”

BLUF helps AI search as well as readers. Before an AI tool writes an answer, it picks the passages that best match the question. A [2025 study by Zeng et al.](https://arxiv.org/abs/2505.13950) found that many retrieval models are on average 15.6% worse at spotting a match when the answer sits later in a passage.

![Two versions of one section: the buried version reaches the answer last, and the BLUF version opens with it.](/images/animalz/aeo-glossary/aeo-glossary-bluf.png)

*Two versions of one section: the buried version reaches the answer last, and the BLUF version opens with it.*

***Example:*** *A section headed “How much does the Pro plan cost?” that opens with two paragraphs on the company’s pricing philosophy buries the point. Opening with “The Pro plan costs \$49 per user per month” BLUFs it.*

> **For your AEO work:** Answer the heading’s question in the section’s first sentence, then add background and caveats.

*Further reading: [BLUF: The Military Standard That Can Make Your Writing More Powerful](https://www.animalz.co/blog/bottom-line-up-front)*

### Brand Mention

A brand mention (sometimes called an AI mention) is when an AI answer names your brand in the response text, such as ChatGPT listing your product among top tools in a category. Visibility tools like [Ahrefs Brand Radar](https://help.ahrefs.com/en/articles/15501968-ai-visibility-metrics) count one brand mention per response that names your brand. They track mentions separately from citations, where the answer links to your page as a source.

Brand mentions and citations often happen without each other. An [answer engine](#answer-engine) might name your brand from third-party coverage without linking to your site, or link to your page as a source without naming your brand in the answer text (a [ghost citation](#ghost-citation)).

![The same AI answer gives Ahrefs and Semrush a mention each, but only Ahrefs gets a citation, because its page is linked as a source.](/images/animalz/aeo-glossary/aeo-glossary-brand-mention-vs-citation.png)

*The same AI answer gives Ahrefs and Semrush a mention each, but only Ahrefs gets a citation, because its page is linked as a source.*

A [2026 study by Semrush and Kevin Indig](https://semrush.com/blog/the-ghost-citations-study/) counted 3,981 domain appearances across ChatGPT, Gemini, Google [AI Overviews](#ai-overview-aio), and Google [AI Mode](#ai-mode): 25.1% named the brand without a source link, 61.7% were ghost citations, and only 13.2% included both a mention and a source link.

***Example:*** *An answer to “What tools track AI visibility?” that says “Ahrefs and Semrush both track AI visibility” gives each brand a mention. If the answer also links to an Ahrefs help page as its source, Ahrefs gets a citation too.*

> **For your AEO work:** Report brand mentions next to citations and your [citation rate](#citation-rate). Together, those numbers show whether answer engines name your brand while citing someone else’s page, or cite your pages without naming you.

[Back to the A to Z index](#a-to-z-index)

## C

### Chunking

Chunking is the process AI search systems use to split a document into smaller pieces, called chunks, so the system can retrieve only the pieces that match a question.

Chunking happens on the system’s side. [Google Cloud’s RAG Engine](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/rag-engine/fine-tune-rag-transformations), for example, splits each document into chunks of a set size, with some overlap between neighboring chunks. When a question comes in, the system pulls up the best-matching chunks, the step covered in [Passage Retrieval](#passage-retrieval).

![Chunking as Google Cloud’s RAG Engine does it: the system splits a page into overlapping chunks of a set size, and when a question comes in, it retrieves the best-matching chunk.](/images/animalz/aeo-glossary/aeo-glossary-chunking.png)

*Chunking as [Google Cloud’s RAG Engine](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/rag-engine/fine-tune-rag-transformations) does it: the system splits a page into overlapping chunks of a set size, and when a question comes in, it retrieves the best-matching chunk.*

In content marketing, “chunking” also refers to breaking web pages into bite-sized pieces for AI. [Google says](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) “there’s no requirement to break your content into tiny pieces for AI to better understand it.”

> **For your AEO work:** Don’t split a strong page into fragments for AI. Organize the page for your readers with clear sections and headings, and write key passages as [atomic answers](#atomic-answer).

*Further reading: [Moving from a Google-shaped Web to an Agent-shaped Web: A Refutation of Misinformation about Chunking](https://ipullrank.com/misinformation-about-chunking) (iPullRank)*

### Citation Gap

A citation gap is a query where your page ranks in Google’s organic search results, yet AI answers for that same query don’t cite the page. High organic rankings don’t guarantee AI citations: in an [August 2025 Ahrefs study](https://ahrefs.com/blog/ai-search-overlap/) of 15,000 long-tail prompts, only 12% of links cited by ChatGPT, Gemini, and Copilot also appeared in Google’s top 10 organic results for the same prompt.

***Example:*** *A page ranks third in Google’s organic results for “content decay,” but when you ask Perplexity “What is content decay?,” it cites three competitors and leaves the page out.*

> **For your AEO work:** Take the queries your pages already rank for in Google and check them in ChatGPT, Perplexity, and Google’s [AI Overviews](#ai-overview-aio). Note where they cite competitors but not your ranking page. Refresh those pages first: Google already ranks them, so a [content refresh](#content-refresh) builds on visibility the pages have earned.

*Further reading: [SEO vs. AEO: A Field Guide for B2B SaaS Content Marketers](https://www.animalz.co/blog/seo-vs-aeo)*

### Citation Rate

Citation rate is the percentage of relevant AI answers that link to your domain or page as a source. AI visibility tools such as [Profound](https://www.tryprofound.com/features/answer-engine-insights), [Ahrefs Brand Radar](https://help.ahrefs.com/en/articles/15501968-ai-visibility-metrics), and [geoSurge](https://docs.geosurge.ai/tracking/sources) track citations alongside [brand mentions](#brand-mention) and [AI share of voice](#ai-share-of-voice).

Tools report three different citation numbers. The first is *citation rate*. [geoSurge](https://docs.geosurge.ai/tracking/sources) calculates citation rate as the share of AI answers about your topics that cite at least one URL from your domain. If 30 of 100 tracked answers cite your site, your citation rate is 30%. [AirOps](https://docs.airops.com/developers/api) and [Scrunch](https://helpcenter.scrunchai.com/en/articles/16823372-scrunch-metrics-reference-explorer-names-and-api-fields) define citation rate the same way.

[Ahrefs Brand Radar](https://help.ahrefs.com/en/articles/15501968-ai-visibility-metrics) reports *citations*, next to a separate count of brand mentions. Ahrefs counts one citation for a domain per answer, so an answer that cites five of your pages adds one citation for your domain, not five.

The third number is *citation share*: your slice of all the citations in the tracked answers. [Profound](https://docs.tryprofound.com/getting-started/glossary) defines it as “the percentage of all citations that point to a given domain, page, or citation category,” and [AirOps](https://docs.airops.com/developers/api) reports it as a separate metric next to citation rate. A domain can be cited in 30 of 100 answers and still hold a smaller share of all citations.

![Three different citation numbers: the share of answers that cite you (geoSurge), a count of citations with one per domain per answer (Ahrefs Brand Radar), and citation share, your slice of all citations (Profound).](/images/animalz/aeo-glossary/aeo-glossary-citation-rate-v2.png)

*Three different citation numbers: the share of answers that cite you ([geoSurge](https://docs.geosurge.ai/tracking/sources)), a count of citations with one per domain per answer ([Ahrefs Brand Radar](https://help.ahrefs.com/en/articles/15501968-ai-visibility-metrics)), and citation share, your slice of all citations ([Profound](https://docs.tryprofound.com/getting-started/glossary)).*

> **For your AEO work:** Before you compare citation numbers from two tools, check what each one counts: the share of answers that cite you, a count of citations, or your share of all citations. Write that definition next to the number in your dashboard.

*Further reading: [20 Techniques That Get You Cited in Answer Engines](https://www.animalz.co/blog/ai-aeo-answer-engine-citation)*

### Content Refresh

A content refresh is the practice of updating a published page’s facts, examples, and structure on the existing URL instead of writing a new piece.

Content refreshes help pages stay visible in both Google and AI answers. [Google runs](https://developers.google.com/search/docs/appearance/ranking-systems-guide) “query deserves freshness” systems to show fresher content for queries where users expect current information.

AI answers mostly cite recently updated pages, even on everyday topics: in a [2026 Seer Interactive study](https://www.seerinteractive.com/insights/study-content-recencys-impact-on-ai-visibility-in-2026) of non-branded questions, 75% of cited pages had been updated in the last year, and more than a quarter of those were first published over two years ago (see [Freshness Signal](#freshness-signal)). In Tracey Wallace’s [Contentment newsletter](https://community.workweek.com/library/9a7bee64-ce29-43ce-a91b-03dd4143bfe6) (October 16, 2026), Klaviyo reported that refreshed assets get 154% more citations than net-new assets.

At Animalz, we call a small update a *micro-refresh*: new stats, working links, and tweaks based on how the page performs in AI search.

![The refresh levels we use at Animalz: a fake refresh only changes the publish date, a micro-refresh updates stats and links and acts on AI search performance, and a deep refresh rewrites weak sections.](/images/animalz/aeo-glossary/aeo-glossary-content-refresh-levels.png)

*The refresh levels we use at Animalz: a fake refresh only changes the publish date, a micro-refresh updates stats and links and acts on AI search performance, and a deep refresh rewrites weak sections.*

***Example:*** *Changing the publish date on a guide without editing the text doesn’t count as a refresh. Replacing 2023 figures with current data, adding a direct answer under each H2, and then updating the visible date does.*

> **For your AEO work:** Refresh decaying pages that already rank before you commission new articles on similar topics. Our free tool [Revive](https://revive.animalz.co/) finds them for you: it analyzes 12 months of your Google Analytics traffic and ranks the posts worth refreshing by potential impact. We recommend regular micro-refreshes, plus less frequent deep refreshes that rewrite weak sections.

*Further reading: [Content Refresh Strategy: How to Update Old Content for SEO and AI Search](https://www.animalz.co/blog/content-refresh)*

### Conversational Search

Conversational search is a way of searching where you ask a question in full sentences, get one written answer, and then ask follow-up questions that build on what came before.

Google’s [AI Mode](#ai-mode) is one product built for conversational search. In AI Mode, you type a question into the “Ask anything” bar, get an AI-powered response with links to explore further, and then type a follow-up into the same bar instead of starting a new search.

> **For your AEO work:** In Google’s AI Mode, ask one of your target queries, note which pages the answer links to, then ask the follow-up a buyer would likely ask next and check the links again. A page that appears in the first answer but not in the follow-up covers the opening question but not the next one, which shows you what to add.

[Back to the A to Z index](#a-to-z-index)

## E

### E-E-A-T (Experience, Expertise, Authoritativeness, Trustworthiness)

E-E-A-T (Experience, Expertise, Authoritativeness, Trustworthiness) is [Google’s shorthand](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) for the qualities its ranking systems look for when they decide which content is most helpful. Of the four, Google says trust matters most.

E-E-A-T itself isn’t a specific ranking factor, Google says. Instead, Google’s systems use a mix of factors to spot content that shows those qualities. Bylines are one example Google points to: a byline that leads to background on the author and the areas they write about makes it clear who created the content. Google also warns that fabricating creator profiles, with AI-generated headshots, made-up names, or false credentials, is a form of deception.

The same thinking carries over to AI search. Google’s [guide to AI features](https://developers.google.com/search/docs/appearance/ai-features) says the foundational SEO best practices for Search, including helpful, reliable, people-first content, also apply to [AI Overviews](#ai-overview-aio) and [AI Mode](#ai-mode).

> **For your AEO work:** Add an author byline with real credentials to each article, include first-hand experience (such as original test results) in the body copy, and cite outside validation from primary sources or third-party reviews. These signals show readers and [answer engines](#answer-engine) that a qualified expert wrote the page.

*Further reading: [Answer Engine Optimization (AEO): The Complete Guide for 2026](https://cxl.com/blog/answer-engine-optimization-aeo-the-comprehensive-guide/) (CXL)*

### Entity

An entity is a specific person, place, organization, product, or concept that a search engine or language model can recognize in text.

[Google’s Natural Language API](https://cloud.google.com/natural-language/docs/basics) sorts entities into two groups: proper nouns, which name one specific thing (a public figure or a landmark), and common nouns, which name a general kind of thing (a restaurant or a stadium).

Google’s [Knowledge Graph](#knowledge-graph) is built on entities. When Google [introduced the Knowledge Graph](https://blog.google/products/search/introducing-knowledge-graph-things-not/) in 2012, the company described it as a model that “understands real-world entities and their relationships to one another.”

Google uses the query “taj mahal” to show why that matters: the words could mean the monument, a Grammy Award-winning musician, or a casino in Atlantic City, and the Knowledge Graph lets Google tell them apart.

![Google’s example from introducing the Knowledge Graph: the query “taj mahal” could mean the monument, a Grammy Award-winning musician, or a casino in Atlantic City.](/images/animalz/aeo-glossary/aeo-glossary-entity-taj-mahal.png)

*Google’s example from [introducing the Knowledge Graph](https://blog.google/products/search/introducing-knowledge-graph-things-not/): the query “taj mahal” could mean the monument, a Grammy Award-winning musician, or a casino in Atlantic City.*

***Example:*** *A page that says only “Animalz” leaves a search engine to guess whether it means a company or a misspelling of “animals.” A page that says “Animalz, a B2B content marketing agency” points to one organization.*

### Entity Optimization

Entity optimization is the practice of naming and describing your brand and products the same way everywhere they appear, so search engines and AI systems recognize them as specific [entities](#entity). The goal is for those systems to connect your site and your profiles elsewhere to the same entry in knowledge bases like Google’s [Knowledge Graph](#knowledge-graph).

[Structured data](#structured-data-schema-markup), often called schema markup, is one way to make your organization easier to recognize. Google’s [Organization structured data guide](https://developers.google.com/search/docs/appearance/structured-data/organization) says adding markup to your home page can help “disambiguate your organization in search results,” which means telling your organization apart from others with similar names. The markup can also shape which logo Google shows in search results and in your knowledge panel.

The same markup can link to your profiles on other sites, such as a social media or review site. Google asks you to use the same name in the markup that you use for your site name.

***Example:*** *Calling a product “Acme” on the homepage, “Acme BI” in the markup, and “our reporting tool” on G2 leaves engines unsure whether these are one product or three. Calling it “Acme Analytics, a B2B product analytics platform” in all three places gives them one entity to recognize.*

> **For your AEO work:** Use one brand name, product description, and category on your homepage and directory profiles, and link to those profiles from the Organization markup on your homepage. Matching those details helps [answer engines](#answer-engine) attribute every mention and review to the same business.

### Extractability

Extractability is how well a passage keeps its meaning when an AI system lifts it out of the page and uses it in an answer, without any of the surrounding text.

[AuthorityTech](https://authoritytech.io/glossary/ai-extractability) defines AI extractability as the degree to which a content section “can be parsed, compressed, and reused by AI systems without losing its core meaning.” One check AuthorityTech scores is whether a passage names its subject or leans on pronouns.

Extractability differs from an [atomic answer](#atomic-answer). An atomic answer is a type of passage: one you write to answer one question on its own. Extractability is a quality every passage has to some degree: how well it holds up once it’s lifted out of the page.

***Example:*** *“A 301 redirect permanently sends users from an old URL to a new one” holds up on its own. “It permanently sends them there” doesn’t.*

> **For your AEO work:** Hide each H2 and H3 heading, read the section’s first two sentences, and replace any “it,” “this,” or “they” that no longer points to a clear subject with the specific noun. [Answer engines](#answer-engine) can pull a paragraph without its heading, so naming the subject in the text keeps the passage usable on its own.

*Further reading: [20 Techniques That Get You Cited in Answer Engines](https://www.animalz.co/blog/ai-aeo-answer-engine-citation)*

[Back to the A to Z index](#a-to-z-index)

## F

### Freshness Signal

A freshness signal is any cue that shows a page is current: a `dateModified` value in [structured data](#structured-data-schema-markup), a visible last-updated date, the sitemap’s `lastmod` field, and recent figures within the text.

A [2026 Seer Interactive study](https://www.seerinteractive.com/insights/study-content-recencys-impact-on-ai-visibility-in-2026) looked at 47,097 citations in ChatGPT, Gemini, and Perplexity answers to non-branded questions for four brands: a pet retailer, a vacation rental marketplace, a retail energy provider, and a commercial bank. Seer dated the pages it could from signals such as structured data and sitemaps, and found that 75% of them had been updated in the last year. The study shows when cited pages were last updated, not that updating a page causes citations.

> **For your AEO work:** When you update a page’s substance, update the visible date, `dateModified` schema, and sitemap `lastmod` together so crawlers and readers see the same timestamp.

[Back to the A to Z index](#a-to-z-index)

## G

### GEO (Generative Engine Optimization)

GEO (Generative Engine Optimization) is the practice of improving how often your content appears in AI-generated answers. The name comes from a 2023 research paper, “[GEO: Generative Engine Optimization](https://arxiv.org/abs/2311.09735),” which introduced GEO to help content creators improve “their content visibility in generative engine responses.”

The paper also tested which changes make a page more visible in AI answers. Adding statistics, quotes from credible sources, and citations to reliable sources did best, lifting visibility in the engine’s responses by up to 40%. Adding more keywords did little.

> **For your AEO work:** Replace vague claims with named sources, exact figures, and direct quotes where you have them.

Marketers and SEOs use GEO, AEO, and LLMO (Large Language Model Optimization) for overlapping work. Nobody has settled whether the three names mean different things.

![GEO, AEO, LLMO, or AI SEO? Every path leads to the same answer.](/images/animalz/aeo-glossary/aeo-glossary-geo-naming.png)

*GEO, AEO, LLMO, or AI SEO? Every path leads to the same answer.*

### Ghost Citation

A ghost citation is an AI answer that links to your page as a source without naming your brand in the answer text. A ghost citation is the opposite of an unlinked [brand mention](#brand-mention), where the answer names your brand but doesn’t link to you.

![A ghost citation links to your page without naming you, and an unlinked mention names you without linking. In the Semrush and Kevin Indig study of 3,981 domain appearances, 61.7% were ghost citations, 25.1% were unlinked mentions, and 13.2% were both.](/images/animalz/aeo-glossary/aeo-glossary-ghost-citation-vs-unlinked-mention.png)

*A ghost citation links to your page without naming you, and an unlinked mention names you without linking. In the [Semrush and Kevin Indig study](https://semrush.com/blog/the-ghost-citations-study/) of 3,981 domain appearances, 61.7% were ghost citations, 25.1% were unlinked mentions, and 13.2% were both.*

Kevin Indig coined the term in a 2026 [study with](https://semrush.com/blog/the-ghost-citations-study/) [Semrush](https://semrush.com/blog/the-ghost-citations-study/) of 115 prompts across four AI engines. Informational queries (“what is,” “explain,” “how does”) produced the most ghost citations: brands that appeared in those answers were cited as a source 89.3% of the time but named only 18% of the time. Comparative queries (“best,” “vs,” “recommend”) produced 2.4 times as many brand mentions as informational ones.

Usage varies: Indig’s own [Growth Memo glossary](https://library.growth-memo.com/p/ghost-citation) uses the term for any answer that draws on your content without a visible link back. [Promptwatch](https://promptwatch.com/glossary/ghost-citation) uses it for a mention without a link.

> **For your AEO work:** Look for informational pages that [answer engines](#answer-engine) cite without mentioning you. On those pages, add clear references to your brand and product, or a comparison section featuring specific tools and companies. Tying your insights to specific products gives the answer engine a reason to name your brand instead of only linking to the page.

*Further reading: [Why 62% of AI citations don’t lead to brand mentions](https://semrush.com/blog/the-ghost-citations-study/)* *(Semrush)*

### Grounding

Grounding is connecting an AI model’s answer to verifiable outside sources, instead of relying only on what the model learned in training.

Google’s [AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) describes grounding, which it also calls [retrieval-augmented generation](#rag-retrieval-augmented-generation) (RAG), as relying on its Search ranking systems “to retrieve relevant, up-to-date web pages from our Search index.” Google’s systems then review those pages, write the response, and link to the pages they drew on.

![How grounding works, according to Google's AI optimization guide: an AI search feature retrieves relevant, up-to-date pages from the index, reviews the specific information on those pages, and writes an answer with links. Without grounding, the model answers from training data alone.](/images/animalz/aeo-glossary/aeo-glossary-grounding-rag.png)

*How grounding works, according to [Google's AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide): an AI search feature retrieves relevant, up-to-date pages from the index, reviews the specific information on those pages, and writes an answer with links. Without grounding, the model answers from training data alone.*

Grounding lowers the risk of [hallucination](#hallucination) but doesn’t remove it. Retrieval can also add its own errors. A [January 2026 survey](https://arxiv.org/abs/2601.19927) of research on RAG systems notes that pulling in outside pages introduces new kinds of hallucination, which come from how the system’s search and writing steps interact.

[Back to the A to Z index](#a-to-z-index)

## H

### Hallucination

A hallucination is false content that an AI model generates and presents as fact.

[Vectara’s Hallucination Leaderboard](https://github.com/vectara/hallucination-leaderboard) measures how often models add content that isn’t in a document when they summarize it. On October 22, 2026, Ant Group’s Finix S1 32B had the lowest rate, adding content to 1.8% of its summaries. Several models did so in more than 20%, including OpenAI’s o3-pro at 23.3%, and half of all models did so in at least 9.6%.

[OpenAI’s 2025 research](https://openai.com/index/why-language-models-hallucinate/) argues that models hallucinate because standard training and testing reward a confident guess over admitting uncertainty.

Whether rates are falling is hard to say: [OpenAI says](https://openai.com/index/introducing-gpt-5/) GPT-5 hallucinates less than its earlier models, but Vectara changed its test documents between versions, so its numbers can’t be compared across years.

> **For your AEO work:** State product facts, pricing, and key claims in plain sentences on your pricing page, product pages, and About page, and link each claim to a primary source. Clear statements on those pages give AI systems less to guess when they describe your company.

### Hub and Spoke

A hub and spoke is a group of pages on one broad topic. The hub links out to separate spoke pages, each covering one subtopic, with every spoke linking back to the hub.

[Animalz’s article on hubs and pillars](https://www.animalz.co/blog/hubs-vs-pillars) describes the setup this way: “The hub is a table of contents that links out to many articles that cover subtopics.” The hub’s job is to send readers to the spokes, not to keep them on the hub.

A pillar does the opposite and puts every subtopic on one long page: fold a hub and its spokes into a single page, and you have a pillar.

![A hub and spoke spreads the subtopics across linked pages, each with its own URL. A pillar folds the same subtopics into one long page.](/images/animalz/aeo-glossary/aeo-glossary-hub-and-spoke.png)

*A hub and spoke spreads the subtopics across linked pages, each with its own URL. A pillar folds the same subtopics into one long page.*

At Animalz, we use hub and spoke mostly to target one competitive keyword, since a single blog post per keyword usually isn’t enough to rank.

For AEO, pick the structure by how people search the subtopics:

1.  **Hub and spoke**, when people search for each subtopic separately. Each spoke has its own URL, so it can rank and be cited for that search.

2.  **Pillar**, when the subtopics belong together and people rarely search them on their own. A pillar can still be cited: [Google says](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) its systems can pick out the relevant part of a long page.

3.  **Intent constellation**, when you’re answering one question and its follow-ups. Animalz’s [intent constellation](https://www.animalz.co/blog/seo-vs-aeo) is a single page that answers the main question plus the follow-up questions people ask about it.

***Example:*** *One long page on content marketing ROI that covers calculating ROI, industry benchmarks, and attribution models is a pillar, not a hub. An overview of content marketing ROI that links to three separate articles on those subtopics, each linking back, is a hub and spoke.*

> **For your AEO work:** Link the hub to every spoke, and link each spoke back to the hub and to the other spokes. Those links make the set easy to move through and give each spoke its own chance to rank while it sends readers back to the hub.

*Further reading: [Hubs vs. Pillars: What’s the Difference?](https://www.animalz.co/blog/hubs-vs-pillars)*

[Back to the A to Z index](#a-to-z-index)

## I

### Information Gain

Information gain is the new information a page adds beyond what readers can already find in other results on the same topic. SEOs took the term from a [Google patent](https://patents.google.com/patent/US11354342B2/en) that scores a document by how much new information it adds to the pages a user has already seen. Google hasn’t said whether it uses the patent.

![A page earns information gain only with what the other results don’t have, here original benchmarks on content decay.](/images/animalz/aeo-glossary/aeo-glossary-information-gain.png)

*A page earns information gain only with what the other results don’t have, here original benchmarks on content decay.*

Information gain matters in AI search because an [answer engine](#answer-engine) pulls from multiple sources at once. [Google’s AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) tells site owners to write “non-commodity content:” unique expert or firsthand takes that go beyond common knowledge. The guide adds that this kind of content will likely shape your site’s presence in generative AI search more than any of its other suggestions.

As Melissa Popp of RicketyRoo puts it in [Zyppy’s survey of 130+ search experts](https://signal.zyppy.com/p/google-ai-ranking-factors), “If AI search already has ten pages saying roughly the same thing about a topic, page eleven needs to bring something those ten didn’t.”

***Example:*** *A guide on content decay that repeats the same definition and generic fixes as the top ten search results adds no information gain. Publishing original benchmark data on how fast different article types lose traffic gives answer engines new facts to cite.*

> **For your AEO work:** Before approving a brief, name the specific data point, firsthand example, or argument the draft will add that isn’t on the ten pages already ranking in Google’s organic results. Adding a fact or perspective that answer engines can’t pull from existing pages makes your article worth citing.

*Further reading: [Information Gain: The SEO Theory that AI Made Mandatory](https://www.animalz.co/blog/information-gain)*

[Back to the A to Z index](#a-to-z-index)

## K

### Knowledge Graph

A knowledge graph is a database of real-world [entities](#entity), such as people, places, and organizations, and the relationships between them. Google’s Knowledge Graph is the best-known example: Google uses it to understand which real-world things a query or page is about.

A knowledge graph links entities to each other instead of only storing facts about them. In [Google’s example](https://blog.google/products/search/introducing-knowledge-graph-things-not/), Marie Curie is linked to her husband, Pierre Curie, and to her two children. Each link is a relationship between two entities, which can be written as a [triple](#triple).

![A knowledge graph links entities, and each link is a triple, as in Google's Marie Curie example: Marie Curie (subject), married to (predicate), Pierre Curie (object). A homepage sentence such as "Animalz provides content marketing services" follows the same pattern.](/images/animalz/aeo-glossary/aeo-glossary-knowledge-graph-triple.png)

*A knowledge graph links entities, and each link is a triple, as in [Google's Marie Curie example](https://blog.google/products/search/introducing-knowledge-graph-things-not/): Marie Curie (subject), married to (predicate), Pierre Curie (object). A homepage sentence such as "Animalz provides content marketing services" follows the same pattern.*

Searchers see Google’s Knowledge Graph in the knowledge panel, a summary of key facts about the entity they searched for. Organization markup on a home page helps Google in two ways, according to Google’s [Organization structured data guide](https://developers.google.com/search/docs/appearance/structured-data/organization):

1.  Some properties help Google tell your organization apart from other organizations.

2.  Others can influence what searchers see, such as “which logo is shown in Search results and your knowledge panel.”

[Back to the A to Z index](#a-to-z-index)

## L

### llms.txt

`llms.txt` is a proposed Markdown file that gives large language models a concise guide to a site’s content. Placed at the site root or under a subpath, the file offers brief background notes and links to key pages. The proposal was first written in 2024 and is published at [llmstxt.org](https://llmstxt.org/).

[Google says](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) Google Search, including [AI Overviews](#ai-overview-aio) and [AI Mode](#ai-mode), doesn’t use llms.txt files. A [June 2026 Search Central update](https://developers.google.com/search/updates) adds that the files “won’t negatively or positively impact your visibility or rankings.”

SEO practitioners are similarly unmoved. [Zyppy’s survey](https://signal.zyppy.com/p/google-ai-ranking-factors) asked 130+ search experts how much each of 13 factors affects whether Google AI Overviews and AI Mode cite a page, on a scale from -3 to +3. They rated llms.txt at +0.05, the lowest of the 13.

Survey respondent Przemysław Charchan says he “collected 7 independent studies on llms.txt, covering nearly 500,000 domains, and all of them found that AI bots do not check this file on their own.”

In 90-day server-log tests [summarized by Optimizely](https://www.optimizely.com/field-notes/articles/does-llms-txt-work/), Limy recorded 408 llms.txt requests out of more than 500 million AI bot visits, while Otterly logged 84 across 62,100+.

> **For your AEO work:** Skip building or maintaining llms.txt for search visibility, and spend that engineering time on crawlable HTML and clear on-page structure instead.

[Back to the A to Z index](#a-to-z-index)

## N

### Non-Determinism

Non-determinism is the fact that AI assistants can return different outputs to the same prompt across separate runs. [OpenAI](https://developers.openai.com/api/docs/guides/advanced-usage) notes that its chat completions are non-deterministic by default.

The variation is large when assistants recommend brands. In a [SparkToro study](https://sparktoro.com/blog/new-research-ais-are-highly-inconsistent-when-recommending-brands-or-products-marketers-should-take-care-when-tracking-ai-visibility/), 600 volunteers ran 12 prompts asking for brand or product recommendations through ChatGPT, Claude, and Google’s AI tools a combined 2,961 times. For those prompts, the odds of getting the same list of brands twice were less than 1 in 100, and the odds of getting the same list in the same order were about 1 in 1,000.

![The same prompt, run three times, returns three different brand lists. In SparkToro's study, there was less than a 1-in-100 chance of the same list twice and about a 1-in-1,000 chance of the same list in the same order.](/images/animalz/aeo-glossary/aeo-glossary-non-determinism.png)

*The same prompt, run three times, returns three different brand lists. In [SparkToro's study](https://sparktoro.com/blog/new-research-ais-are-highly-inconsistent-when-recommending-brands-or-products-marketers-should-take-care-when-tracking-ai-visibility/), there was less than a 1-in-100 chance of the same list twice and about a 1-in-1,000 chance of the same list in the same order.*

[Prompt tracking](#prompt-tracking) tools rerun the same prompts on a schedule and report how often a brand appears.

> **For your AEO work:** Treat a single screenshot of an AI answer as an anecdote, and judge visibility from repeated samples of the same prompt over time. The next run of that prompt will likely name a different set of brands.

[Back to the A to Z index](#a-to-z-index)

## P

### Parametric Memory

Parametric memory is what a language model knows from its training data, stored inside the model itself. Non-parametric memory, by contrast, is information the system looks up in an outside source when it answers.

Search experts consider parametric memory one of the hardest factors to influence quickly. In [Zyppy’s survey of 130+ search experts](https://signal.zyppy.com/p/google-ai-ranking-factors) on Google [AI Overviews](#ai-overview-aio) and [AI Mode](#ai-mode), a brand’s presence in the model’s memory ranked third of the 13 factors the experts rated.

> **For your AEO work:** Publish original data and clear answers on your own pages, and use one consistent company description in your press boilerplate, guest post bios, and third-party review profiles. Repeating those facts across the web makes it more likely that models encounter the same description of your brand, both in training data and in live retrieval.

### Passage Retrieval

Passage retrieval is the step where a search system or [answer engine](#answer-engine) pulls specific sections from a source page to select the text for an answer.

In [AI Overviews](#ai-overview-aio) and [AI Mode](#ai-mode), for example, Google’s ranking systems fetch relevant URLs from the Search index and then review the specific information on those pages to generate a response with source links. [Google says](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) its systems can tell several topics apart on one page and use the relevant piece, so writers don’t need to break content into tiny segments ([chunking](#chunking)).

Passage retrieval might still favor text near the top of a page, though the evidence so far comes from a small sample. In [CXL’s analysis of 100 Google AI Overview citations](https://cxl.com/blog/google-ai-overview-citation-sources/), 55% of cited passages came from the first 30% of the source page (where [BLUF](#bluf-bottom-line-up-front) puts the main point), 24% from the middle section (30% to 60%), and 21% from the bottom 40%. Several citations near the bottom came from FAQ blocks, where each question-and-answer pair stood on its own as an [atomic answer](#atomic-answer).

![Where Google AI Overview citations come from on the page, in CXL's analysis of 100 citations: 55% from the first 30% of the page, 24% from the middle, and 21% from the bottom 40%.](/images/animalz/aeo-glossary/aeo-glossary-passage-retrieval.png)

*Where Google AI Overview citations come from on the page, in [CXL's analysis of 100 citations](https://cxl.com/blog/google-ai-overview-citation-sources/): 55% from the first 30% of the page, 24% from the middle, and 21% from the bottom 40%.*

### People Also Ask (PAA)

People Also Ask (PAA) is the box of related questions on a [Google](https://developers.google.com/search/docs/appearance/featured-snippets) search results page. Each question expands to show a short answer and a link to the page it came from. That answer can appear as a featured snippet, which flips a regular search result: the text comes first, with the page link below it.

Google’s systems pick which page to feature without any markup from the site, and clicking a snippet takes the user straight to the section of the page that supplied the passage.

> **For your AEO work:** Search your target query in Google and add the People Also Ask questions that fit the topic to your content brief as H2 subheadings or FAQ items. Under each heading, write an [atomic answer](#atomic-answer). That gives Google a self-contained passage to pull into the snippet box, and it covers the follow-up questions [answer engines](#answer-engine) address alongside the main query.

### Prompt Tracking

Prompt tracking is the practice of running a fixed set of prompts through [answer engines](#answer-engine) on a schedule and recording which brands and sources appear in the responses. Prompts are to AI visibility what keywords are to SEO.

Prompt tracking tools typically rerun prompts daily, and each tool counts different signals:

- [Profound](https://www.tryprofound.com/features/answer-engine-insights/prompt-tracking) runs tracked prompts in engines such as ChatGPT, Gemini, and Google [AI Overviews](#ai-overview-aio). It reports the [share of responses](https://help.tryprofound.com/articles/3443229936-answer-engine-insights-overview) that include a brand, which feeds metrics like [AI share of voice](#ai-share-of-voice).

- [Semrush’s Prompt Tracking](https://www.semrush.com/kb/1594-ai-seo-metrics) adds position: it runs prompts daily in ChatGPT Search, Google [AI Mode](#ai-mode), and Gemini, and reports how often your brand is mentioned and where it appears in the answer.

Prompt tracking is more reliable for measuring how often your brand shows up than where it ranks in a single answer. The same prompt rarely returns the same list of brands twice ([non-determinism](#non-determinism)).

In a [SparkToro study](https://sparktoro.com/blog/new-research-ais-are-highly-inconsistent-when-recommending-brands-or-products-marketers-should-take-care-when-tracking-ai-visibility/), 142 differently worded prompts for one product category produced 994 answers, and the top brands still appeared in 55% to 77% of them. SparkToro concluded that visibility percentage across dozens to hundreds of prompts is a decent proxy for how often a brand shows up, while rank position in an AI answer isn’t.

> **For your AEO work:** Track a set of prompts in a visibility tool, and report the percentage of responses that include your brand across the whole list. Buyers rarely phrase questions the same way and AI models shuffle recommendation order, so presence across a prompt set is a steadier metric than average position.

[Back to the A to Z index](#a-to-z-index)

## Q

### Query Fan-Out

Query fan-out is when an AI search engine breaks one question into several related searches, runs them at the same time, and uses the results together to write one answer.

[Google](https://developers.google.com/search/docs/appearance/ai-features) says [AI Overviews](#ai-overview-aio) and [AI Mode](#ai-mode) may use it, “issuing multiple related searches across subtopics and data sources.” In Google’s [AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), a search for “how to fix a lawn that’s full of weeds” might fan out into “best herbicides for lawns,” “remove weeds without chemicals,” and “how to prevent weeds in lawn.”

![How query fan-out works: Google's example search splits into three related searches. In Peec AI's analysis of 5 million fan-outs, Perplexity averaged 1.4 fan-out searches per prompt, ChatGPT 2.1, and Grok 6.8.](/images/animalz/aeo-glossary/aeo-glossary-query-fan-out.png)

*How query fan-out works: [Google's example](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) search splits into three related searches. In [Peec AI's analysis of 5 million fan-outs](https://docs.peec.ai/research/fanouts-per-prompt-by-engine), Perplexity averaged 1.4 fan-out searches per prompt, ChatGPT 2.1, and Grok 6.8.*

Engines fan out at different rates. In an [analysis of 5 million fan-outs](https://docs.peec.ai/research/fanouts-per-prompt-by-engine) by Peec AI, an AI visibility tracking company, Perplexity ran an average of 1.4 fan-out searches per prompt, ChatGPT 2.1, and Grok 6.8. Peec AI also found that ChatGPT adds brand names and words like “best,” “top,” and “reviews” to its fan-out searches.

Google warns that creating separate content for fan-out queries “primarily to manipulate rankings or generative AI responses in Google Search violates Google’s [scaled content abuse](#scaled-content-abuse) spam policy.”

***Example:*** *Spinning up separate thin pages for “programmatic SEO examples,” “programmatic SEO risks,” and “programmatic SEO vs. traditional SEO” risks a spam violation. One “What is programmatic SEO?” page that covers all three can meet those fan-out searches on a single URL.*

> **For your AEO work:** Answer the sub-questions a topic raises on the same page as the main question, rather than giving each one a page of its own. At Animalz, we call these pages “[intent constellations](https://www.animalz.co/blog/seo-vs-aeo).”

*Further reading: [How AI Search Platforms Expand Queries with Fan-Out and Why It Skews Intent](https://ipullrank.com/expanding-queries-with-fanout) (iPullRank)*

[Back to the A to Z index](#a-to-z-index)

## R

### RAG (Retrieval-Augmented Generation)

Retrieval-augmented generation (RAG) is an approach that retrieves passages from an outside source, such as the web or a document index, then uses them to generate an answer. [Google](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) says RAG improves the quality, accuracy, and freshness of AI responses. The approach comes from a [2020 paper by Lewis et al.](https://arxiv.org/abs/2005.11401)

***Example:*** *Instead of answering from training data alone, [ChatGPT search](https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt) retrieves web results first and uses them to generate a response with source links.*

### Recommendation Rate

Recommendation rate is a metric for how often AI answers actively recommend a brand, as opposed to only mentioning it. It’s a stricter test than a [brand mention](#brand-mention) or [AI share of voice](#ai-share-of-voice): an answer can name a brand without endorsing it.

Recommendations seem to drive visits, even without a link. In a [Similarweb study](https://aisearch.similarweb.com/blog/after-ai-recommends-your-brand/) of US desktop users (July to December 2025), the brand ChatGPT recommended got more visits in the following seven days than its competitor in all six brand pairs tracked. The gap ranged from Skyscanner (9.5% of users visited, against 7.6% for Kayak) to Capital One (14.2%, against 3.8% for American Express).

***Example:*** *Asked “What’s the best email platform for ecommerce?,” an answer that lists eight platforms gives each one a mention. An answer that says one platform is the best fit for ecommerce stores gives that platform a recommendation.*

> **For your AEO work:** In your tracked buying prompts (such as “best X for Y”), mark each answer that names your brand as either a recommendation or a passing mention. Then open the sources cited on the prompts where a competitor gets the recommendation: those pages show what the engine relies on when it endorses someone else.

### Retrievability

Retrievability is how easily a retrieval system can find a document across the queries it may be asked, a measure introduced by [Azzopardi and Vinay (2008)](https://pureportal.strath.ac.uk/en/publications/retrievability-an-evaluation-measure-for-higher-order-information/).

In AEO, retrievability is how likely an [answer engine](#answer-engine) is to pull your page into the shortlist of sources it considers for a question. A page that never makes the shortlist can’t be cited, however good its answer.

You can’t see that shortlist, but you can check two things that feed into it:

1.  Whether [AI crawlers](#ai-crawlers) can reach the page (see AI Crawlers).

2.  For Google’s AI features, whether the page ranks in Google Search, since those features retrieve pages through Search’s ranking systems (see [Grounding](#grounding)).

*Further reading: [AI Visibility Pyramid: How to Improve Your Presence in AI Search](https://www.animalz.co/blog/ai-visibility-pyramid)*

[Back to the A to Z index](#a-to-z-index)

## S

### Scaled Content Abuse

Scaled content abuse is [Google’s spam policy](https://developers.google.com/search/docs/essentials/spam-policies) against generating many pages “for the primary purpose of manipulating search rankings” instead of helping users. [Google announced the policy](https://developers.google.com/search/blog/2024/03/core-update-spam-policies) in March 2024 for mass-produced pages created by automation, humans, or a mix of both.

The scaled content abuse policy lists “Using generative AI tools or other similar tools to generate many pages without adding value for users” as an example. Google’s [AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) specifically names building separate pages for [Query Fan-Out](#query-fan-out) variations to manipulate rankings or generative AI responses as a violation.

### Semantic Search

Semantic search is a search technique that matches a query on its [contextual meaning and intent](https://cloud.google.com/discover/what-is-semantic-search), not only on its keywords. For example, “how to reduce customer churn” can surface a page titled “retention strategies that work,” even though the two phrases share no words.

A page can match searches that never use its exact keywords, as long as the page clearly covers the idea the searcher is asking about. This matters for AEO because AI search works on the same idea: the retrieval models that pick passages compare meanings, not only words (see [Passage Retrieval](#passage-retrieval)). One clear answer can match many phrasings of a question, so you don’t need a separate section for each phrasing.

### Source Diversity

Source diversity is the variety of domains and content types that an [answer engine](#answer-engine) cites in a single response. [Google says](https://developers.google.com/search/docs/appearance/ai-features) its [AI Overviews](#ai-overview-aio) and [AI Mode](#ai-mode) use [query fan-out](#query-fan-out) to show “a wider and more diverse set of helpful links” than a classic web search. In a [2025 Pew Research Center study](https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/) of 12,593 Google AI summaries, 88% cited three or more sources, and only 1% cited a single source.

> **For your AEO work:** For each of your target prompts, list the domains that ChatGPT, Perplexity, and Google’s AI Overviews cite, and group them by type: review sites, forums, news outlets, and vendor pages. The domains that recur across prompts are the sources engines lean on in your category, so they’re the first places to earn coverage.

### Structured Data (Schema Markup)

Structured data, often called schema markup, is code you add to a page in a [standardized format](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data) that tells search engines what the page’s content is. On a recipe page, for example, the markup labels which text is the ingredients, the cooking time, and the calories.

Structured data is often called essential for AI search, but the evidence is mixed. Google’s [AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) says it “isn’t required for generative AI search, and there’s no special schema.org markup you need to add.” Yet Google also says structured data matters for rich-result eligibility, and lists accurate markup among the SEO basics for [AI Overviews](#ai-overview-aio) and [AI Mode](#ai-mode).

Outside Google, [Microsoft has said](https://searchengineland.com/microsoft-bing-copilot-use-schema-for-its-llms-453455) that schema helps the models behind Copilot understand content.

Tests so far show little effect on citations. In a [2026 Ahrefs study](https://ahrefs.com/blog/schema-ai-citations/), 1,885 pages that added schema saw no clear change in ChatGPT or AI Mode citations. And in a [2025 searchVIU test](https://www.searchviu.com/en/schema-markup-and-ai-in-2025-what-chatgpt-claude-perplexity-gemini-really-see/), ChatGPT, Claude, Perplexity, Gemini, and AI Mode all missed a product price that appeared only in a page’s schema markup.

FAQ markup is a type of structured data that [labels the questions and answers](https://schema.org/FAQPage) on a page, but it no longer earns a rich result in Google Search: Google [stopped showing](https://developers.google.com/search/updates) FAQ rich results on May 7, 2026, and removed the feature’s documentation in June 2026.

> **For your AEO work:** Run each key page through Google’s [Rich Results Test](https://search.google.com/test/rich-results). Check that the markup states the same author, organization, product details, and last-updated date a reader sees on the page, and fix any mismatch.

[Back to the A to Z index](#a-to-z-index)

## T

### Triple

A triple is a fact stated in three parts: a subject, a predicate, and an object. [Knowledge graphs](#knowledge-graph) use triples to store the relationships between [entities](#entity). The [W3C’s RDF specification](https://w3c.github.io/rdf-concepts/spec/), a standard model for this kind of data, describes RDF graphs as “sets of subject-predicate-object triples.”

***Example:*** *“Backed by years of experience, our team helps companies grow through a range of offerings” hides both entities and what the company does. “Animalz provides content marketing services for B2B SaaS companies” states the subject (“Animalz”), predicate (“provides”), and object (“content marketing services”) directly.*

[Back to the A to Z index](#a-to-z-index)

## Z

### Zero-Click Visibility

Zero-click visibility is the exposure a brand gets inside an answer, such as an [AI Overview](#ai-overview-aio) or a ChatGPT response, when the user doesn’t click through to the brand’s site. It’s an umbrella term: a [brand mention](#brand-mention), a recommendation, and a citation nobody clicks all count as zero-click visibility. It’s broader than zero-click search, which describes a search session that ends without a click to the open web.

On Google, users click less when an AI summary appears. In [Pew Research Center’s 2025 study](https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/) of 900 US adults’ Google searches, users clicked a search result link in 8% of visits when a Google AI summary appeared, against 15% when no summary appeared.

Exposure without a click can still lead to a visit later (see [Recommendation Rate](#recommendation-rate)). Those visits often arrive through a branded search: in a [Similarweb study](https://aisearch.similarweb.com/blog/ai-visibility-downstream-impact/) across finance, travel, and beauty, over half of the site visits that followed a ChatGPT recommendation started with one.

You can measure parts of zero-click visibility. Search Console’s [Generative AI performance report](https://support.google.com/webmasters/answer/16984139?hl=en) shows how often links to your site appeared in AI Overviews and [AI Mode](#ai-mode), and AI visibility tools track brand mentions and citations across assistants.

***Example:*** *Asked which agencies help B2B companies with AEO, ChatGPT names Animalz. The user doesn’t click through, but the brand registers. That’s zero-click visibility.*

*Further reading: [AI Overviews Are Eating Your Search Traffic: Here’s How to Adapt](https://www.animalz.co/blog/ai-overviews-search-traffic)*

[Back to the A to Z index](#a-to-z-index)

## Check a Page against This Glossary

To audit an article, answer these 10 questions. Each “no” points to the glossary entry that explains the fix. For questions 4 and 6, search the article’s main topic in Google first.

> 1.  Does each section answer its heading’s question in the first sentence? ([BLUF](#bluf-bottom-line-up-front))
>
> 2.  Does each section’s opening still make sense with the heading hidden? ([Extractability](#extractability))
>
> 3.  Are claims backed by named and linked sources, exact figures, or direct quotes? ([GEO](#geo-generative-engine-optimization))
>
> 4.  Does the page add a data point, example, or argument the top ten results don’t have? ([Information Gain](#information-gain))
>
> 5.  Does the article have a byline with real credentials and first-hand experience? ([E-E-A-T](#e-e-a-t-experience-expertise-authoritativeness-trustworthiness))
>
> 6.  Does the page answer the follow-up questions that Google’s People Also Ask box and AI Mode raise for the topic? ([Query Fan-Out](#query-fan-out), [People Also Ask](#people-also-ask-paa))
>
> 7.  Are the facts, figures, and platform features on the page still current? ([Content Refresh](#content-refresh))
>
> 8.  Do the visible date, the schema date, and the sitemap date match? ([Freshness Signal](#freshness-signal))
>
> 9.  Does the markup match what a reader sees on the page? ([Structured Data](#structured-data-schema-markup))
>
> 10. If answer engines cite the page, does it name your brand and product? ([Ghost Citation](#ghost-citation))

This glossary tests its own advice: each entry opens with a definition an answer engine can lift, names its sources, and gets checked on a schedule for anything that needs a refresh.

Curious whether it works? Ask ChatGPT or Google what one of these terms means and see whose page it cites. If it’s ours, the checklist did its job. If it’s someone else’s, you know which entry we’re fixing next.

*Want the same treatment for your content? We run [AEO programs](https://www.animalz.co/services/answer-engine-optimization) for B2B SaaS companies. And we’re always up for [a call](https://www.animalz.co/contact), whether you want help or just want to debate which of these terms will still be around next year.*
