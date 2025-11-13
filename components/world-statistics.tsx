import countriesData from "@/lib/countries.json";

/**
 * WorldStatistics - Demonstrates bundle size difference
 * Server-side: Excluded from client bundle
 * Client-side: Included in client bundle (~10kB with dataset)
 */
export function WorldStatistics() {
  // Process countries data - ensures dataset is included in client bundle
  const totalCountries = countriesData.length;
  const totalPopulation = countriesData.reduce(
    (sum, country) => sum + (country.population as number),
    0
  );
  const continents = [...new Set(countriesData.map((c) => c.continent))];
  const countriesByContinent = continents
    .map((continent) => {
      const countries = countriesData.filter((c) => c.continent === continent);
      const population = countries.reduce((sum, c) => sum + (c.population as number), 0);
      return { continent, count: countries.length, population };
    })
    .sort((a, b) => b.population - a.population);

  return (
    <div className="my-4 p-5 border rounded-lg bg-gray-50">
      <h3 className="font-semibold mb-3 text-lg !mt-0">World Statistics</h3>
      <p className="text-sm text-gray-600 mb-4">
        {totalCountries} countries, {continents.length} continents,{" "}
        {(totalPopulation / 1_000_000_000).toFixed(2)}B total population
      </p>
      <div className="text-xs space-y-1.5">
        {countriesByContinent.map((item) => (
          <div key={item.continent} className="flex justify-between">
            <span>{item.continent}:</span>
            <span className="font-mono">{(item.population / 1_000_000_000).toFixed(2)}B</span>
          </div>
        ))}
      </div>
    </div>
  );
}
