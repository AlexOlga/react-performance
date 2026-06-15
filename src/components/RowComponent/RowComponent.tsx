import type { RowComponentProps } from 'react-window';
import type { Country } from '../../types';
import CountryCard from '../country-card/country-card';

type RowData = {
  filteredCountries: Country[];
  selectedYear: number;
  selectedColumns: string[];
};

const RowComponent=({
  index,
  filteredCountries,
  selectedYear,
  selectedColumns,
  style,
}: RowComponentProps<RowData>)=> {
  const country = filteredCountries[index];
  return (
    <div style={style}>
      <CountryCard
        country={country}
        selectedYear={selectedYear}
        selectedColumns={selectedColumns}
      />
    </div>
  );
}
export default RowComponent;