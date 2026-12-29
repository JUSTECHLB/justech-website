---
title: "Slow Website? How to Fix Your Core Web Vitals"
excerpt: "What LCP, INP, and CLS mean in plain language, how to measure them for free, and which fixes to make first when your website is slow on mobile."
date: "20-10-2025"
updated: "29-12-2026"
readTime: "4 min read"
category: "Technology"
image: "/images/web.jpg"
---

Core Web Vitals are three measurements Google uses to describe how a page feels to a real visitor. They cover how fast the main content appears, how quickly the page reacts, and whether things jump around while it loads.

## The three numbers

| Metric | What it measures | Good |
|---|---|---|
| LCP (Largest Contentful Paint) | When the main content appears | 2.5 seconds or less |
| INP (Interaction to Next Paint) | How quickly the page reacts to taps and clicks | 200 milliseconds or less |
| CLS (Cumulative Layout Shift) | How much the layout moves unexpectedly | 0.1 or less |

Google looks at the 75th percentile of visits. In other words, at least three out of four visits should meet the target. If an older guide mentions First Input Delay (FID), it is out of date: INP replaced it in March 2024.

## How to measure your site

Use two free tools:

- **PageSpeed Insights** tests one page. If the page has enough visitors, it also shows data from real Chrome users.
- **Google Search Console** groups your pages and shows which groups have a problem.

Trust the real-user data first. A lab test runs once on a simulated phone, so it is useful for finding causes but it is not what your visitors experienced. Newer or smaller sites may only have lab results, and that is fine as a starting point.

Test your main service pages as well as the homepage. They often use a different layout and have different problems.

## Fix slow loading (LCP)

Find out which element is the largest one. PageSpeed Insights names it. Then check the usual causes:

- **Large images.** Resize them to the size they are shown at, and save them as WebP or AVIF.
- **Lazy-loaded main image.** Lazy loading helps for images further down. It delays the one at the top.
- **Hidden text.** If the headline fades in with an animation, the browser may wait for JavaScript before it shows anything. Show it straight away.
- **Slow server response.** Caching pages and serving them from a CDN near your visitors usually helps.

## Fix slow reactions (INP)

A page feels stuck when the browser is busy running JavaScript. Start with code you do not control:

- List every chat widget, tracking tag, and pop-up on the site
- Remove the ones nobody uses
- Load the rest after the main content

Then look at your own code. Long tasks should be split into smaller ones, and work that happens on every tap or scroll should be kept short.

## Fix layout jumps (CLS)

This is often the easiest of the three:

- Set a width and height on every image and video
- Reserve space for ads, banners, and embedded maps
- Do not insert content above what the visitor is already reading
- Choose a fallback font close in size to your web font

## Will this improve your rankings?

Google uses Core Web Vitals in its ranking systems, but relevance matters more. A fast page that does not answer the search will not outrank a slower one that does.

The stronger argument is your visitors. People on mobile data feel every extra second, and a page they leave cannot produce an enquiry. If visitors stay but still do not get in touch, speed is not your problem. Read [why a website gets traffic but no enquiries](/blog/website-traffic-but-no-enquiries) next.

## Where to start

Take your three most important pages and test each on mobile. Fix the largest image or headline first, then remove scripts you do not need, then fix layout jumps. Test again after each change so you know what worked. Real-user data covers the previous 28 days, so allow about a month before you judge it.

Some sites are slow because of how they were built, and patching them costs more than it saves. If you suspect that is yours, a [technical consultation](/consultation) will tell you whether to repair or rebuild. You can also see how we approach speed in our [website design](/services/web-design) work.
