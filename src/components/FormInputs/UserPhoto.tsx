import { Avatar } from "@mui/material";
import IconSelector from "../IconSelector";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import { NumericOrTextInput } from "./types";

export const UserPhoto = (params: NumericOrTextInput) => {
  const { id, formProps } = params;
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);

  const handleImgUpload = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setLoading(true);
    const file = event.target.files?.[0];

    if (file?.type === "image/jpg" || 
        file?.type === "image/png" || 
        file?.type === "image/jpeg") 
    {
      try {
        const reader = new FileReader();
        reader.onloadend = () => {
          if (typeof reader.result === "string" && reader.result) {
            formProps.setFieldValue(id, reader.result.split(',')[1]);
          }
        };
        reader.readAsDataURL(file);
      } catch (error) {
        setLoading(false);
      }
    }

    setLoading(false);
  };

  return (
    <div className="c-profile-img-controls">
      <Avatar
        classes={{ root: "profile-avatar__wrapper" }}
        src={formProps.values[id].startsWith('https://') ? formProps.values[id] : `data:image/png;base64,${formProps.values[id]}`}
      >
        <IconSelector svg="Person" classname={"icon--user-profile-avatar"} />
      </Avatar>

      <label
        className="btn-secondary btn-secondary--select-low  btn-secondary--margin-left"
        htmlFor={id}
      >
        {t("users.addPhotoBtn.Addphoto")}
      </label>
      <input
        type="file"
        accept="image/png, image/jpeg, image/jpg"
        id={id}
        disabled={loading}
        className="visually-hidden"
        onChange={handleImgUpload}
      />
    </div>
  );
};
