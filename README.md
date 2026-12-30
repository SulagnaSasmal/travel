# The Window Seat

Travel stories by Sulagna Sasmal, published at [sulagnasasmal.com/travel](https://sulagnasasmal.com/travel/).

Each story is a folder in `content/posts` with an `index.md` and its photos. The design comes from the [blog repository](https://github.com/SulagnaSasmal/blog).

To preview the site, put a copy of the blog repository, with its submodules, in `themes/blog` and run `hugo server -D`.

## Comments

Readers send comments through the form under each story. They arrive by email and aren't published until approved. To publish one, add it to `data/comments/<story folder>.yaml`:

```yaml
- name: Anita
  date: 2027-01-05
  text: |-
    The comment, as the reader wrote it.
  reply: Optional reply from Sulagna.
```
