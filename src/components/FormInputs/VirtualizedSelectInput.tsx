import Select from "react-select";
import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";

import { getSelectOptions } from "../../services/dataFormAPI";
import { BasicInputParams } from "./types";
import IconSelector from "../IconSelector";
import { getTableItems } from "../../services/dataTableApi";
import { IGetTableItemsProps } from "../../services/dataTableApi";
import { MethodOptions } from "../../services/dataFormAPI";

type VirtualizedSelectProps = {
  optionsUrl: string;
  optionsMethod: MethodOptions;
  lazyLoadingRef?: {
    value: string | number;
    label: string;
  }
  multiple: boolean;
  lazyLoading: boolean;
} & BasicInputParams

function VirtualizedSelectInput(params: VirtualizedSelectProps) {
  const { t } = useTranslation();
  const { id, formProps, formType, isRequired, multiple, optionsUrl, optionsMethod, lazyLoadingRef, lazyLoading} = params;
  const [selectOptions, setSelectOptions] = useState<Array<any>>([]);
  const [page, setPage] = useState(0);

  useEffect(() => {
    if (lazyLoading) {
      lazyLoadingOptions(page+1)
      return
    }
    
    getSelectOptions(optionsUrl, optionsMethod).then((response) => {
      if (response?.success) {
        const options = response.data.map((item: any) => ({label: item.name, value: item.id}))
        setSelectOptions(options);
      }
    });
  }, []);

  async function lazyLoadingOptions(page: number) {
    if (lazyLoadingRef) {
      const requestParams: IGetTableItemsProps = {
          options: {
            page,
            perPage: 50,
            sortBy: lazyLoadingRef.label,
            order: 'asc',
            search: [],
          },
          requestUrl: optionsUrl,
      }

      const response = await getTableItems(requestParams)

      if (response?.success) {
        const optionValues = response.data.map((option: any) => ({
          label: option[lazyLoadingRef?.label],
          value: option[lazyLoadingRef?.value],
        }))

        setPage(page)
        setSelectOptions(optionValues)
      }
    }

  }

  return (
    <>
      <label className='label' htmlFor={id}>
        {t(`${formType}.fields.${id}`)}{isRequired && '*'}
      </label>
      <Select
        isMulti={multiple}
        id={id}
        name={id}
        className={
          formProps.errors[id] && formProps.touched[id]
            ? "Select Select--error"
            : "Select"
        }
        value={formProps.values[id]}
        onChange={(selectedOptions) => {
          formProps.setFieldValue(id, selectedOptions);
        }}
        onBlur={formProps.handleBlur}
        classNamePrefix="select"
        noOptionsMessage={() => "Nenhuma opção encontrada"}
        options={selectOptions}
        placeholder={t(`${formType}.fieldPlaceholder.${id}`)}
      />
      <div className={(formProps.errors[id] && formProps.touched[id]) ? 'c-error-text' : 'c-error-text c-error-text--hidden'}>
        <IconSelector svg={'ErrorWarningLine'} classname={'icon--warning'} />
        <span className='error-text'>{String(formProps.errors[id])}</span>
      </div>
    </>
  );
}

export default VirtualizedSelectInput;
