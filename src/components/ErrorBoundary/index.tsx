import React from "react";
import { Component, ReactNode } from "react";

import Error from "../../pages/Error";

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

	resetError =  () => {
		this.setState({
			hasError: false,
			errorCount: this.state.errorCount + 1,
		})
	}

  static getDerivedStateFromError(_: Error, errorCount: number): State {
    return { hasError: true, errorCount: errorCount + 1 };
  }

  render() {
		if (this.state.hasError) {
			return <Error params={{reset: this.resetError, type: 'jsError'}}/>
		} else {
				return (
					<React.Fragment key={this.state.errorCount}>
						{this.props.children}
					</React.Fragment>
				)
		}

  }
}

export default ErrorBoundary;