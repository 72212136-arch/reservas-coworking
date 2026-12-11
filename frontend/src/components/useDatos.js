import { useEffect, useState } from 'react';
// estados de carga, éxito y error
export default function useDatos(pedir, deps, avisar) {
  const [data, setData] = useState(null), [vez, setVez] = useState(0);
  useEffect(() => {
    let activo = true;
    pedir().then(d => activo && setData(d)).catch(e => avisar(e.message, true));
    return () => { activo = false; };
  }, [...deps, vez]);
  return [data, () => setVez(v => v + 1)];
}
