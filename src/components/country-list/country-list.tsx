import type { Country } from '../../types';
import { getPopulationForYear, createYearDataMap } from '../../utils/data-transformers';
import { List } from 'react-window';
import styles from './country-list.module.css';
import { memo, useMemo } from 'react';
import RowComponent from '../RowComponent/RowComponent';

type CountryListProps = {
  countries: Country[];
  searchQuery: string;
  selectedColumns: string[];
  selectedRegion: string;
  selectedYear: number;
  sortField: 'name' | 'population';
  sortOrder: 'asc' | 'desc';
  onYearChange: (year: number) => void;
};

const CountryList = ({
  countries,
  searchQuery,
  selectedColumns,
  selectedRegion,
  selectedYear,
  sortField,
  sortOrder,
}: CountryListProps) => {
  const populationsCountries = useMemo(() => {
  if (!countries) {return []};

  return countries.map((c) => {
    const yearMap = createYearDataMap(c.data);
    const population = getPopulationForYear(yearMap, selectedYear) || 0;

    return {
      ...c,
      population: population,
    };
  });
}, [countries, selectedYear]);
const filteredCountries = useMemo(() => {
  return populationsCountries
    .filter((c) => {
      const matchesSearch = c.id.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesRegion =
        !selectedRegion || c.data.some((d) => d.region === selectedRegion);

      return matchesSearch && matchesRegion;
    })
    .sort((a, b) => {
      if (sortField === 'name') {
        return sortOrder === 'asc'
          ? a.id.localeCompare(b.id)
          : b.id.localeCompare(a.id);
      }

      return sortOrder === 'asc'
        ? a.population - b.population
        : b.population - a.population;
    });
}, [populationsCountries, searchQuery, selectedRegion, sortField, sortOrder]);

  const rowHeight = useMemo(() => {
    const baseHeight = 150;
    const rowPerColumn = 37;
    return baseHeight + selectedColumns.length * rowPerColumn;
  }, [selectedColumns]);

  return (
    <div className={styles.countryList}>
      <List
        rowComponent={RowComponent}
        rowCount={filteredCountries.length}
        rowHeight={rowHeight}
        rowProps={{
          filteredCountries,
          selectedYear,
          selectedColumns,
        }}
      />
    </div>
  );
};
export default memo(CountryList);
