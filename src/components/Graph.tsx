import Plot from "react-plotly.js";

// Defining my props type
type GraphProps = {
  m: number;
  c: number;
};

function Graph(props: GraphProps) {
  const range = props.c > 20 ? props.c : 20;
  const size = range * 2 + 1;
  const x = Array.from({ length: size }, (_, i) => i - range);
  const y = Array.from(
    { length: size },
    (_, i) => props.m * (i - range) + props.c
  );

  return (
    <div id="chart-container">
      <Plot
        data={[{ x, y, type: "line", mode: "lines", line: { color: "red" } }]}
        layout={{
          title: "Quadratic Function",
          paper_bgcolor: "#79d09c", // entire chart background
          plot_bgcolor: "#79d09c", // plotting area
          xaxis: { title: "x" },
          yaxis: { title: "y" },
        }}
        style={{ width: "100%", height: "30rem" }}
      />
    </div>
  );
}

export default Graph;
