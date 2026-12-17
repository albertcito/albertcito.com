export function useAmbientRain() {
  const enabled = useState('ambient-rain', () => false)

  function toggle() {
    // TODO: start or stop the rain audio file when one is added.
    enabled.value = !enabled.value
  }

  return { enabled, toggle }
}
