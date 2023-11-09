import ExportTableMenu from "./table_header_elements/ExportTableMenu"
import HideColumnsMenu from "./table_header_elements/HideColumnsMenu"
import NewTableItemBtn from "./table_header_elements/NewTableItemBtn"
import SearchTableBtn from "./table_header_elements/SearchTableBtn"


function TableHeaderElement({params}) {
	
	const { tableHeaderItem } = params
	
	switch (tableHeaderItem) {
		case 'exportTable':
			return (
				<ExportTableMenu params={params}/>
			)
		case 'searchTable':
			return (
				<SearchTableBtn params={params}/>
			)
		case 'newTableItem':
			return (
				<NewTableItemBtn params={params}/>
			)
		case'hideColumns':
			return (
				<HideColumnsMenu params={params}/>
			)
		default:
			return null
	}
}

export default TableHeaderElement