import { FunctionComponent, SVGProps } from 'react';
import ErrorWarningLine from '../../assets/icons/error-warning-line.svg?react';
import EyeCloseLine from '../../assets/icons/eye-close-line.svg?react';
import EyeLine from '../../assets/icons/eye-line.svg?react';
import QuestionLine from '../../assets/icons/question-line.svg?react';
import CloseLine from '../../assets/icons/close-line.svg?react';

type TSelectorProps = {
  svg: string;
  classname: string;
}

type TIcons = {
  [key: string]: FunctionComponent<SVGProps<SVGSVGElement> & {
    title?: string | undefined;
  }>
}

function IconSelector( { svg, classname }: TSelectorProps  ) {
  const Icons: TIcons = {
    ErrorWarningLine,
    EyeCloseLine,
    EyeLine,
    QuestionLine,
    CloseLine,
  };

  const Icon = Icons[svg];


  return svg in Icons ? <Icon className={classname}/> : null
}

export default IconSelector