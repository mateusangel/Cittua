import { FunctionComponent, SVGProps } from "react";
import ErrorWarningLine from "../../assets/icons/error-warning-line.svg?react";
import EyeCloseLine from "../../assets/icons/eye-close-line.svg?react";
import EyeLine from "../../assets/icons/eye-line.svg?react";
import QuestionLine from "../../assets/icons/question-line.svg?react";
import CloseLine from "../../assets/icons/close-line.svg?react";
import ReturnArrow from "../../assets/icons/return-arrow.svg?react";
import Clipboard from "../../assets/icons/clipboard.svg?react";
import User from "../../assets/icons/user.svg?react";
import List from "../../assets/icons/list.svg?react";
import FaceSmile from "../../assets/icons/face-smile.svg?react";
import MessageExclamation from "../../assets/icons/message-exclamation.svg?react";
import Warning from "../../assets/icons/warning.svg?react";
import ChevronRight from "../../assets/icons/chevron-right.svg?react";
import ChevronLeft from "../../assets/icons/chevron-left.svg?react";
import ChevronDown from "../../assets/icons/chevron-down.svg?react";
import ChevronUp from "../../assets/icons/chevron-up.svg?react";
import BackToFirst from "../../assets/icons/back-to-first.svg?react";
import ForwardToLast from "../../assets/icons/forward-to-last.svg?react";
import Edit from "../../assets/icons/edit.svg?react";
import ArrowDown from "../../assets/icons/arrow-down.svg?react";
import Search from "../../assets/icons/search.svg?react";
import Checkbox from "../../assets/icons/checkbox-blank-line.svg?react";
import CheckedCheckbox from "../../assets/icons/checkbox-line.svg?react";
import ArrowLeft from '../../assets/icons/arrow-left.svg?react';
import Check from '../../assets/icons/check.svg?react';
import CheckboxIndeterminate from '../../assets/icons/checkbox-indeterminate.svg?react';
import CheckCircle from '../../assets/icons/check-circle.svg?react';
import CloseCircle from '../../assets/icons/close-circle.svg?react';
import Megaphone from '../../assets/icons/megaphone.svg?react';
import Details from '../../assets/icons/details.svg?react'
import Person from '../../assets/icons/person.svg?react';
import Delete from '../../assets/icons/delete.svg?react';

type TSelectorProps = {
  svg: string;
  classname?: string;
};

type TIcons = {
  [key: string]: FunctionComponent<
    SVGProps<SVGSVGElement> & {
      title?: string | undefined;
    }
  >;
};

function IconSelector({ svg, classname }: TSelectorProps) {
  const Icons: TIcons = {
    ErrorWarningLine,
    EyeCloseLine,
    EyeLine,
    QuestionLine,
    CloseLine,
    ReturnArrow,
    Clipboard,
    User,
    List,
    FaceSmile,
    MessageExclamation,
    Warning,
    ChevronRight,
    ChevronLeft,
    ChevronDown,
    ChevronUp,
    ForwardToLast,
    BackToFirst,
    Edit,
    ArrowDown,
    Search,
    Checkbox,
    CheckedCheckbox,
    ArrowLeft,
    Check,
    CheckboxIndeterminate,
    CheckCircle,
    CloseCircle,
    Megaphone,
    Details,
    Person,
    Delete,
  };

  const Icon = Icons[svg];

  return svg in Icons ? <Icon className={classname} /> : null;
}

export default IconSelector;
