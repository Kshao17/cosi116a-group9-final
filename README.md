# Project Team 9: U.S. Federal Agency Net Cost, COSI 116A F26

**Live site:** https://kshao17.github.io/cosi116a-group9-final/

Brandon Zhao, Yiqi Shao, Viridia Weiss

COSI 116A: Information Visualization, Fall 2026. Prof. Dylan Cashman, Brandeis University.

## About the project

An interactive D3 visualization of how U.S. federal net cost is divided among agencies, and how that changed from FY2016 to FY2025. Three linked views share one selected fiscal year and one selected agency:

- **Treemap:** each agency's share of total net cost for the selected year.
- **Bump chart:** how eight named agencies rank against each other by net cost each year.
- **Bar chart:** net cost by year, for all agencies or for the selected agency.

## How to use it

1. **Pick a year** with the fiscal year slider. You can also click a year label or drag the dashed line in the bump chart, or click a bar in the bar chart.
2. **Pick an agency** by clicking a treemap block, a bump chart line, or a legend item. It stays in color in every view, and the rest turn gray.
3. **Hover** over a bump chart point or a bar to see exact values.
4. **Clear the selection** with the "Selected" chip, by clicking the same agency again, or by clicking a blank part of the page.

## Run it locally

The page loads its data with `d3.csv`, so it must be served over HTTP rather than opened as a file.

1. Clone this repository and open a terminal in the project folder.
2. Start a local web server, for example:
   - `python -m http.server 8000` (or `python3` / `py` depending on your system)
3. Open http://localhost:8000 in Chrome or Firefox.

No build step or package install is needed. D3 v7 is included in `lib/`, and Bootstrap is loaded from a CDN.

## Data

- **Source:** U.S. Treasury, [Statements of Net Cost](https://fiscaldata.treasury.gov/datasets/u-s-government-financial-report/statements-of-net-cost), part of the Financial Report of the U.S. Government.
- **File:** `data/net_cost.csv`, the dataset as downloaded.
- **Cleaning:** all data processing happens in the browser in `js/data.js`. It keeps only rows where the statement fiscal year matches the report's fiscal year (removing restated duplicates), drops total and subtotal rows, maps agency names to short labels, groups every agency outside the eight largest in FY2025 into "Other," and sums net cost by year and agency. There are no separate scraping or preprocessing scripts.

## Project structure

| Path | Contents |
|---|---|
| `index.html` | The web page: writeup sections, chart containers, and script tags |
| `style.css` | Page and chart styles (Bootstrap provides the base layout) |
| `js/data.js` | Loads and cleans the CSV; agency list and shared color scale |
| `js/state.js` | Shared selected agency and year, and the events that link the views |
| `js/visualization.js` | Creates every chart and control and connects them to the shared state |
| `js/treemap.js` | Treemap of each agency's share for the selected year |
| `js/bumpchart.js` | Bump chart of rank among eight named agencies |
| `js/barchart.js` | Bar chart of net cost by year |
| `js/legend.js` | Shared color legend (click to select an agency) |
| `js/slider.js` | Fiscal year slider |
| `js/selectionchip.js` | "Selected: X ×" chip that clears the selection |
| `js/tooltip.js` | Shared hover tooltip |
| `data/` | The net cost CSV |
| `images/` | Screenshots used on the page |
| `files/` | Demo video (`demo.mp4`) |
| `lib/` | D3 v7 |
| `favicons/` | Course favicons |

## Credits

Code sources, libraries, and AI use are credited in the Acknowledgments section of the web page. The project started from the [COSI 116A final project template](https://github.com/COSI116A-Brandeis-Infovis/COSI-116A-Final-Project-Template). See `LICENSE` for the license.
