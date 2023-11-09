import Button from '@mui/material/Button'



function ExportTableMenu(params) {
	return (
		<div>
			<Button classes={{root: 'btn-secondary btn-secondary--medium'}} onClick={params.onExportTable}>
				Exportar
			</Button>
		</div>
	)
}

export default ExportTableMenu