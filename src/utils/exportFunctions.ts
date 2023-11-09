import * as FileSaver from 'file-saver';

type DataItem = {
  [key: string]: string | number;
};

type Column = {
  id: string;
  name: string;
  omit?: boolean;
  selector: (data: DataItem) => any;
};

export const exportCSV = (data: DataItem[], columns: Column[], filename: string) => {
  const filteredHeaders = columns.filter((column) => column.name && !column.omit);
  const headers = filteredHeaders.map((column) => column.name);
  const keys = filteredHeaders.map((column) => column.id);
  const rows = data.map((item) => {
    const resultItem: any = {};

    // Formats the data for the CSV file //
    Object.keys(item).forEach((key) => {
      const columnSelector = filteredHeaders.filter((column) => column.id === key);
      if (columnSelector.length !== 0) {
        if (key === 'status') {
          resultItem[key] = columnSelector[0].selector(item).props.children;
        } else {
          resultItem[key] = columnSelector[0].selector(item);
        }
      }
    });
    return resultItem;
  });

  let result = '';
  const columnDelimiter = ';';
  const lineDelimiter = '\n';
  result += headers.join(columnDelimiter);
  result += lineDelimiter;

  rows.forEach((item) => {
    let ctr = 0;
    
    keys.forEach((key) => {
      if (ctr > 0) result += columnDelimiter;

      result += item[key];
      ctr++;
    });
    
    result += lineDelimiter;
  });
  const blob = new Blob([result], { type: 'text/csv;charset=utf-8' });
  FileSaver.saveAs(blob, `${filename}.csv`);
};
