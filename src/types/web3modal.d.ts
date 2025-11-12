// src/types/web3modal.d.ts

// 扩展 React 的内置元素类型
declare global {
  namespace JSX {
    interface IntrinsicElements {
      // 声明 'w3m-button' 是一个合法的自定义元素
      'w3m-button': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;

      // 如果你将来使用 Web3Modal 的其他自定义元素，也可以在这里添加，例如：
      'w3m-account-button': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;
      'w3m-connect-button': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;
      'w3m-network-button': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;
    }
  }
}

export {};