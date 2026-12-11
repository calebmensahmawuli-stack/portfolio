# Writing journal posts

Each post is one Markdown file in `content/posts/`. Publish it with `git push`.

## Write a post
1. Copy `content/posts/_template.md` to a new file named like `my-first-post.md`
   (lowercase letters, numbers and hyphens only; the name becomes the web address `/journal/my-first-post`).
2. Fill in the top block and write below it:

   ```
   ---
   title: My first week of preparation
   date: 2026-12-12
   topics: [Propulsion prep, Life]
   summary: One or two sentences for the post list and search.
   draft: false
   ---
   Your text here...
   ```
3. Preview it: `npm run dev` (drafts show here with a "Draft" label).
4. Publish it: set `draft: false`, then
   ```
   git add .
   git commit -m "New post: my first week"
   git push
   ```
   The site updates in about a minute.

## Notes
- `topics` become the filter buttons on the Journal page. Use the same spelling each time.
- Use `##` for section headings inside a post. The title is added automatically.
- Raw HTML is not allowed in posts (it is shown as plain text). Use Markdown.
- Images: put them in `public/images/posts/`, keep them under about 400 KB (resize large photos first),
  and write `![what the image shows](/images/posts/name.jpg)`.
- A mistake in the top block stops the build and names the file, so it never goes live broken.

## Roadmap
Edit `src/data/roadmap.js`. Change each item's `status` to `'done'`, `'in-progress'` or `'planned'`.
To link an item to a post, set `post: 'my-first-post'` (the file name without `.md`).

## Reader comments (optional)
Comments use giscus, which stores them in GitHub Discussions. It needs a PUBLIC repository,
so the simplest way is a separate public repository just for comments.
1. On GitHub, create a new **public** repository, for example `portfolio-comments`.
2. In it: Settings, General, Features, tick **Discussions**.
3. Install the giscus app on that repository: https://github.com/apps/giscus
4. Go to https://giscus.app, enter `your-username/portfolio-comments`, choose the "Announcements"
   category, and copy the four values it shows (repo, repoId, category, categoryId).
5. Paste them into `src/data/comments.js`, then push.
Readers see a "Show comments" button under each post. Nothing from giscus loads until they click it,
and they need a GitHub account to comment.
