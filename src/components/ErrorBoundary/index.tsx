import React from "react";
import { Component, ReactNode } from "react";

import Error from "../../pages/Error";
import { ErrorContext, ErrorProviderData, PassErrorProvider } from "../../context/ErrorProvider";

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
	errorCount: number;
}

class ErrorBoundary extends Component<Props, State> {
	state: State = {
		hasError: false,
		errorCount: 0
	};

	static contextType = ErrorContext;
	declare context: React.ContextType<typeof ErrorContext>

	resetError =  () => {
		this.setState({
			hasError: false,
			errorCount: this.state.errorCount + 1,
		})

		PassErrorProvider.setErrorStatus(false);
		PassErrorProvider.setErrorType(null);		
	}

  static getDerivedStateFromError(_: Error, errorCount: number): State {
    return { hasError: true, errorCount: errorCount + 1 };
  }

  render() {
		const { errorStatus, errorType } = this.context as ErrorProviderData;

		if (this.state.hasError) {
			return <Error params={{reset: this.resetError, type: 'jsError'}}/>
		}
		
		if (errorStatus) {
			return <Error params={{reset: this.resetError, type: errorType}}/>
		}
		
		return (
			<React.Fragment key={this.state.errorCount}>
				{this.props.children}
			</React.Fragment>
		)
  }
}

export default ErrorBoundary;