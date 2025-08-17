import * as React from 'react';
export function wrapLazy<T extends React.ComponentType<any>>(Comp: T, id: string, timeoutMs = 4000) {
  let timer: any;
  return function Wrapped(props: React.ComponentProps<T>) {
    React.useEffect(() => {
      timer = setTimeout(() => console.warn(`[suspense] slow section: ${id}`), timeoutMs);
      return () => clearTimeout(timer);
    }, []);
    React.useEffect(() => () => clearTimeout(timer), []);
    return <Comp {...props} />;
  };
}
