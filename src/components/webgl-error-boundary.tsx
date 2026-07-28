import React, { Component, ReactNode } from "react";

export class WebGLErrorBoundary extends Component<{fallback: ReactNode, children: ReactNode}, {hasError: boolean}> {
  state = { hasError: false };
  static getDerivedStateFromError() { return { hasError: true }; }
  render() {
    if (this.state.hasError) return <>{this.props.fallback}</>;
    return <>{this.props.children}</>;
  }
}

export function WebGLFallback({ className }: { className?: string }) {
  return <div className={className} style={{ background: "linear-gradient(to bottom, #1a0b2e, #000)" }} />;
}
