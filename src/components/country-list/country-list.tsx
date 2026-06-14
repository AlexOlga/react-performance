import type { Country } from '../../types';
// import CountryCard  from '../country-card/country-card';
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
  const filteredCountries = useMemo(
    () =>
      countries
        .filter((c) => {
          const matchesSearch = c.id.toLowerCase().includes(searchQuery.toLowerCase());
          const matchesRegion = !selectedRegion || c.data.some((d) => d.region === selectedRegion);
          return matchesSearch && matchesRegion;
        })
        .sort((a, b) => {
          if (sortField === 'name') {
            return sortOrder === 'asc' ? a.id.localeCompare(b.id) : b.id.localeCompare(a.id);
          } else {
            const popA = getPopulationForYear(createYearDataMap(a.data), selectedYear) || 0;
            const popB = getPopulationForYear(createYearDataMap(b.data), selectedYear) || 0;
            return sortOrder === 'asc' ? popA - popB : popB - popA;
          }
        }),
    [countries, searchQuery, selectedRegion, sortField, selectedYear, sortOrder]
  );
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
