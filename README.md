# TeraObjects website

The website for TeraObjects and its products: Froid (field service) and MainMan (plant and facility maintenance). Built with React and Vite.

## Run it

```
npm install
npm run dev
```

The site opens at http://localhost:5173.

| Command | What it does |
| --- | --- |
| `npm run build` | Builds the site into `dist/` |
| `npm run preview` | Serves the built site locally |
| `npm run lint` | Checks the code |

## Pages

| Address | File |
| --- | --- |
| `/` | `src/pages/Home.jsx` |
| `/solutions` (Froid) | `src/pages/Solutions.jsx` |
| `/mainman` | `src/pages/MainMan.jsx` |
| `/customers` | `src/pages/Customers.jsx` |
| `/demo` | `src/pages/Demo.jsx` |
| `/webinar` | `src/pages/Webinar.jsx` |

The live air conditioner in the home hero is in `src/air/`. All styles are in `src/styles.css`. Images and logos are in `public/media/`.

## Live webinar

The event details are in `src/webinar.js`.

- **LinkedIn link:** `linkedin` points to the company page. Replace it with the event's own link once the event is posted.
- **After the event:** the promotions across the site disappear by themselves at 4:30 PM IST on 22 December 2026, and the webinar page changes its wording.
- **Next webinar:** update the day, times, calendar dates, `ended` and `days` in `src/webinar.js`. Then update the form subject in `src/pages/Webinar.jsx`, the link preview text in `vite.config.js` and the poster `public/media/webinar-poster.jpg`.
- **Loss figures:** the calculator's numbers are in `src/components/LeakCheck.jsx`. The home page headline in `src/components/WebinarPromo.jsx` repeats the total. They are estimates, and the page says so.

## Forms

The demo and webinar forms are sent through Web3Forms (`src/sendForm.js`). The access key decides which inbox receives them.

## Design

`PRODUCT.md` describes the products and audience. `DESIGN.md` describes the colours, type and components.
