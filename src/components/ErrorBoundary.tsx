import React, { Component, ErrorInfo, ReactNode } from "react";

interface Props {
    children?: ReactNode;
}

interface State {
    hasError: boolean;
    error: Error | null;
    errorInfo: ErrorInfo | null;
}

class ErrorBoundary extends Component<Props, State> {
    public state: State = {
        hasError: false,
        error: null,
        errorInfo: null
    };

    public static getDerivedStateFromError(error: Error): State {
        return { hasError: true, error, errorInfo: null };
    }

    public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        console.error("Uncaught error:", error, errorInfo);
        this.setState({
            error,
            errorInfo
        });
    }

    public render() {
        if (this.state.hasError) {
            return (
                <div style={{ padding: '20px', fontFamily: 'system-ui, sans-serif', maxWidth: '800px', margin: '0 auto' }}>
                    <h1 style={{ color: '#d32f2f' }}>Something went wrong.</h1>
                    <p>The application crashed. Here are the details:</p>

                    <div style={{ backgroundColor: '#f5f5f5', padding: '15px', borderRadius: '5px', overflowX: 'auto', marginBottom: '20px' }}>
                        <h3 style={{ margin: '0 0 10px 0', color: '#c62828' }}>{this.state.error?.toString()}</h3>
                        <pre style={{ fontSize: '12px', lineHeight: '1.5', margin: 0 }}>
                            {this.state.error?.stack}
                        </pre>
                    </div>

                    {this.state.errorInfo && (
                        <div style={{ backgroundColor: '#fcf8e3', padding: '15px', borderRadius: '5px', overflowX: 'auto', border: '1px solid #faebcc' }}>
                            <h4 style={{ margin: '0 0 10px 0', color: '#8a6d3b' }}>Component Stack</h4>
                            <pre style={{ fontSize: '12px', lineHeight: '1.5', margin: 0 }}>
                                {this.state.errorInfo.componentStack}
                            </pre>
                        </div>
                    )}

                    <button
                        onClick={() => window.location.href = '/'}
                        style={{ marginTop: '20px', padding: '10px 20px', backgroundColor: '#1976d2', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                    >
                        Go to Homepage
                    </button>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
