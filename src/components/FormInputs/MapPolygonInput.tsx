import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FormikProps } from 'formik'
import { LatLngBoundsExpression } from 'leaflet'
import Avatar from '@mui/material/Avatar'

import MapComponent from '../Map'
import IconSelector from '../IconSelector'
import { BasicInputParams } from './types'
import { Feature, MultiPolygon } from 'geojson'

export type MapInputParams = {
  formProps: FormikProps<any>;
  initialBoundingBox: LatLngBoundsExpression;
} & BasicInputParams

function MapPolygonInput(params: MapInputParams) {
	const { t } = useTranslation()
	const [mapError, setMapError] = useState(false)
	const { id, formType, formProps, isRequired, initialBoundingBox } = params

	const handleMapChange = (feature: Feature<MultiPolygon, any>) => {
		if ('MultiPolygon' !== feature?.geometry?.type) {
			formProps.setFieldValue(id, '')
			return 
		} 

		formProps.setFieldValue(id, feature)
	}

	return (
		<>
			<label className='label'>
				{t(`${formType}.fields.${id}`)}{isRequired && '*'}
			</label>
			<div className='c-map-input'>
					{mapError ? 
						<div className='c-map-input-error'>
							<div className='error-page-content'>
								<Avatar classes={{root: 'error-page__icon-wrapper'}}>
									<IconSelector svg='Warning' classname='icon--warning-big'/>
								</Avatar>
								<div className='error-page__text-block'>
									<h1 className='error-page-title'>
										{t('nwpForecast.mapError.title')}
									</h1>
									<p className='error-page-text'>
										{t('nwpForecast.mapError.text')}
									</p>
								</div>
							</div>					
						</div>
						:
						<MapComponent
							initialBoundingBox={initialBoundingBox}
							onError={setMapError}
							inputParams={{
								handleMapChange,
								mapValue: formProps.values[id],
							}}			
						/>
					}
			</div>
			<div className={(formProps.errors[id] && formProps.touched[id]) ? 'c-error-text' : 'c-error-text c-error-text--hidden'}>
				<IconSelector svg={'ErrorWarningLine'} classname={'icon--warning'}/>
				<span className='error-text'>{String(formProps.errors[id])}</span>
			</div>
		</>
	)
}

export default MapPolygonInput