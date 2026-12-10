// Immediately Invoked Function Expression to keep our variables out of the
// global scope. Loads the data, builds every chart and control, and links them
// through the shared state in state.js.
(() => {
  loadNetCostData("data/net_cost.csv").then((data) => {

    const latestYear = d3.max(data, (d) => d.year);
    state.selectedYear = latestYear; // slider starts at the latest year

    const years = [...new Set(data.map((d) => d.year))].sort((a, b) => a - b);
    const mySlider = yearSlider();
    mySlider("#year-slider", years);
    dispatcher.on("selectYear.slider", () => mySlider.update());

    const myChip = selectionChip();
    myChip("#selection-chip");
    dispatcher.on("selectAgency.chip", () => myChip.update());
    d3.select("#treemap-title").text(`Share of total net cost, FY${latestYear}`);
    const myLegend = legend();
    myLegend("#legend");

    const myTreemap = treemap().year(latestYear);
    myTreemap("#treemap", data);

    dispatcher.on("selectAgency.treemap", () => myTreemap.highlight());
    dispatcher.on("selectAgency.legend", () => myLegend.highlight());

    const firstYear = d3.min(data, (d) => d.year);
    d3.select("#bumpchart-title").text(`Net cost rank among 8 selected agencies, FY${firstYear}–FY${latestYear}`);

    const myBumpChart = bumpChart();
    myBumpChart("#bumpchart", data);

    const myBarChart = barChart();
    myBarChart("#barchart", data);

    dispatcher.on("selectAgency.barchart", () => myBarChart.update());

    dispatcher.on("selectYear.barchart", () => myBarChart.update());

    dispatcher.on("selectAgency.bumpchart", () => myBumpChart.highlight());
    dispatcher.on("selectYear.bumpchart", () => myBumpChart.showYear());

    // Clicking ordinary page content returns all views to the total overview.
    d3.select(document).on("click.clearAgency", (event) => {
      const interactive = [
        "a", "button", "input", "select", "textarea", "label", "summary",
        "video", "audio", "[role='button']", "[role='slider']", "[tabindex]",
        "[contenteditable]:not([contenteditable='false'])",
        ".legend-item", "g.cell", "g.agency", ".bar", ".year-marker"
      ].join(",");
      // Use the original path: year selection can redraw the clicked chart.
      const isInteractive = event.composedPath().some(node => node.matches?.(interactive));
      if (!isInteractive && state.selectedAgency !== null) selectAgency(null);
    });

    // Slider updates the treemap: redraw it (and its title) for the new year
    dispatcher.on("selectYear.treemap", () => {
      d3.select("#treemap-title").text(`Share of total net cost, FY${state.selectedYear}`);
      myTreemap.year(state.selectedYear);
      myTreemap("#treemap", data);
    });
  });
})();
