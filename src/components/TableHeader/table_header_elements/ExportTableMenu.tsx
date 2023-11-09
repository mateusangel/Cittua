import Button from '@mui/material/Button'

export type ExportTableMenuProps = {
	onExportTable: () => void
}

function ExportTableMenu(params: ExportTableMenuProps) {
	return (
		<div>
			<Button classes={{root: 'btn-secondary btn-secondary--medium'}} onClick={params.onExportTable}>
				Exportar
			</Button>
		</div>
	)
}

export default ExportTableMenu