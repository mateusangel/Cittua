import MapPolygonInput from "../../../components/FormInputs/MapPolygonInput";

import { TenantFormProps } from "./types";
import { initialBoundingBox } from "../../../components/Map/constants";

function CoverageData(props : TenantFormProps) {
  const { formProps } = props;

  return (
    <>
      <div className="c-input">
        <MapPolygonInput
          id={'location'}
          formProps={formProps}
          formType={'tenants'}
          isRequired={true}
          initialBoundingBox={initialBoundingBox}
        />
      </div>
    </>
  )
}

export default CoverageData